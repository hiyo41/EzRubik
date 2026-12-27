// Facelet cube model shared by the 3D view and the solver.
// Sticker colours by cube face, as the site holds the cube: white on the bottom, yellow on top,
// green in front. On a standard cube that puts orange on the right and red on the left.
export const COLOR_HEX = { U: '#f4f4f5', D: '#ffd23f', F: '#0fa958', B: '#1f6ff2', R: '#e0202c', L: '#ff8a1f' };

export const FACE_LETTERS = ['U', 'R', 'F', 'D', 'L', 'B'];
// keyed by face; the letter is the colour name (W white, Y yellow, G green, B blue, R red, O orange)
export const COLOR_HEX_OF_LETTER = { W: COLOR_HEX.U, Y: COLOR_HEX.D, G: COLOR_HEX.F, B: COLOR_HEX.B, R: COLOR_HEX.R, O: COLOR_HEX.L };
export const FACES_COLOR = { U: 'Y', R: 'O', F: 'G', D: 'W', L: 'R', B: 'B' };
export const FACE_HEX = Object.fromEntries(Object.entries(FACES_COLOR).map(([f, l]) => [f, COLOR_HEX_OF_LETTER[l]]));
export const SOLVED_STATE = FACE_LETTERS.map(f => FACES_COLOR[f].repeat(9)).join('');

// Sticker geometry: x right, y up, z toward the viewer. Each face is row-major as seen from
// outside: U row 0 touches B, D row 0 touches F, the side faces' row 0 touches U.
const row = i => (i / 3) | 0;
const col = i => i % 3;
const POS = {
  U: i => [col(i) - 1, 1, row(i) - 1],
  D: i => [col(i) - 1, -1, 1 - row(i)],
  F: i => [col(i) - 1, 1 - row(i), 1],
  B: i => [1 - col(i), 1 - row(i), -1],
  R: i => [1, 1 - row(i), 1 - col(i)],
  L: i => [-1, 1 - row(i), col(i) - 1],
};
const NORMAL = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// v rotated by a clockwise quarter turn about outward normal n (clockwise = -90° seen from outside).
function quarter(v, n) {
  const x = cross(n, v);
  const d = dot(n, v);
  return [-x[0] + n[0] * d, -x[1] + n[1] * d, -x[2] + n[2] * d];
}

// One permutation per move: sticker i moves to QUARTER[move][i] on a clockwise turn. Face turns
// move the 9 stickers with dot(p, n) === 1; slice turns (M, E, S) move the 12 stickers of the
// middle ring (dot(p, n) === 0) in the same direction as L, D and F respectively.
const MOVES = [...FACE_LETTERS, 'M', 'E', 'S'];
const LAYER = { M: 0, E: 0, S: 0 };
const QUARTER = (() => {
  const pos = [], normal = [], lookup = new Map();
  const key = (p, n) => `${p}|${n}`;
  FACE_LETTERS.forEach((f, fi) => {
    for (let i = 0; i < 9; i++) {
      const p = POS[f](i);
      lookup.set(key(p, NORMAL[f]), fi * 9 + i);
      pos.push(p);
      normal.push(NORMAL[f]);
    }
  });
  return Object.fromEntries(MOVES.map(m => {
    const n = NORMAL[{ M: 'L', E: 'D', S: 'F' }[m] ?? m];
    const layer = LAYER[m] ?? 1;
    return [m, pos.map((p, i) => (dot(p, n) === layer ? lookup.get(key(quarter(p, n), quarter(normal[i], n))) : i))];
  }));
})();

export class Cube {
  constructor(state = SOLVED_STATE) {
    if (typeof state !== 'string' || !/^[WRGYOB]{54}$/.test(state)) throw new Error('Invalid cube state: ' + state);
    this._s = state.split('');
  }

  get state() {
    return this._s.join('');
  }

  face(f) {
    const o = 9 * FACE_LETTERS.indexOf(f);
    return this._s.slice(o, o + 9);
  }

  // Every face is one colour, whatever its centre is (slice turns move the centres).
  isSolved() {
    return this._s.every((ch, i) => ch === this._s[((i / 9) | 0) * 9 + 4]);
  }

  clone() {
    return new Cube(this.state);
  }

  // Apply one token such as R, R' or R2 (clockwise is clockwise looking at that face).
  move(m) {
    const g = /^([URFDLBMES])(2|')?$/.exec(m);
    if (!g) throw new Error('Invalid move: ' + m);
    const p = QUARTER[g[1]];
    for (let t = g[2] === '2' ? 2 : g[2] === "'" ? 3 : 1; t > 0; t--) {
      const s = this._s;
      const next = new Array(54);
      for (let i = 0; i < 54; i++) next[p[i]] = s[i];
      this._s = next;
    }
    return this;
  }

  // Apply a notation string such as "R U R' U'" (extra whitespace is fine).
  alg(seq) {
    for (const m of seq.trim().split(/\s+/)) if (m) this.move(m);
    return this;
  }

  // Random scramble: never the same face twice in a row, and no face three times within one
  // run of turns on the same axis (U D U is fine, U D U D U is not).
  static scramble(n = 20, rng = Math.random) {
    const opposite = { U: 'D', D: 'U', R: 'L', L: 'R', F: 'B', B: 'F' };
    const moves = [];
    let last = null;
    let axisRun = '';
    while (moves.length < n) {
      const f = FACE_LETTERS[Math.floor(rng() * 6)];
      const run = f === last || f === opposite[last] ? axisRun : '';
      if (f === last || run.split(f).length > 2) continue;
      const suffix = ['', "'", '2'][Math.floor(rng() * 3)];
      moves.push(f + suffix);
      axisRun = run + f;
      last = f;
    }
    return moves.join(' ');
  }
}
