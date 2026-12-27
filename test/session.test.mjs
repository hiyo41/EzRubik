import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cube, SOLVED_STATE } from '../src/cube.js';
import { createSession, inverse } from '../src/session.js';
import { solve } from '../src/solve.js';

class StubView {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.opts = opts;
    this.state = null;
    this.turns = [];
  }
  setState(state) { this.state = state; }
  turn(m, speed) { this.turns.push([m, speed]); return Promise.resolve(); }
}
const tick = () => new Promise(resolve => setImmediate(resolve));

test('inverse handles clockwise, counter-clockwise and half turns', () => {
  assert.equal(inverse('R'), "R'");
  assert.equal(inverse("R'"), 'R');
  assert.equal(inverse('R2'), 'R2');
  assert.equal(inverse("U'"), 'U');
});

test('session: undo steps back through history without recording the undo', async () => {
  const session = createSession(() => {}, StubView);
  const view = session.addView({});
  assert.equal(view.state, SOLVED_STATE);

  session.userMove('R');
  session.userMove('U');
  await tick();
  assert.deepEqual(session.history, ['R', 'U']);
  assert.equal(session.cube.state, new Cube().alg('R U').state);

  session.undo();
  assert.deepEqual(session.history, ['R']);
  await tick();
  assert.equal(session.cube.state, new Cube().alg('R').state);

  session.undo();
  assert.deepEqual(session.history, []);
  await tick();
  assert.ok(session.cube.isSolved());

  // A second undo past the start must not redo anything.
  session.undo();
  await tick();
  assert.ok(session.cube.isSolved());
  assert.deepEqual(session.history, []);
  assert.deepEqual(view.turns.map(t => t[0]), ['R', 'U', "U'", "R'"]);
});

test('session: overlapping user moves and undo queue in call order', () => {
  const session = createSession(() => {}, StubView);
  const view = session.addView({});
  session.userMove('R');
  session.userMove('U');
  session.undo();
  assert.deepEqual(session.history, ['R']);
  assert.equal(session.cube.state, new Cube().alg('R').state);
  assert.deepEqual(view.turns.map(t => t[0]), ['R', 'U', "U'"]);
});

test('session: run plays moves at the requested speed and clears auto on failure', async () => {
  let changes = 0;
  const session = createSession(() => changes++, StubView);
  const view = session.addView({});
  await session.run(['R', "U'"], 2);
  assert.equal(session.auto, false);
  assert.ok(changes >= 2);
  assert.deepEqual(session.history, ['R', "U'"]);
  assert.equal(session.cube.state, new Cube().alg("R U'").state);
  assert.deepEqual(view.turns, [['R', 2], ["U'", 2]]);

  class FailingView extends StubView {
    turn(m, speed) { super.turn(m, speed); return Promise.reject(new Error('render failed')); }
  }
  const broken = createSession(() => {}, FailingView);
  broken.addView({});
  const origError = console.error;
  console.error = () => {};
  try {
    await broken.run(['R', 'U'], 1);
  } finally {
    console.error = origError;
  }
  assert.equal(broken.auto, false);
  assert.deepEqual(broken.history, ['R']);
});

test('session: reset cancels a running sequence and queued animations', async () => {
  class GatedView extends StubView {
    constructor(canvas, opts) { super(canvas, opts); this.release = []; }
    turn(m, speed) {
      this.turns.push([m, speed]);
      return new Promise(resolve => this.release.push(resolve));
    }
    setState(state) {
      this.state = state;
      this.release.splice(0).forEach(resolve => resolve());
    }
  }
  const session = createSession(() => {}, GatedView);
  const view = session.addView({});
  const run = session.run(['R', 'U', 'F'], 2);
  assert.equal(session.auto, true);
  assert.deepEqual(session.history, ['R']);

  session.reset();
  assert.equal(session.auto, false);
  assert.equal(session.cube.state, SOLVED_STATE);
  assert.deepEqual(session.history, []);
  assert.equal(session.mixed, false);
  assert.equal(view.state, SOLVED_STATE);

  await run;
  assert.equal(session.auto, false);
  assert.equal(session.cube.state, SOLVED_STATE);
  assert.deepEqual(session.history, []);
  assert.deepEqual(view.turns.map(t => t[0]), ['R']);
});

test('session: reset then a new run is not stopped by the old run settling late', async () => {
  class DeferredView extends StubView {
    constructor(canvas, opts) { super(canvas, opts); this.release = []; }
    turn(m, speed) {
      this.turns.push([m, speed]);
      return new Promise(resolve => this.release.push(resolve));
    }
  }
  const session = createSession(() => {}, DeferredView);
  const view = session.addView({});
  const oldRun = session.run(['R', 'U'], 1);
  session.reset(); // view.setState does not settle the old turn here
  assert.equal(session.auto, false);

  const newRun = session.run(['F'], 1);
  assert.equal(session.auto, true);
  assert.deepEqual(session.history, ['F']);

  view.release.shift()(); // old R animation finishes after the new run started
  await oldRun;
  assert.equal(session.auto, true);
  assert.deepEqual(session.history, ['F']);
  assert.equal(session.cube.state, new Cube().alg('F').state);

  view.release.shift()();
  await newRun;
  assert.equal(session.auto, false);
  assert.deepEqual(session.history, ['F']);
  assert.equal(session.cube.state, new Cube().alg('F').state);
});

