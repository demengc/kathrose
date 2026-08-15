/* Kathrose House — progressive enhancement only.
   Nothing here is required to read the page: the gallery images, room facts,
   contact number, and inquiry form all work with JavaScript disabled. */
(function () {
  'use strict';

  var t = (document.documentElement.lang || 'en').indexOf('zh') === 0
    ? {
        counter: function (i, n) { return i + ' / ' + n; },
        close: '关闭',
        prev: '上一张',
        next: '下一张'
      }
    : {
        counter: function (i, n) { return i + ' / ' + n; },
        close: 'Close',
        prev: 'Previous image',
        next: 'Next image'
      };

  /* ------------------------------------------------------------ lightbox */

  var gallery = document.querySelector('[data-gallery]');
  var lightbox = document.querySelector('[data-lightbox]');

  if (gallery && lightbox) {
    var triggers = Array.prototype.slice.call(gallery.querySelectorAll('button'));
    var slides = triggers.map(function (button) {
      var img = button.querySelector('img');
      return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || '' };
    });

    var stageImg = lightbox.querySelector('[data-lb-image]');
    var counter = lightbox.querySelector('[data-lb-counter]');
    var caption = lightbox.querySelector('[data-lb-caption]');
    var closeBtn = lightbox.querySelector('[data-lb-close]');
    var index = -1;
    var lastFocused = null;

    function show(i) {
      index = (i + slides.length) % slides.length;
      var slide = slides[index];
      stageImg.setAttribute('src', slide.src);
      stageImg.setAttribute('alt', slide.alt);
      counter.textContent = t.counter(index + 1, slides.length);
      caption.textContent = slide.alt;
    }

    function open(i) {
      lastFocused = document.activeElement;
      show(i);
      lightbox.hidden = false;
      document.body.classList.add('is-locked');
      closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.classList.remove('is-locked');
      index = -1;
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    triggers.forEach(function (button, i) {
      button.addEventListener('click', function () { open(i); });
    });

    lightbox.querySelector('[data-lb-prev]').addEventListener('click', function () { show(index - 1); });
    lightbox.querySelector('[data-lb-next]').addEventListener('click', function () { show(index + 1); });
    closeBtn.addEventListener('click', close);

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) close();
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') { close(); return; }
      if (event.key === 'ArrowRight') { show(index + 1); return; }
      if (event.key === 'ArrowLeft') { show(index - 1); return; }
      if (event.key !== 'Tab') return;

      // Keep focus inside the dialog while it is open.
      var focusable = lightbox.querySelectorAll('button');
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        last.focus();
        event.preventDefault();
      } else if (!event.shiftKey && document.activeElement === last) {
        first.focus();
        event.preventDefault();
      }
    });
  }

  /* ---------------------------------------------------------------- form */

  var form = document.querySelector('[data-inquiry-form]');
  var sent = document.querySelector('[data-inquiry-sent]');

  if (form && sent) {
    // No inquiry endpoint is wired up yet, so the form hands the visitor a
    // prefilled text message rather than pretending the details were sent.
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var data = new FormData(form);
      var lines = [];
      Array.prototype.forEach.call(form.querySelectorAll('[name]'), function (field) {
        if (field.type === 'radio' && !field.checked) return;
        var value = (data.get(field.name) || '').toString().trim();
        if (!value) return;
        var label = field.closest('label');
        var name = field.getAttribute('data-label')
          || (label && label.childNodes[0].textContent.trim())
          || field.name;
        if (lines.indexOf(name + ': ' + value) === -1) lines.push(name + ': ' + value);
      });

      var smsLink = sent.querySelector('[data-sms]');
      if (smsLink) {
        var separator = /iPhone|iPad|Mac/i.test(navigator.userAgent) ? '&' : '?';
        smsLink.setAttribute('href', 'sms:+14375338888' + separator + 'body=' + encodeURIComponent(lines.join('\n')));
      }

      form.hidden = true;
      sent.hidden = false;
      sent.setAttribute('tabindex', '-1');
      sent.focus();
    });

    var reset = sent.querySelector('[data-inquiry-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        sent.hidden = true;
        form.hidden = false;
        var firstField = form.querySelector('input');
        if (firstField) firstField.focus();
      });
    }
  }
})();
