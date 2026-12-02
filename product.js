import {
  initChrome, el, icon, ICONS, fetchOne, fetchPublished, watchProducts, stateBox, safeUrl, formatDate,
  categoryLabel, skeletonCards, productCard, projectIcon, MSG, BRAND,
} from './common.js';

initChrome('product');

const root = document.getElementById('detail');
const id = new URLSearchParams(location.search).get('id');
let loaded = false;
let busy = false;

function gallery(images, name) {
  const imgs = (images ?? []).map(safeUrl).filter(Boolean);
  if (imgs.length === 0) {
    return el('div', { class: 'gallery' }, el('div', { class: 'gallery-main gallery-ph', 'aria-hidden': 'true' }, icon(ICONS.image)));
  }
  let cur = 0;
  const main = el('img', { src: imgs[0], alt: name, decoding: 'async' });
  const mainBtn = el('button', { class: 'gallery-main', type: 'button', 'aria-label': 'تكبير الصورة' }, main);
  const thumbs = imgs.length > 1 ? el('div', { class: 'thumbs' }) : null;

  // نافذة التكبير: بنفس نظام النوافذ الموحد (.modal)
  const big = el('img', { alt: name });
  const counter = el('span', { class: 'modal-count' });
  const closeBtn = el('button', { class: 'icon-btn', type: 'button', 'aria-label': 'إغلاق' }, icon(ICONS.close));
  const prev = el('button', { class: 'modal-nav modal-prev', type: 'button', 'aria-label': 'الصورة السابقة' }, icon(ICONS.chevron));
  const next = el('button', { class: 'modal-nav modal-next', type: 'button', 'aria-label': 'الصورة التالية' }, icon(ICONS.chevron));
  const dlg = el('dialog', { class: 'modal modal-media', 'aria-label': name },
    el('div', { class: 'modal-head' }, el('strong', { class: 'modal-title' }, name), counter, closeBtn),
    el('div', { class: 'modal-body' }, big, imgs.length > 1 && prev, imgs.length > 1 && next));

  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    main.src = imgs[cur]; big.src = imgs[cur];
    counter.textContent = imgs.length > 1 ? `${cur + 1} / ${imgs.length}` : '';
    thumbs?.querySelectorAll('.thumb').forEach((x, k) => x.setAttribute('aria-current', String(k === cur)));
  }
  closeBtn.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('modal-body')) dlg.close(); });
  // الواجهة RTL: السهم الأيمن = التالي بصريًا لجهة القراءة
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(cur + 1);
    if (e.key === 'ArrowRight') show(cur - 1);
  });
  prev.addEventListener('click', () => show(cur - 1));
  next.addEventListener('click', () => show(cur + 1));
  mainBtn.addEventListener('click', () => { show(cur); dlg.showModal(); });

  thumbs && imgs.forEach((src, i) => {
    thumbs.append(el('button', {
      class: 'thumb', type: 'button', 'aria-label': `صورة ${i + 1}`, 'aria-current': String(i === 0),
      onclick: () => show(i),
    }, el('img', { src, alt: '', loading: 'lazy' })));
  });
  return el('div', { class: 'gallery' }, mainBtn, thumbs, dlg);
}

function render(p) {
  document.title = `${p.name} | ${BRAND.en} — ${BRAND.ar}`;
  const cat = categoryLabel(p.category);
  const date = p.created_at ? formatDate(p.created_at) : null;
  const features = (p.features ?? []).map((f) => String(f).trim()).filter(Boolean);
  const preview = safeUrl(p.preview_url);
  const download = safeUrl(p.download_url);

  const head = el('div', { class: 'd-head' },
    projectIcon(p, 'picon-xl'),
    el('div', { style: 'min-width:0' },
      el('h1', null, p.name),
      p.usage && el('p', { class: 'lead' }, p.usage),
      el('div', { class: 'badges' },
        cat && el('span', { class: 'tag' }, cat),
        p.featured && el('span', { class: 'tag tag-feat' }, icon(ICONS.star), 'مميز'))));

  // لا يظهر الزر إلا إذا وُجد رابط https صالح محفوظ للمشروع
  const actions = (preview || download) && el('div', { class: 'd-actions' },
    preview && el('a', { class: 'btn btn-primary', href: preview, target: '_blank', rel: 'noopener noreferrer' }, icon(ICONS.play), 'تجربة المشروع'),
    download && el('a', { class: download && !preview ? 'btn btn-primary' : 'btn btn-secondary', href: download, target: '_blank', rel: 'noopener noreferrer' }, icon(ICONS.download), 'تنزيل المشروع'));

  const facts = [
    cat && ['التصنيف', cat],
    date && ['تاريخ الإضافة', date],
    ['التجربة', preview ? 'متاحة' : 'غير متاحة'],
    ['التنزيل', download ? 'متاح' : 'غير متاح'],
  ].filter(Boolean);

  const main = el('div', { class: 'd-main' },
    gallery(p.images, p.name, cat),
    p.description?.trim() && el('section', { class: 'panel' }, el('h2', null, 'الوصف'), el('p', { class: 'pre' }, p.description)),
    features.length > 0 && el('section', { class: 'panel' }, el('h2', null, 'المميزات'), el('ul', { class: 'features' }, features.map((f) => el('li', null, f)))),
    p.requirements?.trim() && el('section', { class: 'panel' }, el('h2', null, 'متطلبات التشغيل'), el('p', { class: 'pre' }, p.requirements)));

  const side = el('aside', { class: 'd-side' },
    actions || null,
    el('section', { class: 'panel facts-panel' }, el('h2', null, 'معلومات المشروع'),
      el('dl', { class: 'facts' }, facts.map(([k, v]) => el('div', null, el('dt', null, k), el('dd', null, v))))));

  const related = el('section', { class: 'related', id: 'related', hidden: true },
    el('div', { class: 'section-head' }, el('h2', null, 'مشاريع مشابهة')),
    el('div', { class: 'list', id: 'related-list' }));

  // ترتيب الجوال: الرأس ← الأزرار ← الصور والتفاصيل ← المعلومات
  root.replaceChildren(el('div', { class: 'detail' }, el('div', { class: 'd-top' }, head), main, side), related);
  loadRelated(p);
}

async function loadRelated(p) {
  try {
    const all = await fetchPublished();
    const rel = all.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 3);
    const box = document.getElementById('related');
    if (!box || !rel.length) return;
    document.getElementById('related-list').replaceChildren(...rel.map(productCard));
    box.hidden = false;
  } catch { /* اختياري: لا نُظهر خطأ للمشابهات */ }
}

async function load() {
  if (busy) return;
  busy = true;
  try {
    const p = await fetchOne(id);
    if (!p) {
      loaded = true;
      root.replaceChildren(stateBox(MSG.notFound, 'info', el('a', { class: 'btn btn-secondary btn-sm', href: 'products.html' }, 'تصفّح كل المشاريع')));
      return;
    }
    loaded = true;
    render(p);
  } catch (e) {
    console.warn('[EsaTech] load failed:', e.message);
    if (!loaded) root.replaceChildren(stateBox(MSG.loadError, 'error',
      el('button', { class: 'btn btn-secondary btn-sm', type: 'button', onclick: () => location.reload() }, 'إعادة المحاولة')));
  } finally {
    busy = false;
  }
}

root.replaceChildren(el('div', { class: 'list' }, ...skeletonCards(1)));
load();
watchProducts(load);   // إن أُخفي المشروع أو عُدّل يتحدث العرض تلقائيًا
