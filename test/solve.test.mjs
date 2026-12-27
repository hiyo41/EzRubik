import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cube } from '../src/cube.js';
import { solve, isStepDone, STEP_KEYS } from '../src/solve.js';

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

test('solve: every step reaches its goal and the cube ends solved', () => {
  let worst = 0, total = 0, slowest = 0;
  for (let i = 1; i <= 300; i++) {
    const start = new Cube().alg(Cube.scramble(25, rng(i)));
    const c = start.clone();
    const t0 = performance.now();
    const steps = solve(c);
    slowest = Math.max(slowest, performance.now() - t0);
    assert.deepEqual(steps.map(s => s.key), STEP_KEYS);
    const n = steps.reduce((a, s) => a + s.moves.length, 0);
    worst = Math.max(worst, n); total += n;
    assert.ok(n < 400, `solution too long: ${n}`);
    steps.forEach((s, k) => {
      c.alg(s.moves.join(' '));
      assert.ok(isStepDone(c, s.key), `step ${s.key} not done after its moves (seed ${i})`);
      assert.equal(s.done, s.moves.length === 0);
    });
    assert.ok(c.isSolved());
  }
  console.log(`solve: avg ${(total / 300).toFixed(0)} moves, worst ${worst}, slowest call ${slowest.toFixed(1)} ms`);
  assert.ok(slowest < 300, 'solver too slow');
});

test('solved cube: every step done, also after a slice turn rotated the centres', () => {
  const c = new Cube();
  for (const s of solve(c)) assert.equal(s.moves.length, 0, s.key);
  STEP_KEYS.forEach(k => assert.ok(isStepDone(c, k), k));
  // M' turns the middle slice; the cube is one colour per face again after the matching turns
  const turned = new Cube().alg("R L' M'").alg(Cube.scramble(20));
  const steps = solve(turned);
  turned.alg(steps.flatMap(s => s.moves).join(' '));
  assert.ok(turned.isSolved());
});
