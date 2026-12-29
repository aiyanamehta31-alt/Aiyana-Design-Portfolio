/* =====================================================================
   SKILLS · the room (her reference, Dec 2026: cards on the wall above a
   desk; clicking one opens it a little, right there, to show the work)

   - One card per skill that has real work (js/skills-data.js). Each card
     says the skill's name and the tools, with an "Open" pill.
   - If the cards are wider than the wall they drift slowly sideways, and
     stop while the pointer, a finger or the keyboard is on them.
   - Opening a card: the other cards step back, and its work spreads out on
     the wall from where the card was, each piece with its name under it.
     3D modelling gets a live model you can turn. "See all of it" opens the
     full skills sheet; "Back to the wall" (or Escape) closes it.
   - Below: her desk, with the pixel portrait and two lines beside it.
   ===================================================================== */
(function () {
  'use strict';

  var room = document.querySelector('[data-studio]');
  if (!room) return;
  var cardsBox = room.querySelector('[data-studio-cards]');
  var openBox = room.querySelector('[data-studio-open]');
  var meBox = room.querySelector('[data-studio-me]');
  var live = room.querySelector('[data-studio-live]');
  var me = window.SKILLS_ME || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>';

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

  /* ---------- Beside the desk: her portrait and two lines ---------- */
  meBox.innerHTML =
    (me.portrait ? '<img class="studio-me__face" src="' + esc(me.portrait) + '" width="96" height="114" alt="A pixel-art portrait of Aiyana." />' : '') +
    '<div class="studio-me__words">' +
      '<p class="studio-me__title">' + esc(me.title || 'Designer') + '</p>' +
      (me.notes ? '<p class="studio-me__note">' + esc(me.notes.about ? 'A ' + me.notes.about.replace(/^a /, '') : '') + ' Here to ' + esc(me.notes.here || '') + '</p>' : '') +
      ((me.tools || []).length ? '<p class="studio-me__tools"><span>I use</span> ' + me.tools.map(function (t) { return esc(t.name); }).join(' · ') + '</p>' : '') +
    '</div>';

  /* ---------- The cards on the wall ---------- */
  cardsBox.innerHTML = skills.map(function (s, k) {
    var cover = s.pieces[0];
    // A 3D set shows its first render on the card (the golden goat).
    var coverSrc = cover.type === 'model' && cover.renders && cover.renders.length ? cover.renders[0].src : cover.still;
    var tools = toolsOf(s);
    return '<li class="studio-card" style="--i:' + k + '">' +
      '<button type="button" class="studio-card__btn" data-studio-card="' + k + '" aria-label="' + esc(s.name) + '. Open to see the work.">' +
        '<span class="studio-card__head"><span class="studio-card__name">' + esc(s.name) + '</span>' +
          (tools.length ? '<span class="studio-card__tools">' + tools.map(esc).join(' · ') + '</span>' : '') + '</span>' +
        '<span class="studio-card__pic"><img src="' + esc(coverSrc) + '" alt="" decoding="async" draggable="false" /></span>' +
        '<span class="studio-card__open" aria-hidden="true">Open ' + PLUS + '</span>' +
      '</button></li>';
  }).join('');
  var cardBtns = Array.prototype.slice.call(cardsBox.querySelectorAll('[data-studio-card]'));

  // Drift: only when the cards don't fit. Held while anyone is on them.
  var drift = { raf: 0, held: false, dir: 1, last: 0 };
  function step(now) {
    drift.raf = requestAnimationFrame(step);
    var dt = Math.min(64, now - (drift.last || now)); drift.last = now;
    if (drift.held || room.classList.contains('is-open')) return;
    var max = cardsBox.scrollWidth - cardsBox.clientWidth;
    if (max <= 2) return;
    var x = cardsBox.scrollLeft + drift.dir * dt * 0.025;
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
  // What a skill spreads out on the wall: a 3D set gives a live model plus a
  // render of each animal; anything else gives each piece's image.
  function itemsOf(s) {
    var items = [];
    s.pieces.forEach(function (p) {
      if (p.type === 'model' && p.models) {
        items.push({ kind: 'model', piece: p });
        var seen = {};
        (p.renders || []).forEach(function (r) {
          var key = r.caption.split(',')[0];
          if (seen[key] || items.length >= 5) return;
          seen[key] = true;
          items.push({ kind: 'pic', src: r.src, title: key, alt: r.alt, ratio: '4 / 3' });
        });
      } else {
        items.push({ kind: 'pic', src: p.still, title: p.title, line: p.line, alt: p.alt, ratio: p.ratio || '4 / 5' });
      }
    });
    return items;
  }
  function itemHTML(it, k) {
    if (it.kind === 'model') {
      var p = it.piece;
      return '<li class="studio-item studio-item--model" data-k="' + k + '">' +
        '<div class="studio-item__frame studio-stage is-loading" data-studio-stage>' +
          '<img class="studio-stage__still" src="' + esc(p.models[0].still) + '" alt="' + esc(p.alt) + '" />' +
          '<canvas class="studio-stage__canvas" aria-label="' + esc(p.models[0].name) + ', a 3D model. Drag, or use the arrow keys, to turn it." tabindex="0"></canvas>' +
          '<span class="studio-stage__hint" aria-hidden="true">Drag to turn</span>' +
        '</div>' +
        '<div class="studio-pick" role="group" aria-label="Choose a model">' + p.models.map(function (m, j) {
          return '<button type="button" data-studio-pick="' + j + '" aria-pressed="' + (j === 0) + '">' + esc(m.name) + '</button>';
        }).join('') + '</div>' +
        '<p class="studio-item__name">' + esc(p.title) + ' <span>· live 3D</span></p>' +
      '</li>';
    }
    return '<li class="studio-item" data-k="' + k + '">' +
      '<figure><span class="studio-item__frame" style="aspect-ratio:' + it.ratio + '"><img src="' + esc(it.src) + '" alt="' + esc(it.alt || '') + '" loading="lazy" decoding="async" /></span>' +
      '<figcaption><span class="studio-item__name">' + esc(it.title) + '</span>' + (it.line ? '<span class="studio-item__line">' + esc(it.line) + '</span>' : '') + '</figcaption></figure></li>';
  }
  // Where each piece sits: the first in the middle, the rest in two columns
  // either side, lower ones nudged in so it reads as pinned up by hand.
  function placeItems(list, n) {
    Array.prototype.forEach.call(list.children, function (li, k) {
      if (n === 2) { li.style.gridColumn = k === 0 ? '3 / 7' : '7 / 11'; li.style.gridRow = '1'; li.classList.toggle('is-low', k === 1); return; }
      if (n === 1) { li.style.gridColumn = '4 / 10'; return; }
      var rows = Math.max(1, Math.ceil((n - 1) / 2));
      if (k === 0) { li.style.gridColumn = '5 / 9'; li.style.gridRow = '1 / span ' + rows; return; }
      li.style.gridColumn = k % 2 ? '1 / 5' : '9 / 13';
      li.style.gridRow = String(Math.ceil(k / 2));
      li.classList.add(k % 2 ? 'is-left' : 'is-right');
      if (k > 2) li.classList.add('is-low');
    });
  }

  var openK = -1, viewer = null, closing = 0;
  function open(k) {
    var s = skills[k];
    if (!s) return;
    openK = k;
    var from = cardBtns[k].getBoundingClientRect();
    var items = itemsOf(s), tools = toolsOf(s);
    openBox.innerHTML =
      '<div class="studio-open__head">' +
        '<p class="studio-open__kicker">Skill ' + String(k + 1).padStart(2, '0') + ' of ' + String(skills.length).padStart(2, '0') + '</p>' +
        '<h3 class="studio-open__title" tabindex="-1">' + esc(s.name) + '</h3>' +
        '<p class="studio-open__line">' + esc(s.line) + '</p>' +
        (tools.length ? '<p class="studio-open__tools">Made with ' + tools.map(esc).join(', ') + '</p>' : '') +
      '</div>' +
      '<ul class="studio-spread" data-n="' + items.length + '">' + items.map(itemHTML).join('') + '</ul>' +
      '<div class="studio-open__actions">' +
        '<a class="studio-btn studio-btn--solid" href="#project/skills/' + esc(s.slug) + '">See all of it ' + ARROW + '</a>' +
        '<button type="button" class="studio-btn" data-studio-close>Back to the wall</button>' +
      '</div>';
    var list = openBox.querySelector('.studio-spread');
    placeItems(list, items.length);
    clearTimeout(closing);
    room.classList.add('is-open');
    openBox.hidden = false;
    // Each piece comes out of the card it was in.
    if (!reduce) {
      var lis = Array.prototype.slice.call(list.children);
      lis.forEach(function (li) {
        var r = li.getBoundingClientRect();
        var dx = (from.left + from.width / 2) - (r.left + r.width / 2), dy = (from.top + from.height / 2) - (r.top + r.height / 2);
        li.style.transition = 'none';
        li.style.transform = 'translate(' + dx.toFixed(0) + 'px,' + dy.toFixed(0) + 'px) scale(0.4)';
        li.style.opacity = '0';
      });
      void list.offsetWidth;
      lis.forEach(function (li, j) {
        li.style.transition = 'transform 760ms var(--ease-out) ' + (j * 60) + 'ms, opacity 400ms ease ' + (j * 60) + 'ms';
        li.style.transform = ''; li.style.opacity = '';
      });
    }
    openBox.querySelector('.studio-open__title').focus({ preventScroll: true });
    var top = room.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * 0.4) room.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    mountModel(s);
    say(s.name + ' opened. ' + items.length + ' pieces.');
  }
  function close(keepFocus) {
    if (openK < 0) return;
    var k = openK; openK = -1;
    if (viewer) { viewer.destroy(); viewer = null; }
    room.classList.remove('is-open');
    room.classList.add('is-closing');
    closing = setTimeout(function () { openBox.hidden = true; openBox.innerHTML = ''; room.classList.remove('is-closing'); }, reduce ? 0 : 320);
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
    if (b) open(+b.getAttribute('data-studio-card'));
  });
  openBox.addEventListener('click', function (e) {
    if (e.target.closest('[data-studio-close]')) close();
    // The full sheet opens over the page; the wall is tidy again under it.
    if (e.target.closest('a[href^="#project/"]')) setTimeout(function () { close(true); }, 600);
  });
  room.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openK >= 0) { e.preventDefault(); close(); } });
})();
