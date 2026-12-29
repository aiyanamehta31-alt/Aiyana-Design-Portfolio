/* =====================================================================
   SKILLS · the room (her Pinterest reference, Dec 2026: white paper cards
   hung in a row on a big wall above a desk; picking one sends the others
   away and its picture spills out of the card onto the wall)

   - One card per skill that has real work (js/skills-data.js): its name,
     the tools, and the first piece filling the bottom of the card. The
     whole card is the button; a small "+" in its corner says it opens.
   - If the cards are wider than the wall they drift slowly sideways, and
     stop while the pointer, a finger or the keyboard is on them.
   - Opening a card (2026-12-30 rebuild): the other cards slide off to the
     sides, the picked one glides to the middle, its cover spreads out
     behind it like mist on the wall, and the skill's other pieces appear
     on the wall around it, frameless, each with a small label.
     3D modelling gets a live model you can turn. "See all of it" opens the
     full skills sheet; "Back to the wall" (or Escape) closes it.
   - Bottom left, like the reference's "Stories" corner: "Skills" and the
     names of the skills on the wall.
   - The wall is pale in light mode and dim in dark mode (her call).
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

  /* ---------- The corner label: what's on the wall ---------- */
  if (listBox) listBox.textContent = skills.map(function (s) { return s.name.replace(/ and animation$/, ''); }).join(', ');

  /* ---------- The cards on the wall ---------- */
  function paperHTML(s, heading) {
    var tools = toolsOf(s);
    var name = heading ? '<h3 class="studio-paper__name" tabindex="-1">' + esc(s.name) + '</h3>' : '<span class="studio-paper__name">' + esc(s.name) + '</span>';
    return '<span class="studio-paper__head">' + name +
        (tools.length ? '<span class="studio-paper__tools">' + tools.map(esc).join(' · ') + '</span>' : '') + '</span>' +
      '<span class="studio-paper__pic"><img src="' + esc(coverOf(s)) + '" alt="" decoding="async" draggable="false" /></span>';
  }
  cardsBox.innerHTML = skills.map(function (s, k) {
    return '<li class="studio-card" style="--i:' + k + '">' +
      '<button type="button" class="studio-paper studio-card__btn" data-studio-card="' + k + '" aria-label="' + esc(s.name) + '. Open to see the work.">' +
        paperHTML(s, false) +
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
    if (drift.held || room.classList.contains('is-open')) return;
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
  // What spills onto the wall: every piece but the cover (which stays on the
  // card), at most four. A 3D set gives its live model plus one render of
  // each other animal.
  function itemsOf(s) {
    var items = [], cover = coverOf(s);
    s.pieces.forEach(function (p, j) {
      if (p.type === 'model' && p.models) {
        items.push({ kind: 'model', piece: p });
        var seen = {};
        (p.renders || []).forEach(function (r) {
          var key = r.caption.split(',')[0];
          if (seen[key] || r.src === cover) { seen[key] = true; return; }
          seen[key] = true;
          items.push({ kind: 'pic', src: r.src, title: key, line: 'Rendered in Blender', alt: r.alt });
        });
      } else if (j > 0) {
        items.push({ kind: 'pic', src: p.still, title: p.title, line: p.line, alt: p.alt });
      }
    });
    return items.slice(0, 4);
  }
  function itemHTML(it, k) {
    if (it.kind === 'model') {
      var p = it.piece;
      return '<li class="studio-item studio-item--model" data-slot="' + k + '">' +
        '<div class="studio-stage is-loading" data-studio-stage>' +
          '<img class="studio-stage__still" src="' + esc(p.models[0].still) + '" alt="' + esc(p.alt) + '" />' +
          '<canvas class="studio-stage__canvas" aria-label="' + esc(p.models[0].name) + ', a 3D model. Drag, or use the arrow keys, to turn it." tabindex="0"></canvas>' +
          '<span class="studio-stage__hint" aria-hidden="true">Drag to turn</span>' +
        '</div>' +
        '<div class="studio-pick" role="group" aria-label="Choose a model">' + p.models.map(function (m, j) {
          return '<button type="button" data-studio-pick="' + j + '" aria-pressed="' + (j === 0) + '">' + esc(m.name) + '</button>';
        }).join('') + '</div>' +
      '</li>';
    }
    return '<li class="studio-item" data-slot="' + k + '">' +
      '<figure><span class="studio-item__pic"><img src="' + esc(it.src) + '" alt="' + esc(it.alt || '') + '" loading="lazy" decoding="async" /></span>' +
      '<figcaption><span class="studio-item__name">' + esc(it.title) + '</span>' + (it.line ? '<span class="studio-item__line">' + esc(it.line) + '</span>' : '') + '</figcaption></figure></li>';
  }

  var openK = -1, viewer = null, closing = 0;
  function open(k) {
    var s = skills[k];
    if (!s) return;
    openK = k;
    var from = cardBtns[k].getBoundingClientRect();
    var items = itemsOf(s);
    openBox.innerHTML =
      '<div class="studio-scene">' +
        '<span class="studio-spill" aria-hidden="true"><img src="' + esc(coverOf(s)) + '" alt="" decoding="async" /></span>' +
        '<ul class="studio-spread" data-n="' + items.length + '">' + items.map(itemHTML).join('') + '</ul>' +
        '<div class="studio-paper studio-hero">' + paperHTML(s, true) + '</div>' +
      '</div>' +
      '<div class="studio-open__foot">' +
        '<p class="studio-open__line">' + esc(s.line) + '</p>' +
        '<div class="studio-open__actions">' +
          '<a class="studio-btn studio-btn--solid" href="#project/skills/' + esc(s.slug) + '">See all of it ' + ARROW + '</a>' +
          '<button type="button" class="studio-btn" data-studio-close>Back to the wall</button>' +
        '</div>' +
      '</div>';
    // The other cards slide off to their side; the picked one hands over to the copy in the middle.
    cardLis.forEach(function (li, j) { li.setAttribute('data-side', j < k ? 'l' : j > k ? 'r' : 'me'); });
    clearTimeout(closing);
    room.classList.remove('is-closing');
    room.classList.add('is-open');
    openBox.hidden = false;

    if (!reduce) {
      var hero = openBox.querySelector('.studio-hero');
      var to = hero.getBoundingClientRect();
      var dx = (from.left + from.width / 2) - (to.left + to.width / 2);
      var dy = (from.top + from.height / 2) - (to.top + to.height / 2);
      hero.style.transition = 'none';
      hero.style.transform = 'translate(' + dx.toFixed(0) + 'px,' + dy.toFixed(0) + 'px) scale(' + (from.width / to.width).toFixed(3) + ')';
      // Each piece comes out from behind the card.
      var cx = to.left + to.width / 2, cy = to.top + to.height / 2;
      var lis = Array.prototype.slice.call(openBox.querySelectorAll('.studio-item'));
      lis.forEach(function (li) {
        var r = li.getBoundingClientRect();
        li.style.transition = 'none';
        li.style.transform = 'translate(' + (cx - (r.left + r.width / 2)).toFixed(0) + 'px,' + (cy - (r.top + r.height / 2)).toFixed(0) + 'px) scale(0.35)';
        li.style.opacity = '0';
      });
      void openBox.offsetWidth;
      hero.style.transition = 'transform 720ms var(--ease-out)';
      hero.style.transform = '';
      lis.forEach(function (li, j) {
        var d = 260 + j * 90;
        li.style.transition = 'transform 900ms var(--ease-out) ' + d + 'ms, opacity 500ms ease ' + d + 'ms';
        li.style.transform = ''; li.style.opacity = '';
      });
    }
    openBox.querySelector('.studio-paper__name').focus({ preventScroll: true });
    var top = room.getBoundingClientRect().top;
    if (top < -40 || top > innerHeight * 0.35) room.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    mountModel(s);
    say(s.name + ' opened. ' + (items.length + 1) + ' pieces.');
  }
  function close(keepFocus) {
    if (openK < 0) return;
    var k = openK; openK = -1;
    if (viewer) { viewer.destroy(); viewer = null; }
    room.classList.remove('is-open');
    room.classList.add('is-closing');
    closing = setTimeout(function () {
      openBox.hidden = true; openBox.innerHTML = '';
      room.classList.remove('is-closing');
      cardLis.forEach(function (li) { li.removeAttribute('data-side'); });
    }, reduce ? 0 : 420);
    if (!keepFocus) { cardBtns[k].focus({ preventScroll: true }); say('Back to the wall.'); }
  }

  function mountModel(s) {
    var box = openBox.querySelector('[data-studio-stage]');
    if (!box) return;
    var piece = s.pieces.filter(function (p) { return p.type === 'model'; })[0];
    var canvas = box.querySelector('canvas'), still = box.querySelector('.studio-stage__still');
    var picks = Array.prototype.slice.call(openBox.querySelectorAll('[data-studio-pick]'));
    viewer = window.ModelViewer ? window.ModelViewer.create(canvas, {}) : null;
    if (!viewer) box.classList.add('is-flat');
    function choose(j) {
      var m = piece.models[j];
      picks.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === j)); });
      still.src = m.still;
      canvas.setAttribute('aria-label', m.name + ', a 3D model. Drag, or use the arrow keys, to turn it.');
      if (!viewer) return;
      box.classList.add('is-loading');
      viewer.load(m.src).then(function () { box.classList.remove('is-loading'); }, function () { box.classList.add('is-flat'); });
    }
    picks.forEach(function (b) { b.addEventListener('click', function () { choose(+b.getAttribute('data-studio-pick')); }); });
    choose(0);
  }

  cardsBox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-studio-card]');
    if (b && openK < 0) open(+b.getAttribute('data-studio-card'));
  });
  openBox.addEventListener('click', function (e) {
    if (e.target.closest('[data-studio-close]')) close();
    // The full sheet opens over the page; the wall is tidy again under it.
    if (e.target.closest('a[href^="#project/"]')) setTimeout(function () { close(true); }, 600);
  });
  room.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openK >= 0) { e.preventDefault(); close(); } });
})();
