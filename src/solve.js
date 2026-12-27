// Beginner layer-by-layer solver in one fixed grip: white on D, yellow on U, green in front,
// red on the right. Face turns only. Colours are read from the cube's centre stickers, so the
// solver also works after slice turns (M, E, S) have moved the centres.
import { Cube, SOLVED_STATE } from './cube.js';

// Colour of the centre sticker of face f on cube c.
const cen = (c, f) => c.face(f)[4];

const inverse = moves => moves.slice().reverse().map(m => (m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m + "'"));

export const STEP_KEYS = ['cross', 'corners', 'middle', 'ollEdges', 'ollCorners', 'pllCorners', 'pllEdges'];

const SIDES = ['F', 'R', 'B', 'L'];
// U clockwise sends F's top row to L; D clockwise sends DF to DR.
const RIGHT = { F: 'R', R: 'B', B: 'L', L: 'F' };
const LEFT = { F: 'L', L: 'B', B: 'R', R: 'F' };
const DCORNERS = ['DFR', 'DLF', 'DBL', 'DRB'];
const UCORNERS = ['URF', 'UFL', 'ULB', 'UBR'];
const UEDGES = ['UF', 'UR', 'UB', 'UL'];
const MIDDLE = ['FR', 'FL', 'BL', 'BR'];
const FACES_OF = (c, slot) => [...slot].map(f => cen(c, f));
// "White" here means the colour of the D centre and "yellow" the colour of the U centre, so the
// solver works on the bottom layer first however the colours are named.

// Facelets of each slot, in the order of the slot name's letters (Kociemba's tables).
const CORNER = { URF: [8, 9, 20], UFL: [6, 18, 38], ULB: [0, 36, 47], UBR: [2, 45, 11], DFR: [29, 26, 15], DLF: [27, 44, 24], DBL: [33, 53, 42], DRB: [35, 17, 51] };
const EDGE = { UR: [5, 10], UF: [7, 19], UL: [3, 37], UB: [1, 46], DR: [32, 16], DF: [28, 25], DL: [30, 43], DB: [34, 52], FR: [23, 12], FL: [21, 41], BL: [50, 39], BR: [48, 14] };
const EDGE_SLOTS = Object.keys(EDGE);

const sameSet = (a, b) => a.slice().sort().join() === b.slice().sort().join();
const findSlot = (c, colours, table) => {
  const s = c.state;
  return Object.keys(table).find(slot => sameSet(table[slot].map(i => s[i]), colours));
};
const slotDone = (c, slot, table) => table[slot].every((i, k) => c.state[i] === cen(c, slot[k]));
// Right pieces in the right slots, ignoring twist.
const slotPlaced = (c, slot, table) => sameSet(table[slot].map(i => c.state[i]), FACES_OF(c, slot));

// U^k moves slot U-Y.. to U-rotSide(Y,-k); D^k moves D-Y.. to D-rotSide(Y,k).
function rotSide(f, k) {
  let r = f;
  for (let i = ((k % 4) + 4) % 4; i > 0; i--) r = RIGHT[r];
  return r;
}
const rotSlot = (slot, k) => slot[0] + [...slot.slice(1)].map(f => rotSide(f, k)).join('');
const turns = (f, k) => {
  const n = ((k % 4) + 4) % 4;
  return n === 0 ? [] : n === 1 ? [f] : n === 2 ? [f + '2'] : [f + "'"];
};
const uShift = (from, to) => { for (let k = 0; k < 4; k++) if (rotSlot(from, -k) === to) return k; };

function runner(c, out) {
  return (...tokens) => tokens.flat(2).forEach(m => { c.move(m); out.push(m); });
}

// Step 1: white cross on the bottom. A side turn is safe only while the bottom slot under that
// face is unsolved, so already placed edges are never turned out; D turns may move the whole
// solved set aside temporarily. A small reverse BFS over the four white edges gives the shortest
// safe plan for any cross state (at most 8 turns, usually about 6 instead of about 10).
const TURN_FACES = ['U', 'D', 'R', 'L', 'F', 'B'];
const CROSS_MOVES = TURN_FACES.flatMap(f => [f, f + "'", f + '2']);
const CROSS_INV = CROSS_MOVES.map(m => {
  const inv = m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m + "'";
  return CROSS_MOVES.indexOf(inv);
});
const CROSS_SIDE = TURN_FACES.map(f => SIDES.indexOf(f));
const CROSS_HOME = SIDES.map(f => EDGE_SLOTS.indexOf('D' + f));
const CROSS_HOME_CODE = CROSS_HOME.map(s => s * 2);
const CROSS_POW = [1, 24, 576, 13824];
const CROSS_GOAL = CROSS_HOME.reduce((code, slot, i) => code + slot * 2 * CROSS_POW[i], 0);
let crossTable;

