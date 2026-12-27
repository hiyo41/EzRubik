// Two-phase (Kociemba) solver, used by "Solve it for me": about 20 moves instead of the
// beginner guide's ~110. Tables are built once, in small idle slices after the page loads;
// the first solve builds whatever is still missing synchronously.
import { Cube } from './cube.js';

/* ---------- cubie model: 8 corners and 12 edges, read from the centre colours ---------- */
// Facelets of each slot in Kociemba's order; the slot name's letters give the face order.
const CORNER = [[8, 9, 20], [6, 18, 38], [0, 36, 47], [2, 45, 11], [29, 26, 15], [27, 44, 24], [33, 53, 42], [35, 17, 51]];
const EDGE = [[5, 10], [7, 19], [3, 37], [1, 46], [32, 16], [28, 25], [30, 43], [34, 52], [23, 12], [21, 41], [50, 39], [48, 14]];
const SLOT_FACE = fields => fields.map(i => 'URFDLB'[(i / 9) | 0]);
const CORNER_HOME = CORNER.map(f => SLOT_FACE(f).sort().join(''));
const EDGE_HOME = EDGE.map(f => SLOT_FACE(f).sort().join(''));
const CORNER_REF = CORNER.map(f => SLOT_FACE(f)[0]);
const EDGE_REF = EDGE.map(f => SLOT_FACE(f)[0]);
const CORNER_ID = new Map(CORNER_HOME.map((k, i) => [k, i]));
const EDGE_ID = new Map(EDGE_HOME.map((k, i) => [k, i]));

function encode(cube) {
  // Colours are named after the face whose centre they match, so slice turns (which move
  // the centres) and any colour scheme give the same coordinates as a standard cube.
  const centre = Object.fromEntries('URFDLB'.split('').map(f => [cube.face(f)[4], f]));
  const s = cube.state, cp = [], co = [], ep = [], eo = [];
  for (let p = 0; p < 8; p++) {
    const cols = CORNER[p].map(i => centre[s[i]]);
    const id = CORNER_ID.get(cols.slice().sort().join(''));
    if (id === undefined) throw new Error('Unsolvable cube: unknown corner');
    cp.push(id); co.push(cols.indexOf(CORNER_REF[id]));
  }
  for (let p = 0; p < 12; p++) {
    const cols = EDGE[p].map(i => centre[s[i]]);
    const id = EDGE_ID.get(cols.slice().sort().join(''));
    if (id === undefined) throw new Error('Unsolvable cube: unknown edge');
    ep.push(id); eo.push(cols.indexOf(EDGE_REF[id]));
  }
  if (co.reduce((a, b) => a + b, 0) % 3 || eo.reduce((a, b) => a ^ b, 0) || sign(cp) !== sign(ep)) throw new Error('Unsolvable cube: parity');
  return { cp, co, ep, eo };
}
const sign = p => p.reduce((s, v, i) => s * (p.slice(i + 1).filter(x => x < v).length % 2 ? -1 : 1), 1);

/* ---------- moves and coordinates ---------- */
const MOVES = ['U', 'D', 'R', 'L', 'F', 'B'].flatMap(f => [f, f + '2', f + "'"]);
const FACE = MOVES.map((_, i) => (i / 3) | 0);
const PHASE2_MOVES = [0, 1, 2, 3, 4, 5, 7, 10, 13, 16]; // U D quarter/half turns, R2 L2 F2 B2
const PHASE2_FACE = PHASE2_MOVES.map(m => FACE[m]);
const FACT = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
const rank = (p, n) => {
  let r = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (p[j] < p[i]) r += FACT[n - 1 - i];
  return r;
};
const unrank = (r, n) => {
  const avail = [...Array(n).keys()], out = [];
  for (let i = 0; i < n; i++) { const k = (r / FACT[n - 1 - i]) | 0; r -= k * FACT[n - 1 - i]; out.push(avail.splice(k, 1)[0]); }
  return out;
};
const SLICE_MASK = 0b111100000000; // slice edges solved: positions 8..11
const maskToSlice = new Int16Array(4096).fill(-1);
const SLICES = [SLICE_MASK];
for (let m = 0; m < 4096; m++) {
  if (m !== SLICE_MASK && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(i => (m >> i) & 1).length === 4) SLICES.push(m);
}
SLICES.forEach((m, i) => maskToSlice[m] = i);

const twistOf = co => { let t = 0; for (let i = 6; i >= 0; i--) t = t * 3 + co[i]; return t; };
const flipOf = eo => { let f = 0; for (let i = 10; i >= 0; i--) f = (f << 1) | eo[i]; return f; };
const sliceOf = ep => { let m = 0; for (let p = 0; p < 12; p++) if (ep[p] >= 8) m |= 1 << p; return maskToSlice[m]; };
const phase1 = st => [twistOf(st.co), flipOf(st.eo), sliceOf(st.ep)];
const phase2 = st => [rank(st.cp, 8), rank(st.ep.slice(0, 8), 8), rank(st.ep.slice(8).map(x => x - 8), 4)];

