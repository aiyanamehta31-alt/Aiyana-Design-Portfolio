/* =====================================================================
   SKILLS · the room (her Pinterest reference: paper cards hung in a row on
   a big wall above a desk; picking one melts its frame away, its picture
   grows big and misty on the wall with a label for each part of the story,
   and the other cards slide off to the edges)

   - One card per skill that has real work (js/skills-data.js): its name,
     the tools, and the first piece filling the bottom of the card, with a
     soft copy of that picture spilling past the card's edges. The whole
     card is the button; a small "+" in its corner says it opens.
   - If the cards are wider than the room they drift slowly sideways, and
     stop while the pointer, a finger or the keyboard is on them.
   - Opening a card: the picture flies from the card to the middle of the
     wall and grows; the title sits top right of it; down the left, a label
     with a small round thumbnail for each piece (click one to show it).
     3D modelling shows a live model you can turn. The nearest other cards
     peek in at the edges, and clicking one switches to it. "See all of it"
     opens the full skills sheet; the round button, "Back to the wall" or
     Escape closes it.
   ===================================================================== */
(function () {
  'use strict';

  var room = document.querySelector('[data-studio]');
  if (!room) return;
  var cardsBox = room.querySelector('[data-studio-cards]');
  var openBox = room.querySelector('[data-studio-open]');
  var listBox = room.querySelector('[data-studio-list]');
  var live = room.querySelector('[data-studio-live]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = window.matchMedia('(max-width: 760px)');
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12M6 12h12"/></svg>';

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function real(t) { return t && !/\[NEEDS FROM AIYANA/.test(t); }
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }

  // Only skills with real work, and only their real pieces.
  var skills = (window.SKILLS || []).map(function (s) {
    var pieces = (s.pieces || []).filter(function (p) { return !p.placeholder; });
    return pieces.length ? { slug: s.slug, name: s.name, line: s.line || pieces[0].line, pieces: pieces } : null;
  }).filter(Boolean);
  function toolsOf(s) {
    var seen = {};
    s.pieces.forEach(function (p) { (p.tools || []).forEach(function (t) { if (real(t)) seen[t] = true; }); });
    return Object.keys(seen);
  }
  // A 3D set shows its first render on the card (the golden goat).
  function coverOf(s) {
    var c = s.pieces[0];
    return c.type === 'model' && c.renders && c.renders.length ? c.renders[0].src : c.still;
  }
  // What the opened card can show, the cover first. A 3D set: the golden
  // goat render, then each model live.
  function viewsOf(s) {
    var out = [];
    s.pieces.forEach(function (p) {
      if (p.type === 'model' && p.models) {
        var r = p.renders && p.renders[0];
        if (r) out.push({ kind: 'pic', src: r.src, thumb: r.src, title: r.caption, line: 'A Blender render.', alt: r.alt });
        p.models.forEach(function (m) {
          out.push({ kind: 'model', src: m.src, still: m.still, thumb: m.still, title: m.name, line: m.line + ' Drag it to turn it.', alt: p.alt });
        });
      } else {
        out.push({ kind: 'pic', src: p.still, thumb: p.still, title: p.title, line: p.line, alt: p.alt });
      }
    });
    return out.slice(0, 6);
  }

  /* ---------- The corner label: what's on the wall ---------- */
  if (listBox) listBox.textContent = skills.map(function (s) { return s.name.replace(/ and animation$/, ''); }).join(', ');

  /* ---------- The cards on the wall ---------- */
  cardsBox.innerHTML = skills.map(function (s, k) {
    var tools = toolsOf(s), cover = esc(coverOf(s));
    return '<li class="studio-card">' +
      '<span class="studio-card__glow" aria-hidden="true"><img src="' + cover + '" alt="" decoding="async" /></span>' +
      '<button type="button" class="studio-paper" data-studio-card="' + k + '" aria-label="' + esc(s.name) + '. Open to see the work.">' +
        '<span class="studio-paper__head"><span class="studio-paper__name">' + esc(s.name) + '</span>' +
          (tools.length ? '<span class="studio-paper__tools">' + tools.map(esc).join(' · ') + '</span>' : '') + '</span>' +
        '<span class="studio-paper__pic"><img src="' + cover + '" alt="" decoding="async" draggable="false" /></span>' +
        '<span class="studio-paper__plus" aria-hidden="true">' + PLUS + '</span>' +
      '</button></li>';
  }).join('');
  var cardLis = Array.prototype.slice.call(cardsBox.children);
  var cardBtns = cardLis.map(function (li) { return li.querySelector('[data-studio-card]'); });

  // Drift: only when the cards don't fit. Held while anyone is on them.
  var drift = { raf: 0, held: false, dir: 1, last: 0 };
  function step(now) {
    drift.raf = requestAnimationFrame(step);
    var dt = Math.min(64, now - (drift.last || now)); drift.last = now;
    if (drift.held || openK >= 0) return;
    var max = cardsBox.scrollWidth - cardsBox.clientWidth;
    if (max <= 2) return;
    var x = cardsBox.scrollLeft + drift.dir * dt * 0.022;
    if (x >= max) { x = max; drift.dir = -1; } else if (x <= 0) { x = 0; drift.dir = 1; }
    cardsBox.scrollLeft = x;
  }
  if (!reduce) {
    ['pointerenter', 'focusin', 'touchstart'].forEach(function (t) { cardsBox.addEventListener(t, function () { drift.held = true; }, { passive: true }); });
    cardsBox.addEventListener('pointerleave', function () { drift.held = false; });
    cardsBox.addEventListener('focusout', function (e) { if (!cardsBox.contains(e.relatedTarget)) drift.held = false; });
    cardsBox.addEventListener('touchend', function () { setTimeout(function () { drift.held = false; }, 3000); }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { if (!drift.raf) { drift.last = 0; drift.raf = requestAnimationFrame(step); } }
        else { cancelAnimationFrame(drift.raf); drift.raf = 0; }
      }).observe(room);
    }
  }

  /* ---------- Opening a card ---------- */
  var openK = -1, views = [], viewer = null, modelReady = null, closing = 0;

  // The other cards: the nearest on each side peeks in at the edge, the rest go.
  function sendAside(k) {
    // Measured from layout (offsetLeft), so a card that is still moving doesn't throw it off.
    var W = cardsBox.clientWidth, sl = cardsBox.scrollLeft;
    cardLis.forEach(function (li, j) {
      if (j === k) { li.style.transform = ''; li.setAttribute('data-side', 'me'); return; }
      var x = li.offsetLeft - sl, w = li.offsetWidth;
      var near = j === k - 1 || j === k + 1;
      var target = j < k ? -w * (near ? 0.6 : 1.4) : W - w * (near ? 0.4 : -0.4);
      li.style.transform = 'translateX(' + (target - x).toFixed(0) + 'px)';
      li.setAttribute('data-side', near ? 'peek' : 'gone');
      cardBtns[j].tabIndex = near ? 0 : -1;
    });
  }
  function putBack() {
    cardLis.forEach(function (li, j) { li.style.transform = ''; li.removeAttribute('data-side'); cardBtns[j].tabIndex = 0; });
  }

  function render(s) {
    views = viewsOf(s);
    var first = views[0];
    var cardImg = cardBtns[openK].querySelector('.studio-paper__pic img');
    var size = cardImg.naturalWidth ? ' width="' + cardImg.naturalWidth + '" height="' + cardImg.naturalHeight + '"' : '';
    var hasModel = views.some(function (v) { return v.kind === 'model'; });
    openBox.innerHTML =
      '<div class="studio-view" data-studio-view>' +
        '<span class="studio-view__glow" aria-hidden="true"><img src="' + esc(first.src) + '" alt="" decoding="async" /></span>' +
        '<img class="studio-view__pic" src="' + esc(first.src) + '" alt="' + esc(first.alt || '') + '"' + size + ' decoding="async" draggable="false" />' +
        (hasModel ? '<div class="studio-stage is-loading" data-studio-stage>' +
          '<img class="studio-stage__still" src="" alt="" />' +
          '<canvas class="studio-stage__canvas" tabindex="0"></canvas>' +
          '<span class="studio-stage__hint" aria-hidden="true">Drag to turn</span>' +
        '</div>' : '') +
      '</div>' +
      '<button type="button" class="studio-x" data-studio-close aria-label="Back to the wall">' + PLUS + '</button>' +
      '<div class="studio-title">' +
        '<p class="studio-title__kicker">' + esc(s.name) + '</p>' +
        '<h3 class="studio-title__name" tabindex="-1" data-studio-name>' + esc(first.title) + '</h3>' +
        '<p class="studio-title__line" data-studio-line>' + esc(first.line || '') + '</p>' +
        '<div class="studio-title__actions">' +
          '<a class="studio-btn studio-btn--solid" href="#project/skills/' + esc(s.slug) + '">See all of it ' + ARROW + '</a>' +
          '<button type="button" class="studio-btn" data-studio-close>Back to the wall</button>' +
        '</div>' +
      '</div>' +
      (views.length > 1 ? '<ul class="studio-marks" aria-label="' + esc(s.name) + ': pieces">' + views.map(function (v, j) {
        return '<li style="--j:' + j + '"><button type="button" class="studio-mark" data-studio-mark="' + j + '" aria-pressed="' + (j === 0) + '">' +
          '<img src="' + esc(v.thumb) + '" alt="" loading="lazy" decoding="async" />' + esc(v.title) + '</button></li>';
      }).join('') + '</ul>' : '');
    if (hasModel) {
      var canvas = openBox.querySelector('canvas');
      try { viewer = window.ModelViewer ? window.ModelViewer.create(canvas, {}) : null; } catch (e) { viewer = null; }
      if (!viewer) openBox.querySelector('[data-studio-stage]').classList.add('is-flat');
    }
  }

  function show(j) {
    var v = views[j];
    if (!v) return;
    var view = openBox.querySelector('[data-studio-view]');
    var pic = view.querySelector('.studio-view__pic'), glow = view.querySelector('.studio-view__glow img');
    openBox.querySelectorAll('[data-studio-mark]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-studio-mark') === j)); });
    openBox.querySelector('[data-studio-name]').textContent = v.title;
    openBox.querySelector('[data-studio-line]').textContent = v.line || '';
    if (v.kind === 'model') {
      var stage = view.querySelector('[data-studio-stage]'), canvas = stage.querySelector('canvas');
      view.classList.add('is-model');
      placeX();
      stage.querySelector('.studio-stage__still').src = v.still;
      canvas.setAttribute('aria-label', v.title + ', a 3D model. Drag, or use the arrow keys, to turn it.');
      if (viewer) {
        stage.classList.add('is-loading');
        var want = v.src; modelReady = want;
        viewer.load(want).then(function () { if (modelReady === want) stage.classList.remove('is-loading'); }, function () { stage.classList.add('is-flat'); });
      }
    } else {
      view.classList.remove('is-model');
      placeX();
      if (pic.getAttribute('src') === v.src) return;
      pic.classList.add('is-fading');
      var next = new Image();
      next.onload = next.onerror = function () {
        setTimeout(function () {
          pic.removeAttribute('width'); pic.removeAttribute('height');
          pic.src = v.src; pic.alt = v.alt || ''; glow.src = v.src;
          pic.classList.remove('is-fading');
          if (pic.complete) placeX(); else pic.onload = placeX;
        }, reduce ? 0 : 200);
      };
      next.src = v.src;
    }
    say(v.title + '. ' + (v.line || ''));
  }

  // The round button sits on the picture's lower-left corner, like the
  // reference's red "+". Measured from layout, so the fly-in doesn't move it.
  function placeX() {
    var x = openBox.querySelector('.studio-x'), view = openBox.querySelector('[data-studio-view]');
    if (!x || !view || narrow.matches) { if (x) x.style.left = x.style.top = ''; return; }
    var model = view.classList.contains('is-model');
    var el = model ? view.querySelector('[data-studio-stage]') : view.querySelector('.studio-view__pic');
    if (!el || !el.offsetWidth) return;
    var left = view.offsetLeft - view.offsetWidth / 2 + el.offsetLeft, top = view.offsetTop + el.offsetTop;
    x.style.left = (left + el.offsetWidth * (model ? 0.12 : 0.14) - 22).toFixed(0) + 'px';
    x.style.top = (top + el.offsetHeight * (model ? 0.78 : 0.8) - 22).toFixed(0) + 'px';
  }

  function open(k) {
    var s = skills[k];
    if (!s) return;
    var switching = openK >= 0;
    if (viewer) { viewer.destroy(); viewer = null; }
    openK = k;
    var from = cardBtns[k].querySelector('.studio-paper__pic').getBoundingClientRect();
    render(s);
    clearTimeout(closing);
    room.classList.remove('is-closing');
    room.classList.add('is-open');
    openBox.hidden = false;
    sendAside(k);

    // The picture flies out of the card and grows on the wall.
    if (!reduce && !switching && !narrow.matches) {
      var pic = openBox.querySelector('.studio-view__pic');
      var to = pic.getBoundingClientRect();
      if (to.width) {
        var sc = Math.max(from.width / to.width, from.height / to.height);
        pic.style.transition = 'none';
        pic.style.transform = 'translate(' + ((from.left + from.width / 2) - (to.left + to.width / 2)).toFixed(0) + 'px,' +
          ((from.top + from.height / 2) - (to.top + to.height / 2)).toFixed(0) + 'px) scale(' + sc.toFixed(3) + ')';
        void pic.offsetWidth;
        pic.style.transition = 'transform 820ms var(--ease-out), opacity 360ms ease';
        pic.style.transform = '';
      }
    }
    openBox.querySelector('[data-studio-name]').focus({ preventScroll: true });
    var top = room.getBoundingClientRect().top;
    if (narrow.matches || top < -40 || top > innerHeight * 0.35) room.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    var p0 = openBox.querySelector('.studio-view__pic');
    if (p0.complete) placeX(); else p0.addEventListener('load', placeX, { once: true });
    if (views[0].kind === 'model') show(0);
    say(s.name + ' opened. ' + views.length + (views.length === 1 ? ' piece.' : ' pieces.'));
  }
  function close(keepFocus) {
    if (openK < 0) return;
    var k = openK; openK = -1;
    if (viewer) { viewer.destroy(); viewer = null; }
    room.classList.remove('is-open');
    room.classList.add('is-closing');
    putBack();
    closing = setTimeout(function () {
      openBox.hidden = true; openBox.innerHTML = '';
      room.classList.remove('is-closing');
    }, reduce ? 0 : 400);
    if (!keepFocus) { cardBtns[k].focus({ preventScroll: true }); say('Back to the wall.'); }
  }

  cardsBox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-studio-card]');
    if (!b) return;
    var k = +b.getAttribute('data-studio-card');
    if (k !== openK) open(k);
  });
  openBox.addEventListener('click', function (e) {
    var m = e.target.closest('[data-studio-mark]');
    if (m) { show(+m.getAttribute('data-studio-mark')); return; }
    if (e.target.closest('[data-studio-close]')) { close(); return; }
    // The full sheet opens over the page; the wall is tidy again under it.
    if (e.target.closest('a[href^="#project/"]')) setTimeout(function () { close(true); }, 600);
  });
  room.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openK >= 0) { e.preventDefault(); close(); } });
  // A resize while open: put the peeking cards back at the edges.
  window.addEventListener('resize', function () { if (openK >= 0) { sendAside(openK); placeX(); } });
})();
