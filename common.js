// ============================================================
// EsaTech | عيسى تك — دوال ومكوّنات مشتركة للمتجر
// طبقة البيانات (rest / fetchPublished / fetchOne / watchProducts)
// محفوظة بمنطقها الأصلي دون تغيير؛ الواجهة فقط أُعيد بناؤها.
// ============================================================
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

export const BRAND = { en: 'EsaTech', ar: 'عيسى تك' };

export const CATEGORIES = {
  websites: 'مواقع الويب',
  games: 'ألعاب',
  'web-apps': 'تطبيقات ويب',
  other: 'مشاريع أخرى',
};

export const CONTACT = {
  facebook: 'https://www.facebook.com/share/1E4tbVtGok/',
  whatsapp: 'https://wa.me/201030996952',
  whatsappDisplay: '+20 103 099 6952',
  email: 'esatech100@gmail.com',
};

export const MSG = {
  empty: 'لا توجد مشاريع منشورة حاليًا، تابعنا قريبًا.',
  noResults: 'لم نعثر على مشاريع مطابقة، جرّب كلمات أخرى أو غيّر التصنيف.',
  loadError: 'تعذّر تحميل المشاريع. تحقق من اتصالك وحاول مجددًا.',
  notFound: 'هذا المشروع غير متاح.',
};

const SUPABASE_ESM = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

// ---------- أدوات DOM آمنة (لا innerHTML مع بيانات قادمة من القاعدة) ----------
export function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    node.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return node;
}