test('session: scramble cancels auto-run and keeps the scrambled state', async () => {
  class GatedView extends StubView {
    constructor(canvas, opts) { super(canvas, opts); this.release = []; }
    turn(m, speed) {
      this.turns.push([m, speed]);
      return new Promise(resolve => this.release.push(resolve));
    }
    setState(state) {
      this.state = state;
      this.release.splice(0).forEach(resolve => resolve());
    }
  }
  const session = createSession(() => {}, GatedView);
  session.addView({});
  const run = session.run(['R', 'U'], 2);
  session.scramble();
  const scrambled = session.cube.state;
  assert.equal(session.auto, false);
  assert.equal(session.mixed, true);
  assert.deepEqual(session.history, []);
  await run;
  assert.equal(session.auto, false);
  assert.equal(session.cube.state, scrambled);
  assert.deepEqual(session.history, []);
});

test('session: plan keeps following cached moves through temporary step breakage', async () => {
  const session = createSession(() => {}, StubView);
  session.addView({});
  const scramble = "R' D2 U' L' U' R' D2 R2 B L' R U L' F L2 R' B' D' B2 L2";
  for (const m of scramble.split(' ')) session.userMove(m);
  await tick();

  const expected = session.plan().flatMap(s => s.moves.map(m => ({ key: s.key, m })));
  assert.ok(expected.length > 40);
  // In the middle of the first corner insert, a fresh solve would go back to the cross.
  for (const { m } of expected.slice(0, 8)) session.userMove(m);
  await tick();
  const cached = session.plan();
  assert.equal(cached.findIndex(s => !s.done), 1);
  assert.equal(cached[1].moves[0], 'F');
  const fresh = solve(session.cube);
  assert.equal(fresh.findIndex(s => !s.done), 0);
  assert.notEqual(fresh[0].moves[0], 'F');

  for (const { key, m } of expected.slice(8)) {
    const now = session.plan();
    const i = now.findIndex(s => !s.done);
    assert.equal(now[i].key, key);
    assert.equal(now[i].moves[0], m);
    session.userMove(m);
  }
  await tick();
  assert.ok(session.cube.isSolved());
  assert.ok(session.plan().every(s => s.done));
});

test('session: plan marks a step done only when the steps before it are done', () => {
  // The yellow-corner step needs no moves here while the yellow cross is still open.
  const session = createSession(() => {}, StubView);
  for (const m of "R2 D2 U2 F U2 B' F' D2 L' F2 U2 B' R2 U' F U' L D2 R' F".split(' ')) session.userMove(m);
  const steps = session.plan();
  assert.equal(steps[3].done, false);
  assert.equal(steps[4].moves.length, 0);
  assert.equal(steps[4].done, false);
  assert.ok(steps.slice(3).every(s => !s.done));
});

test('session: running the cached plan solves every step from the guide', async () => {
  const session = createSession(() => {}, StubView);
  session.addView({});
  for (const m of "R' D2 U' L' U' R' D2 R2 B L' R U L' F L2 R' B' D' B2 L2".split(' ')) session.userMove(m);
  await tick();
  const moves = session.plan().flatMap(s => s.moves);
  assert.ok(moves.length > 0);
  await session.run(moves, 1);
  assert.equal(session.auto, false);
  assert.ok(session.cube.isSolved());
  assert.ok(session.plan().every(s => s.done));
});

test('session: a deviating move or undo drops the cached plan', async () => {
  const session = createSession(() => {}, StubView);
  session.addView({});
  for (const m of "R' D2 U' L' U' R' D2 R2 B L' R U L' F L2 R' B' D' B2 L2".split(' ')) session.userMove(m);
  await tick();

  const first = session.plan()[0].moves[0];
  session.userMove(first === 'R' ? 'U' : 'R');
  const fresh = solve(session.cube);
  assert.deepEqual(session.plan().map(s => s.moves), fresh.map(s => s.moves));

  const before = session.plan();
  const idx = before.findIndex(s => !s.done);
  const move = before[idx].moves[0];
  session.userMove(move);
  assert.equal(session.plan()[idx].moves.length, before[idx].moves.length - 1);
  session.undo();
  await tick();
  const restored = solve(session.cube);
  assert.deepEqual(session.plan().map(s => s.moves), restored.map(s => s.moves));

  session.reset();
  assert.ok(session.plan().every(s => s.done));
  session.scramble();
  const scrambled = solve(session.cube);
  assert.deepEqual(session.plan().map(s => s.moves), scrambled.map(s => s.moves));
});

test('session: solve plays the short solution from any position and the guide follows again after', async () => {
  const session = createSession(() => {}, StubView);
  const view = session.addView({});
  for (const m of "R' D2 U' L' U' R' D2 R2 B L' R U L' F L2 R' B' D' B2 L2".split(' ')) session.userMove(m);
  await tick();
  assert.equal(session.fast, false);
  const solving = session.solve();
  assert.equal(session.fast, true);
  await solving;
  assert.equal(session.fast, false);
  assert.equal(session.auto, false);
  assert.ok(session.cube.isSolved());
  // history keeps the 20 scramble turns in front of the solution.
  assert.ok(session.history.length - 20 <= 26, `${session.history.length - 20} moves`);
  assert.equal(view.turns.length, session.history.length);
  assert.ok(session.plan().every(s => s.done));
  assert.equal(view.turns[view.turns.length - 1][1], 1.6);
});

test('session: addView falls back to .nogl when the renderer cannot start', () => {
  const classes = new Set();
  const origWarn = console.warn;
  console.warn = () => {};
  try {
    const session = createSession(() => {}, class { constructor() { throw new Error('no webgl'); } });
    const canvas = { closest: () => ({ classList: { add: c => classes.add(c) } }) };
    assert.equal(session.addView(canvas), null);
  } finally {
    console.warn = origWarn;
  }
  assert.ok(classes.has('nogl'));
});
