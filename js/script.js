/* ============================================================
   Nile Gym - links & pay page
   كل التأثيرات هنا. مفيش مكتبات خارجية.
   ============================================================ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- إشعار صغير ---------- */
  var toast = $('#toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  /* ---------- السنة في الفوتر ---------- */
  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();


  /* ---------- الباقات + الكلاسات من js/data.js ---------- */
  var DATA = window.NILE_DATA || { plans: [], classes: [], whatsapp: '201102217444' };
  var SVG_DB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>';
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function waLink(msg) {
    return 'https://wa.me/' + DATA.whatsapp + '?text=' + encodeURIComponent(msg);
  }

  var planGrid = $('#planGrid');
  if (planGrid) {
    DATA.plans.forEach(function (p, i) {
      var card = el('article', 'plan reveal' + (p.featured ? ' featured' : ''));
      card.style.setProperty('--d', (i * 0.08) + 's');
      if (p.badge) card.appendChild(el('span', 'tag', p.badge));
      card.appendChild(el('h3', null, p.name));
      if (p.duration) card.appendChild(el('p', 'dur', p.duration));
      var price = el('div', 'price');
      if (p.price !== '' && p.price != null) {
        price.appendChild(el('b', null, String(p.price)));
        price.appendChild(el('span', null, p.unit || 'جنيه'));
      } else {
        price.appendChild(el('em', null, 'اسأل في الاستقبال'));
      }
      card.appendChild(price);
      if (p.features && p.features.length) {
        var ul = el('ul');
        p.features.forEach(function (f) { ul.appendChild(el('li', null, f)); });
        card.appendChild(ul);
      }
      var a = el('a', 'btn ' + (p.featured ? 'btn-main' : 'btn-alt'));
      a.href = waLink('أهلاً نايل جيم، عايز أشترك في باقة ' + p.name);
      a.target = '_blank'; a.rel = 'noopener';
      var t = el('span', 'txt'); t.appendChild(el('strong', null, 'اشترك على واتساب'));
      a.appendChild(t);
      card.appendChild(a);
      planGrid.appendChild(card);
    });
  }

  /* ---------- نافذة تفاصيل الكلاس ---------- */
  var clsDlg = $('#classModal');
  function openClass(c) {
    if (!clsDlg) return;
    $('#cmTitle').textContent = c.name;
    $('#cmInfo').textContent = c.info || '';
    var body = $('#cmBody'); body.textContent = '';
    var add = function (head, rows) {
      body.appendChild(el('h4', null, head));
      rows.forEach(function (r) {
        var d = el('div', 'cm-row');
        if (r.d) d.appendChild(el('span', 'cm-d', r.d));
        r.t.split(/\n| — /).forEach(function (line) { d.appendChild(el('strong', 'cm-t', line)); });
        body.appendChild(d);
      });
    };
    if (c.sessions && c.sessions.length) add('حصص الكلاس', c.sessions.map(function (x) { return { d: x.day, t: x.text }; }));
    if (c.days || c.time) add('ميعاد الكلاس', [{ d: c.days, t: c.time || '' }]);
    (c.for || []).forEach(function (k) {
      var h = DATA.hours && DATA.hours[k];
      if (h) add('مواعيد الجيم ' + (k === 'f' ? 'حريمي' : 'رجالي'), h.map(function (x) { return { d: x.days, t: x.time }; }));
    });
    $('#cmWa').href = waLink('أهلاً نايل جيم، عايز أعرف تفاصيل كلاس ' + c.name);
    if (clsDlg.showModal) clsDlg.showModal(); else clsDlg.setAttribute('open', '');
  }
  if (clsDlg) {
    $('#cmClose').addEventListener('click', function () { clsDlg.close(); });
    clsDlg.addEventListener('click', function (e) { if (e.target === clsDlg) clsDlg.close(); });
  }

  var classGrid = $('#classGrid');
  if (classGrid) {
    var LABEL = { f: 'حريمي', m: 'رجالي' };
    DATA.classes.forEach(function (c, i) {
      var card = el('article', 'cls reveal');
      card.style.setProperty('--d', ((i % 4) * 0.06) + 's');
      card.setAttribute('data-for', (c.for || []).join(' '));
      var ic = el('div', 'ic'); ic.innerHTML = SVG_DB; card.appendChild(ic);
      card.appendChild(el('h3', null, c.name));
      var f = el('div', 'for');
      (c.for && c.for.length > 1 ? ['للجميع'] : (c.for || []).map(function (k) { return LABEL[k]; })).forEach(function (x) { f.appendChild(el('span', null, x)); });
      card.appendChild(f);
      var when = [c.days, c.time].filter(Boolean).join(' • ');
      card.appendChild(el('p', 'when', c.info || when || 'اضغط لمعرفة المواعيد'));
      var a = el('button', 'more', 'التفاصيل والمواعيد');
      a.type = 'button';
      a.addEventListener('click', function () { openClass(c); });
      card.appendChild(a);
      card.addEventListener('click', function (e) { if (e.target === card || e.target.tagName === 'H3' || e.target.className === 'when') openClass(c); });
      classGrid.appendChild(card);
    });
    $$('#classFilters .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-f');
        $$('#classFilters .chip').forEach(function (x) {
          var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        $$('.cls', classGrid).forEach(function (c) {
          var f = (c.getAttribute('data-for') || '').split(' ');
          c.hidden = key !== 'all' && f.indexOf(key) === -1;
        });
      });
    });
  }

  /* ---------- مواعيد الجيم ---------- */
  var hoursGrid = $('#hoursGrid');
  if (hoursGrid && DATA.hours) {
    [['m', 'رجالي'], ['f', 'حريمي']].forEach(function (g, i) {
      var rows = DATA.hours[g[0]] || [];
      var box = el('article', 'hbox reveal');
      box.style.setProperty('--d', (i * 0.08) + 's');
      box.appendChild(el('h3', null, g[1]));
      rows.forEach(function (r) {
        var row = el('div', 'hrow');
        row.appendChild(el('span', 'hd', r.days));
        String(r.time).split('\n').forEach(function (l) { row.appendChild(el('strong', 'ht', l)); });
        box.appendChild(row);
      });
      hoursGrid.appendChild(box);
    });
  }

  /* ---------- زرار المشاركة ---------- */
  var shareBtn = $('#shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      var data = { title: 'Nile Gym', text: 'شارك التحدي… وخلي صاحبك يبدأ رحلته معاك', url: location.href };
      if (navigator.share) {
        navigator.share(data).catch(function () { /* المستخدم قفل النافذة */ });
      } else {
        copyText(location.href).then(function (ok) { showToast(ok ? 'تم نسخ رابط الصفحة' : 'انسخ الرابط من شريط العنوان'); });
      }
    });
  }

  /* ---------- ظهور العناصر مع السكرول ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- نسخ (رقم / عنوان الدفع) ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  $$('[data-copy]').forEach(function (btn) {
    var original = btn.innerHTML;
    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy')).then(function (ok) {
        showToast(ok ? 'تم النسخ' : 'انسخ يدوي: ' + btn.getAttribute('data-copy'));
        if (!ok) return;
        btn.classList.add('done');
        btn.textContent = 'تم';
        setTimeout(function () { btn.classList.remove('done'); btn.innerHTML = original; }, 1600);
      });
    });
  });

  /* ---------- نافذة الـ QR ---------- */
  var modal = $('#qrModal');
  if (modal) {
    var img = $('#qrImg'), ttl = $('#qrTitle');
    $$('[data-qr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        img.src = btn.getAttribute('data-qr');
        img.alt = btn.getAttribute('data-title') || 'QR';
        ttl.textContent = btn.getAttribute('data-title') || 'QR';
        if (typeof modal.showModal === 'function') modal.showModal();
        else modal.setAttribute('open', '');
      });
    });
    modal.addEventListener('click', function (e) {
      // الضغط على الخلفية أو زرار الإغلاق
      if (e.target === modal || e.target.closest('[data-close]')) modal.close ? modal.close() : modal.removeAttribute('open');
    });
  }

  /* ---------- لينكات لسه ما اتضافتش (data-soon) ----------
     شيل data-soon من اللينك لما تحط الرابط الحقيقي في index.html */
  $$('[data-soon]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      showToast('اللينك ده هيتضاف قريب');
    });
  });

  /* ---------- Ripple على الأزرار ---------- */
  if (!reduce) {
    $$('.btn').forEach(function (b) {
      b.addEventListener('pointerdown', function (e) {
        var r = b.getBoundingClientRect();
        var size = Math.max(r.width, r.height);
        var s = document.createElement('span');
        s.className = 'ripple';
        s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (e.clientX - r.left - size / 2) + 'px;top:' + (e.clientY - r.top - size / 2) + 'px';
        b.appendChild(s);
        setTimeout(function () { s.remove(); }, 650);
      });
    });
  }

  /* ---------- شريط الكلاسات: نكرر المحتوى عشان يلف من غير فراغ ---------- */
  var track = $('.track');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- تأثيرات الماوس (الكمبيوتر بس) ---------- */
  if (fine && !reduce) {
    var glow = $('.cursor-glow');
    var raf = 0, gx = 0, gy = 0;
    window.addEventListener('pointermove', function (e) {
      gx = e.clientX; gy = e.clientY;
      if (glow && !raf) {
        raf = requestAnimationFrame(function () {
          glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
          glow.classList.add('on'); raf = 0;
        });
      }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { if (glow) glow.classList.remove('on'); });

    // ميل ثلاثي الأبعاد للوجو والمربعات
    $$('[data-tilt]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(600px) rotateY(' + (x * 14) + 'deg) rotateX(' + (-y * 14) + 'deg) scale(1.03)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- باراللاكس خفيف للهيدر مع السكرول ---------- */
  var hero = $('.hero-inner');
  if (hero && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 400);
        hero.style.transform = 'translateY(' + (y * 0.25) + 'px)';
        hero.style.opacity = String(1 - y / 700);
        ticking = false;
      });
    }, { passive: true });
  }
})();
