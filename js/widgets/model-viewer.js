/* =====================================================================
   MODEL VIEWER · a figurine on a slow turntable, drag to spin it
   Plain WebGL, no library. Reads the small .bin meshes that
   tools/stl-to-bin.py makes from her STL print files:
     'WLD1', vertex count, triangle count, min xyz, scale xyz (float32),
     then uint16 positions (quantised), then uint16/uint32 indices.
   The STLs are Z-up (as printed); here Y is up.

   ModelViewer.create(canvas) -> null without WebGL, else
     { load(src) -> Promise, setTint(rgb), destroy() }
   ===================================================================== */
(function () {
  'use strict';

  var cache = {};

  function decode(buf) {
    var dv = new DataView(buf);
    var magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (magic !== 'WLD1') throw new Error('Not a model file');
    var nv = dv.getUint32(4, true), nt = dv.getUint32(8, true);
    var mn = [dv.getFloat32(12, true), dv.getFloat32(16, true), dv.getFloat32(20, true)];
    var sc = [dv.getFloat32(24, true), dv.getFloat32(28, true), dv.getFloat32(32, true)];
    var q = new Uint16Array(buf.slice(36, 36 + nv * 6));
    var off = 36 + nv * 6;
    var big = nv >= 65536;
    var idx = big ? new Uint32Array(buf.slice(off, off + nt * 12)) : new Uint16Array(buf.slice(off, off + nt * 6));

    // Positions, Y up, centred on the base
    var pos = new Float32Array(nv * 3);
    var lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (var i = 0; i < nv; i++) {
      var x = mn[0] + q[i * 3] * sc[0], y = mn[1] + q[i * 3 + 1] * sc[1], z = mn[2] + q[i * 3 + 2] * sc[2];
      var X = x, Y = z, Z = -y;
      pos[i * 3] = X; pos[i * 3 + 1] = Y; pos[i * 3 + 2] = Z;
      if (X < lo[0]) lo[0] = X; if (Y < lo[1]) lo[1] = Y; if (Z < lo[2]) lo[2] = Z;
      if (X > hi[0]) hi[0] = X; if (Y > hi[1]) hi[1] = Y; if (Z > hi[2]) hi[2] = Z;
    }
    var cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2, by = lo[1];
    var r = 0;
    for (i = 0; i < nv; i++) {
      pos[i * 3] -= cx; pos[i * 3 + 1] -= by; pos[i * 3 + 2] -= cz;
    }
    var h = hi[1] - lo[1];
    for (i = 0; i < nv; i++) {
      var dx = pos[i * 3], dy = pos[i * 3 + 1] - h / 2, dz = pos[i * 3 + 2];
      var d = dx * dx + dy * dy + dz * dz;
      if (d > r) r = d;
    }

    // Normals: smooth across gentle curves, sharp at hard edges (over ~50°),
    // so a base's rim doesn't borrow the light of its flat bottom.
    // Every triangle gets its own three corners (drawn without an index).
    var fn = new Float32Array(nt * 3), fw = new Float32Array(nt * 3);
    var deg = new Uint32Array(nv + 1);
    for (var t = 0; t < nt; t++) {
      var a = idx[t * 3], b = idx[t * 3 + 1], c = idx[t * 3 + 2];
      var ux = pos[b * 3] - pos[a * 3], uy = pos[b * 3 + 1] - pos[a * 3 + 1], uz = pos[b * 3 + 2] - pos[a * 3 + 2];
      var vx = pos[c * 3] - pos[a * 3], vy = pos[c * 3 + 1] - pos[a * 3 + 1], vz = pos[c * 3 + 2] - pos[a * 3 + 2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      var l = Math.hypot(nx, ny, nz) || 1;
      fw[t * 3] = nx; fw[t * 3 + 1] = ny; fw[t * 3 + 2] = nz;
      fn[t * 3] = nx / l; fn[t * 3 + 1] = ny / l; fn[t * 3 + 2] = nz / l;
      deg[a + 1]++; deg[b + 1]++; deg[c + 1]++;
    }
    for (i = 0; i < nv; i++) deg[i + 1] += deg[i];
    var adj = new Uint32Array(nt * 3), fill = deg.slice(0, nv);
    for (t = 0; t < nt * 3; t++) adj[fill[idx[t]]++] = (t / 3) | 0;

    var COS = Math.cos(50 * Math.PI / 180);
    var outP = new Float32Array(nt * 9), outN = new Float32Array(nt * 9);
    for (t = 0; t < nt; t++) {
      var fx = fn[t * 3], fy = fn[t * 3 + 1], fz = fn[t * 3 + 2];
      for (var k = 0; k < 3; k++) {
        var v = idx[t * 3 + k], o = (t * 3 + k) * 3;
        outP[o] = pos[v * 3]; outP[o + 1] = pos[v * 3 + 1]; outP[o + 2] = pos[v * 3 + 2];
        var sx = 0, sy = 0, sz = 0;
        for (var j = deg[v]; j < deg[v + 1]; j++) {
          var g = adj[j];
          if (fx * fn[g * 3] + fy * fn[g * 3 + 1] + fz * fn[g * 3 + 2] >= COS) {
            sx += fw[g * 3]; sy += fw[g * 3 + 1]; sz += fw[g * 3 + 2];
          }
        }
        var ln = Math.hypot(sx, sy, sz);
        if (!ln) { sx = fx; sy = fy; sz = fz; ln = 1; }
        outN[o] = sx / ln; outN[o + 1] = sy / ln; outN[o + 2] = sz / ln;
      }
    }
    return { pos: outP, nrm: outN, count: nt * 3, height: h, radius: Math.sqrt(r) };
  }

  function fetchModel(src) {
    if (!cache[src]) {
      cache[src] = fetch(src).then(function (res) {
        if (!res.ok) throw new Error('Model not found: ' + src);
        return res.arrayBuffer();
      }).then(decode);
      cache[src].catch(function () { delete cache[src]; });
    }
    return cache[src];
  }

  /* ---- tiny matrix helpers (column-major) ---- */
  function perspective(fov, aspect, near, far) {
    var f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
  }
  function mul(a, b) {
    var o = new Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function rotY(t) { var c = Math.cos(t), s = Math.sin(t); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; }
  function rotX(t) { var c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; }
  function translate(x, y, z) { return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]; }

  var VS = [
    'attribute vec3 aPos; attribute vec3 aNrm;',
    'uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel; uniform float uH;',
    'varying vec3 vN; varying vec3 vW; varying float vY;',
    'void main(){ vec4 w = uModel * vec4(aPos,1.0); vW = w.xyz; vN = mat3(uModel) * aNrm; vY = aPos.y / uH;',
    '  gl_Position = uProj * uView * w; }'
  ].join('\n');

  // Soft studio light: a warm key from the upper left, a cool fill, a rim from behind,
  // a sky/ground ambient and a little darkening near the base.
  var FS = [
    'precision mediump float;',
    'varying vec3 vN; varying vec3 vW; varying float vY;',
    'uniform vec3 uTint; uniform vec3 uEye; uniform float uGloss;',
    'void main(){',
    '  vec3 n = normalize(vN); vec3 v = normalize(uEye - vW);',
    '  if (dot(n, v) < 0.0) n = -n;',
    '  vec3 key = normalize(vec3(-0.55, 0.8, 0.55)); vec3 fill = normalize(vec3(0.7, 0.25, 0.4)); vec3 rim = normalize(vec3(0.2, 0.45, -0.9));',
    '  float kd = max(dot(n, key), 0.0); float fd = max(dot(n, fill), 0.0);',
    '  float hemi = 0.5 + 0.5 * n.y;',
    '  vec3 amb = mix(vec3(0.16, 0.16, 0.17), vec3(0.42, 0.43, 0.46), hemi);',
    '  vec3 col = uTint * (amb + kd * vec3(0.82, 0.80, 0.75) + fd * vec3(0.20, 0.23, 0.28));',
    '  float rimF = pow(1.0 - max(dot(n, v), 0.0), 2.5) * max(dot(n, rim) * 0.5 + 0.5, 0.0);',
    '  col += rimF * vec3(0.30, 0.31, 0.34);',
    '  vec3 hk = normalize(key + v); col += pow(max(dot(n, hk), 0.0), 48.0) * uGloss * vec3(1.0, 0.97, 0.9);',
    '  col *= mix(0.72, 1.0, smoothstep(0.0, 0.18, vY));',
    '  gl_FragColor = vec4(pow(col, vec3(1.0/1.15)), 1.0);',
    '}'
  ].join('\n');

  function create(canvas, opts) {
    opts = opts || {};
    var gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!opts.preserve });
    if (!gl) return null;

    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    var loc = {
      pos: gl.getAttribLocation(prog, 'aPos'), nrm: gl.getAttribLocation(prog, 'aNrm'),
      proj: gl.getUniformLocation(prog, 'uProj'), view: gl.getUniformLocation(prog, 'uView'),
      model: gl.getUniformLocation(prog, 'uModel'), h: gl.getUniformLocation(prog, 'uH'),
      tint: gl.getUniformLocation(prog, 'uTint'), eye: gl.getUniformLocation(prog, 'uEye'), gloss: gl.getUniformLocation(prog, 'uGloss')
    };
    var bufs = { pos: gl.createBuffer(), nrm: gl.createBuffer() };
    gl.enable(gl.DEPTH_TEST);

    var mesh = null, tint = [0.66, 0.67, 0.70], gloss = 0.12;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var yaw = -0.6, pitch = 0.32, vyaw = 0, dragging = false, lastX = 0, lastY = 0, idleAt = 0;
    var visible = true, raf = 0, last = 0, alive = true;

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    }

    function draw() {
      size();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!mesh) return;
      var aspect = canvas.width / canvas.height;
      var fov = 0.52;
      var fit = mesh.radius / Math.sin(fov / 2);
      if (aspect < 1) fit /= aspect;
      var dist = fit * 1.08;
      var proj = perspective(fov, aspect, dist / 20, dist * 4);
      // Camera orbits by tilting the world: view = T(0,0,-d) * Rx(pitch) * T(0,-h/2,0)
      var view = mul(translate(0, 0, -dist), mul(rotX(pitch), translate(0, -mesh.height * 0.44, 0)));
      var model = rotY(yaw);
      // Eye position in world space (for the rim and the highlight)
      var ey = mesh.height * 0.44 + Math.sin(pitch) * dist, ez = Math.cos(pitch) * dist;
      gl.uniformMatrix4fv(loc.proj, false, proj);
      gl.uniformMatrix4fv(loc.view, false, view);
      gl.uniformMatrix4fv(loc.model, false, model);
      gl.uniform1f(loc.h, mesh.height);
      gl.uniform3fv(loc.tint, tint);
      gl.uniform3fv(loc.eye, [0, ey, ez]);
      gl.uniform1f(loc.gloss, gloss);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
    }

    function frame(now) {
      raf = 0;
      if (!alive) return;
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!dragging) {
        yaw += vyaw * dt;
        vyaw *= Math.pow(0.04, dt);           // throw, then ease out
        if (!reduce && now - idleAt > 1600) yaw += 0.32 * dt;   // the turntable
      }
      draw();
      if (visible && (!reduce || dragging || Math.abs(vyaw) > 0.01)) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && alive) { last = 0; raf = requestAnimationFrame(frame); } }

    function down(e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY; vyaw = 0;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-dragging');
      kick();
    }
    function move(e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      yaw += dx * 0.012;
      vyaw = dx * 0.012 * 60;
      pitch = Math.max(-0.05, Math.min(0.9, pitch + dy * 0.006));
      idleAt = performance.now();
      if (reduce) draw();
    }
    function up() {
      if (!dragging) return;
      dragging = false; idleAt = performance.now();
      canvas.classList.remove('is-dragging');
      kick();
    }
    function key(e) {
      var k = e.key;
      if (k === 'ArrowLeft') yaw -= 0.25; else if (k === 'ArrowRight') yaw += 0.25;
      else if (k === 'ArrowUp') pitch = Math.min(0.9, pitch + 0.1); else if (k === 'ArrowDown') pitch = Math.max(-0.05, pitch - 0.1);
      else return;
      e.preventDefault(); idleAt = performance.now(); draw(); kick();
    }
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('keydown', key);

    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting; if (visible) kick();
    }) : null;
    if (io) io.observe(canvas);
    var ro = 'ResizeObserver' in window ? new ResizeObserver(function () { draw(); }) : null;
    if (ro) ro.observe(canvas);

    function upload(m) {
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs.pos); gl.bufferData(gl.ARRAY_BUFFER, m.pos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc.pos); gl.vertexAttribPointer(loc.pos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs.nrm); gl.bufferData(gl.ARRAY_BUFFER, m.nrm, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc.nrm); gl.vertexAttribPointer(loc.nrm, 3, gl.FLOAT, false, 0, 0);
      mesh = m;
    }

    var token = 0;
    return {
      load: function (src, opts) {
        var my = ++token;
        opts = opts || {};
        return fetchModel(src).then(function (m) {
          if (my !== token || !alive) return;
          if (opts.tint) tint = opts.tint;
          gloss = opts.gloss == null ? 0.12 : opts.gloss;
          upload(m);
          yaw = opts.yaw == null ? -0.6 : opts.yaw;
          vyaw = 0; idleAt = performance.now() - 1600;
          draw(); kick();
        });
      },
      destroy: function () {
        alive = false;
        if (raf) cancelAnimationFrame(raf);
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        canvas.removeEventListener('pointerdown', down);
        canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', up);
        canvas.removeEventListener('pointercancel', up);
        canvas.removeEventListener('keydown', key);
        var lose = gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
      }
    };
  }

  window.ModelViewer = { create: create, preload: fetchModel };
})();
