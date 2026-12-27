// Cube state, undo history and auto-play, shared by every viewer on a page.
import { Cube } from './cube.js';
import { solve } from './solve.js';
import { solveFast } from './fast.js';

export const inverse = m => (m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m + "'");

export function createSession(onChange, View) {
  const views = [];
  let cube = new Cube(), history = [], mixed = false, auto = false, gen = 0, plan = null, fast = false;
  const changed = () => onChange && onChange();
  async function applyMove(m, speed = 1, record = true) {
    // Following the cached plan keeps its step and next move stable while the cube is mid-step.
    if (plan) {
      if (plan.pos < plan.flat.length && plan.flat[plan.pos] === m) plan.pos++;
      else plan = null;
    }
    cube.move(m);
    if (record) history.push(m);
    changed();
    await Promise.all(views.map(v => v.turn(m, speed)));
    changed();
  }
  const api = {
    get cube() { return cube; },
    get history() { return history; },
    get auto() { return auto; },
    get mixed() { return mixed; },
    set mixed(v) { mixed = v; },
    // True while the cube is being solved by the ~20-move solver, not the guide's plan.
    get fast() { return fast; },
    addView(canvas, opts = {}) {
      try {
        const v = new View(canvas, { onMove: api.userMove, ...opts });
        v.setState(cube.state);
        views.push(v);
        return v;
      } catch (e) {
        console.warn('3D unavailable', e);
        canvas?.closest('.stage,.hero-stage,.guide-stage,.notation-stage')?.classList.add('nogl');
        return null;
      }
    },
    sync() { views.forEach(v => v.setState(cube.state)); },
    userMove(m) { if (!auto) applyMove(m).catch(console.error); },
    plan() {
      if (!plan) {
        const steps = solve(cube);
        plan = { steps, flat: steps.flatMap(s => s.moves), pos: 0 };
      }
      // A step is done only when every step before it is done too (a later step may need no
      // moves while the cube is still scrambled).
      let reached = true, doneMoves = plan.pos;
      return plan.steps.map(s => {
        const moves = s.moves.slice(Math.min(doneMoves, s.moves.length));
        doneMoves = Math.max(0, doneMoves - s.moves.length);
        const done = reached && moves.length === 0;
        if (moves.length) reached = false;
        return { key: s.key, moves, done };
      });
    },
    scramble() {
      gen++; auto = false; plan = null;
      cube.alg(Cube.scramble(20)); history = []; mixed = true;
      api.sync(); changed();
    },
    reset() {
      gen++; auto = false; plan = null; fast = false;
      cube = new Cube(); history = []; mixed = false;
      api.sync(); changed();
    },
    // "Solve it for me": the shortest solution found in a moment, from any position.
    async solve() {
      if (auto || fast) return;
      auto = true; fast = true; changed();
      await new Promise(resolve => setTimeout(resolve)); // let "Solving…" paint before the solver blocks
      auto = false;
      try { await api.run(solveFast(cube), 1.6); }
      catch (e) { console.error(e); }
      finally { fast = false; changed(); }
    },
    undo() {
      if (auto || !history.length) return;
      plan = null;
      applyMove(inverse(history.pop()), 1, false).catch(console.error);
    },
    run(moves, speed) {
      if (auto || !moves.length) return Promise.resolve();
      auto = true;
      const token = gen;
      changed();
      const play = async () => {
        try {
          for (const m of moves) {
            if (token !== gen) break;
            await applyMove(m, speed);
          }
        } catch (e) { console.error(e); }
        finally { if (token === gen) { auto = false; changed(); } }
      };
      return play();
    },
  };
  return api;
}
