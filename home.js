import {
  initChrome, el, icon, ICONS, CAT_ICONS, CATEGORIES, fetchPublished, watchProducts,
  productCard, featuredCard, skeletonCards, stateBox, MSG,
} from './common.js';

initChrome('index');

const featuredSection = document.getElementById('featured-section');
const featuredRail = document.getElementById('featured-rail');
const latestGrid = document.getElementById('latest-grid');
const catSections = document.getElementById('cat-sections');
const quickCats = document.getElementById('quick-cats');
const latestSection = document.getElementById('latest-section');
let loaded = false;
let busy = false;

function renderQuickCats(products) {
  const counts = {};
  products.forEach((p) => { counts[p.category] = (counts[p.category] ?? 0) + 1; });
  quickCats.replaceChildren(
    ...Object.entries(CATEGORIES)
      .filter(([k]) => counts[k])
      .map(([k, label]) =>
        el('a', { class: 'qcat', href: `products.html?cat=${k}` },
          icon(CAT_ICONS[k]), label, el('span', { class: 'n' }, counts[k]))));
}

function renderCategorySections(products) {
  const blocks = Object.entries(CATEGORIES).map(([key, label]) => {
    const items = products.filter((p) => p.category === key);
    if (!items.length) return null;
    return el('section', { class: 'section' },
      el('div', { class: 'section-head' },
        el('h2', null, label, el('span', { class: 'count' }, items.length)),
        items.length > 4 && el('a', { class: 'more-link', href: `products.html?cat=${key}` }, 'عرض الكل')),
      el('div', { class: 'list' }, items.slice(0, 4).map(productCard)));
  }).filter(Boolean);
  catSections.replaceChildren(...blocks);
}

function render(products) {
  if (products.length === 0) {
    featuredSection.hidden = true;
    quickCats.replaceChildren();
    catSections.replaceChildren();
    latestGrid.replaceChildren(stateBox(MSG.empty));
    return;
  }
  renderQuickCats(products);
  // المشاريع المميزة: لا يظهر القسم إلا إذا وُجد مشروع مميز فعلًا
  const featured = products.filter((p) => p.featured).slice(0, 12);
  featuredSection.hidden = featured.length === 0;
  featuredRail.replaceChildren(...featured.map(featuredCard));
  latestGrid.replaceChildren(...products.slice(0, 6).map(productCard));
  // أقسام التصنيفات تظهر حين يتجاوز العدد ما تعرضه قائمة «الأحدث» (وإلا تتكرر القائمة نفسها)
  const kinds = new Set(products.map((p) => p.category));
  if (kinds.size > 1 && products.length > 6) renderCategorySections(products); else catSections.replaceChildren();
}

async function load() {
  if (busy) return;
  busy = true;
  try {
    render(await fetchPublished());
    loaded = true;
  } catch (e) {
    console.warn('[EsaTech] load failed:', e.message);
    // إن فشل تحديث لاحق نُبقي البيانات المعروضة كما هي
    if (!loaded) {
      featuredSection.hidden = true;
      latestGrid.replaceChildren(stateBox(MSG.loadError, 'error',
        el('button', { class: 'btn btn-secondary btn-sm', type: 'button', onclick: () => { latestGrid.replaceChildren(...skeletonCards(3)); load(); } }, 'إعادة المحاولة')));
    }
  } finally {
    busy = false;
  }
}

latestGrid.replaceChildren(...skeletonCards(3));
load();
watchProducts(load);