function buildCrossTable() {
  const [slotCount, oriCount] = [EDGE_SLOTS.length, 2];
  const trans = CROSS_MOVES.map(m => {
    const c = new Cube().alg(m);
    const destSource = EDGE_SLOTS.map(d => {
      const key = EDGE[d].map(i => c.state[i]).sort().join();
      return EDGE_SLOTS.findIndex(s => EDGE[s].map(i => SOLVED_STATE[i]).sort().join() === key);
    });
    const flip = EDGE_SLOTS.map((d, di) => c.state[EDGE[d][0]] === SOLVED_STATE[EDGE[EDGE_SLOTS[destSource[di]]][0]] ? 0 : 1);
    const tab = new Uint8Array(slotCount * oriCount);
    for (let s = 0; s < slotCount; s++) {
      const d = destSource.indexOf(s);
      for (let o = 0; o < oriCount; o++) tab[s * 2 + o] = d * 2 + (o ^ flip[d]);
    }
    return tab;
  });
  // Applying a turn to two packed pieces at a time; the state is four base-24 digits.
  const maps = trans.map(tab => {
    const map = new Uint16Array(576);
    for (let a = 0; a < 24; a++) for (let b = 0; b < 24; b++) map[a + 24 * b] = tab[a] + 24 * tab[b];
    return map;
  });
  const size = 24 ** 4;
  const dist = new Int8Array(size).fill(-1);
  const nextMove = new Uint8Array(size).fill(255);
  const queue = new Int32Array(200000);
  let head = 0, tail = 0;
  dist[CROSS_GOAL] = 0;
  queue[tail++] = CROSS_GOAL;
  while (head < tail) {
    const u = queue[head++];
    const d = dist[u];
    const lo = u % 576, hi = (u / 576) | 0;
    for (let mi = 0; mi < CROSS_MOVES.length; mi++) {
      const map = maps[CROSS_INV[mi]];
      const p = map[lo] + 576 * map[hi];
      if (dist[p] !== -1) continue;
      const si = CROSS_SIDE[mi / 3 | 0];
      if (si >= 0 && (((p / CROSS_POW[si]) | 0) % 24) === CROSS_HOME_CODE[si]) continue;
      dist[p] = d + 1;
      nextMove[p] = mi;
      queue[tail++] = p;
    }
  }
  return { maps, nextMove };
}

function crossCode(c) {
  const dColor = cen(c, 'D');
  let code = 0;
  SIDES.forEach((side, i) => {
    const slot = EDGE_SLOTS.indexOf(findSlot(c, [dColor, cen(c, side)], EDGE));
    const ori = c.state[EDGE[EDGE_SLOTS[slot]][0]] === dColor ? 0 : 1;
    code += (slot * 2 + ori) * CROSS_POW[i];
  });
  return code;
}

function crossStep(c, out) {
  if (SIDES.every(X => slotDone(c, 'D' + X, EDGE))) return;
  const go = runner(c, out);
  const { maps, nextMove } = crossTable ??= buildCrossTable();
  let state = crossCode(c);
  for (let guard = 0; state !== CROSS_GOAL; guard++) {
    if (guard > 12) throw new Error('Unsolvable cube: white cross');
    const mi = nextMove[state];
    if (mi === 255) throw new Error('Unsolvable cube: white cross');
    go(CROSS_MOVES[mi]);
    const map = maps[mi];
    state = map[state % 576] + 576 * map[(state / 576) | 0];
  }
}

// Merge neighbouring turns of the same face (D D2 → D', U U' → nothing).
function simplify(moves) {
  const out = [];
  const q = m => (m.endsWith('2') ? 2 : m.endsWith("'") ? 3 : 1);
  for (const m of moves) {
    const last = out[out.length - 1];
    if (!last || last[0] !== m[0]) { out.push(m); continue; }
    out.pop();
    out.push(...turns(m[0], q(last) + q(m)));
  }
  return out;
}

