import {
  initChrome, el, icon, ICONS, CAT_ICONS, fetchPublished, watchProducts, productCard, skeletonCards,
  stateBox, norm, CATEGORIES, CONTACT, MSG, safeUrl, enhanceSelect,
} from './common.js';

initChrome('products');

const grid = document.getElementById('grid');
const chipsBox = document.getElementById('chips');
const search = document.getElementById('search');
const clearQ = document.getElementById('clear-q');
const countEl = document.getElementById('result-count');
const sortEl = document.getElementById('sort');
const flagsBox = document.getElementById('flags');
const resetBtn = document.getElementById('reset');

const params = new URLSearchParams(location.search);
const state = {
  all: [],
  loaded: false,
  q: params.get('q') ?? '',
  cat: Object.hasOwn(CATEGORIES, params.get('cat')) ? params.get('cat') : 'all',
  preview: params.get('preview') === '1',
  download: params.get('download') === '1',
  sort: ['new', 'old', 'name'].includes(params.get('sort')) ? params.get('sort') : 'new',
};
search.value = state.q;
sortEl.value = state.sort;
enhanceSelect(sortEl, 'الترتيب');
if (location.hash === '#search') search.focus();

const isDirty = () => state.q || state.cat !== 'all' || state.preview || state.download;

function counts() {
  const c = { all: state.all.length };
  state.all.forEach((p) => { c[p.category] = (c[p.category] ?? 0) + 1; });
  return c;
}

function buildChips() {
  const c = counts();
  const items = [['all', 'الكل'], ...Object.entries(CATEGORIES).filter(([k]) => !state.loaded || c[k])];
  chipsBox.replaceChildren(
    ...items.map(([key, label]) =>
      el('button', {
        class: 'chip', type: 'button', 'aria-pressed': String(state.cat === key),
        onclick: () => { state.cat = key; update(); },
      }, key !== 'all' && icon(CAT_ICONS[key]), label, state.loaded && c[key] != null && el('span', { class: 'n' }, c[key]))),
    // خدمة: طلب إنشاء موقع (ليست تصنيف منتجات) — تفتح واتساب مباشرة
    el('a', { class: 'chip chip-action', href: 'request.html' }, 'طلب إنشاء موقع'),
  );
  flagsBox.replaceChildren(
    el('button', { class: 'chip toggle-chip', type: 'button', 'aria-pressed': String(state.preview), onclick: () => { state.preview = !state.preview; update(); } }, 'قابل للتجربة'),
    el('button', { class: 'chip toggle-chip', type: 'button', 'aria-pressed': String(state.download), onclick: () => { state.download = !state.download; update(); } }, 'قابل للتنزيل'),
  );
}

function syncUrl() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.cat !== 'all') p.set('cat', state.cat);
  if (state.preview) p.set('preview', '1');
  if (state.download) p.set('download', '1');
  if (state.sort !== 'new') p.set('sort', state.sort);
  const qs = p.toString();
  history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
}

function filtered() {
  const q = norm(state.q);
  const list = state.all.filter((p) => {
    if (state.cat !== 'all' && p.category !== state.cat) return false;
    if (state.preview && !safeUrl(p.preview_url)) return false;
    if (state.download && !safeUrl(p.download_url)) return false;
    if (!q) return true;
    const hay = norm([p.name, p.usage, p.description, CATEGORIES[p.category], ...(p.features ?? [])].filter(Boolean).join(' '));
    return q.split(/\s+/).every((w) => hay.includes(w));
  });
  if (state.sort === 'old') list.reverse();            // الأصل مرتب من الأحدث إلى الأقدم
  if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  return list;
}

function render() {
  clearQ.hidden = !state.q;
  resetBtn.hidden = !isDirty();
  if (!state.loaded) return;
  if (state.all.length === 0) { countEl.textContent = ''; grid.replaceChildren(stateBox(MSG.empty)); return; }
  const list = filtered();
  countEl.textContent = list.length === state.all.length ? `${list.length} مشروع` : `${list.length} من ${state.all.length} مشروع`;
  grid.replaceChildren(...(list.length
    ? list.map(productCard)
    : [stateBox(MSG.noResults, 'info', el('button', { class: 'btn btn-secondary btn-sm', type: 'button', onclick: reset }, 'إزالة الفلاتر'))]));
}

function update() { syncUrl(); buildChips(); render(); }
function reset() {
  state.q = ''; state.cat = 'all'; state.preview = false; state.download = false;
  search.value = '';
  update();
}

let busy = false;
async function load() {
  if (busy) return;
  busy = true;
  try {
    state.all = await fetchPublished();   // مرتبة من الأحدث إلى الأقدم
    state.loaded = true;
    buildChips();
    render();
  } catch (e) {
    console.warn('[EsaTech] load failed:', e.message);
    if (!state.loaded) grid.replaceChildren(stateBox(MSG.loadError, 'error',
      el('button', { class: 'btn btn-secondary btn-sm', type: 'button', onclick: () => { grid.replaceChildren(...skeletonCards(6)); load(); } }, 'إعادة المحاولة')));
  } finally {
    busy = false;
  }
}

let t;
search.addEventListener('input', () => {
  clearTimeout(t);
  clearQ.hidden = !search.value;
  t = setTimeout(() => { state.q = search.value; syncUrl(); render(); }, 150);
});
clearQ.addEventListener('click', () => { search.value = ''; state.q = ''; update(); search.focus(); });
sortEl.addEventListener('change', () => { state.sort = sortEl.value; update(); });
resetBtn.addEventListener('click', reset);

buildChips();
render();
grid.replaceChildren(...skeletonCards(6));
load();
watchProducts(load);
