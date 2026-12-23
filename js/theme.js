/* =====================================================================
   THEME · the sun/moon switch
   Every .theme-switch on the page (hero bar, top bar, each project sheet's
   bar) works the same: the sun turns the site light, the moon turns it
   black. The choice is kept in localStorage ("aiyana-theme"); the inline
   script in index.html applies it before the first paint. Changing it
   fires a "themechange" event on document (js/case-study.js re-reads its
   colours then). Where the browser can, the new theme opens as a circle
   from the switch that was pressed.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'aiyana-theme';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var PAGE = { dark: '#000000', light: '#F7F7F4' };

  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function sync() {
    var t = current();
    Array.prototype.forEach.call(document.querySelectorAll('[data-theme-set]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === t));
    });
    if (meta) meta.setAttribute('content', PAGE[t]);
  }

  function apply(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) { /* private mode: it still switches */ }
    sync();
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: t } }));
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-theme-set]');
    if (!btn) return;
    var t = btn.getAttribute('data-theme-set') === 'light' ? 'light' : 'dark';
    if (t === current()) return;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || typeof document.startViewTransition !== 'function') { apply(t); return; }
    var r = btn.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    var reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    var vt = document.startViewTransition(function () { apply(t); });
    vt.ready.then(function () {
      root.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + reach + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () {});
  });

  // Switches built later (the project sheet's bar) are in place by DOMContentLoaded.
  sync();
  document.addEventListener('DOMContentLoaded', sync);
  window.themeSwitchHTML = function () {
    var t = current();
    return '<div class="theme-switch" role="group" aria-label="Colour theme">' +
      '<button type="button" class="theme-switch__opt" data-theme-set="light" aria-pressed="' + (t === 'light') + '" aria-label="Light mode" title="Light mode">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>' +
      '</button>' +
      '<button type="button" class="theme-switch__opt" data-theme-set="dark" aria-pressed="' + (t === 'dark') + '" aria-label="Dark mode" title="Dark mode">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"/></svg>' +
      '</button>' +
    '</div>';
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-theme-slot]'), function (slot) {
    slot.outerHTML = window.themeSwitchHTML();
  });
})();