/* ---------- tables (built once) ---------- */
const N = { twist: 2187, flip: 2048, slice: 495, perm: 40320, sp: 24 };
function* buildTables() {
  // src[d] = position whose piece arrives at d; add[d] = orientation it gains.
  const moved = MOVES.map(m => encode(new Cube().alg(m)));
  // src[kind][m][d] = position whose piece arrives at d (kind 0 corners, 2 edges) or the
  // orientation it gains (kind 1, 3).
  const src = [0, 1, 2, 3].map(k => moved.map(s => s[['cp', 'co', 'ep', 'eo'][k]]));
  const apply = (st, m) => {
    const [c, co, e, eo] = src.map(k => k[m]);
    return { cp: c.map(d => st.cp[d]), co: c.map((d, i) => (st.co[d] + co[i]) % 3), ep: e.map(d => st.ep[d]), eo: e.map((d, i) => st.eo[d] ^ eo[i]) };
  };
  const twist = new Uint16Array(18 * N.twist), flip = new Uint16Array(18 * N.flip), slice = new Uint16Array(18 * N.slice);
  const co = new Uint8Array(8), eo = new Uint8Array(12);
  // Phase 1 coordinates: orientation moves are applied to a lone orientation array.
  const co2 = new Uint8Array(8), eo2 = new Uint8Array(12);
  for (let t = 0; t < N.twist; t++) {
    let x = t, sum = 0;
    for (let i = 0; i < 7; i++) { co[i] = x % 3; sum += x % 3; x = (x / 3) | 0; }
    co[7] = (3 - (sum % 3)) % 3;
    for (let m = 0; m < 18; m++) {
      for (let d = 0; d < 8; d++) co2[d] = (co[src[0][m][d]] + src[1][m][d]) % 3;
      twist[m * N.twist + t] = twistOf(co2);
    }
    if ((t & 63) === 0) yield;
  }
  for (let f = 0; f < N.flip; f++) {
    let x = f, sum = 0;
    for (let i = 0; i < 11; i++) { eo[i] = x & 1; sum ^= x & 1; x >>= 1; }
    eo[11] = sum;
    for (let m = 0; m < 18; m++) {
      for (let d = 0; d < 12; d++) eo2[d] = eo[src[2][m][d]] ^ src[3][m][d];
      flip[m * N.flip + f] = flipOf(eo2);
    }
    if ((f & 63) === 0) yield;
  }
  for (let s = 0; s < N.slice; s++) {
    for (let m = 0; m < 18; m++) {
      let mask = 0;
      for (let d = 0; d < 12; d++) if ((SLICES[s] >> src[2][m][d]) & 1) mask |= 1 << d;
      slice[m * N.slice + s] = maskToSlice[mask];
    }
    yield;
  }
  const cp = new Uint16Array(10 * N.perm), ep = new Uint16Array(10 * N.perm), sp = new Uint8Array(10 * N.sp);
  const out8 = new Uint8Array(8);
  for (let r = 0; r < N.perm; r++) {
    const p = unrank(r, 8);
    for (let j = 0; j < 10; j++) {
      const m = PHASE2_MOVES[j];
      for (let d = 0; d < 8; d++) out8[d] = p[src[0][m][d]];
      cp[j * N.perm + r] = rank(out8, 8);
      for (let d = 0; d < 8; d++) out8[d] = p[src[2][m][d]];
      ep[j * N.perm + r] = rank(out8, 8);
    }
    if ((r & 511) === 0) yield;
  }
  for (let r = 0; r < N.sp; r++) {
    const p = unrank(r, 4);
    for (let j = 0; j < 10; j++) {
      const m = PHASE2_MOVES[j], full = [...Array(8).keys(), ...p.map(x => x + 8)];
      sp[j * N.sp + r] = rank(src[2][m].slice(8).map(d => full[d] - 8), 4);
    }
  }
  // Distance tables; BFS from the solved coordinate pair with the moves of that phase.
  const prune = (nA, nB, a, b, nMoves) => {
    const dist = new Uint8Array(nA * nB).fill(255), queue = new Int32Array(nA * nB);
    let head = 0, tail = 1;
    dist[0] = 0;
    return function* () {
      while (head < tail) {
        const stop = Math.min(tail, head + 4096);
        for (; head < stop; head++) {
          const i = queue[head], x = (i / nB) | 0, y = i - x * nB, d = dist[i] + 1;
          for (let m = 0; m < nMoves; m++) {
            const j = a[m * nA + x] * nB + b[m * nB + y];
            if (dist[j] === 255) { dist[j] = d; queue[tail++] = j; }
          }
        }
        yield;
      }
      return dist;
    };
  };
  const gens = [
    prune(N.twist, N.slice, twist, slice, 18), prune(N.flip, N.slice, flip, slice, 18),
    prune(N.perm, N.sp, cp, sp, 10), prune(N.perm, N.sp, ep, sp, 10),
  ];
  const done = [];
  for (const g of gens) { const it = g(); let r; while (!(r = it.next()).done) yield; done.push(r.value); }
  return { apply, twist, flip, slice, cp, ep, sp, twistSlice: done[0], flipSlice: done[1], cpSlice: done[2], epSlice: done[3] };
}
let tables = null, pending = null;
const finish = gen => { let r; while (!(r = gen.next()).done) /* block: the caller needs the solver now */; return r.value; };
function ensureTables() {
  if (!tables) tables = finish(pending ??= buildTables());
  return tables;
}
// Fill the tables while the browser is idle, a few milliseconds at a time.
export function prepareFast() {
  if (tables || pending || typeof requestIdleCallback !== 'function') return;
  const gen = pending ??= buildTables();
  const step = () => {
    const t0 = performance.now();
    let r;
    while (performance.now() - t0 < 8) if ((r = gen.next()).done) { tables ??= r.value; return; }
    requestIdleCallback(step, { timeout: 500 });
  };
  requestIdleCallback(step, { timeout: 500 });
}

