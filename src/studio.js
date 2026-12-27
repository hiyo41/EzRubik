// Simulator page: a full-screen cube plus a coach that reads the cube. Phones first.
import { $, initLang, renderStatic, createSession, statusText, stepChips, esc, t, get, movePad, solve } from './common.js';

const session = createSession(render);
session.addView($('#cube-studio'), { zoom: 1.3 });
let redrawPad = () => {};

function render() {
  $('#status').textContent = statusText(session);
  const busy = session.auto;
  $('#btn-scramble').disabled = $('#btn-solve').disabled = busy;
  $('#btn-undo').disabled = busy || !session.history.length;

  const steps = solve(session.cube), idx = steps.findIndex(s => !s.done);
  $('#btn-next-move').disabled = $('#btn-play-step').disabled = busy || idx < 0;
  if (idx < 0) {
    $('#step-label').textContent = t('studio.coach');
    $('#step-title').textContent = t('guide.solvedTitle');
    $('#step-goal').textContent = t('guide.solvedText');
    $('#move-chips').innerHTML = '';
    $('#tips').innerHTML = '';
    return;
  }
  const step = get('guide.steps.' + steps[idx].key), moves = steps[idx].moves;
  $('#step-label').textContent = t('guide.stepLabel', { n: idx + 1, total: steps.length });
  $('#step-title').textContent = step.title;
  $('#step-goal').textContent = step.goal;
  $('#move-chips').innerHTML = stepChips(moves);
  $('#move-chips .next').onclick = () => session.userMove(moves[0]);
  $('#btn-play-step').onclick = () => session.run(moves.slice(1), 2.2);
  $('#tips').innerHTML = step.tips.map(x => `<li>${esc(x)}</li>`).join('');
}

$('#btn-scramble').onclick = () => session.scramble();
$('#btn-solve').onclick = () => session.run(solve(session.cube).flatMap(s => s.moves), 2.4);
$('#btn-reset').onclick = () => session.reset();
$('#btn-undo').onclick = () => session.undo();
$('#btn-next-move').onclick = () => $('#move-chips .next')?.click();
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input,textarea,select')) return;
  const k = e.key.toUpperCase();
  if (k === 'BACKSPACE') { e.preventDefault(); session.undo(); }
  else if (k.length === 1 && 'URFDLBMES'.includes(k)) session.userMove(k + (e.shiftKey ? "'" : ''));
});

redrawPad = movePad($('#pad'), m => session.userMove(m));
initLang(() => { renderStatic(); render(); redrawPad(); });
