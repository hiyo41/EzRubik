// Guide page: hero, basics, step-by-step guide, story, glossary.
import { $, $$, esc, t, get, initLang, renderStatic, createSession, statusText, stepChips, Cube, CubeView } from './common.js';
import { FACE_HEX } from './cube.js';

/* ---------- shared cube: hero teaser + guide view show the same state ---------- */
const session = createSession(render);
session.addView($('#cube-main'), { autoRotate: true });
session.addView($('#cube-guide'), { zoom: 1.25 });

$('#btn-scramble').onclick = $('#btn-scramble2').onclick = () => session.scramble();
$('#btn-reset').onclick = () => session.reset();
$('#btn-undo')?.addEventListener('click', () => session.undo());
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input,textarea,select')) return;
  const k = e.key.toUpperCase();
  if (k === 'BACKSPACE') { e.preventDefault(); session.undo(); }
  else if (k.length === 1 && 'URFDLBMES'.includes(k)) session.userMove(k + (e.shiftKey ? "'" : ''));
});

function renderGuide() {
  const steps = session.plan(), idx = steps.findIndex(s => !s.done);
  $('#step-list').innerHTML = steps.map((s, i) => `<li class="${s.done ? 'done' : i === idx ? 'active' : ''}"><i>${s.done ? '✓' : i + 1}</i><span>${esc(get('guide.steps.' + s.key + '.title'))}</span></li>`).join('');
  $('#step-card').hidden = idx < 0; $('#solved-card').hidden = idx >= 0;
  if (idx < 0) return;
  const step = get('guide.steps.' + steps[idx].key), moves = steps[idx].moves;
  $('#step-label').textContent = t('guide.stepLabel', { n: idx + 1, total: steps.length });
  $('#step-title').textContent = step.title;
  $('#step-goal').textContent = step.goal;
  $('#step-body').innerHTML = step.body;
  const [alg, note] = step.alg.split(' — ');
  $('.alg').hidden = !step.alg;
  $('#step-alg').innerHTML = `<code>${esc(alg)}</code>${note ? ' ' + esc(note) : ''}`;
  $('#move-chips').innerHTML = stepChips(moves);
  $('#move-chips .next').onclick = () => session.userMove(moves[0]);
  $('#btn-play-step').onclick = () => session.run(moves, 2.2);
  $('#tips').innerHTML = step.tips.map(x => `<li>${esc(x)}</li>`).join('');
}
function renderStatus() {
  $('#status').textContent = statusText(session);
  const busy = session.auto;
  for (const id of ['#btn-scramble', '#btn-scramble2']) $(id).disabled = busy;
  $('#btn-undo') && ($('#btn-undo').disabled = busy || !session.history.length);
}
function render() { renderStatus(); renderGuide(); }
$('#btn-next-move').onclick = () => $('#move-chips .next')?.click();

/* ---------- basics: notation mini cube ---------- */
let mini = new Cube();
const miniCanvas = $('#cube-mini');
const miniView = (() => {
  try {
    let view;
    view = new CubeView(miniCanvas, { interactive: true, onMove: m => { mini.move(m); view.turn(m); } });
    return view;
  } catch (e) {
    console.warn('3D unavailable', e);
    miniCanvas.closest('.notation-stage')?.classList.add('nogl');
    return null;
  }
})();
$('#btn-mini-reset').onclick = () => { mini = new Cube(); miniView?.setState(mini.state); $('#notation-desc').textContent = ''; };
// piece icons: centre = middle cell, edge adds the right cell, corner adds top and right
const PART_ICON = [
  ['', '', '', '', 'U', '', '', '', ''],
  ['', '', '', '', 'F', 'R', '', '', ''],
  ['', 'U', '', '', 'F', 'R', '', '', ''],
].map(mask => mask.map(f => f ? `background:${FACE_HEX[f]}` : 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)'));

function observeReveals() {
  const io = observeReveals.io ??= new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .12 });
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
}
function renderLists() {
  $('[data-list=parts]').innerHTML = get('basics.parts').map((p, i) => `<div class="part"><i>${PART_ICON[i].map(s => `<s style="${s}"></s>`).join('')}</i><div><b>${esc(p.name)}</b><span>${esc(p.text)}</span></div></div>`).join('');
  $('[data-list=colors]').innerHTML = get('basics.colors').map(c => `<div class="color"><i style="background:${FACE_HEX[c.face]}"></i><span>${esc(c.name)}</span><small>${esc(c.face)} · ${esc(c.full)}</small></div>`).join('');
  $('[data-list=facts]').innerHTML = get('basics.facts').map(f => `<div class="fact"><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`).join('');
  $('[data-list=notation]').innerHTML = get('basics.notation').map(n => `<button class="chip" type="button" data-code="${esc(n.code)}" title="${esc(n.text)}">${esc(n.code)}</button>`).join('');
  $$('[data-list=notation] .chip').forEach(b => b.onclick = () => { mini.alg(b.dataset.code); miniView?.turn(b.dataset.code); $('#notation-desc').textContent = b.title; });
  $('[data-list=timeline]').innerHTML = get('history.timeline').map(x => `<li class="reveal"><b>${esc(x.year)}</b><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join('');
  $('[data-list=glossary]').innerHTML = get('glossary.items').map(x => `<article class="card glass glossary-item reveal"><b>${esc(x.term)}</b><span>${esc(x.text)}</span></article>`).join('');
  $('#notation-desc').textContent = '';
  observeReveals();
}

const desc = document.createElement('p'); desc.id = 'notation-desc'; desc.className = 'muted'; $('[data-list=notation]').after(desc);
initLang(() => {
  document.title = 'EzRubik — ' + t('hero.title1');
  renderStatic(); renderLists(); render();
});