// Step 2: bottom corners. Each corner inserts above its own home slot with the same short
// insert turned to that corner (no D turns), and the corner order is chosen greedily to keep
// setup turns down. When a bottom corner is wrong or twisted, a side-face U lift brings it up.
const CORNER_INSERT = {
  U: ['R', 'F', "R'", "F'", "U'", "R'"],
  R: ['F', "R'", "F'", 'R'],
  F: ['U', 'R', "U'", "R'"],
};
const CORNER_R = { DFR: 0, DLF: 1, DBL: 2, DRB: 3 };
const rotFace = (f, r) => {
  let x = f;
  for (let i = 0; i < ((r % 4) + 4) % 4; i++) x = LEFT[x] || x;
  return x;
};
const rotMoves = (moves, r) => moves.map(m => rotFace(m[0], r) + m.slice(1));

function cornerMoves(c, T) {
  const t = c.clone(), moves = [];
  const add = ms => ms.forEach(m => { t.move(m); moves.push(m); });
  const colours = FACES_OF(t, T);
  let slot = findSlot(t, colours, CORNER);
  if (slot[0] === 'D') {
    const s2 = slot[2];
    add([s2, 'U', s2 + "'"]);
    slot = findSlot(t, colours, CORNER);
  }
  const top = 'U' + T[2] + T[1];
  add(turns('U', uShift(slot, top)));
  const whiteOn = ['U', 'R', 'F'][CORNER[top].findIndex(i => t.state[i] === cen(t, 'D'))];
  add(rotMoves(CORNER_INSERT[whiteOn], CORNER_R[T]));
  return moves;
}

function cornersStep(c, out) {
  const go = runner(c, out);
  for (let i = 0; i < 4; i++) {
    const todo = DCORNERS.filter(T => !slotDone(c, T, CORNER));
    if (!todo.length) return;
    const now = simplify(out).length;
    let best = null;
    for (const T of todo) {
      const moves = cornerMoves(c, T);
      const delta = simplify(out.concat(moves)).length - now;
      if (!best || delta < best.delta) best = { moves, delta };
    }
    go(best.moves);
  }
}

// Standard second-layer inserts (edge at UF goes to FR / FL); side colour on F decides.
function insertAlg(c, Y, upColour) {
  if (cen(c, RIGHT[Y]) === upColour) return ['U', RIGHT[Y], "U'", RIGHT[Y] + "'", "U'", Y + "'", 'U', Y];
  return ["U'", LEFT[Y] + "'", 'U', LEFT[Y], 'U', Y, "U'", Y + "'"];
}

// Step 3: middle layer edges. Insert a top-layer middle edge straight into its home slot; if
// the slot is occupied, the old piece is pushed out to the top layer. Only when no middle edge
// is in the top layer do we kick one out first, then place the rest in a chain.
function middleStep(c, out) {
  const go = runner(c, out);
  for (let i = 0; i < 10; i++) {
    const todo = MIDDLE.filter(S => !slotDone(c, S, EDGE));
    if (!todo.length) return;
    const now = simplify(out).length;
    let pick = null;
    for (const S of todo) {
      const slot = findSlot(c, FACES_OF(c, S), EDGE);
      if (slot[0] !== 'U') continue;
      const Y = SIDES.find(f => cen(c, f) === c.state[EDGE[slot][1]]);
      const moves = [...turns('U', uShift(slot, 'U' + Y)), ...insertAlg(c, Y, c.state[EDGE[slot][0]])];
      const delta = simplify(out.concat(moves)).length - now;
      if (!pick || delta < pick.delta) pick = { moves, delta };
    }
    if (!pick) {
      // No middle edge in the top layer: kick one out with the guide insert aimed at its slot.
      const slot = findSlot(c, FACES_OF(c, todo[0]), EDGE);
      const side = RIGHT[slot[0]] === slot[1] ? RIGHT[slot[0]] : LEFT[slot[0]];
      go(insertAlg(c, slot[0], cen(c, side)));
      continue;
    }
    go(pick.moves);
  }
  throw new Error('Unsolvable cube: middle layer');
}

