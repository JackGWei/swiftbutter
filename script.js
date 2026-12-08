/* SwiftButter script: language toggle, mobile nav, contact form -> mailto */

(function () {
  'use strict';

  /* ---- Bilingual toggle ---- */
  var STORAGE_KEY = 'swiftbutter-lang';
  var lang = 'en';

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') lang = saved;
  } catch (e) { /* localStorage unavailable; default EN */ }

  function applyLang(lang) {
    var els = document.querySelectorAll('[data-en][data-zh]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = lang === 'zh' ? els[i].getAttribute('data-zh') : els[i].getAttribute('data-en');
    }
    document.documentElement.lang = lang === 'zh' ? 'zh' : 'en';
    var current = document.getElementById('langCurrent');
    if (current) current.textContent = lang === 'zh' ? 'EN' : '中文';
    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.setAttribute('aria-label', lang === 'zh' ? '切换语言' : 'Switch language / 切换语言');
    }
  }

  applyLang(lang);

  var toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      lang = lang === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
      applyLang(lang);
    });
  }

  /* ---- Mobile hamburger nav ---- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    siteNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Contact form -> mailto ---- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.elements['name'].value.trim();
      var business = form.elements['business'].value.trim();
      var email = form.elements['email'].value.trim();
      var message = form.elements['message'].value.trim();

      var invalid = [];
      ['name', 'business', 'email'].forEach(function (f) {
        var el = form.elements[f];
        var ok = el.value.trim() !== '' && (f !== 'email' || /\S+@\S+\.\S+/.test(el.value.trim()));
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok) invalid.push(el);
      });
      if (invalid.length) {
        note.textContent = lang === 'zh' ? '请填写姓名、商家名称和有效邮箱。' : 'Please fill in your name, business name and a valid email.';
        invalid[0].focus();
        return;
      }

      var subject = (lang === 'zh' ? '网站咨询 — ' : 'Website enquiry — ') + business + ' (' + name + ')';
      var body =
        (lang === 'zh' ? '姓名: ' : 'Name: ') + name + '\n' +
        (lang === 'zh' ? '商家: ' : 'Business: ') + business + '\n' +
        (lang === 'zh' ? '邮箱: ' : 'Email: ') + email + '\n' +
        (lang === 'zh' ? '需求: ' : 'What they need: ') + '\n' + (message || '—');

      var mailto = 'mailto:admin@swiftbutter.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      note.textContent = lang === 'zh' ? '正在打开您的邮件应用……' : 'Opening your email app…';
      window.location.href = mailto;
    });
  }
})();
