/* ==========================================================================
   Dream High India — main script
   1. Mobile menu
   2. Footer year
   3. Forms: validation and sending to php/form-handler.php
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close the menu after a link is chosen
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  /* ---------- 2. Footer year ---------- */
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 3. Forms ---------- */
  function showStatus(form, type, message) {
    var box = form.querySelector('.form-status');
    if (!box) return;
    box.className = 'form-status form-status--' + type;
    box.textContent = message;
    box.hidden = false;
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  document.querySelectorAll('.js-ajax-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Browser validation (required fields, email format, checkbox)
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      var label = button ? button.textContent : '';
      if (button) { button.disabled = true; button.textContent = 'Sending…'; }

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json', 'X-Requested-With': 'fetch' }
      })
        .then(function (res) {
          return res.json().catch(function () { return { ok: false }; })
            .then(function (data) { data.status = res.status; return data; });
        })
        .then(function (data) {
          if (data.ok) {
            form.reset();
            showStatus(form, 'success', data.message || 'Thank you! We will contact you soon.');
          } else {
            showStatus(form, 'error', data.message || 'Sorry, something went wrong. Please try again or contact us on WhatsApp.');
          }
        })
        .catch(function () {
          showStatus(form, 'error', 'We could not send your message. Please check your connection and try again, or contact us on WhatsApp.');
        })
        .finally(function () {
          if (button) { button.disabled = false; button.textContent = label; }
        });
    });
  });

  /* ---------- 4. Live chat buttons (JivoChat) ----------
     Any link with data-chat opens the JivoChat window.
     If JivoChat isn't loaded (not installed yet, blocked, offline),
     the link works as normal and takes the visitor to the form. */
  document.querySelectorAll('[data-chat]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.jivo_api && typeof window.jivo_api.open === 'function') {
        var result = window.jivo_api.open();
        if (!result || result.result !== 'fail') {
          e.preventDefault();
        }
      }
    });
  });

  /* ---------- 5. Testimonials: show / hide the full text ---------- */
  document.querySelectorAll('.tcard__toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.tcard');
      var open = card.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Show less' : 'Show full testimonial');
      btn.textContent = open ? '−' : '+';
    });
  });

  /* ---------- 6. Hero slideshow ----------
     Changes slide every 7 seconds, pauses while hovered or focused,
     and stays still for visitors who have reduced motion turned on. */
  var slider = document.querySelector('.slider');
  if (slider) {
    var slides = slider.querySelectorAll('.slide');
    var dots = slider.querySelectorAll('.slider__dot');
    var current = 0, timer = null;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        var on = n === current;
        s.classList.toggle('is-active', on);
        if (on) { s.removeAttribute('aria-hidden'); } else { s.setAttribute('aria-hidden', 'true'); }
        s.querySelectorAll('a, button').forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      });
      dots.forEach(function (d, n) {
        if (n === current) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
      });
    }
    function play() { if (!still && !timer) { timer = setInterval(function () { show(current + 1); }, 7000); } }
    function pause() { clearInterval(timer); timer = null; }

    dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); pause(); play(); }); });
    slider.addEventListener('mouseenter', pause);
    slider.addEventListener('mouseleave', play);
    slider.addEventListener('focusin', pause);
    slider.addEventListener('focusout', play);
    show(0);
    play();
  }

  /* ---------- 7. Blog filter tabs ---------- */
  var tabs = document.querySelectorAll('.tab[data-filter]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.getAttribute('data-filter');
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
      document.querySelectorAll('.post-grid [data-category]').forEach(function (card) {
        card.hidden = !(f === 'all' || card.getAttribute('data-category') === f);
      });
    });
  });
})();