// Step 4: yellow cross with F R U R' U' F' and its reverse F U R U' R' F'. The reverse form
// shortcuts some L and line cases; a small planner picks the shortest setup + form sequence.
const CROSS_ALG = "F R U R' U' F'".split(' ');
const CROSS_ALG_INV = inverse(CROSS_ALG);
function bitAction(alg) {
  const c = new Cube().alg(Array.isArray(alg) ? alg.join(' ') : alg);
  return UEDGES.map(d => {
    const key = EDGE[d].map(i => c.state[i]).sort().join();
    const src = UEDGES.findIndex(s => EDGE[s].map(i => SOLVED_STATE[i]).sort().join() === key);
    return [src, c.state[EDGE[d][0]] === SOLVED_STATE[EDGE[d][0]] ? 0 : 1];
  });
}
const applyBits = (bits, action) => action.reduce((out, [src, flip], j) => out | ((((bits >> src) & 1) ^ flip) << j), 0);
const OLL_EDGE_ACTIONS = [
  ...[[1, 'U'], [2, 'U2'], [3, "U'"]].map(([k, token]) => [bitAction(token), [token], 1]),
  [bitAction(CROSS_ALG), CROSS_ALG, 6],
  [bitAction(CROSS_ALG_INV), CROSS_ALG_INV, 6],
];
const ollEdgePlans = new Map();
function ollEdgePlan(mask) {
  if (ollEdgePlans.has(mask)) return ollEdgePlans.get(mask);
  const dist = new Map([[mask, 0]]), prev = new Map(), queue = [[0, mask]];
  while (queue.length) {
    let bi = 0;
    for (let i = 1; i < queue.length; i++) if (queue[i][0] < queue[bi][0]) bi = i;
    const [d, cur] = queue.splice(bi, 1)[0];
    if (d > dist.get(cur)) continue;
    if (cur === 0) break;
    for (const [action, tokens, w] of OLL_EDGE_ACTIONS) {
      const np = applyBits(cur, action);
      const nd = d + w;
      if (nd < (dist.get(np) ?? Infinity)) {
        dist.set(np, nd); prev.set(np, [cur, tokens]); queue.push([nd, np]);
      }
    }
  }
  const plan = [];
  for (let k = 0; k !== mask; k = prev.get(k)[0]) plan.unshift(prev.get(k)[1]);
  const flat = plan.flat();
  ollEdgePlans.set(mask, flat);
  return flat;
}
function ollEdgesStep(c, out) {
  const go = runner(c, out);
  const mask = UEDGES.reduce((m, s, i) => m | ((c.state[EDGE[s][0]] === cen(c, 'U') ? 0 : 1) << i), 0);
  const moves = ollEdgePlan(mask);
  go(moves);
  if (!UEDGES.every(s => c.state[EDGE[s][0]] === cen(c, 'U'))) throw new Error('Unsolvable cube: yellow cross');
}

// Step 6: place the yellow corners (now all facing up) with a corner 3-cycle, its reverse and
// U turns. The cycle never twists a corner, so the yellow face stays finished. Only the 24
// corner permutations exist, so a tiny Dijkstra plan is cached per one.
const CORNER_ALG = "R' F R' B2 R F' R' B2 R2".split(' ');
const CORNER_ALG_INV = inverse(CORNER_ALG);
const cornersPlaced = c => UCORNERS.every(s => slotPlaced(c, s, CORNER));
const applyMap = (p, map) => map.map(i => p[i]);
const U_CORNER_MAP = [3, 0, 1, 2];
const CORNER_ALG_MAP = [3, 1, 0, 2];
const CORNER_ALG_INV_MAP = [2, 1, 3, 0];
const cornerPlans = new Map();
function pllCornerPlan(p) {
  const key = p.join('');
  if (cornerPlans.has(key)) return cornerPlans.get(key);
  const goal = '0123';
  const dist = new Map([[key, 0]]), prev = new Map(), queue = [[0, p, key]];
  const uMaps = [U_CORNER_MAP, applyMap(U_CORNER_MAP, U_CORNER_MAP), applyMap(applyMap(U_CORNER_MAP, U_CORNER_MAP), U_CORNER_MAP)];
  while (queue.length) {
    let bi = 0;
    for (let i = 1; i < queue.length; i++) if (queue[i][0] < queue[bi][0]) bi = i;
    const [d, cur, curKey] = queue.splice(bi, 1)[0];
    if (d > dist.get(curKey)) continue;
    if (curKey === goal) break;
    const moves = [
      ...[1, 2, 3].map(k => [applyMap(cur, uMaps[k - 1]), 1, turns('U', k)]),
      [applyMap(cur, CORNER_ALG_MAP), 9, CORNER_ALG],
      [applyMap(cur, CORNER_ALG_INV_MAP), 9, CORNER_ALG_INV],
    ];
    for (const [np, w, tokens] of moves) {
      const nk = np.join(''), nd = d + w;
      if (nd < (dist.get(nk) ?? Infinity)) {
        dist.set(nk, nd); prev.set(nk, [curKey, tokens]); queue.push([nd, np, nk]);
      }
    }
  }
  const plan = [];
  for (let k = goal; k !== key; k = prev.get(k)[0]) plan.unshift(prev.get(k)[1]);
  const flat = plan.flat();
  cornerPlans.set(key, flat);
  return flat;
}
function pllCornersStep(c, out) {
  const go = runner(c, out);
  const home = UCORNERS.map(s => FACES_OF(c, s).slice().sort().join());
  const p = UCORNERS.map(s => home.indexOf(CORNER[s].map(i => c.state[i]).sort().join()));
  go(pllCornerPlan(p));
}

