// يُحمَّل في <head> قبل الرسم لمنع وميض الوضع الخاطئ.
// الوضع النهاري هو الافتراضي دائمًا؛ الليلي اختياري ويُحفظ بعد اختيار الزائر له.
(function () {
  var t = 'light';
  try { if (localStorage.getItem('esatech-theme') === 'dark') t = 'dark'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', t);
})();
