// Simulator page: a full-screen cube plus a coach that reads the cube. Phones first.
import { $, initLang, renderStatic, createSession, statusText, stepChips, esc, t, get, movePad } from './common.js';
import { prepareFast } from './fast.js';

const session = createSession(render);
// A wide screen has room for a smaller cube; on a phone it should fill the stage.
session.addView($('#cube-studio'), { zoom: matchMedia('(min-width:960px)').matches ? 1.1 : 1.12 });
let redrawPad = () => {};

function render() {
  const solved = session.cube.isSolved();
  const status = $('#status');
  status.textContent = statusText(session);
  status.classList.toggle('ok', solved);
  const busy = session.auto || session.fast;
  $('#btn-scramble').disabled = $('#btn-solve').disabled = busy;
  $('#btn-undo').disabled = busy || !session.history.length;
  $('#btn-next-move').disabled = $('#btn-play-step').disabled = busy;

  // The guide's steps do not describe the shortcut, so the coach waits while it plays.
  if (session.fast) return;
  const steps = session.plan(), idx = steps.findIndex(s => !s.done);
  $('#step-bar').innerHTML = steps.map((s, i) => `<i class="${s.done ? 'done' : i === idx ? 'on' : ''}"></i>`).join('');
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
  $('#btn-play-step').onclick = () => session.run(moves, 2.2);
  $('#tips').innerHTML = step.tips.map(x => `<li>${esc(x)}</li>`).join('');
}

$('#btn-scramble').onclick = () => session.scramble();
$('#btn-solve').onclick = () => session.solve();
$('#btn-reset').onclick = () => session.reset();
$('#btn-undo').onclick = () => session.undo();
$('#btn-next-move').onclick = () => $('#move-chips .next')?.click();
// Build the fast solver's tables while the page is idle, so Solve does not wait for them.
prepareFast();
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input,textarea,select')) return;
  const k = e.key.toUpperCase();
  if (k === 'BACKSPACE') { e.preventDefault(); session.undo(); }
  else if (k.length === 1 && 'URFDLBMES'.includes(k)) session.userMove(k + (e.shiftKey ? "'" : ''));
});

redrawPad = movePad($('#pad'), m => session.userMove(m));
initLang(() => { document.title = 'EzRubik — ' + t('studio.title'); renderStatic(); render(); redrawPad(); });
