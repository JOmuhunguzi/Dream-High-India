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
})();
