# EsaTech | عيسى تك — النسخة الجديدة من المتجر

موقع ثابت (HTML + CSS + ES Modules) بلا خطوة بناء، متوافق مع GitHub Pages كما هو.

## التشغيل محليًا
    python3 -m http.server 8000   # ثم افتح http://localhost:8000

## النشر (يُراجع أولًا ثم يُستبدل)
1. أنشئ مستودعًا/فرعًا تجريبيًا (مثل esatech-new) وارفع محتويات هذا المجلد، وفعّل GitHub Pages، وراجع النتيجة.
2. عند الرضا، انسخ الملفات إلى مستودع esatech (استبدل الملفات فقط؛ لا تحذف .nojekyll).
3. للرجوع للنسخة القديمة: git revert أو أعد رفع الأرشيف الأصلي.

## ما لم يتغير
- config.js مطابق حرفيًا للأصل (عنوان Supabase والمفتاح العام).
- جدولا products وcatalog_meta، نفس الأعمدة، نفس المزامنة (Realtime + فحص دوري).
- روابط التواصل: واتساب، فيسبوك، البريد. لوحة الإدارة لم تُلمس.

## الملفات
index/products/product/request/about/contact/policies/404 .html، theme.css (نظام التصميم)،
common.js (البيانات والمكونات المشتركة)، home.js, products.js, product.js, page.js, request.js.
