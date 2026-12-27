// Beginner layer-by-layer solver in one fixed grip: white on D, yellow on U, green in front,
// red on the right. Face turns only.
import { Cube, FACES_COLOR } from './cube.js';

const inverse = moves => moves.slice().reverse().map(m => (m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m + "'"));

export const STEP_KEYS = ['cross', 'corners', 'middle', 'ollEdges', 'pllCorners', 'ollCorners', 'pllEdges'];

const SIDES = ['F', 'R', 'B', 'L'];
// U clockwise sends F's top row to L; D clockwise sends DF to DR.
const RIGHT = { F: 'R', R: 'B', B: 'L', L: 'F' };
const LEFT = { F: 'L', L: 'B', B: 'R', R: 'F' };
const DCORNERS = ['DFR', 'DLF', 'DBL', 'DRB'];
const UCORNERS = ['URF', 'UFL', 'ULB', 'UBR'];
const UEDGES = ['UF', 'UR', 'UB', 'UL'];
const MIDDLE = ['FR', 'FL', 'BL', 'BR'];
const FACES_OF = slot => [...slot].map(f => FACES_COLOR[f]);
// "White" here means the colour of the D centre and "yellow" the colour of the U centre, so the
// solver works on the bottom layer first however the colours are named.
const BOTTOM = FACES_COLOR.D;
const TOP = FACES_COLOR.U;

// Facelets of each slot, in the order of the slot name's letters (Kociemba's tables).
const CORNER = { URF: [8, 9, 20], UFL: [6, 18, 38], ULB: [0, 36, 47], UBR: [2, 45, 11], DFR: [29, 26, 15], DLF: [27, 44, 24], DBL: [33, 53, 42], DRB: [35, 17, 51] };
const EDGE = { UR: [5, 10], UF: [7, 19], UL: [3, 37], UB: [1, 46], DR: [32, 16], DF: [28, 25], DL: [30, 43], DB: [34, 52], FR: [23, 12], FL: [21, 41], BL: [50, 39], BR: [48, 14] };

const sameSet = (a, b) => a.slice().sort().join() === b.slice().sort().join();
const findSlot = (c, colours, table) => {
  const s = c.state;
  return Object.keys(table).find(slot => sameSet(table[slot].map(i => s[i]), colours));
};
const slotDone = (c, slot, table) => table[slot].every((i, k) => c.state[i] === FACES_COLOR[slot[k]]);
// Right pieces in the right slots, ignoring twist.
const slotPlaced = (c, slot, table) => sameSet(table[slot].map(i => c.state[i]), FACES_OF(slot));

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
const dShift = (from, to) => { for (let k = 0; k < 4; k++) if (rotSlot(from, k) === to) return k; };

function runner(c, out) {
  return (...tokens) => tokens.flat(2).forEach(m => { c.move(m); out.push(m); });
}