// ---------- الأيقونات (SVG ثابتة من ملفنا فقط، ليست من القاعدة) ----------
export const S = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ${extra}>${d}</svg>`;

export const ICONS = {
  sun: S('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'),
  moon: S('<path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.7 6.7 0 0 0 9.7 9.7z"/>'),
  menu: S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: S('<path d="M6 6l12 12M18 6 6 18"/>'),
  search: S('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
  mail: S('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/>'),
  whatsapp: S('<path d="M3.5 20.5l1.4-4.3A8.4 8.4 0 1 1 8 19.3z"/><path d="M9.2 8.8c.2 2.3 2.4 4.5 4.8 4.8l1.2-1.2-1.9-1-.8.7a4.6 4.6 0 0 1-2-2l.7-.8-1-1.9z"/>'),
  facebook: S('<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.6c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8.4v3H11V21z" fill="currentColor" stroke="none"/>'),
  external: S('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', 'width="16" height="16"'),
  download: S('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>'),
  play: S('<path d="M8 5.5v13l10.5-6.5z"/>'),
  chevronDown: S('<path d="m6 9 6 6 6-6"/>', 'width="18" height="18"'),
  check: S('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 'width="18" height="18"'),
  chevron: S('<path d="m15 6-6 6 6 6"/>', 'width="18" height="18"'),
  star: S('<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>', 'width="14" height="14"'),
  globe: S('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/>'),
  gamepad: S('<rect x="3" y="7.5" width="18" height="10" rx="5"/><path d="M8 10.5v4M6 12.5h4M15.5 11.5h.01M17.5 13.5h.01"/>'),
  app: S('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
  box: S('<path d="M12 3 4 7.2v9.6L12 21l8-4.2V7.2z"/><path d="m4 7.2 8 4.3 8-4.3M12 11.5V21"/>'),
  filter: S('<path d="M4 6h16M7 12h10M10 18h4"/>'),
  image: S('<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m4 17 5-4.5 3.5 3L15 13.5l5 4.5"/>'),
};
export const CAT_ICONS = { websites: ICONS.globe, games: ICONS.gamepad, 'web-apps': ICONS.app, other: ICONS.box };

export function icon(svg) {
  const t = document.createElement('template');
  t.innerHTML = svg.trim();
  return t.content.firstChild;
}

export function safeUrl(u) {
  if (typeof u !== 'string') return null;
  try {
    const x = new URL(u);
    return x.protocol === 'https:' ? x.href : null;
  } catch { return null; }
}

// تطبيع عربي للبحث: إزالة التشكيل وتوحيد الألف والياء والتاء المربوطة (كما في النسخة السابقة)
export function norm(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

export function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return null;
  return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
}

// ---------- الوضع النهاري/الليلي ----------
function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}
function applyTheme(t, btn) {
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem('esatech-theme', t); } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0f1117' : '#f6f4ef');
  if (btn) {
    btn.replaceChildren(icon(t === 'dark' ? ICONS.sun : ICONS.moon));
    btn.setAttribute('aria-pressed', String(t === 'dark'));
    btn.setAttribute('aria-label', t === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي');
  }
}

// ---------- شعار ----------
export function logoMark() {
  return icon('<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="9" class="lm-bg"/><path class="lm-bar" d="M9.5 9h13M9.5 16h9M9.5 23h13" stroke-width="3" stroke-linecap="round" fill="none"/><circle class="lm-dot" cx="23.5" cy="16" r="2.2"/></svg>');
}

// ---------- أزرار التواصل (صغيرة وموحدة) ----------
export function contactButtons(extraClass = '') {
  const b = (ico, label, href, external) =>
    el('a', {
      class: 'cbtn', href, 'aria-label': label, title: label,
      target: external ? '_blank' : null, rel: external ? 'noopener noreferrer' : null,
    }, icon(ico), el('span', { class: 'cbtn-label' }, label));
  return el('div', { class: `cbtns ${extraClass}`.trim() },
    b(ICONS.whatsapp, 'واتساب', CONTACT.whatsapp, true),
    b(ICONS.facebook, 'فيسبوك', CONTACT.facebook, true),
    b(ICONS.mail, 'البريد', `mailto:${CONTACT.email}`, false));
}

// ---------- الهيكل المشترك: الرأس والتذييل ----------
const NAV = [
  ['index', 'index.html', 'الرئيسية'],
  ['products', 'products.html', 'المشاريع'],
  ['request', 'request.html', 'طلب موقع'],
  ['about', 'about.html', 'عن المتجر'],
  ['policies', 'policies.html', 'السياسات'],
  ['contact', 'contact.html', 'تواصل معنا'],
];

export function initChrome(active) {
  const themeBtn = el('button', { class: 'icon-btn', type: 'button' });
  themeBtn.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', themeBtn));
  applyTheme(currentTheme(), themeBtn);

  const nav = el('nav', { class: 'nav', id: 'main-nav', 'aria-label': 'التنقل الرئيسي' },
    NAV.map(([key, href, label]) =>
      el('a', { href, class: 'nav-link', 'aria-current': key === active || (active === 'product' && key === 'products') ? 'page' : null }, label)));

  const menuBtn = el('button', {
    class: 'icon-btn menu-btn', type: 'button',
    'aria-controls': 'main-nav', 'aria-expanded': 'false', 'aria-label': 'القائمة',
  }, icon(ICONS.menu));
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.replaceChildren(icon(open ? ICONS.close : ICONS.menu));
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    const path = e.composedPath();
    if (nav.classList.contains('open') && !path.includes(nav) && !path.includes(menuBtn)) setMenu(false);
  });

  const brand = el('a', { class: 'brand', href: 'index.html', 'aria-label': `${BRAND.en} — ${BRAND.ar}` },
    logoMark(),
    el('span', { class: 'brand-text' },
      el('span', { class: 'brand-en' }, 'Esa', el('b', null, 'Tech')),
      el('span', { class: 'brand-ar' }, BRAND.ar)));

  const searchBtn = el('a', { class: 'icon-btn', href: 'products.html#search', 'aria-label': 'بحث' }, icon(ICONS.search));

  const header = el('header', { class: 'site-header' },
    el('div', { class: 'container header-inner' },
      brand, nav,
      el('div', { class: 'header-actions' }, searchBtn, themeBtn, menuBtn)));
  document.getElementById('site-header')?.replaceWith(header);

  const footer = el('footer', { class: 'site-footer' },
    el('div', { class: 'container footer-inner' },
      el('div', { class: 'footer-brand' },
        el('a', { class: 'brand', href: 'index.html' }, logoMark(),
          el('span', { class: 'brand-text' }, el('span', { class: 'brand-en' }, 'Esa', el('b', null, 'Tech')), el('span', { class: 'brand-ar' }, BRAND.ar))),
        el('p', { class: 'muted' }, 'حلول رقمية وإبداع بلا حدود')),
      el('nav', { class: 'footer-nav', 'aria-label': 'روابط التذييل' },
        NAV.map(([, href, label]) => el('a', { href }, label))),
      contactButtons('footer-contact')),
    el('div', { class: 'container footer-base' }, `© ${new Date().getFullYear()} ${BRAND.en} — ${BRAND.ar}`));
  document.getElementById('site-footer')?.replaceWith(footer);
}

// ---------- البيانات (منطق أصلي دون تغيير) ----------
export function isConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && safeUrl(SUPABASE_URL));
}

async function rest(query, table = 'products') {
  if (!isConfigured()) throw new Error('not-configured');
  const res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${table}?${query}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error('http-' + res.status);
  return res.json();
}

// المنتجات المنشورة فقط (RLS يفرض ذلك على الخادم أيضًا)
export function fetchPublished() {
  return rest('select=*&published=eq.true&order=created_at.desc');
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export async function fetchOne(id) {
  if (!UUID.test(id || '')) return null;
  const rows = await rest(`select=*&id=eq.${id}&published=eq.true&limit=1`);
  return rows[0] ?? null;
}

// المزامنة (ثلاث طبقات، أي واحدة تكفي لوصول التغيير):
//  1) Realtime: تحديث فوري عند الإضافة/التعديل/النشر.
//  2) catalog_meta: صف واحد يتغير وقته عند أي تغيير (بما فيه الإخفاء والحذف)
//     نفحصه كل 30 ثانية وعند عودة التبويب.
//  3) إن تعذّر تحميل مكتبة Realtime يبقى فحص catalog_meta يعمل وحده.
export function watchProducts(onChange) {
  let timer;
  let last = null;
  const trigger = () => { clearTimeout(timer); timer = setTimeout(onChange, 400); };

  async function check() {
    try {
      const rows = await rest('select=updated_at&id=eq.1', 'catalog_meta');
      const v = rows[0]?.updated_at ?? null;
      if (last !== null && v !== last) trigger();
      last = v;
    } catch { /* نحاول في الدورة التالية */ }
  }

  if (!isConfigured()) return;
  check();
  setInterval(() => { if (!document.hidden) check(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });

  import(SUPABASE_ESM).then(({ createClient }) => {
    const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    sb.channel('store-products')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, trigger)
      .subscribe();
  }).catch((e) => console.warn('[EsaTech] Realtime غير متاح، يعمل الفحص الدوري فقط:', e));
}

// ---------- مكوّنات العرض ----------
export function categoryLabel(key) { return CATEGORIES[key] ?? null; }

const CAT_HUE = { websites: 'c-web', games: 'c-game', 'web-apps': 'c-app', other: 'c-other' };

// مربع الأيقونة: أول صورة للمشروع، وإلا حرف أول الاسم بلون التصنيف
export function projectIcon(p, size = '') {
  const src = safeUrl(p.images?.[0]);
  const box = el('span', { class: `picon ${CAT_HUE[p.category] ?? 'c-other'} ${size}`.trim() });
  if (src) {
    const img = el('img', { src, alt: '', loading: 'lazy', decoding: 'async' });
    img.addEventListener('error', () => { img.remove(); box.append(initial(p)); });
    box.append(img);
  } else {
    box.append(initial(p));
  }
  return box;
}
function initial(p) {
  return el('span', { class: 'picon-letter', 'aria-hidden': 'true' }, [...String(p.name ?? '').trim()][0] ?? '•');
}

function capabilities(p) {
  const hasPreview = !!safeUrl(p.preview_url);
  const hasDownload = !!safeUrl(p.download_url);
  if (!hasPreview && !hasDownload) return null;
  return el('span', { class: 'pcard-caps' },
    hasPreview && el('span', { class: 'cap', title: 'تجربة متاحة' }, icon(ICONS.play), 'تجربة'),
    hasDownload && el('span', { class: 'cap', title: 'تنزيل متاح' }, icon(ICONS.download), 'تنزيل'));
}

// بطاقة مشروع صغيرة (أفقية) — الشكل الأساسي في كل القوائم
export function productCard(p) {
  const cat = categoryLabel(p.category);
  return el('a', { class: 'pcard', href: `product.html?id=${encodeURIComponent(p.id)}` },
    projectIcon(p),
    el('span', { class: 'pcard-main' },
      el('span', { class: 'pcard-title' }, p.name),
      el('span', { class: 'pcard-usage' }, p.usage),
      el('span', { class: 'pcard-meta' },
        cat && el('span', { class: 'tag' }, cat),
        p.featured && el('span', { class: 'tag tag-feat' }, icon(ICONS.star), 'مميز'),
        capabilities(p))),
    el('span', { class: 'pcard-go', 'aria-hidden': 'true' }, icon(ICONS.chevron)));
}

// بطاقة مميزة (عمودية صغيرة) لشريط المشاريع المميزة
export function featuredCard(p) {
  const cat = categoryLabel(p.category);
  return el('a', { class: 'fcard', href: `product.html?id=${encodeURIComponent(p.id)}` },
    projectIcon(p, 'picon-lg'),
    el('span', { class: 'fcard-title' }, p.name),
    el('span', { class: 'fcard-sub' }, cat ?? p.usage));
}

export function skeletonCards(n = 6) {
  return Array.from({ length: n }, () =>
    el('div', { class: 'pcard skeleton', 'aria-hidden': 'true' },
      el('span', { class: 'picon' }),
      el('span', { class: 'pcard-main' }, el('i'), el('i'), el('i'))));
}

export function stateBox(text, kind = 'info', action) {
  return el('div', { class: `state state-${kind}`, role: kind === 'error' ? 'alert' : 'status' },
    el('p', null, text), action || null);
}

// ---------- قائمة منسدلة مخصصة (بديل نافذة النظام الأصلية للـ select) ----------
// يبقى <select> الأصلي مخفيًا مصدرًا للقيمة والحدث، فلا يتغير منطق الصفحات.
export function enhanceSelect(sel, title = '') {
  const label = title || sel.getAttribute('aria-label') || '';
  sel.classList.add('select-native');
  sel.tabIndex = -1;
  sel.setAttribute('aria-hidden', 'true');

  const val = el('span', { class: 'sel-val' });
  const trigger = el('button', { class: 'sel-trigger', type: 'button', 'aria-haspopup': 'listbox', 'aria-label': label }, val, icon(ICONS.chevronDown));
  const sync = () => { val.textContent = sel.options[sel.selectedIndex]?.textContent ?? ''; };
  sync();
  sel.addEventListener('change', sync);
  sel.after(trigger);

  const list = el('div', { class: 'sel-list', role: 'listbox', 'aria-label': label });
  const closeBtn = el('button', { class: 'icon-btn', type: 'button', 'aria-label': 'إغلاق' }, icon(ICONS.close));
  const dlg = el('dialog', { class: 'modal modal-sheet', 'aria-label': label || 'اختيار' },
    el('div', { class: 'modal-head' }, el('strong', { class: 'modal-title' }, label), closeBtn),
    list);
  trigger.after(dlg);

  const opts = () => [...list.querySelectorAll('.sel-opt')];
  function build() {
    list.replaceChildren(...[...sel.options].map((o) =>
      el('button', {
        class: 'sel-opt', type: 'button', role: 'option', 'aria-selected': String(o.value === sel.value), 'data-v': o.value,
      }, el('span', null, o.textContent), o.value === sel.value && icon(ICONS.check))));
  }
  closeBtn.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.sel-opt');
    if (!b) return;
    if (sel.value !== b.dataset.v) { sel.value = b.dataset.v; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    dlg.close();
    trigger.focus();
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const all = opts(); const i = all.indexOf(document.activeElement);
    all[(i + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length]?.focus();
  });
  trigger.addEventListener('click', () => {
    build();
    dlg.showModal();
    (opts().find((o) => o.getAttribute('aria-selected') === 'true') ?? opts()[0])?.focus();
  });
  return trigger;
}
