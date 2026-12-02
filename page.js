// صفحات ثابتة: عن المتجر، السياسات، التواصل
import { initChrome, el, icon, ICONS, CONTACT } from './common.js';

const path = location.pathname.split('/').pop().replace('.html', '') || 'index';
initChrome(path);

const grid = document.getElementById('contact-grid');
if (grid) {
  const row = (ico, title, value, href, external) =>
    el('a', { class: 'contact-row', href, target: external ? '_blank' : null, rel: external ? 'noopener noreferrer' : null },
      el('span', { class: 'contact-ico' }, icon(ico)),
      el('span', null, el('h2', null, title), value && el('span', { class: 'contact-val' }, value)),
      el('span', { class: 'go', 'aria-hidden': 'true' }, icon(ICONS.chevron)));

  grid.append(
    row(ICONS.whatsapp, 'واتساب', CONTACT.whatsappDisplay, CONTACT.whatsapp, true),
    row(ICONS.mail, 'البريد الإلكتروني', CONTACT.email, `mailto:${CONTACT.email}`, false),
    row(ICONS.facebook, 'فيسبوك', 'الصفحة الرسمية', CONTACT.facebook, true),
  );
}