// Step 5: turn the yellow corners up. One of six short sequences covers each of the seven
// shapes the yellow corners can make (the seventh shape is already done); the guide adds a
// U setup when the shape must be turned first. The state is the twist of the four U corners
// (27 possibilities), so a small Dijkstra plan is cached per one.
// For each U slot: the slot whose corner arrives there, and the twist it gains.
function cornerAction(alg) {
  const c = new Cube().alg(Array.isArray(alg) ? alg.join(' ') : alg);
  return UCORNERS.map(d => {
    const key = CORNER[d].map(i => c.state[i]).sort().join();
    const src = UCORNERS.findIndex(s => CORNER[s].map(i => SOLVED_STATE[i]).sort().join() === key);
    // The slot's first sticker is its yellow one, so the twist is where that colour sits.
    return [src, CORNER[d].findIndex(i => c.state[i] === SOLVED_STATE[CORNER[UCORNERS[src]][0]])];
  });
}
const SUNE_TURN = cornerAction('U');
// One sequence per shape: one yellow up (two shapes), two up (two shapes), none up (two shapes).
const TWIST_ALGS = ["R U R' U R U2 R'", "R U2 R' U' R U' R'", "R' F R B' R' F' R B", "R2 D' R U2 R' D R U2 R", "R U2 R2 U' R2 U' R2 U2 R", "R U R' U R U' R' U R U2 R'"]
  .map(alg => { const tokens = alg.split(' '); return [tokens, cornerAction(tokens)]; });
const applyTwist = (t, action) => action.map(([src, add]) => (t[src] + add) % 3);
const cornerTwist = c => UCORNERS.map(s => CORNER[s].findIndex(i => c.state[i] === cen(c, 'U')));
const cornerTwistPlans = new Map();
function ollCornerPlan(twist) {
  const key = twist.join(''), goal = '0000';
  if (cornerTwistPlans.has(key)) return cornerTwistPlans.get(key);
  const dist = new Map([[key, 0]]), prev = new Map(), queue = [[0, twist, key]];
  while (queue.length) {
    let bi = 0;
    for (let i = 1; i < queue.length; i++) if (queue[i][0] < queue[bi][0]) bi = i;
    const [d, cur, curKey] = queue.splice(bi, 1)[0];
    if (d > dist.get(curKey)) continue;
    if (curKey === goal) break;
    let turned = cur;
    for (let k = 0; k < 4; turned = applyTwist(turned, SUNE_TURN), k++) {
      for (const [alg, action] of TWIST_ALGS) {
        const next = applyTwist(turned, action), nk = next.join(''), nd = d + alg.length + (k ? 1 : 0);
        if (nd < (dist.get(nk) ?? Infinity)) {
          dist.set(nk, nd); prev.set(nk, [curKey, [...turns('U', k), ...alg]]); queue.push([nd, next, nk]);
        }
      }
    }
  }
  const plan = [];
  for (let k = goal; k !== key; k = prev.get(k)[0]) plan.unshift(prev.get(k)[1]);
  const flat = plan.flat();
  cornerTwistPlans.set(key, flat);
  return flat;
}
function ollCornersStep(c, out) {
  const twist = cornerTwist(c);
  if (twist.some(t => t < 0)) throw new Error('Unsolvable cube: orient yellow corners');
  runner(c, out)(ollCornerPlan(twist));
  if (UCORNERS.some(s => c.state[CORNER[s][0]] !== cen(c, 'U'))) throw new Error('Unsolvable cube: orient yellow corners');
}

