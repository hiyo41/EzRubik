// 3D Rubik's cube viewer: renders a 54-char sticker state and animates face turns.
// The scene is built once; every cubie keeps its stickers, and colours are always
// re-derived from the state string, so turns and setState can never drift apart.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { COLOR_HEX_OF_LETTER, FACES_COLOR } from './cube.js';

// Clockwise quarter turn per face: rotation axis (positive direction) and the layer on it.
// [axis, layer]; the slices M, E, S turn the middle layer in the direction of L, D and F.
const TURNS = { U: ['y', 1], R: ['x', 1], F: ['z', 1], D: ['y', -1], L: ['x', -1], B: ['z', -1], M: ['x', 0], E: ['y', 0], S: ['z', 0] };
const SLICE_SIGN = { x: -1, y: -1, z: 1 };
const LETTER_FACE = { W: 'W', R: 'R', G: 'G', Y: 'Y', O: 'O', B: 'B' };
const STICKER_N = { U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1], D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1] };
const STICKER_ROT = { U: [-Math.PI / 2, 0, 0], D: [Math.PI / 2, 0, 0], R: [0, Math.PI / 2, 0], L: [0, -Math.PI / 2, 0], F: [0, 0, 0], B: [0, Math.PI, 0] };
const BASE = { U: 0, R: 9, F: 18, D: 27, L: 36, B: 45 };
const AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];
const FOV = 32 * Math.PI / 180;
const MOVE_RE = /^\s*([URFDLBMES])(2|')?\s*$/;
const _m = new THREE.Matrix4();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _n = new THREE.Vector3();

// Facelet index of a sticker sitting at integer position p with outward unit normal n.
function faceletIndex(p, n) {
  const { x, y, z } = p;
  for (const f in STICKER_N) {
    const [nx, ny, nz] = STICKER_N[f];
    if (nx * n.x + ny * n.y + nz * n.z < 0.5) continue;
    const r = f === 'U' ? z + 1 : f === 'D' ? 1 - z : 1 - y;
    const c = f === 'B' ? 1 - x : f === 'R' ? 1 - z : f === 'L' ? z + 1 : x + 1;
    return BASE[f] + r * 3 + c;
  }
  return -1;
}

function roundedRect(half, r) {
  const s = new THREE.Shape();
  s.moveTo(-half + r, -half);
  s.lineTo(half - r, -half); s.absarc(half - r, -half + r, r, -Math.PI / 2, 0);
  s.lineTo(half, half - r); s.absarc(half - r, half - r, r, 0, Math.PI / 2);
  s.lineTo(-half + r, half); s.absarc(-half + r, half - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-half, -half + r); s.absarc(-half + r, -half + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0.65)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.3)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export class CubeView {
  #canvas; #renderer; #scene; #root; #pivot; #camera; #stickerMats; #cubies; #events; #io; #ro; #onVisibility;
  #dist = 12; #orbit; #auto; #reduced;
  #queue = [];
  #history = [];
  #anim = null;
  #drag = null;
  #lastInput = -1e9;
  #ray = new THREE.Raycaster();
  #ndc = new THREE.Vector2();
  #raf = 0;
  #dirty = true;
  #onscreen = true;
  #zoom = 1;
  #lastT = 0;
  #dead = false;
  #finishing = false;

  constructor(canvas, { interactive = true, onMove = null, autoRotate = false, zoom = 1 } = {}) {
    this.#zoom = zoom;
    this.onMove = onMove;
    this.#canvas = canvas;
    this.#reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.#auto = autoRotate && !this.#reduced;

    const renderer = this.#renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;

    const scene = this.#scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.7;
    pmrem.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(5, 9, 6);
    scene.add(key);

    const root = this.#root = new THREE.Group();
    const pivot = this.#pivot = new THREE.Group();
    scene.add(root, pivot);
    const bodyGeo = new RoundedBoxGeometry(0.94, 0.94, 0.94, 3, 0.06);
    const stickerGeo = new THREE.ShapeGeometry(roundedRect(0.385, 0.085), 6);
    const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0e, roughness: 0.35, clearcoat: 0.6 });
    const stickerMats = this.#stickerMats = {};
    for (const letter in COLOR_HEX_OF_LETTER) {
      stickerMats[letter] = new THREE.MeshPhysicalMaterial({ color: COLOR_HEX_OF_LETTER[letter], roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15, iridescence: 0.25 });
    }
    const cubies = this.#cubies = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      if (!x && !y && !z) continue;
      const cubie = new THREE.Mesh(bodyGeo, bodyMat);
      cubie.position.set(x, y, z);
      cubie.userData.stickers = [];
      for (const f in STICKER_N) {
        const [nx, ny, nz] = STICKER_N[f];
        if (nx * x + ny * y + nz * z !== 1) continue;
        const sticker = new THREE.Mesh(stickerGeo, stickerMats[FACES_COLOR[f]]);
        sticker.position.set(nx * 0.475, ny * 0.475, nz * 0.475);
        sticker.rotation.set(...STICKER_ROT[f]);
        sticker.userData.n = new THREE.Vector3(nx, ny, nz);
        cubie.add(sticker);
        cubie.userData.stickers.push(sticker);
      }
      root.add(cubie);
      cubies.push(cubie);
    }

    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.2), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.85;
    scene.add(shadow);

    const cam = this.#camera = new THREE.PerspectiveCamera(32, 1, 0.5, 60);
    this.#dist = 12;
    this.#orbit = { yaw: 0.58, pitch: 0.42, yawT: 0.58, pitchT: 0.42 };
    this.#applyCamera();

    this.#events = new AbortController();
    if (interactive) {
      canvas.style.touchAction = 'none';
      const opt = { signal: this.#events.signal };
      canvas.addEventListener('pointerdown', e => this.#pointerDown(e), opt);
      canvas.addEventListener('pointermove', e => this.#pointerMove(e), opt);
      canvas.addEventListener('pointerup', e => { this.#drag = null; }, opt);
      canvas.addEventListener('pointercancel', e => { this.#drag = null; }, opt);
    }
    this.#io = new IntersectionObserver(([entry]) => { this.#onscreen = entry.isIntersecting; this.#sync(); });
    this.#io.observe(canvas);
    this.#ro = new ResizeObserver(() => this.setViewport(canvas.clientWidth, canvas.clientHeight, devicePixelRatio));
    this.#ro.observe(canvas);
    this.#onVisibility = () => this.#sync();
    document.addEventListener('visibilitychange', this.#onVisibility);
  }

  // ---- public API -------------------------------------------------------------------------------

  setState(state54) {
    const s = String(state54 ?? '').toUpperCase();
    if (!/^[WRGYOB]{54}$/.test(s)) throw new TypeError('setState expects a 54-character state of W/R/G/Y/O/B');
    this.#finishNow();
    for (const cubie of this.#cubies) {
      for (const sticker of cubie.userData.stickers) {
        const i = faceletIndex(cubie.position, _n.copy(sticker.userData.n).applyQuaternion(cubie.quaternion));
        sticker.material = this.#stickerMats[LETTER_FACE[s[i]]];
      }
    }
    this.#wake();
  }

  turn(move, speed = 1) {
    const m = MOVE_RE.exec(String(move));
    if (!m) { console.warn(`CubeView: unknown move "${move}"`); return Promise.resolve(); }
    this.#history.push(m[1] + (m[2] ?? ''));
    return this.#enqueue(m, Number(speed) > 0 ? Number(speed) : 1);
  }

  undo() {
    const last = this.#history.pop();
    if (!last) return Promise.resolve();
    return this.#enqueue(MOVE_RE.exec(last.endsWith("'") ? last[0] : last.endsWith('2') ? last : last + "'"), 1);
  }

  setAutoRotate(on) {
    this.#auto = !!on && !this.#reduced;
    this.#wake();
  }

  setViewport(w, h, dpr = devicePixelRatio) {
    if (!(w > 0 && h > 0)) return;
    const cam = this.#camera;
    this.#renderer.setPixelRatio(Math.min(dpr, 2));
    this.#renderer.setSize(w, h, false);
    cam.aspect = w / h;
    // Cube (circumscribed radius ~2.55) spans ~62% of the smaller viewport side.
    this.#dist = 2.55 / (0.78 * this.#zoom * Math.tan(FOV / 2) * Math.min(1, cam.aspect));
    cam.updateProjectionMatrix();
    this.#wake();
  }

  dispose() {
    this.#dead = true;
    cancelAnimationFrame(this.#raf);
    this.#raf = 0;
    this.#finishNow();
    this.#events.abort();
    this.#io.disconnect();
    this.#ro.disconnect();
    document.removeEventListener('visibilitychange', this.#onVisibility);
    const seen = new Set();
    this.#scene.traverse(o => {
      for (const r of [o.geometry, o.material, o.material?.map]) if (r && !seen.has(r)) { seen.add(r); r.dispose(); }
    });
    this.#scene.environment.dispose();
    this.#renderer.dispose();
  }

  get busy() { return !!this.#anim || this.#queue.length > 0; }
  get idle() { return !this.busy; }
  get lastMove() { return this.#history.at(-1) ?? null; }

  // ---- turns ------------------------------------------------------------------------------------

  #enqueue(m, speed) {
    return new Promise(resolve => {
      const [axis, layer] = TURNS[m[1]];
      this.#queue.push({ axis, layer, resolve, dur: (this.#reduced ? 70 : m[2] === '2' ? 300 : 220) / speed,
        angle: -(Math.PI / 2) * (layer || SLICE_SIGN[axis]) * (m[2] === '2' ? 2 : m[2] === "'" ? -1 : 1) });
      this.#pump();
    });
  }

  #pump() {
    if (this.#anim || !this.#queue.length) return;
    const { axis, layer, dur, angle, resolve } = this.#queue.shift();
    const cubies = this.#cubies.filter(c => Math.round(c.position[axis]) === layer);
    for (const c of cubies) this.#pivot.attach(c);
    this.#anim = { axis, cubies, resolve, t0: undefined, dur, angle };
    this.#wake();
  }

  #bake(anim) {
    for (const c of anim.cubies) {
      this.#root.attach(c);
      c.position.round();
      _m.makeRotationFromQuaternion(c.quaternion);
      for (let i = 0; i < 16; i++) _m.elements[i] = Math.round(_m.elements[i]);
      c.quaternion.setFromRotationMatrix(_m);
    }
    this.#pivot.rotation.set(0, 0, 0);
    this.#anim = null;
    anim.resolve();
    this.#pump();
  }

  // Apply the running turn and everything queued at once, without animating (used by setState and
  // when the canvas is off-screen or the tab is hidden, so callers never wait on a paused loop).
  #finishNow() {
    if (this.#finishing) return;
    this.#finishing = true;
    try {
      this.#pump();
      while (this.#anim) {
        const anim = this.#anim;
        this.#pivot.rotation[anim.axis] = anim.angle;
        this.#bake(anim);
      }
    } finally { this.#finishing = false; }
  }

  // ---- interaction -----------------------------------------------------------------------------

  #pointerDown(e) {
    if (!e.isPrimary) return;
    this.#canvas.setPointerCapture(e.pointerId);
    this.#lastInput = performance.now();
    const r = this.#canvas.getBoundingClientRect();
    this.#ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.#ray.setFromCamera(this.#ndc, this.#camera);
    const hit = this.busy || !this.onMove ? null : this.#ray.intersectObjects(this.#cubies, false)[0];
    let n = null;
    if (hit) {
      // Hit normal is in cubie space; snap it to the dominant face axis (corners are rounded).
      n = _n.copy(hit.face.normal).applyQuaternion(hit.object.quaternion);
      const abs = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)];
      const i = abs.indexOf(Math.max(...abs));
      n.set(i === 0 ? Math.sign(n.x) : 0, i === 1 ? Math.sign(n.y) : 0, i === 2 ? Math.sign(n.z) : 0);
    }
    this.#drag = { id: e.pointerId, x: e.clientX, y: e.clientY, hit: hit ? { cubie: hit.object, n: n.clone() } : null };
  }

  #pointerMove(e) {
    const d = this.#drag;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (d.hit) {
      if (dx * dx + dy * dy < 12 * 12) return;
      const move = this.#dragMove(d.hit, dx, dy);
      this.#drag = null; // one gesture = one action: a sticker drag never also orbits
      // The app applies the move to every viewer on the page, so this view must not also turn itself.
      if (move) this.onMove?.(move);
      return;
    }
    const k = 0.7 * 2 * Math.PI / Math.max(this.#canvas.clientWidth, this.#canvas.clientHeight);
    const o = this.#orbit;
    o.yawT -= dx * k;
    // allow looking from below (pitch < 0): the white layer lives on the bottom face
    o.pitchT = THREE.MathUtils.clamp(o.pitchT + dy * k, -1.2, 1.5);
    d.x = e.clientX; d.y = e.clientY;
    this.#lastInput = performance.now();
    this.#wake();
  }

  // Sticker drag: pick the face-tangent axis that best matches the drag, then the layer
  // whose rotation about (normal x tangent) carries the sticker along it.
  #dragMove({ cubie, n }, dx, dy) {
    const mw = this.#camera.matrixWorld;
    const v = _a.setFromMatrixColumn(mw, 0).multiplyScalar(dx).addScaledVector(_b.setFromMatrixColumn(mw, 1), -dy);
    let best = 0, tangent = null;
    for (const a of AXES) {
      const d = a.dot(v) - a.dot(n) * n.dot(v);
      if (Math.abs(d) > Math.abs(best)) { best = d; tangent = a; }
    }
    if (!tangent) return null;
    const axis = _b.crossVectors(n, tangent).multiplyScalar(Math.sign(best));
    const name = 'xyz'[[axis.x, axis.y, axis.z].findIndex(c => c !== 0)];
    const coord = Math.round(cubie.position[name]);
    // A sticker in the middle row/column turns its slice (M, E, S); otherwise the face it belongs to.
    const ref = coord || SLICE_SIGN[name];
    const face = coord
      ? Object.keys(TURNS).find(f => TURNS[f][0] === name && TURNS[f][1] === coord)
      : { x: 'M', y: 'E', z: 'S' }[name];
    // Positive rotation about the signed axis is counter-clockwise for that face (or slice) when axis sign == ref.
    return face + (axis[name] === ref ? "'" : '');
  }

  // ---- loop -------------------------------------------------------------------------------------

  #wake() { this.#dirty = true; this.#sync(); }

  #sync() {
    const run = this.#onscreen && !document.hidden && !this.#dead;
    if (run && !this.#raf) { this.#lastT = performance.now(); this.#raf = requestAnimationFrame(this.#tick); }
    else if (!run && (this.#raf || this.#anim || this.#queue.length)) {
      cancelAnimationFrame(this.#raf);
      this.#raf = 0;
      if (!this.#dead) this.#finishNow();
    }
  }

  #applyCamera() {
    const { yaw, pitch } = this.#orbit;
    const cp = Math.cos(pitch) * this.#dist;
    this.#camera.position.set(cp * Math.sin(yaw), Math.sin(pitch) * this.#dist, cp * Math.cos(yaw));
    this.#camera.lookAt(0, 0, 0);
  }

  #tick = (now) => {
    const dt = Math.min(0.05, (now - this.#lastT) / 1000);
    this.#lastT = now;
    const o = this.#orbit;
    if (this.#auto && !this.#drag && now - this.#lastInput > 2000) o.yawT -= dt * 0.25;
    const k = 1 - Math.exp(-dt * 16);
    o.yaw += (o.yawT - o.yaw) * k;
    o.pitch += (o.pitchT - o.pitch) * k;
    if (Math.abs(o.yawT - o.yaw) + Math.abs(o.pitchT - o.pitch) > 1e-4) this.#dirty = true;
    this.#applyCamera();

    const anim = this.#anim;
    if (anim) {
      anim.t0 ??= now;
      const p = Math.min(1, (now - anim.t0) / anim.dur);
      this.#pivot.rotation[anim.axis] = (1 - (1 - p) ** 3) * anim.angle;
      if (p >= 1) this.#bake(anim);
      this.#dirty = true;
    }
    if (this.#dirty) { this.#renderer.render(this.#scene, this.#camera); this.#dirty = false; }
    this.#raf = this.#onscreen && !document.hidden ? requestAnimationFrame(this.#tick) : 0;
  };
}
