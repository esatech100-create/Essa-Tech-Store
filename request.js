// صفحة طلب إنشاء موقع/تطبيق: لا تخزين ولا قاعدة بيانات؛ تُجهَّز رسالة تُرسل عبر واتساب أو البريد الحاليين.
import { initChrome, icon, ICONS, CONTACT, S, enhanceSelect } from './common.js';

initChrome('request');

const I = {
  app: ICONS.app, globe: ICONS.globe,
  phone: S('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  spark: S('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'),
  grow: S('<path d="M4 19h16M7 16v-4M12 16V8M17 16V5"/>'),
};
document.querySelectorAll('.svc-ico').forEach((n) => n.append(icon(I[n.dataset.i])));

const $ = (id) => document.getElementById(id);
enhanceSelect($('r-type'), 'نوع الطلب');
function build() {
  const desc = $('r-desc').value.trim();
  if (desc.length < 10) { const e = $('r-err'); e.textContent = 'اكتب وصفًا مختصرًا للفكرة أو الاحتياج (10 أحرف على الأقل).'; e.hidden = false; $('r-desc').focus(); return null; }
  $('r-err').hidden = true;
  const name = $('r-name').value.trim();
  return `مرحبًا EsaTech،\nنوع الطلب: ${$('r-type').value}\n${name ? `الاسم: ${name}\n` : ''}التفاصيل:\n${desc}`;
}
$('r-wa').addEventListener('click', () => {
  const msg = build(); if (!msg) return;
  window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
});
$('r-mail').addEventListener('click', () => {
  const msg = build(); if (!msg) return;
  location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('طلب: ' + $('r-type').value)}&body=${encodeURIComponent(msg)}`;
});