// Step 7: cycle yellow edges with R U' R U R U R U' R' U' R2 or its reverse, plus U setups.
// When two opposite pairs have to trade places, R2 U2 R U2 R2 U2 R2 U2 R U2 R2 does it in one go.
// Plan over the 24 edge permutations and the net U rotation so the corners come back aligned.
const EDGE_ALG = "R U' R U R U R U' R' U' R2".split(' ');
const EDGE_ALG_INV = inverse(EDGE_ALG);
const EDGE_ALG_MAP = [3, 0, 2, 1];
const EDGE_ALG_INV_MAP = [1, 3, 2, 0];
const EDGE_H = 'R2 U2 R U2 R2 U2 R2 U2 R U2 R2'.split(' ');
const EDGE_H_MAP = [2, 3, 0, 1];
const EDGE_U_MAP = [1, 2, 3, 0];
const edgeUPlans = [EDGE_U_MAP, applyMap(EDGE_U_MAP, EDGE_U_MAP), applyMap(applyMap(EDGE_U_MAP, EDGE_U_MAP), EDGE_U_MAP)];
const edgePlans = new Map();
function pllEdgePlan(p) {
  const key = p.join('');
  if (edgePlans.has(key)) return edgePlans.get(key);
  const start = key + '0', goal = '01230';
  const dist = new Map([[start, 0]]), prev = new Map(), queue = [[0, p, 0, start]];
  while (queue.length) {
    let bi = 0;
    for (let i = 1; i < queue.length; i++) if (queue[i][0] < queue[bi][0]) bi = i;
    const [d, cur, r, curKey] = queue.splice(bi, 1)[0];
    if (d > dist.get(curKey)) continue;
    if (curKey === goal) break;
    const moves = [
      ...[1, 2, 3].map(k => [applyMap(cur, edgeUPlans[k - 1]), (r + k) % 4, 1, turns('U', k)]),
      [applyMap(cur, EDGE_ALG_MAP), r, 11, EDGE_ALG],
      [applyMap(cur, EDGE_ALG_INV_MAP), r, 11, EDGE_ALG_INV],
      [applyMap(cur, EDGE_H_MAP), r, 11, EDGE_H],
    ];
    for (const [np, nr, w, tokens] of moves) {
      const nk = np.join('') + nr, nd = d + w;
      if (nd < (dist.get(nk) ?? Infinity)) {
        dist.set(nk, nd); prev.set(nk, [curKey, tokens]); queue.push([nd, np, nr, nk]);
      }
    }
  }
  const plan = [];
  for (let k = goal; k !== start; k = prev.get(k)[0]) plan.unshift(prev.get(k)[1]);
  const flat = plan.flat();
  edgePlans.set(key, flat);
  return flat;
}
function pllEdgesStep(c, out) {
  const go = runner(c, out);
  const home = UEDGES.map(s => FACES_OF(c, s).slice().sort().join());
  const p = UEDGES.map(s => home.indexOf(EDGE[s].map(i => c.state[i]).sort().join()));
  go(pllEdgePlan(p));
}

export const _debug = { crossStep, cornersStep, middleStep, ollEdgesStep };
const STEPS = { cross: crossStep, corners: cornersStep, middle: middleStep, ollEdges: ollEdgesStep, pllCorners: pllCornersStep, ollCorners: ollCornersStep, pllEdges: pllEdgesStep };

// Returns one entry per STEP_KEYS: the moves that finish that step from the previous step's end
// state (done = no moves needed). Applying every move in order solves the cube.
export function solve(cube) {
  const c = cube.clone();
  return STEP_KEYS.map(key => {
    const raw = [];
    STEPS[key](c, raw);
    const moves = simplify(raw);
    return { key, moves, done: moves.length === 0 };
  });
}

// Whether a step's goal holds (assuming, and checking, that the earlier steps are complete).
export function isStepDone(cube, key) {
  const c = cube;
  const yellowUp = (table, slots) => slots.every(s => c.state[table[s][0]] === cen(c, 'U'));
  switch (key) {
    case 'cross': return SIDES.every(X => slotDone(c, 'D' + X, EDGE));
    case 'corners': return isStepDone(c, 'cross') && DCORNERS.every(s => slotDone(c, s, CORNER));
    case 'middle': return isStepDone(c, 'corners') && MIDDLE.every(s => slotDone(c, s, EDGE));
    case 'ollEdges': return isStepDone(c, 'middle') && yellowUp(EDGE, UEDGES);
    case 'ollCorners': return isStepDone(c, 'ollEdges') && yellowUp(CORNER, UCORNERS);
    case 'pllCorners': return isStepDone(c, 'ollCorners') && cornersPlaced(c);
    case 'pllEdges': return c.isSolved();
    default: throw new Error('Unknown step: ' + key);
  }
}
