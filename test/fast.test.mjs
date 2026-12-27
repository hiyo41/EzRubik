import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cube, SOLVED_STATE } from '../src/cube.js';
import { solveFast } from '../src/fast.js';

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

test('fast solver: every scramble is solved in about 20 moves', () => {
  let total = 0, worst = 0, slowest = 0;
  for (let i = 1; i <= 20; i++) {
    const cube = new Cube().alg(Cube.scramble(22, rng(i)));
    const t0 = performance.now();
    const moves = solveFast(cube, 50);
    slowest = Math.max(slowest, performance.now() - t0);
    assert.ok(moves.length <= 26, `too long: ${moves.length} (seed ${i})`);
    assert.ok(cube.alg(moves.join(' ')).isSolved(), `not solved (seed ${i}): ${moves.join(' ')}`);
    total += moves.length; worst = Math.max(worst, moves.length);
  }
  console.log(`fast solve: avg ${(total / 20).toFixed(1)} moves, worst ${worst}, slowest call ${slowest.toFixed(0)} ms`);
  assert.ok(total / 20 < 23, 'average too long');
});

test('fast solver: solved cube needs nothing, slice turns and colour schemes are read from the centres', () => {
  assert.deepEqual(solveFast(new Cube()), []);
  for (const prefix of ['M', "S' E M'", 'M E S', "R L' M'"]) {
    const cube = new Cube().alg(prefix).alg(Cube.scramble(20, rng(7)));
    assert.ok(cube.alg(solveFast(cube).join(' ')).isSolved(), prefix);
  }
});

test('fast solver: a cube with swapped edges cannot be solved', () => {
  const s = SOLVED_STATE.split('');
  // Swap the UF and UR edges sticker for sticker: two edges exchanged is an odd permutation.
  [[7, 5], [19, 10]].forEach(([a, b]) => { [s[a], s[b]] = [s[b], s[a]]; });
  assert.throws(() => solveFast(new Cube(s.join(''))), /Unsolvable cube/);
});
