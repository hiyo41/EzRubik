// Shared by the guide page (index.html) and the simulator page (studio.html).
import { Cube } from './cube.js';
import { solve } from './solve.js';
import { CubeView } from './view.js';
import en from './i18n/en.js';
import vi from './i18n/vi.js';

export { Cube, solve, CubeView };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- language ---------- */
const DICT = { en, vi };
export let lang = localStorage.getItem('ezrubik.lang') || (navigator.language?.startsWith('vi') ? 'vi' : 'en');
if (!DICT[lang]) lang = 'en';
export const get = path => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), DICT[lang]);
export const t = (path, vars) => { const s = get(path) ?? ''; return vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s; };
const langListeners = [];
export function setLang(l) {
  lang = l; localStorage.setItem('ezrubik.lang', l);
  document.documentElement.lang = l; document.body.dataset.lang = l;
  langListeners.forEach(fn => fn(l));
}
export function renderStatic(root = document) {
  $$('[data-i18n]', root).forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-attr]', root).forEach(el => { const [a, k] = el.dataset.i18nAttr.split(':'); el.setAttribute(a, t(k)); });
  $$('#lang-toggle [data-lang-label]').forEach(s => s.classList.toggle('on', s.dataset.langLabel === lang));
}
export function initLang(onChange) {
  langListeners.push(onChange);
  $('#lang-toggle').onclick = () => setLang(lang === 'en' ? 'vi' : 'en');
  setLang(lang);
}

/* ---------- cube session shared by every viewer on a page ---------- */
export const inverse = m => (m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m + "'");
export function createSession(onChange) {
  const views = [];
  let cube = new Cube(), history = [], mixed = false, auto = false, chain = Promise.resolve();
  const queue = fn => (chain = chain.then(fn).catch(console.error));
  const changed = () => onChange && onChange();
  function applyMove(m, speed = 1) {
    cube.move(m); history.push(m); changed();
    return Promise.all(views.map(v => v.turn(m, speed))).then(changed);
  }
  const api = {
    get cube() { return cube; },
    get history() { return history; },
    get auto() { return auto; },
    get mixed() { return mixed; },
    set mixed(v) { mixed = v; },
    addView(canvas, opts = {}) { try { const v = new CubeView(canvas, { onMove: api.userMove, ...opts }); views.push(v); v.setState(cube.state); return v; } catch (e) { console.warn('3D unavailable', e); canvas.closest('.stage,.hero-stage,.guide-stage,.notation-stage')?.classList.add('nogl'); return null; } },
    sync() { views.forEach(v => v.setState(cube.state)); },
    userMove(m) { if (!auto) queue(() => applyMove(m)); },
    scramble() { cube.alg(Cube.scramble(20)); history = []; mixed = true; api.sync(); changed(); },
    reset() { cube = new Cube(); history = []; mixed = false; api.sync(); changed(); },
    undo() { if (history.length && !auto) api.userMove(inverse(history.at(-1))); },
    run(moves, speed) {
      if (auto) return Promise.resolve();
      const run = async () => { auto = true; changed(); for (const m of moves) await applyMove(m, speed); auto = false; mixed = false; changed(); };
      return queue(run);
    },
  };
  return api;
}
// "{n} moves" / solved / scrambled / idle, for the status line
export function statusText(session) {
  const { cube, history, mixed, auto } = session;
  if (auto) return t('studio.status.busy');
  if (cube.isSolved()) return t('studio.status.solved');
  if (mixed && !history.length) return t('studio.status.scrambled');
  return history.length ? t('studio.moveCount', { n: history.length }) : t('studio.status.idle');
}
export function stepChips(moves) {
  return moves.map((m, i) => i ? `<span class="chip done">${esc(m)}</span>` : `<button class="chip next" type="button">${esc(m)}</button>`).join('');
}

/* ---------- on-screen move pad (phones have no keyboard) ---------- */
export function movePad(el, onMove) {
  let suffix = '';
  const draw = () => {
    el.innerHTML = `<div class="pad-mod" role="radiogroup" aria-label="${esc(t('studio.pad.title'))}">${[['', 'cw'], ["'", 'ccw'], ['2', 'half']].map(([s, k]) => `<button type="button" role="radio" aria-checked="${s === suffix}" class="${s === suffix ? 'on' : ''}" data-s="${s}">${esc(t('studio.pad.' + k))}</button>`).join('')}</div>
      <div class="pad-faces">${[...['R', 'L', 'U', 'D', 'F', 'B'], ...['M', 'E', 'S']].map(f => `<button type="button" class="chip" data-f="${f}">${f}<small>${esc(suffix)}</small></button>`).join('')}</div>`;
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { suffix = b.dataset.s; draw(); });
    el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => onMove(b.dataset.f + suffix));
  };
  draw();
  return draw;
}
