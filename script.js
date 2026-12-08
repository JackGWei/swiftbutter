/* SwiftButter script: language toggle, mobile nav, contact form -> Formspree (mailto fallback) */

(function () {
  'use strict';

  /* ---- Formspree ----
     The real form ID (xjyrkazg) is configured below; the endpoint has the
     shape https://formspree.io/f/<id>. If the form is ever recreated at
     https://formspree.io, paste the new ID into FORMSPREE_ENDPOINT.
     Until a real ID is set, submitting the form falls back to opening
     a mailto to admin@swiftbutter.com. */
  var FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjyrkazg';
  var FORMSPREE_CONFIGURED = FORMSPREE_ENDPOINT.indexOf('YOUR_FORM_ID') === -1;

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

  /* ---- Contact form: Formspree POST, mailto fallback ---- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.elements['name'].value.trim();
      var business = form.elements['business'].value.trim();
      var email = form.elements['email'].value.trim();
      var phone = form.elements['phone'] ? form.elements['phone'].value.trim() : '';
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
        (phone ? (lang === 'zh' ? '电话: ' : 'Phone: ') + phone + '\n' : '') +
        (lang === 'zh' ? '需求: ' : 'What they need: ') + '\n' + (message || '—');

      /* Fallback: open a mailto with the same composed body (also used while the Formspree ID is not set). */
      function mailtoFallback() {
        var mailto = 'mailto:admin@swiftbutter.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        note.textContent = lang === 'zh'
          ? '无法在线发送，正在打开您的邮件应用……'
          : 'Could not send online, opening your email app…';
        window.location.href = mailto;
      }

      if (!FORMSPREE_CONFIGURED) {
        mailtoFallback();
        return;
      }

      var payload = {
        name: name,
        business: business,
        email: email,
        message: message || '—',
        _subject: subject
      };
      if (phone) payload.phone = phone;

      note.textContent = lang === 'zh' ? '正在发送……' : 'Sending…';

      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (res.ok) {
          note.textContent = lang === 'zh'
            ? '已发送！我们会尽快回复您。'
            : 'Sent! We will get back to you shortly.';
          form.reset();
        } else {
          mailtoFallback();
        }
      }).catch(function () {
        mailtoFallback();
      });
    });
  }
})();