/* ---------- search ---------- */
const PHASE1_PATH = new Int8Array(24), PHASE2_PATH = new Int8Array(24);
let deadline = 0, stopped = false, nodes = 0;
const h1 = (t, f, s) => Math.max(tables.twistSlice[t * N.slice + s], tables.flipSlice[f * N.slice + s]);
const h2 = (c, e, s) => Math.max(tables.cpSlice[c * N.sp + s], tables.epSlice[e * N.sp + s]);
// No two turns of one face in a row, and opposite faces (which commute) only in one order.
const allowed = (face, last) => face !== last && ((face ^ 1) !== last || face > last);

function dfs2(c, e, s, depth, last, max) {
  if ((++nodes & 8191) === 0 && (stopped || performance.now() > deadline)) stopped = true;
  if (stopped) return false;
  const left = max - depth;
  if (!left) return c === 0 && e === 0 && s === 0;
  if (h2(c, e, s) > left) return false;
  for (let j = 0; j < 10; j++) {
    if (!allowed(PHASE2_FACE[j], last)) continue;
    PHASE2_PATH[depth] = j;
    if (dfs2(tables.cp[j * N.perm + c], tables.ep[j * N.perm + e], tables.sp[j * N.sp + s], depth + 1, PHASE2_FACE[j], max)) return true;
    if (stopped) return false;
  }
  return false;
}
// Shortest phase-2 solution up to max moves, or -1.
function phase2Solve(st, max) {
  const [c, e, s] = phase2(st);
  stopped = false;
  for (let d = h2(c, e, s); d <= max; d++) if (dfs2(c, e, s, 0, -1, d)) return d;
  return -1;
}
// Every phase-1 solution of exactly max moves; onLeaf returns false to stop.
function phase1Search(st, t, f, s, max, onLeaf) {
  const go = (t, f, s, depth, last) => {
    const left = max - depth;
    if (!left) return t === 0 && f === 0 && s === 0 ? onLeaf(Array.from(PHASE1_PATH.slice(0, max))) !== false : true;
    if (h1(t, f, s) > left) return true;
    for (let m = 0; m < 18; m++) {
      if (!allowed(FACE[m], last)) continue;
      const nt = tables.twist[m * N.twist + t], nf = tables.flip[m * N.flip + f], ns = tables.slice[m * N.slice + s];
      if (h1(nt, nf, ns) > left - 1) continue;
      PHASE1_PATH[depth] = m;
      if (!go(nt, nf, ns, depth + 1, FACE[m])) return false;
      if (performance.now() > deadline) return false;
    }
    return true;
  };
  return go(t, f, s, 0, -1);
}
// Merge the two half-turns of a face that meet at the phase boundary (R R2 → R').
function simplify(moves) {
  const turn = m => (m.length === 1 ? 1 : m[1] === '2' ? 2 : 3), SUFFIX = ['', '2', "'"];
  const out = [];
  for (const m of moves) {
    const last = out[out.length - 1];
    if (last && last[0] === m[0]) {
      out.pop();
      const n = (turn(last) + turn(m)) % 4;
      if (n) out.push(m[0] + SUFFIX[n - 1]);
    } else out.push(m);
  }
  return out;
}

// Shortest solution found within the time budget (ms), as tokens such as "R2" or "U'".
export function solveFast(cube, budget = 100) {
  const st = encode(cube);
  ensureTables();
  const [t, f, s] = phase1(st);
  deadline = Infinity; // the first solution is always completed, then the budget counts
  let best = null, bestLen = 99;
  for (let d1 = h1(t, f, s); d1 < bestLen && d1 <= 12; d1++) {
    phase1Search(st, t, f, s, d1, path => {
      let leaf = st;
      for (const m of path) leaf = tables.apply(leaf, m);
      const d2 = phase2Solve(leaf, bestLen === 99 ? 18 : bestLen - 1 - d1);
      if (d2 >= 0) {
        const moves = simplify([...path.map(m => MOVES[m]), ...Array.from(PHASE2_PATH.slice(0, d2), m => MOVES[PHASE2_MOVES[m]])]);
        if (moves.length < bestLen) { bestLen = moves.length; best = moves; }
        deadline = Math.min(deadline, performance.now() + budget);
      }
      return performance.now() <= deadline;
    });
    if (performance.now() > deadline) break;
  }
  if (!best) throw new Error('Unsolvable cube');
  return best;
}
