/* =====================================================================
   SKILLS GALLERIES · every piece of one skill, in the glass sheet
   #project/skills/<skill>. Each piece opens in the glass lightbox.
   The work comes from js/skills-data.js (window.SKILLS), so adding work
   to the stage adds it here too.
   ===================================================================== */
(function () {
  'use strict';
  var worlds = window.CASE_WORLDS = window.CASE_WORLDS || {};

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rich(v) { return esc(v).replace(/\[NEEDS FROM AIYANA[^\]]*\]/g, function (m) { return '<mark class="needs">' + m + '</mark>'; }); }
  // Only skills with real work, and only their real pieces (her call, Dec 2026:
  // a skill shows once its work is in). Same rule as the room (js/home/studio.js).
  function shown() {
    return (window.SKILLS || []).map(function (s) {
      var pieces = (s.pieces || []).filter(function (p) { return !p.placeholder; });
      return pieces.length ? { slug: s.slug, name: s.name, pieces: pieces } : null;
    }).filter(Boolean);
  }
  function skillOf(slug) {
    var all = shown();
    return all.filter(function (s) { return s.slug === slug; })[0] || all[0];
  }

  function galleryHTML(slug) {
    var all = shown();
    var s = skillOf(slug);
    if (!s) return '';
    var i = all.indexOf(s);
    return '<section class="cs-section sk-world" id="cs-cover" data-tone="skills" aria-labelledby="cs-title"><div class="sk-wrap">' +
      '<p class="sk-label">Skills</p>' +
      '<h2 class="sk-title" id="cs-title" tabindex="-1">' + esc(s.name) + '</h2>' +
      '<nav class="sk-tabs" aria-label="Other skills">' + all.map(function (o, k) {
        return '<a class="sk-tab" href="#project/skills/' + esc(o.slug) + '"' + (o === s ? ' aria-current="page"' : '') + '>' + esc(o.name) + '</a>';
      }).join('') + '</nav>' +
      '<ul class="sk-grid">' + s.pieces.map(function (p) {
        if (p.type === 'model' && p.models && p.models.length) return modelSetHTML(p);
        var title = p.title.replace(/\[NEEDS FROM AIYANA[^\]]*\]/g, 'Placeholder');
        return '<li class="sk-piece">' +
          '<button type="button" class="sk-zoom" data-zoom data-group="skill" data-caption="' + esc(title) + '">' +
            '<span class="sr-only">Open larger: </span><img src="' + esc(p.still) + '" width="800" height="1000"' + (p.ratio ? ' style="aspect-ratio:' + esc(p.ratio) + '"' : '') + ' alt="' + esc(p.alt || '') + '" loading="lazy" decoding="async" /></button>' +
          (p.placeholder ? '<p class="sk-badge">Placeholder</p>' : '') +
          '<h3>' + rich(p.title) + '</h3><p>' + rich(p.line) + '</p>' +
          '<ul class="sk-tools">' + (p.tools || []).map(function (t) { return '<li>' + rich(t) + '</li>'; }).join('') + '</ul>' +
          (p.href ? '<a class="sk-link" href="' + esc(p.href) + '">See the project<span class="sr-only">: ' + esc(title) + '</span> <span aria-hidden="true">→</span></a>' : '') + '</li>';
      }).join('') + '</ul>' +
      '<a class="sk-back" href="#skills" data-cs-back>Back to Skills</a>' +
    '</div></section>';
  }

  /* A set of 3D models: one live viewer, buttons to switch, her renders below */
  function modelSetHTML(p) {
    var first = p.models[0];
    return '<li class="sk-piece sk-set">' +
      '<div class="sk-set__head"><h3>' + rich(p.title) + '</h3><p>' + rich(p.line) + '</p>' +
        '<ul class="sk-tools">' + (p.tools || []).map(function (t) { return '<li>' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="sk-stage is-loading" data-mv>' +
        '<canvas class="sk-stage__canvas" tabindex="0" role="img" aria-label="' + esc('3D model of the ' + first.name.toLowerCase() + '. Drag, or use the arrow keys, to turn it.') + '"></canvas>' +
        '<img class="sk-stage__still" src="' + esc(first.still) + '" width="480" height="360" alt="' + esc(first.name) + '" />' +
        '<div class="sk-stage__cap" aria-live="polite"><strong data-mv-name>' + esc(first.name) + '</strong><span data-mv-line>' + esc(first.line) + '</span></div>' +
        '<p class="sk-stage__hint" aria-hidden="true">Drag to turn</p>' +
        '<p class="sk-stage__wait" aria-hidden="true">Loading the model</p>' +
      '</div>' +
      '<div class="sk-pick" role="group" aria-label="Choose a model">' + p.models.map(function (m, k) {
        return '<button type="button" class="sk-pick__btn" data-mv-pick="' + k + '" aria-pressed="' + (k === 0) + '">' +
          '<img src="' + esc(m.still) + '" width="480" height="360" alt="" loading="lazy" decoding="async" /><span>' + esc(m.name) + '</span></button>';
      }).join('') + '</div>' +
      (p.renders && p.renders.length ? '<h4 class="sk-set__sub">Rendered in Blender</h4><ul class="sk-renders">' + p.renders.map(function (r) {
        return '<li><button type="button" class="sk-zoom" data-zoom data-group="renders" data-caption="' + esc(r.caption) + '">' +
          '<span class="sr-only">Open larger: </span><img src="' + esc(r.src) + '" width="480" height="360" alt="' + esc(r.alt || '') + '" loading="lazy" decoding="async" /></button></li>';
      }).join('') + '</ul>' : '') +
    '</li>';
  }

  /* Wire up a set's viewer. Returns a cleanup function. */
  function mountSet(box, piece) {
    var stage = box.querySelector('[data-mv]');
    if (!stage || !piece) return function () {};
    var canvas = stage.querySelector('canvas');
    var still = stage.querySelector('.sk-stage__still');
    var name = stage.querySelector('[data-mv-name]');
    var line = stage.querySelector('[data-mv-line]');
    var picks = [].slice.call(box.querySelectorAll('[data-mv-pick]'));
    var viewer = null;
    try { viewer = window.ModelViewer && window.ModelViewer.create(canvas); } catch (e) { viewer = null; }
    if (!viewer) stage.classList.add('is-flat');

    function choose(k) {
      var m = piece.models[k];
      picks.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === k)); });
      name.textContent = m.name; line.textContent = m.line;
      still.src = m.still; still.alt = m.name;
      canvas.setAttribute('aria-label', '3D model of the ' + m.name.toLowerCase() + '. Drag, or use the arrow keys, to turn it.');
      if (!viewer) { stage.classList.remove('is-loading'); return; }
      stage.classList.add('is-loading');
      viewer.load(m.src).then(function () { stage.classList.remove('is-loading'); }, function () {
        stage.classList.remove('is-loading'); stage.classList.add('is-flat');
      });
    }
    picks.forEach(function (b) {
      b.addEventListener('click', function () { choose(+b.getAttribute('data-mv-pick')); });
    });
    choose(0);
    // Fetch the rest in the background so switching is instant
    if (viewer && window.ModelViewer.preload) piece.models.slice(1).forEach(function (m) { window.ModelViewer.preload(m.src).catch(function () {}); });
    return function () { if (viewer) viewer.destroy(); };
  }

  function render(p) { return '<div class="sk-root" data-sk-root>' + galleryHTML(null) + '</div>'; }

  function mount(ctx) {
    var box = ctx.content.querySelector('[data-sk-root]');
    var cleanup = function () {};
    function show(slug) {
      cleanup();
      box.innerHTML = galleryHTML(slug);
      var set = (skillOf(slug) || { pieces: [] }).pieces.filter(function (p) { return p.type === 'model' && p.models; })[0];
      cleanup = mountSet(box, set);
      ctx.rescanZoom();
      ctx.measure();
      ctx.scroller.scrollTop = 0;
      var h = box.querySelector('#cs-title');
      if (h) h.focus({ preventScroll: true });
    }
    show(ctx.page);
    return { route: function (page) { show(page); }, destroy: function () { cleanup(); } };
  }

  worlds.skills = { css: 'css/worlds/skills.css', scripts: ['js/widgets/model-viewer.js'], render: render, mount: mount };
})();
