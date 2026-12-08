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

  function applyLang(l) {
    var els = document.querySelectorAll('[data-en][data-zh]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = l === 'zh' ? els[i].getAttribute('data-zh') : els[i].getAttribute('data-en');
    }
    document.documentElement.lang = l === 'zh' ? 'zh' : 'en';

    /* Lang button: langActive = current language, langCurrent = target (what you switch TO) */
    var active = document.getElementById('langActive');
    var current = document.getElementById('langCurrent');
    if (active) active.textContent = l === 'zh' ? '中文' : 'EN';
    if (current) current.textContent = l === 'zh' ? 'EN' : '中文';

    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.setAttribute('aria-label', l === 'zh' ? '切换至英文' : 'Switch to Chinese / 切换至中文');
    }

    /* navToggle aria-label translation */
    var navToggle = document.getElementById('navToggle');
    if (navToggle) {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-label',
        open
          ? (l === 'zh' ? '关闭菜单' : 'Close menu')
          : (l === 'zh' ? '打开菜单' : 'Open menu')
      );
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

  function closeNav() {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', lang === 'zh' ? '打开菜单' : 'Open menu');
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label',
        open
          ? (lang === 'zh' ? '关闭菜单' : 'Close menu')
          : (lang === 'zh' ? '打开菜单' : 'Open menu')
      );
    });

    /* Close on nav link click */
    siteNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { closeNav(); }
    });

    /* Close on Escape */
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.keyCode === 27) && siteNav.classList.contains('open')) {
        closeNav();
        navToggle.focus();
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