// Step 1: white cross on the bottom. A face turn is safe only when the bottom slot under that
// face is unsolved, so pieces travel through the free top layer or through a D-set-up turn.
function crossStep(c, out) {
  const go = runner(c, out);
  for (const X of SIDES) {
    for (let rounds = 0; !slotDone(c, 'D' + X, EDGE); rounds++) {
      if (rounds > 8) throw new Error('Unsolvable cube: white cross');
      const slot = findSlot(c, [BOTTOM, FACES_COLOR[X]], EDGE);
      const [a, b] = slot;
      const whiteOn = c.state[EDGE[slot][0]] === BOTTOM ? a : b;
      if (a === 'U' && whiteOn === 'U') go(turns('U', uShift(slot, 'U' + X)), X + '2');
      else if (a === 'U') {
        // White on the side: drop straight in next to an unsolved neighbour, else via the middle layer.
        if (!slotDone(c, 'D' + RIGHT[X], EDGE)) go(turns('U', uShift(slot, 'U' + RIGHT[X])), RIGHT[X] + "'", X);
        else if (!slotDone(c, 'D' + LEFT[X], EDGE)) go(turns('U', uShift(slot, 'U' + LEFT[X])), LEFT[X], X + "'");
        else go(turns('U', uShift(slot, 'U' + X)), X + "'"); // only the target slot is free
      } else if (a !== 'D') {
        // Middle layer: turn the other face so the white sticker faces down.
        const q = whiteOn === a ? b : a;
        const turn = whiteOn === RIGHT[q] ? '' : "'";
        if (slotDone(c, 'D' + q, EDGE)) go(turns('D', dShift('D' + X, 'D' + q)), q + turn, turns('D', -dShift('D' + X, 'D' + q)));
        else go(q + turn);
      } else if (whiteOn === 'D') go(b + '2', turns('U', uShift('U' + b, 'U' + X)), X + '2');
      else if (!slotDone(c, 'D' + LEFT[b], EDGE)) go(b, LEFT[b]);
      else if (!slotDone(c, 'D' + RIGHT[b], EDGE)) go(b + "'", RIGHT[b] + "'");
      else go(b + '2'); // flipped under its own face with both neighbours solved: up, then sideways
    }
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

// Step 2: bottom corners. The bottom slot is turned to DFR and the corner is turned above it at
// URF; a short insert then drops it in. The D set-up turn is undone afterwards.
// Insert for a corner at URF above its slot DFR, by where its white sticker faces (U, R or F):
// the shortest sequences, found by search, that keep the cross and the other bottom corners solved.
const CORNER_INSERT = {
  U: ['R', 'F', "R'", "F'", "U'", "R'"],
  R: ['F', "R'", "F'", 'R'],
  F: ['U', 'R', "U'", "R'"],
};

function cornersStep(c, out) {
  const go = runner(c, out);
  for (const T of DCORNERS) {
    if (slotDone(c, T, CORNER)) continue;
    const colours = FACES_OF(T);
    let slot = findSlot(c, colours, CORNER);
    if (slot[0] === 'D') { // twisted or in the wrong bottom slot: kick it up to the top layer
      const k = dShift(slot, 'DFR');
      go(turns('D', k), 'R', 'U', "R'", turns('D', -k));
      slot = findSlot(c, colours, CORNER);
    }
    const k = dShift(T, 'DFR');
    go(turns('D', k), turns('U', uShift(slot, 'URF')));
    go(CORNER_INSERT['URF'[CORNER.URF.findIndex(i => c.state[i] === BOTTOM)]]);
    go(turns('D', -k));
  }
}

// Standard second-layer inserts (edge at UF goes to FR / FL); side colour on F decides.
function insertAlg(Y, upColour) {
  if (FACES_COLOR[RIGHT[Y]] === upColour) return ['U', RIGHT[Y], "U'", RIGHT[Y] + "'", "U'", Y + "'", 'U', Y];
  return ["U'", LEFT[Y] + "'", 'U', LEFT[Y], 'U', Y, "U'", Y + "'"];
}

// Step 3: middle layer edges, taken from the top layer.
function middleStep(c, out) {
  const go = runner(c, out);
  for (const S of MIDDLE) {
    if (slotDone(c, S, EDGE)) continue;
    const colours = FACES_OF(S);
    let slot = findSlot(c, colours, EDGE);
    if (slot[0] !== 'U') { // stuck in the middle layer: the insert aimed at its own slot kicks it out
      const side = RIGHT[slot[0]] === slot[1] ? RIGHT[slot[0]] : LEFT[slot[0]];
      go(insertAlg(slot[0], FACES_COLOR[side]));
      slot = findSlot(c, colours, EDGE);
    }
    const Y = SIDES.find(f => FACES_COLOR[f] === c.state[EDGE[slot][1]]);
    go(turns('U', uShift(slot, 'U' + Y)));
    go(insertAlg(Y, c.state[EDGE['U' + Y][0]]));
  }
}

// Step 4: yellow cross with F R U R' U' F', holding a line across (left to right) or an L at the back-left.
const CROSS_ALG = 'F R U R\' U\' F\''.split(' ');
function crossSetup(c) {
  const lit = UEDGES.filter(s => c.state[EDGE[s][0]] === TOP).map(s => s[1]);
  if (lit.length !== 2) return 0;
  const line = RIGHT[RIGHT[lit[0]]] === lit[1];
  const target = line ? ['L', 'R'] : ['L', 'B'];
  return [0, 1, 2, 3].find(k => lit.every(f => target.includes(rotSide(f, -k))));
}
function ollEdgesStep(c, out) {
  const go = runner(c, out);
  const done = () => UEDGES.every(s => c.state[EDGE[s][0]] === TOP);
  for (let i = 0; i < 4 && !done(); i++) {
    const k = crossSetup(c);
    go(turns('U', k), CROSS_ALG, turns('U', -k));
  }
  if (!done()) throw new Error('Unsolvable cube: yellow cross');
}

// Choose the top-layer setup that maximises `score` after running `alg`.
function bestSetup(c, alg, score) {
  let best = 0;
  let bestScore = -1;
  for (let k = 0; k < 4; k++) {
    const t = c.clone();
    t.alg([...turns('U', k), ...alg, ...turns('U', -k)].join(' '));
    if (score(t) > bestScore) { bestScore = score(t); best = k; }
  }
  return best;
}
function repeatUntil(c, out, alg, solved, score, what) {
  const go = runner(c, out);
  for (let i = 0; !solved(c); i++) {
    if (i > 5) throw new Error('Unsolvable cube: ' + what);
    const k = bestSetup(c, alg, score);
    go(turns('U', k), alg, turns('U', -k));
  }
}

// Step 5: cycle three top corners (the one at URF stays) until each sits between its centres.
const CORNER_ALG = "U R U' L' U R' U' L".split(' ');
// A single swapped pair is an odd permutation, which 3-cycles can never undo. The T-perm swaps
// one corner pair and one edge pair, so one round makes the corner permutation even.
const SWAP_ALG = "R U R' U' R' F R2 U' R' U' R U R' F'".split(' ');
const cornersPlaced = c => UCORNERS.every(s => slotPlaced(c, s, CORNER));
// Parity of the permutation that maps each slot to the home slot of the piece sitting in it.
function permutationOdd(c, table, slots) {
  const home = slots.map(s => slots.findIndex(h => sameSet(FACES_OF(h), table[s].map(i => c.state[i]))));
  let cycles = 0;
  const seen = slots.map(() => false);
  slots.forEach((_, i) => { if (!seen[i]) { cycles++; for (let j = i; !seen[j]; j = home[j]) seen[j] = true; } });
  return (slots.length - cycles) % 2 === 1;
}

function pllCornersStep(c, out) {
  const go = runner(c, out);
  if (permutationOdd(c, CORNER, UCORNERS)) go(SWAP_ALG);
  repeatUntil(c, out, CORNER_ALG, cornersPlaced, t => UCORNERS.filter(s => slotPlaced(t, s, CORNER)).length, 'position yellow corners');
}

// Step 6: twist each yellow corner at URF with R' D' R D x2 or x4 (the lower layers look scrambled
// meanwhile and restore at the end), turning only U between corners, then turn U back.
function ollCornersStep(c, out) {
  const go = runner(c, out);
  let total = 0;
  for (let i = 0; ; i++) {
    const bad = UCORNERS.find(s => c.state[CORNER[s][0]] !== TOP);
    if (!bad) break;
    if (i > 3) throw new Error('Unsolvable cube: orient yellow corners');
    const k = uShift(bad, 'URF');
    go(turns('U', k));
    total += k;
    for (let n = twistUps(c, 2) ? 2 : 4; n > 0; n--) go("R'", "D'", 'R', 'D');
  }
  go(turns('U', -total));
}
// Same trigger seen from the top: after an even number of repeats the corner at URF has its
// top-colour sticker facing up.
function twistUps(c, n) {
  const t = c.clone();
  for (let i = 0; i < n; i++) t.alg("R' D' R D");
  return t.state[CORNER.URF[0]] === TOP;
}

// Step 7: cycle three top edges (R U' R U R U R U' R' U' R2) until each matches its centres.
const EDGE_ALG = "R U' R U R U R U' R' U' R2".split(' ');
const edgesPlaced = c => UEDGES.every(s => slotDone(c, s, EDGE));
function pllEdgesStep(c, out) {
  repeatUntil(c, out, EDGE_ALG, edgesPlaced, t => UEDGES.filter(s => slotDone(t, s, EDGE)).length, 'position yellow edges');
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
  const yellowUp = (table, slots) => slots.every(s => c.state[table[s][0]] === TOP);
  switch (key) {
    case 'cross': return SIDES.every(X => slotDone(c, 'D' + X, EDGE));
    case 'corners': return isStepDone(c, 'cross') && DCORNERS.every(s => slotDone(c, s, CORNER));
    case 'middle': return isStepDone(c, 'corners') && MIDDLE.every(s => slotDone(c, s, EDGE));
    case 'ollEdges': return isStepDone(c, 'middle') && yellowUp(EDGE, UEDGES);
    case 'pllCorners': return isStepDone(c, 'ollEdges') && cornersPlaced(c);
    case 'ollCorners': return isStepDone(c, 'pllCorners') && yellowUp(CORNER, UCORNERS);
    case 'pllEdges': return c.isSolved();
    default: throw new Error('Unknown step: ' + key);
  }
}
