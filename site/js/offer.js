/* ============================================================
   عرض اليوم المجاني + الفورم  (ملف مستقل بالكامل)
   ------------------------------------------------------------
   الملف ده بيحقن الـCSS والـHTML بتوعه بنفسه جوه <div id="offer-slot">.
   لما العرض يخلص، اختار واحدة:
     1) حط تاريخ الانتهاء تحت في endDate وهو هيختفي لوحده.
     2) أو غيّر enabled لـ false.
     3) أو امسح الملف ده + السطر <div id="offer-slot"> + سطر السكريبت في index.html.
   مفيش حاجة تانية في الموقع بتعتمد عليه.
   ============================================================ */
(function () {
  'use strict';

  var OFFER = {
    enabled: true,
    endDate: '',                 // آخر يوم للعرض بالشكل YYYY-MM-DD (مثال: '2026-12-31'). فاضي = من غير تاريخ انتهاء
    whatsapp: '201102217444',
    title: 'دعوة مجانية ليوم كامل',
    text: 'هات صاحبك وابدأوا رحلتكم مع بعض. سيب بياناتك وهنكلمك، أو اسأل عن التفاصيل في الاستقبال.',
    times: ['صباحاً', 'ظهراً', 'مساءً']
  };

  var slot = document.getElementById('offer-slot');
  if (!slot || !OFFER.enabled) return;

  // انتهاء العرض
  if (OFFER.endDate) {
    var end = new Date(OFFER.endDate + 'T23:59:59');
    if (!isNaN(end) && new Date() > end) { slot.remove(); return; }
  }

  /* ---------- CSS ---------- */
  var css = '' +
  '.free{position:relative;padding:44px 18px 46px;background:var(--y);color:var(--ink);text-align:center;overflow:hidden}' +
  '.free::before,.free::after{content:"";position:absolute;left:0;right:0;height:16px;background:repeating-linear-gradient(135deg,var(--bk) 0 16px,var(--y) 16px 32px);background-size:45px 100%;animation:hazard 1.2s linear infinite}' +
  '.free::before{top:0}.free::after{bottom:0}' +
  '@keyframes hazard{to{background-position:45px 0}}' +
  '.free-in{position:relative;max-width:560px;margin:0 auto}' +
  '.badge{display:inline-flex;align-items:center;gap:6px;padding:4px 14px;border-radius:999px;background:var(--bk);color:var(--y);font-weight:800;font-size:14px}' +
  '.badge svg{width:16px;height:16px;fill:var(--y);stroke:none}' +
  '.free h2{margin:12px 0 6px;font-size:clamp(28px,8vw,36px);font-weight:800;line-height:1.25}' +
  '.free p.lead{margin:0 auto 20px;max-width:40ch;font-weight:700;font-size:17px}' +
  '.ofm{display:grid;gap:12px;text-align:start;background:#fff;border:4px solid var(--bk);border-radius:26px;padding:20px 18px;box-shadow:8px 8px 0 var(--bk)}' +
  '.ofm label{display:flex;flex-direction:column;gap:6px;font-weight:800;font-size:15px}' +
  '.ofm input,.ofm select{font:inherit;font-weight:700;font-size:17px;min-height:52px;padding:10px 14px;border-radius:14px;border:2px solid #cfcfcf;background:#fafafa;color:var(--ink);width:100%}' +
  '.ofm input:focus,.ofm select:focus{outline:3px solid var(--y);border-color:var(--bk);background:#fff}' +
  '.ofm .row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}' +
  '.ofm .err{min-height:20px;margin:0;font-size:14px;font-weight:800;color:#c0152b;text-align:start}' +
  '.ofm input[aria-invalid="true"]{border-color:#c0152b;background:#fff4f5}' +
  '.ofm .go{min-height:58px;border-radius:16px;background:var(--bk);color:var(--y);font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:10px;position:relative;overflow:hidden;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}' +
  '.ofm .go:active{transform:scale(.97)}' +
  '.ofm .go svg{width:24px;height:24px}' +
  '.ofm .note{margin:0;font-size:13px;font-weight:600;color:#555;text-align:center}' +
  '@media (min-width:700px){.free{padding:56px 40px 60px}.free p.lead{font-size:19px}.free h2{font-size:44px}.ofm{padding:26px 26px}}' +
  '@media (max-width:420px){.ofm .row{grid-template-columns:minmax(0,1fr)}}' +
  '@media (prefers-reduced-motion:reduce){.free::before,.free::after{animation:none}}';

  var st = document.createElement('style');
  st.id = 'offer-css';
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- HTML ---------- */
  function opt(v) { return '<option value="' + v + '">' + v + '</option>'; }
  var classes = (window.NILE_DATA && window.NILE_DATA.classes || []).map(function (c) { return c.name; });
  var classOpts = ['مش متأكد، عايز أجرب'].concat(classes).map(opt).join('');
  var timeOpts = OFFER.times.map(opt).join('');

  slot.innerHTML =
    '<section class="free reveal" id="offer" aria-labelledby="offerTitle"><div class="free-in">' +
      '<span class="badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg> عرض</span>' +
      '<h2 id="offerTitle"></h2>' +
      '<p class="lead"></p>' +
      '<form class="ofm" id="offerForm" novalidate>' +
        '<label>الاسم<input name="name" type="text" autocomplete="name" required placeholder="اسمك"></label>' +
        '<label>رقم الموبايل<input name="phone" type="tel" inputmode="tel" dir="ltr" style="text-align:right" autocomplete="tel" required placeholder="01xxxxxxxxx"></label>' +
        '<div class="row">' +
          '<label>الكلاس<select name="cls">' + classOpts + '</select></label>' +
          '<label>الوقت المناسب<select name="time">' + timeOpts + '</select></label>' +
        '</div>' +
        '<p class="err" id="offerErr" role="alert"></p>' +
        '<button class="go" type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8z"/></svg>احجز دعوتك على واتساب</button>' +
        '<p class="note">هيفتح واتساب برسالة جاهزة ببياناتك. مفيش بيانات بتتخزن على الموقع.</p>' +
      '</form>' +
    '</div></section>';

  // النصوص بـ textContent عشان الأمان
  slot.querySelector('#offerTitle').textContent = OFFER.title;
  slot.querySelector('.lead').textContent = OFFER.text;

  /* ---------- ظهور مع السكرول ---------- */
  var sec = slot.querySelector('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    io.observe(sec);
  } else { sec.classList.add('in'); }

  /* ---------- الفورم ---------- */
  var form = slot.querySelector('#offerForm');
  var err = slot.querySelector('#offerErr');

  function normPhone(v) {
    // أرقام عربية/هندية -> إنجليزي، وشيل المسافات والرموز
    v = String(v).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
                 .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; })
                 .replace(/[^\d+]/g, '');
    if (v.indexOf('+20') === 0) v = '0' + v.slice(3);
    else if (v.indexOf('0020') === 0) v = '0' + v.slice(4);
    else if (/^20\d{10}$/.test(v)) v = '0' + v.slice(2);
    return v;
  }
  function setInvalid(input, bad) { input.setAttribute('aria-invalid', bad ? 'true' : 'false'); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim().replace(/\s+/g, ' ');
    var phone = normPhone(form.elements.phone.value);
    var okName = name.length >= 2;
    var okPhone = /^01[0125]\d{8}$/.test(phone);
    setInvalid(form.elements.name, !okName);
    setInvalid(form.elements.phone, !okPhone);
    if (!okName) { err.textContent = 'اكتب اسمك من فضلك'; form.elements.name.focus(); return; }
    if (!okPhone) { err.textContent = 'اكتب رقم موبايل مصري صحيح (11 رقم بيبدأ بـ 01)'; form.elements.phone.focus(); return; }
    err.textContent = '';

    var msg = 'أهلاً نايل جيم، عايز أحجز دعوة اليوم المجاني.\n' +
              'الاسم: ' + name + '\n' +
              'الموبايل: ' + phone + '\n' +
              'الكلاس: ' + form.elements.cls.value + '\n' +
              'الوقت المناسب: ' + form.elements.time.value;
    var url = 'https://wa.me/' + OFFER.whatsapp + '?text=' + encodeURIComponent(msg);
    var w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;   // لو المتصفح منع النافذة
  });
  ['name', 'phone'].forEach(function (n) {
    form.elements[n].addEventListener('input', function () { setInvalid(this, false); err.textContent = ''; });
  });
})();
