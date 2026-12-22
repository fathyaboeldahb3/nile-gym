/* ============================================================
   تسجيل عضو جديد (استمارة العضوية)  - ملف مستقل
   - بيحقن الـCSS والـHTML بنفسه جوه <div id="register-slot">
   - تاريخ الانتهاء بيتحسب تلقائي من تاريخ البداية + مدة الباقة
   - بعد الإرسال بيفتح واتساب برسالة جاهزة، ومفيش حاجة بتتخزن
   - الشروط والأحكام في TERMS تحت، عدّلها من هنا
   - لو عاوز تشيله: امسح الملف + <div id="register-slot"> + سطر السكريبت
   ============================================================ */
(function () {
  'use strict';

  var REG = { whatsapp: '201102217444', title: 'سجّل عضويتك', text: 'املا الاستمارة وابعتها على واتساب، وهنكمل معاك في الاستقبال.' };

  var TERMS = [
    'لا يسمح بالكلام الغير لائق والصراخ والضحك بصوت مرتفع داخل الصالة الرياضية.',
    'يحق للإدارة إيقاف أو فسخ عقد أي عضو ذي صوت مرتفع أو عدواني أو مصدر إزعاج بالنسبة للأعضاء الآخرين أو كان يتعامل بطريقة غير لائقة، وفي حالة إنهاء العضوية فليس للعضو الحق في طلب استرجاع أي مبالغ مدفوعة.',
    'يمنع التدخين منعًا باتًا داخل مرافق الصالة الرياضية.',
    'يجب أن تستخدم الأجهزة الرياضية حسب تعليمات المدربين.',
    'يجب الاستعانة بمساعد عند حمل الأوزان الثقيلة وإعادة الأوزان إلى مواضعها الصحيحة وعدم إلقائها أو رميها بعد الانتهاء من استخدامها.',
    'الإدارة غير مسئولة عن الأشياء المفقودة أو الموجودة في الخزائن.',
    'لا تسترد رسوم العضوية.'
  ];

  var slot = document.getElementById('register-slot');
  if (!slot) return;
  var DATA = window.NILE_DATA || {};

  /* مدة كل باقة بالشهور (بتتاخد من data.js لو فيه months، وإلا من الاسم) */
  var plans = (DATA.plans || []).map(function (p) {
    var m = p.months || (/سنو/.test(p.name) ? 12 : (/3/.test(p.name) ? 3 : 1));
    return { name: p.name, months: m };
  });
  if (!plans.length) plans = [{ name: 'شهري', months: 1 }, { name: '3 شهور', months: 3 }, { name: 'سنوي', months: 12 }];

  var css = '' +
  '.reg{padding:44px 18px 46px;background:#fff;color:var(--ink)}' +
  '.reg-in{max-width:620px;margin:0 auto}' +
  '.reg h2{margin:0 0 6px;font-size:clamp(28px,8vw,38px);font-weight:800}' +
  '.reg .lead{margin:0 0 18px;font-weight:700;font-size:16px;color:#444}' +
  '.rgf{display:grid;gap:14px;background:#fff;border:4px solid var(--bk);border-radius:26px;padding:20px 18px;box-shadow:8px 8px 0 var(--y)}' +
  '.rgf h3{margin:6px 0 -2px;font-size:19px;font-weight:800;display:flex;align-items:center;gap:10px}' +
  '.rgf h3::before{content:"";width:22px;height:8px;border-radius:99px;background:var(--y);border:2px solid var(--bk)}' +
  '.rgf label{display:flex;flex-direction:column;gap:6px;font-weight:800;font-size:15px}' +
  '.rgf input,.rgf select,.rgf textarea{font:inherit;font-weight:700;font-size:17px;min-height:52px;padding:10px 14px;border-radius:14px;border:2px solid #cfcfcf;background:#fafafa;color:var(--ink);width:100%;box-sizing:border-box}' +
  '.rgf textarea{min-height:84px;resize:vertical}' +
  '.rgf input:focus,.rgf select:focus,.rgf textarea:focus{outline:3px solid var(--y);border-color:var(--bk);background:#fff}' +
  '.rgf .row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}' +
  '.rgf [aria-invalid="true"]{border-color:#c0152b;background:#fff4f5}' +
  '.rgf .end{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--y);border:3px solid var(--bk);border-radius:16px;padding:12px 14px;font-weight:800}' +
  '.rgf .end strong{font-size:20px;direction:ltr}' +
  '.rgf .terms{max-height:210px;overflow:auto;background:#f6f6f6;border:2px solid #ddd;border-radius:14px;padding:12px 14px 12px 12px;font-size:14px;font-weight:600;line-height:1.7}' +
  '.rgf .terms ol{margin:0;padding:0 18px 0 0}.rgf .terms li{margin-bottom:6px}' +
  '.rgf .agree{flex-direction:row;align-items:flex-start;gap:10px;font-size:15px;line-height:1.5}' +
  '.rgf .agree input{width:24px;height:24px;min-height:0;flex:none;margin-top:2px;accent-color:#111}' +
  '.rgf .err{min-height:20px;margin:0;font-size:14px;font-weight:800;color:#c0152b}' +
  '.rgf .go{min-height:58px;border-radius:16px;background:var(--bk);color:var(--y);font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:10px;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}' +
  '.rgf .go:active{transform:scale(.97)}.rgf .go svg{width:24px;height:24px}' +
  '.rgf .note{margin:0;font-size:13px;font-weight:600;color:#555;text-align:center}' +
  '@media (min-width:700px){.reg{padding:56px 40px 60px}.rgf{padding:28px}}' +
  '@media (max-width:420px){.rgf .row{grid-template-columns:minmax(0,1fr)}}';
  var st = document.createElement('style'); st.id = 'register-css'; st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var planOpts = plans.map(function (p, i) { return '<option value="' + i + '">' + esc(p.name) + '</option>'; }).join('');
  var termsHtml = TERMS.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');

  slot.innerHTML =
    '<section class="reg reveal" id="register" aria-labelledby="regTitle"><div class="reg-in">' +
      '<h2 id="regTitle"></h2><p class="lead"></p>' +
      '<form class="rgf" id="regForm" novalidate>' +
        '<h3>البيانات الشخصية</h3>' +
        '<label>الاسم<input name="name" type="text" autocomplete="name" placeholder="الاسم بالكامل"></label>' +
        '<div class="row">' +
          '<label>تاريخ الميلاد<input name="birth" type="date"></label>' +
          '<label>رقم الموبايل<input name="phone" type="tel" inputmode="tel" dir="ltr" style="text-align:right" autocomplete="tel" placeholder="01xxxxxxxxx"></label>' +
        '</div>' +
        '<div class="row">' +
          '<label>الرقم القومي (اختياري)<input name="nid" type="text" inputmode="numeric" dir="ltr" style="text-align:right" maxlength="14" placeholder="14 رقم"></label>' +
          '<label>الوظيفة<input name="job" type="text" placeholder="الوظيفة"></label>' +
        '</div>' +
        '<label>العنوان<input name="addr" type="text" autocomplete="street-address" placeholder="العنوان"></label>' +
        '<div class="row">' +
          '<label>الطول (سم)<input name="h" type="number" inputmode="numeric" min="100" max="250" placeholder="170"></label>' +
          '<label>الوزن (كجم)<input name="w" type="number" inputmode="numeric" min="30" max="300" placeholder="70"></label>' +
        '</div>' +
        '<h3>الاشتراك</h3>' +
        '<div class="row">' +
          '<label>مدة الاشتراك<select name="plan">' + planOpts + '</select></label>' +
          '<label>تاريخ البداية<input name="start" type="date"></label>' +
        '</div>' +
        '<div class="end" aria-live="polite"><span>الاشتراك ينتهي يوم</span><strong id="regEnd">—</strong></div>' +
        '<label>الإصابات أو الأمراض المزمنة (لو فيه)<textarea name="med" placeholder="اكتب هنا أو سيبها فاضية"></textarea></label>' +
        '<h3>الشروط والأحكام</h3>' +
        '<div class="terms" tabindex="0"><ol>' + termsHtml + '</ol></div>' +
        '<label class="agree"><input name="agree" type="checkbox"><span>أقر أنا بأنني قرأت الشروط والأحكام وأنني أوافق عليها.</span></label>' +
        '<p class="err" id="regErr" role="alert"></p>' +
        '<button class="go" type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8z"/></svg>ابعت الاستمارة على واتساب</button>' +
        '<p class="note">هيفتح واتساب برسالة جاهزة ببياناتك. مفيش بيانات بتتخزن على الموقع.</p>' +
      '</form>' +
    '</div></section>';

  slot.querySelector('#regTitle').textContent = REG.title;
  slot.querySelector('.lead').textContent = REG.text;

  var sec = slot.querySelector('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.05 });
    io.observe(sec);
  } else { sec.classList.add('in'); }

  var form = slot.querySelector('#regForm'), err = slot.querySelector('#regErr'), endEl = slot.querySelector('#regEnd');
  var E = form.elements;

  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function fmt(d) { return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function parse(v) { var a = String(v).split('-'); return a.length === 3 ? new Date(+a[0], +a[1] - 1, +a[2]) : null; }
  /* تاريخ الانتهاء = البداية + شهور الباقة (لو اليوم مش موجود في الشهر بنقف عند آخر يوم فيه) */
  function addMonths(d, m) {
    var r = new Date(d.getFullYear(), d.getMonth() + m, 1);
    var last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(d.getDate(), last));
    return r;
  }
  function calcEnd() {
    var s = parse(E.start.value);
    if (!s || isNaN(s)) { endEl.textContent = '—'; return null; }
    var e = addMonths(s, plans[+E.plan.value].months);
    endEl.textContent = fmt(e);
    return e;
  }
  E.start.value = iso(new Date());
  E.birth.max = iso(new Date());
  E.plan.addEventListener('change', calcEnd);
  E.start.addEventListener('input', calcEnd);
  calcEnd();

  function normPhone(v) {
    v = String(v).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
                 .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; })
                 .replace(/[^\d+]/g, '');
    if (v.indexOf('+20') === 0) v = '0' + v.slice(3);
    else if (v.indexOf('0020') === 0) v = '0' + v.slice(4);
    else if (/^20\d{10}$/.test(v)) v = '0' + v.slice(2);
    return v;
  }
  function digits(v) {
    return String(v).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
                    .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; }).replace(/\D/g, '');
  }
  function bad(el, b) { el.setAttribute('aria-invalid', b ? 'true' : 'false'); }
  function fail(el, msg) { bad(el, true); err.textContent = msg; el.focus(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = E.name.value.trim().replace(/\s+/g, ' ');
    var phone = normPhone(E.phone.value);
    var nid = digits(E.nid.value);
    ['name', 'phone', 'nid', 'start'].forEach(function (n) { bad(E[n], false); });
    if (name.length < 2) return fail(E.name, 'اكتب اسمك من فضلك');
    if (!/^01[0125]\d{8}$/.test(phone)) return fail(E.phone, 'اكتب رقم موبايل مصري صحيح (11 رقم بيبدأ بـ 01)');
    if (nid && nid.length !== 14) return fail(E.nid, 'الرقم القومي لازم يكون 14 رقم، أو سيبه فاضي');
    var end = calcEnd();
    if (!end) return fail(E.start, 'اختار تاريخ بداية الاشتراك');
    if (!E.agree.checked) { err.textContent = 'لازم توافق على الشروط والأحكام الأول'; E.agree.focus(); return; }
    err.textContent = '';

    var plan = plans[+E.plan.value];
    var b = parse(E.birth.value);
    var lines = [
      'أهلاً نايل جيم، عايز أسجل عضوية جديدة.',
      '',
      'الاسم: ' + name,
      'الموبايل: ' + phone
    ];
    if (b && !isNaN(b)) lines.push('تاريخ الميلاد: ' + fmt(b));
    if (nid) lines.push('الرقم القومي: ' + nid);
    if (E.job.value.trim()) lines.push('الوظيفة: ' + E.job.value.trim());
    if (E.addr.value.trim()) lines.push('العنوان: ' + E.addr.value.trim());
    if (E.h.value) lines.push('الطول: ' + digits(E.h.value) + ' سم');
    if (E.w.value) lines.push('الوزن: ' + digits(E.w.value) + ' كجم');
    lines.push('', 'مدة الاشتراك: ' + plan.name,
      'من: ' + fmt(parse(E.start.value)) + '  حتى: ' + fmt(end));
    if (E.med.value.trim()) lines.push('الإصابات/الأمراض المزمنة: ' + E.med.value.trim());
    lines.push('', 'أقر أنا بأنني قرأت الشروط والأحكام وأنني أوافق عليها.');

    var url = 'https://wa.me/' + REG.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
    var w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;
  });
  ['name', 'phone', 'nid'].forEach(function (n) {
    E[n].addEventListener('input', function () { bad(this, false); err.textContent = ''; });
  });
  E.agree.addEventListener('change', function () { err.textContent = ''; });
})();
