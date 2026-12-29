/* =====================================================================
   HELLO · the intro's words light up, grey to white, as they scroll by
   Any [data-light-words] heading. Lines (.intro__line) are kept as lines.
   [data-hello]: the first word, "Hi", cycles through the five languages
   Aiyana speaks and lands back on "Hi". Paused off screen.
   Reduced motion: shown lit, "Hi" only, no scrubbing.
   ===================================================================== */
(function () {
  'use strict';
  var heads = document.querySelectorAll('[data-light-words]');
  if (!heads.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function esc(w) { return w.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function wrap(text) {
    return text.trim().split(/\s+/).map(function (w) { return '<span class="lw" aria-hidden="true">' + esc(w) + '</span>'; }).join(' ');
  }

  var items = Array.prototype.map.call(heads, function (h) {
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    var lines = h.querySelectorAll('.intro__line');
    if (lines.length) Array.prototype.forEach.call(lines, function (l) { l.innerHTML = wrap(l.textContent); });
    else h.innerHTML = wrap(h.textContent);
    if (h.hasAttribute('data-hello')) hello(h);
    return { el: h, words: h.querySelectorAll('.lw'), lit: -1 };
  });

  /* Hi → Bonjour → Hola → नमस्ते → કેમ છો → Hi, then a longer rest on "Hi" */
  function hello(h) {
    var first = h.querySelector('.lw');
    var m = first && first.textContent.match(/^(Hi)(\W*)$/);
    if (!m) return;
    first.innerHTML = '<span class="intro__hi" lang="en">Hi</span>' + esc(m[2]);
    var el = first.querySelector('.intro__hi');
    var words = [['Hi', 'en', 3200], ['Bonjour', 'fr', 1300], ['Hola', 'es', 1300], ['नमस्ते', 'hi', 1300], ['કેમ છો', 'gu', 1300]];
    var i = 0, timer = null, seen = false;
    function next() {
      i = (i + 1) % words.length;
      el.classList.add('is-out');
      setTimeout(function () {
        el.textContent = words[i][0];
        el.lang = words[i][1];
        el.classList.remove('is-out');
        el.classList.add('is-in');
        void el.offsetWidth;            // start the slide-in from below
        el.classList.remove('is-in');
        timer = (seen && !document.hidden) ? setTimeout(next, words[i][2]) : null;
      }, 220);
    }
    function go() { if (!timer && seen && !document.hidden) timer = setTimeout(next, words[i][2]); }
    function stop() { clearTimeout(timer); timer = null; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { seen = es[0].isIntersecting; seen ? go() : stop(); }, { threshold: 0.4 }).observe(h);
    } else { seen = true; go(); }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : go(); });
  }

  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    items.forEach(function (it) {
      var r = it.el.getBoundingClientRect();
      // From when the heading's top reaches 85% of the screen until it reaches 40%.
      var t = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
      var n = Math.round(t * it.words.length);
      if (n === it.lit) return;
      it.lit = n;
      Array.prototype.forEach.call(it.words, function (w, i) { w.classList.toggle('is-lit', i < n); });
    });
  }
  function ask() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  update();
})();
