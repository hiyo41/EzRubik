import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cube, SOLVED_STATE } from '../src/cube.js';

const S = c => c.state;
const U = (s, i) => s[9 * 0 + i], R = (s, i) => s[9 * 1 + i], F = (s, i) => s[9 * 2 + i], D = (s, i) => s[9 * 3 + i], L = (s, i) => s[9 * 4 + i];

test('solved state and accessors', () => {
  const c = new Cube();
  assert.equal(c.state, SOLVED_STATE);
  assert.deepEqual(c.face('F'), ['G', 'G', 'G', 'G', 'G', 'G', 'G', 'G', 'G']);
  assert.ok(c.isSolved());
  assert.throws(() => new Cube('nope'), /Invalid cube state/);
});

test('every basic move is its own inverse after four turns', () => {
  for (const f of 'URFDLB') {
    const c = new Cube().alg([f, f, f, f].join(' '));
    assert.ok(c.isSolved(), f);
    assert.ok(new Cube().alg(`${f}' ${f}`).isSolved(), f + " '" );
    assert.ok(new Cube().alg(`${f}2 ${f}2`).isSolved(), f + ' 2');
    assert.throws(() => new Cube().move(f + '3'), /Invalid move/);
    assert.throws(() => new Cube().move('X'), /Invalid move/);
  }
});

test('move conventions', () => {
  // U clockwise sends F's top row to L's top row, R's top row arrives on F.
  let s = S(new Cube().move('U'));
  assert.deepEqual([L(s, 0), L(s, 1), L(s, 2)], ['G', 'G', 'G']);
  assert.deepEqual([F(s, 0), F(s, 1), F(s, 2)], ['O', 'O', 'O']);
  // R clockwise (seen from the right) sends F's right column up to U, so D's colour arrives on F.
  s = S(new Cube().move('R'));
  assert.deepEqual([F(s, 2), F(s, 5), F(s, 8)], ['W', 'W', 'W']);
  // F clockwise sends U's bottom row to R's left column.
  s = S(new Cube().move('F'));
  assert.deepEqual([R(s, 0), R(s, 3), R(s, 6)], ['Y', 'Y', 'Y']);
});

test('slice turns M, E, S', () => {
  for (const m of 'MES') {
    assert.ok(new Cube().alg([m, m, m, m].join(' ')).isSolved(), m + ' x4');
    assert.ok(new Cube().alg(`${m}' ${m}`).isSolved(), m + " '" );
  }
  // M follows L, E follows D, S follows F: with the matching face turns that is a whole-cube rotation.
  assert.ok(new Cube().alg("R L' M'").isSolved(), 'x rotation');
  assert.ok(!new Cube().alg("R L' M").isSolved(), 'not solved with M');
  assert.ok(new Cube().alg("U D' E'").isSolved(), 'y rotation');
  assert.ok(new Cube().alg("F B' S").isSolved(), 'z rotation');
  const c = new Cube().move('M');
  assert.deepEqual([c.face('U')[4], c.face('F')[4], c.face('B')[4], c.face('D')[4]], ['B', 'Y', 'W', 'G']);
});

test('well-known identities', () => {
  assert.ok(new Cube().alg("R U R' U' ".repeat(6)).isSolved(), 'sexy move x6');
  assert.ok(new Cube().alg("R U U' R'").isSolved());
  assert.ok(new Cube().alg("F R U R' U' F' F U R U' R' F'").isSolved(), 'sledgehammer x helm');
});

test('scramble format and determinism', () => {
  let n = 0;
  const rng = () => ((n = (n * 1664525 + 1013904223) >>> 0) / 4294967296);
  const a = Cube.scramble(25, rng);
  n = 0;
  assert.equal(a.split(' ').length, 25);
  assert.equal(a, Cube.scramble(25, rng));
  const faces = a.split(' ').map(m => m[0]);
  faces.forEach((f, i) => assert.notEqual(f, faces[i - 1]));
  const c = new Cube().alg(a);
  c.alg(a.split(' ').reverse().map(m => (m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m + "'")).join(' '));
  assert.ok(c.isSolved());
});
