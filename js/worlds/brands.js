/* =====================================================================
   BRANDS · Branding as one long scroll (2026-12-29)
   world: 'brands' in projects/branding.js.

   Her reference (a Behance graphic design portfolio, the "Branding &
   visual identity" part; layout only): every brand is a planning paper,
   then the finished work right below it, then a strip of more work that
   slides along on its own. She asked for all her brands that way, one
   after another, with the brands listed at the side to jump between them.

   For each brand, top to bottom:
     band     the brand's name running across in its own colours
     paper    a crumpled sheet of handwritten planning notes: the project,
              her real logo taped on, the idea, the palette (names and
              hex codes) and the key words. Only what the brand file
              says; no typefaces (some page fonts are stand-ins).
     grid     the finished work as a tight grid; each piece opens larger
     strip    more work (the logo variations and extra pages), sliding
              sideways; it stops under the pointer, a finger or focus
     looking  what she learned and what she'd do next

   #project/branding            the scroll, from the top
   #project/branding/<brand>    the scroll, at that brand
   The side list (js/glider.js) shows on wide screens; narrower ones get
   a row of brand names that sticks under the sheet's bar.
   Never invent facts: gaps read [NEEDS FROM AIYANA: …].
   ===================================================================== */
(function () {
  'use strict';
  var worlds = window.CASE_WORLDS = window.CASE_WORLDS || {};

  /* ---------- 1. Helpers ---------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rich(v) { return esc(v).replace(/\[NEEDS FROM AIYANA[^\]]*\]/g, function (m) { return '<mark class="bd-needs">' + m + '</mark>'; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function brandsOf(p) { return (p.brands || []).map(function (s) { return window.BRANDS && window.BRANDS[s]; }).filter(Boolean); }
  function src(b, i) { return b.images + i.src; }

  // Her images were made in Illustrator with some Photoshop (her words,
  // 2026-12-01): the two app marks sit once under each brand's grid.
  var MADE = '<span class="bd-made" role="img" aria-label="Made in Illustrator and Photoshop"><b class="bd-made__ai">Ai</b><b class="bd-made__ps">Ps</b></span>';
  var STAR = '<span class="bd-band__star">✦</span>';

  // The pen on each paper: ink is the brand's darkest colour, the
  // highlighter its brightest, the pen its second colour for circles.
  var PAPER = {
    'velvet-vine':   { ink: '#4B254B', mark: '#C9D0BC', pen: '#6B7A5A' },
    'static':        { ink: '#141414', mark: '#B5F23F', pen: '#E0077A' },
    'koma':          { ink: '#121212', mark: '#C6EE52', pen: '#121212' },
    'meridian':      { ink: '#233228', mark: '#E8C887', pen: '#8A6420' },
    'pebble-and-co': { ink: '#1F3550', mark: '#FCD33B', pen: '#D9443F' }
  };
  function paperOf(b) { return PAPER[b.slug] || { ink: '#1A1A1A', mark: '#F2E27A', pen: '#1A1A1A' }; }

  /* ---------- 2. The parts of one brand ---------- */
  function bandHTML(b) {
    var one = '<span>' + esc(b.name) + '</span>' + STAR + '<span>' + esc(b.category) + '</span>' + STAR;
    var run = new Array(7).join(one);
    return '<div class="bd-band" aria-hidden="true"><div class="bd-band__run"><span class="bd-band__half">' + run + '</span><span class="bd-band__half">' + run + '</span></div></div>';
  }

  // A hand-drawn arrow, in the pen colour
  function arrow(d, cls) {
    return '<svg class="bd-doodle ' + cls + '" viewBox="0 0 120 80" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  }

  function paperHTML(b, k, n) {
    var logo = b.logo && b.logo.primary && b.logo.primary[0];
    var kw = b.keywords || [];
    var cols = b.colours || [];
    return '<article class="bd-paper bd-rise" aria-label="' + esc('Planning notes for ' + b.name) + '">' +
      '<div class="bd-paper__sheet">' +
        '<div class="bd-paper__col">' +
          '<p class="bd-hw bd-hw--project">Project: <b class="bd-hw__name">' + esc(b.name) + '</b></p>' +
          '<p class="bd-hw bd-hw--sub">a ' + esc(String(b.category || '').toLowerCase()) + ' brand · self-initiated, 2025 · solo</p>' +
          (logo ? '<figure class="bd-paper__logo">' +
            '<span class="bd-tape bd-tape--a" aria-hidden="true"></span><span class="bd-tape bd-tape--b" aria-hidden="true"></span>' +
            '<img src="' + esc(src(b, logo)) + '" width="' + (logo.width || 600) + '" height="' + (logo.height || 400) + '" alt="' + esc(logo.alt || '') + '" loading="lazy" decoding="async" draggable="false" />' +
            '<figcaption class="bd-hw bd-hw--note">the final mark</figcaption>' +
            arrow('M110 70 C 80 66, 40 54, 16 14 M 16 14 l 2 16 M 16 14 l 14 6', 'bd-doodle--logo') +
          '</figure>' : '') +
          '<div class="bd-hw-block">' +
            '<p class="bd-hw bd-hw--h"><span class="bd-hi">The idea</span></p>' +
            '<p class="bd-hw">' + rich(b.idea) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="bd-paper__col">' +
          (cols.length ? '<div class="bd-hw-block">' +
            '<p class="bd-hw bd-hw--h">Colour palette</p>' +
            '<ul class="bd-swatches">' + cols.map(function (c, j) {
              return '<li style="--c:' + esc(c.hex) + ';--r:' + ((j % 2 ? 1 : -1) * (1 + j % 3)) + 'deg"><span class="bd-sw" aria-hidden="true"></span>' +
                '<span class="bd-hw">' + esc(c.name) + '</span><span class="bd-hex">' + esc(c.hex) + '</span></li>';
            }).join('') + '</ul></div>' : '') +
          (kw.length ? '<div class="bd-hw-block">' +
            '<p class="bd-hw bd-hw--h">What should it feel like?</p>' +
            '<ul class="bd-hw-list">' + kw.map(function (w) { return '<li class="bd-hw">' + esc(w) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<div class="bd-paper__note"><p class="bd-hw bd-hw--h">It should say</p><p class="bd-hw">“' + rich(b.line) + '”</p></div>' +
        '</div>' +
        '<p class="bd-paper__n" aria-hidden="true">' + pad(k + 1) + '/' + pad(n) + '</p>' +
      '</div>' +
    '</article>';
  }

  // The finished work, as a tight grid. `size: big` takes a double square,
  // a wide picture a wide slot; the rest are tall tiles.
  function gridHTML(b) {
    var g = b.gallery || [];
    return '<div class="bd-gridbox bd-rise"><ul class="bd-grid">' + g.map(function (i) {
      var size = i.size === 'big' ? 'big' : (i.size === 'wide' || (i.width && i.height && i.width / i.height > 1.15)) ? 'wide' : 'tall';
      return '<li class="bd-tile bd-tile--' + size + '"><button type="button" class="bd-zoom" data-zoom data-group="bd-' + esc(b.slug) + '" data-caption="' + esc(b.name + ': ' + (i.caption || '')) + '">' +
        '<span class="sr-only">Open larger: ' + esc(i.caption || '') + '</span>' +
        '<img src="' + esc(src(b, i)) + '" width="' + (i.width || 1200) + '" height="' + (i.height || 900) + '" alt="' + esc(i.alt || '') + '" loading="lazy" decoding="async" draggable="false" /></button></li>';
    }).join('') + '</ul>' +
    '<p class="bd-grid__foot"><span>Aiyana Mehta · ' + esc(b.name) + ' · 2025</span>' + MADE + '</p></div>';
  }

  // More work: the logo variations, and any brand-book pages the grid
  // doesn't show. Never labelled as rejected (her call).
  function stripItems(b) {
    var inGrid = {};
    (b.gallery || []).forEach(function (i) { inGrid[i.src] = true; });
    var logo = b.logo || {};
    var marks = (logo.primary || []).slice(1).concat(logo.explorations || []).map(function (i) { return Object.assign({ mark: true }, i); });
    var pages = (b.book || []).filter(function (i) { return !inGrid[i.src] && !/-sm\.webp$/.test(i.src); });
    return pages.concat(marks);
  }
  function stripItemHTML(b, i, copy) {
    var cls = 'bd-strip__item' + (i.mark ? ' bd-strip__item--mark' : '');
    var pic = '<img src="' + esc(src(b, i)) + '" width="' + (i.width || 600) + '" height="' + (i.height || 600) + '" alt="' + (copy ? '' : esc(i.alt || '')) + '" loading="lazy" decoding="async" draggable="false" />';
    var cap = i.caption ? '<span class="bd-strip__cap">' + esc(i.caption) + '</span>' : '';
    if (copy) return '<li class="' + cls + '" aria-hidden="true"><span class="bd-strip__pic">' + pic + '</span>' + cap + '</li>';
    return '<li class="' + cls + '"><button type="button" class="bd-zoom bd-strip__pic" data-zoom data-group="bd-' + esc(b.slug) + '-more" data-caption="' + esc(b.name + ': ' + (i.caption || '')) + '">' +
      '<span class="sr-only">Open larger: </span>' + pic + '</button>' + cap + '</li>';
  }
  function stripHTML(b) {
    var items = stripItems(b);
    if (!items.length) return '';
    // The row repeats so it can slide forever; the copies are hidden from
    // screen readers and can't be focused.
    var copies = Math.max(2, Math.ceil(10 / items.length));
    var once = items.map(function (i) { return stripItemHTML(b, i, false); }).join('');
    var again = '';
    for (var c = 1; c < copies; c++) again += items.map(function (i) { return stripItemHTML(b, i, true); }).join('');
    return '<div class="bd-strip">' +
      '<p class="bd-strip__label bd-wrap"><span>More from ' + esc(b.name) + '</span><span class="bd-strip__hint">Logo variations and extra pieces · drag or swipe</span></p>' +
      '<div class="bd-strip__view" data-bd-strip data-copies="' + copies + '" tabindex="0" role="region" aria-label="' + esc('More ' + b.name + ' work. Scrolls sideways.') + '">' +
        '<ul class="bd-strip__run">' + once + again + '</ul></div></div>';
  }

  function lookingHTML(b) {
    var r = b.reflection || [];
    if (!r.length) return '';
    return '<div class="bd-looking bd-rise">' + r.map(function (x) {
      return '<div><p class="bd-looking__t">' + esc(x.title) + '</p><p>' + rich(x.text) + '</p></div>';
    }).join('') + '</div>';
  }

  function brandHTML(b, k, n) {
    var t = b.theme || {}, pp = paperOf(b);
    var style = '--b-ground:' + t.ground + ';--b-ink:' + t.ink + ';--b-accent:' + t.accent + ';--b-head:' + (t.heading || 'inherit') +
      ';--p-ink:' + pp.ink + ';--p-mark:' + pp.mark + ';--p-pen:' + pp.pen;
    return '<section class="bd-brand" id="bd-' + esc(b.slug) + '" data-brand="' + esc(b.slug) + '" data-tone="bscroll" aria-labelledby="bd-' + esc(b.slug) + '-h" style="' + esc(style) + '">' +
      bandHTML(b) +
      '<div class="bd-wrap">' +
        '<header class="bd-brand__head">' +
          '<p class="bd-brand__n">Brand ' + pad(k + 1) + ' of ' + pad(n) + ' · ' + esc(b.category) + '</p>' +
          '<h3 class="bd-brand__name" id="bd-' + esc(b.slug) + '-h" tabindex="-1">' + esc(b.name) + '</h3>' +
          '<p class="bd-brand__line">' + rich(b.line) + '</p>' +
        '</header>' +
        paperHTML(b, k, n) +
        gridHTML(b) +
      '</div>' +
      stripHTML(b) +
      '<div class="bd-wrap">' + lookingHTML(b) + '</div>' +
    '</section>';
  }

  /* ---------- 3. The whole scroll ---------- */
  function render(p) {
    var list = brandsOf(p);
    var jump = function (cls) {
      return '<nav class="bd-jump ' + cls + '" aria-label="Jump to a brand"><ul>' + list.map(function (b, k) {
        return '<li><a href="#project/branding/' + esc(b.slug) + '" data-bd-jump="' + esc(b.slug) + '" style="--c:' + esc(b.theme.accent) + ';--g:' + esc(b.theme.ground) + '">' +
          '<span class="bd-jump__dot" aria-hidden="true"></span><span class="bd-jump__n" aria-hidden="true">' + pad(k + 1) + '</span>' + esc(b.name) + '</a></li>';
      }).join('') + '</ul></nav>';
    };
    return '<div class="bd" data-bd-root>' +
      '<section class="bd-top" id="cs-cover" data-tone="bscroll" aria-labelledby="cs-title"><div class="bd-wrap">' +
        '<p class="bd-kicker">Branding &amp; visual identity</p>' +
        '<h2 class="bd-title" id="cs-title" tabindex="-1">' + esc((p.cover && p.cover.line) || p.title) + '</h2>' +
        (p.intro ? '<p class="bd-intro">' + rich(p.intro) + '</p>' : '') +
        '<dl class="bd-facts">' + (p.facts || []).map(function (f) { return '<div><dt>' + esc(f.label) + '</dt><dd>' + rich(f.value) + '</dd></div>'; }).join('') + '</dl>' +
        jump('bd-jump--top') +
      '</div></section>' +
      jump('bd-jump--stick') +
      list.map(function (b, k) { return brandHTML(b, k, list.length); }).join('') +
      '<section class="bd-out" id="bd-out" data-tone="bscroll" aria-label="Next project"><div class="bd-wrap">' +
        (p.next ? '<a class="bd-out__next" href="#project/' + esc(p.next.slug) + '"><span>Next project</span><b>' + esc(p.next.title) + '</b></a>' : '') +
        '<a class="bd-out__back" href="#work" data-cs-back>Back to all work</a>' +
      '</div></section>' +
    '</div>';
  }

  /* ---------- 4. Bringing it to life ---------- */
  function mount(ctx) {
    var p = ctx.project, sheet = ctx.sheet, scroller = ctx.scroller;
    var box = ctx.content.querySelector('[data-bd-root]');
    var reduce = ctx.reduceMotion;
    var list = brandsOf(p);
    var cleanups = [];
    function on(el, type, fn, opt) { if (!el) return; el.addEventListener(type, fn, opt); cleanups.push(function () { el.removeEventListener(type, fn, opt); }); }
    sheet.classList.add('bd-sheet');
    cleanups.push(function () { sheet.classList.remove('bd-sheet'); });

    // Each brand's own lettering for its name and band, plus Caveat for the notes
    var fonts = list.map(function (b) { return { id: b.slug, url: b.theme && b.theme.fonts }; })
      .concat([{ id: 'hand', url: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap' }]);
    fonts.forEach(function (f) {
      if (!f.url || document.querySelector('link[data-bd-font="' + f.id + '"]')) return;
      var l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = f.url; l.setAttribute('data-bd-font', f.id);
      document.head.appendChild(l);
    });

    function barH() { return parseFloat(getComputedStyle(sheet).getPropertyValue('--cs-bar-h')) || 60; }
    var stick = box.querySelector('.bd-jump--stick');
    function sectionOf(slug) { return box.querySelector('#bd-' + slug); }
    function topOf(el) { return scroller.scrollTop + el.getBoundingClientRect().top - scroller.getBoundingClientRect().top; }
    function goTo(slug, smooth) {
      var el = sectionOf(slug);
      if (!el) return;
      var stickH = stick && getComputedStyle(stick).display !== 'none' ? stick.offsetHeight : 0;
      var y = Math.max(0, topOf(el) - barH() - stickH + 1);
      if (ctx.lenis) ctx.lenis.scrollTo(y, smooth ? { duration: 1.2 } : { immediate: true, force: true });
      else scroller.scrollTo({ top: y, behavior: smooth && !reduce ? 'smooth' : 'auto' });
      var h = el.querySelector('.bd-brand__name');
      if (h && smooth) h.focus({ preventScroll: true });
    }

    // Reveals: the paper, the grid and the notes rise in once.
    var rise = box.querySelectorAll('.bd-rise');
    if (reduce || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(rise, function (el) { el.classList.add('is-in'); });
    } else {
      box.classList.add('bd-motion');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { root: scroller, rootMargin: '0px 0px -8% 0px' });
      Array.prototype.forEach.call(rise, function (el) { io.observe(el); });
      cleanups.push(function () { io.disconnect(); });
    }

    // Which brand is on screen: lights it up in the sticky row.
    var jumps = Array.prototype.slice.call(box.querySelectorAll('.bd-jump--stick [data-bd-jump]'));
    var secs = list.map(function (b) { return sectionOf(b.slug); });
    var cur = -2, raf = 0;
    function track() {
      raf = 0;
      var line = scroller.getBoundingClientRect().top + scroller.clientHeight * 0.4, k = -1;
      secs.forEach(function (s, j) { if (s && s.getBoundingClientRect().top <= line) k = j; });
      if (k === cur) return;
      cur = k;
      jumps.forEach(function (a, j) {
        if (j === k) {
          a.setAttribute('aria-current', 'true');
          var row = stick.querySelector('ul');
          if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.parentNode.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
        } else a.removeAttribute('aria-current');
      });
      stick.classList.toggle('is-on', k >= 0);
    }
    on(scroller, 'scroll', function () { if (!raf) raf = requestAnimationFrame(track); }, { passive: true });
    cleanups.push(function () { if (raf) cancelAnimationFrame(raf); });
    track();

    // The strips: slide slowly sideways, forever; stop while anyone is on them.
    var strips = Array.prototype.slice.call(box.querySelectorAll('[data-bd-strip]')).map(function (view) {
      var s = { view: view, held: false, seen: false, x: 0, copies: +view.getAttribute('data-copies') || 2 };
      function release() { s.held = false; s.x = view.scrollLeft; }
      ['pointerenter', 'focusin', 'touchstart'].forEach(function (t) { on(view, t, function () { s.held = true; }, { passive: true }); });
      on(view, 'pointerleave', release);
      on(view, 'focusout', function (e) { if (!view.contains(e.relatedTarget)) release(); });
      on(view, 'touchend', function () { setTimeout(release, 2500); }, { passive: true });
      // Drag with the mouse, like a swipe.
      var drag = null;
      function stopClick(e) { e.stopPropagation(); e.preventDefault(); }
      on(view, 'pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, left: view.scrollLeft, moved: false }; });
      on(window, 'pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x;
        if (Math.abs(dx) > 4) { drag.moved = true; view.classList.add('is-dragging'); }
        view.scrollLeft = drag.left - dx;
      });
      on(window, 'pointerup', function () {
        if (!drag) return;
        var moved = drag.moved; drag = null;
        view.classList.remove('is-dragging'); s.x = view.scrollLeft;
        if (moved) view.addEventListener('click', stopClick, { capture: true, once: true });
      });
      return s;
    });
    var last = 0, stripRaf = 0;
    function slide(now) {
      stripRaf = requestAnimationFrame(slide);
      var dt = Math.min(64, now - (last || now)); last = now;
      strips.forEach(function (s) {
        if (!s.seen || s.held) return;
        var loop = s.view.scrollWidth / s.copies;
        if (loop <= s.view.clientWidth * 0.2) return;
        s.x += dt * 0.035;
        if (s.x >= loop) s.x -= loop;
        s.view.scrollLeft = s.x;
      });
    }
    if (!reduce && strips.length) {
      if ('IntersectionObserver' in window) {
        var sio = new IntersectionObserver(function (es) {
          es.forEach(function (e) { strips.forEach(function (s) { if (s.view === e.target) s.seen = e.isIntersecting; }); });
        }, { root: scroller });
        strips.forEach(function (s) { sio.observe(s.view); });
        cleanups.push(function () { sio.disconnect(); });
      } else strips.forEach(function (s) { s.seen = true; });
      stripRaf = requestAnimationFrame(slide);
      cleanups.push(function () { cancelAnimationFrame(stripRaf); });
    }

    // The side list on wide screens: one line per brand.
    var glider = null;
    if (window.CaseGlider) {
      glider = window.CaseGlider({
        sheet: sheet, scroller: scroller, content: ctx.content, lenis: ctx.lenis, reduceMotion: reduce,
        cls: 'bd-glider', label: 'The brands',
        offset: function () { return barH() + 8; },
        items: list.map(function (b) {
          var el = sectionOf(b.slug);
          return { name: b.name, sub: b.category, el: el, focus: el && el.querySelector('.bd-brand__name'), colour: b.theme.accent };
        })
      });
      cleanups.push(function () { glider.destroy(); });
    }

    // Opened at a brand (#project/branding/<brand>): start there, and again
    // once the sheet has finished opening (it measures differently while it grows).
    var pending = ctx.page || null;
    if (pending) requestAnimationFrame(function () { goTo(pending, false); });

    return {
      route: function (page) {
        pending = null;
        if (page) { goTo(page, true); return; }
        if (ctx.lenis) ctx.lenis.scrollTo(0, { duration: 1.2 }); else scroller.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      },
      refresh: function () { if (pending) { goTo(pending, false); pending = null; } if (glider) glider.refresh(); },
      destroy: function () { cleanups.forEach(function (fn) { fn(); }); }
    };
  }

  worlds.brands = {
    css: 'css/worlds/brands.css',
    scripts: function (p) { return (p.brands || []).map(function (s) { return 'projects/branding/' + s + '.js'; }); },
    render: render,
    mount: mount
  };
})();
