/* Home · animación del hero y contadores (Sergi Pique - 2026-11-23) */
(function () {
  'use strict';
  var quiet = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  var hub = document.querySelector('.hubbar');
  if (hub) { document.documentElement.style.setProperty('--hub', hub.offsetHeight + 'px'); }
  requestAnimationFrame(function () { document.body.classList.add('ready'); });
  // Paleta Lima: el magenta de la animación del hero pasa a verde lima (2026-12-02)
  var raizDoc = document.documentElement;
  var tinte = function (c) { return raizDoc.getAttribute('data-paleta') === 'lima' && (c === '240,98,210' || c === '206,11,165') ? '196,242,29' : c; };
  document.addEventListener('gts:paleta', function () { if (quiet) { window.dispatchEvent(new Event('resize')); } });

  // Canvas nítido que se pausa fuera de pantalla: definido en js/gts.js, lo usa también js/sedes.js
  var stage = window.gtsLienzo;

  // ---------- Hero: el chip se monta partícula a partícula, las esferas (entidades) se conectan y luego se transforma en los iconos de las áreas (Sergi Pique - 2026-11-24) ----------
  var chip = document.getElementById('chip');
  if (chip) {
    var FORMAS = [
      { n: 'Jurídico', d: 'Estatutos, contratos y trámites', k: 'doc', u: 'servicio-juridico.html' },
      { n: 'Económico y fiscal', d: 'Cuentas, impuestos y subvenciones', k: 'barras', u: 'servicio-economico-fiscal.html' },
      { n: 'Seguros', d: 'Responsabilidad civil y voluntariado', k: 'escudo', u: 'servicio-seguros.html' },
      { n: 'Digitalización', d: 'Nube, soporte y ciberseguridad', k: 'nube', u: 'servicio-transformacion-digital.html' },
      { n: 'Formación', d: 'Cursos para equipos y juntas', k: 'birrete', u: 'servicio-formacion.html' }
    ];
    var P = [], F = [], SAT = [], cur = 0, tk = 0, ct = 0, mx = -9999, my = -9999, cx = 0, cy = 0, Sz = 0, Wd = 0, Hd = 0, chipEnd = 6;
    var cap = document.querySelector('.hx-cap'), capN = cap && cap.querySelector('[data-chip="n"]'), capD = cap && cap.querySelector('[data-chip="d"]');
    // Solo los iconos de las áreas, sin el chip, en blanco para que se vean sobre la foto oscura (Sergi Pique - 2026-12-07)
    var COL = ['255,255,255', '255,255,255', '255,255,255', '255,255,255'];
    var SCOL = ['240,98,210', '196,242,29', '248,241,246'];
    var chipPts = function () {
      var half = Sz / 2, step = Sz / (Sz < 300 ? 22 : 30), rad = Sz * 0.1, die = Sz * 0.24, pts = [];
      for (var gx = -half; gx <= half; gx += step) {
        for (var gy = -half; gy <= half; gy += step) {
          var ax = Math.abs(gx), ay = Math.abs(gy);
          if (ax > half - rad && ay > half - rad && Math.hypot(ax - (half - rad), ay - (half - rad)) > rad) { continue; }
          var inDie = ax < die && ay < die, ring = Math.abs(Math.max(ax, ay) - die) < step * 0.6;
          if (!inDie && !ring && Math.random() < 0.18) { continue; }
          // Retardo de montaje: núcleo, anillo, cuerpo del centro hacia fuera (Sergi Pique - 2026-11-24)
          var m = Math.max(ax, ay);
          var dl = inDie ? m / die * 0.55 : (ring ? 0.55 + Math.random() * 0.3 : 0.85 + (m - die) / (half - die) * 0.85);
          pts.push([cx + gx, cy + gy, inDie ? 2 : (ring ? 1 : 0), dl]);
        }
      }
      for (var s = 0; s < 4; s++) {
        for (var k = 0; k < 7; k++) {
          var off = -half + rad + (k + 0.5) * ((Sz - 2 * rad) / 7);
          for (var d = step; d < Sz * 0.16; d += step * 0.7) {
            // Las patillas se trazan hacia fuera, lado a lado, como pistas de circuito
            pts.push([cx + (s === 0 ? off : (s === 1 ? half + d : (s === 2 ? off : -half - d))), cy + (s === 0 ? -half - d : (s === 1 ? off : (s === 2 ? half + d : off))), 3, 1.75 + s * 0.12 + d / (Sz * 0.16) * 0.55]);
          }
        }
      }
      return pts;
    };
    var iconPts = function (k) {
      if (k === 'chip') { return chipPts(); }
      var w = Math.round(Sz * 1.25), off = document.createElement('canvas'); off.width = w; off.height = w;
      var g = off.getContext('2d'), u = w / 100;
      g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 9 * u;
      if (k === 'doc') { g.beginPath(); g.moveTo(24 * u, 10 * u); g.lineTo(62 * u, 10 * u); g.lineTo(78 * u, 26 * u); g.lineTo(78 * u, 90 * u); g.lineTo(24 * u, 90 * u); g.closePath(); g.stroke(); [38, 52, 66].forEach(function (y) { g.beginPath(); g.moveTo(36 * u, y * u); g.lineTo(66 * u, y * u); g.stroke(); }); }
      if (k === 'barras') { [[18, 58], [38, 40], [58, 26], [78, 12]].forEach(function (r) { g.fillRect((r[0] - 7) * u, (r[1] + 8) * u, 14 * u, (80 - r[1]) * u); }); g.beginPath(); g.moveTo(10 * u, 90 * u); g.lineTo(92 * u, 90 * u); g.stroke(); }
      if (k === 'escudo') { g.beginPath(); g.moveTo(50 * u, 8 * u); g.lineTo(84 * u, 20 * u); g.quadraticCurveTo(84 * u, 72 * u, 50 * u, 92 * u); g.quadraticCurveTo(16 * u, 72 * u, 16 * u, 20 * u); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(34 * u, 50 * u); g.lineTo(46 * u, 62 * u); g.lineTo(68 * u, 38 * u); g.stroke(); }
      if (k === 'nube') { g.beginPath(); g.arc(34 * u, 58 * u, 16 * u, Math.PI * 0.5, Math.PI * 1.5); g.arc(52 * u, 40 * u, 22 * u, Math.PI * 1.1, Math.PI * 1.95); g.arc(72 * u, 58 * u, 16 * u, Math.PI * 1.5, Math.PI * 0.5); g.closePath(); g.stroke(); }
      if (k === 'birrete') { g.beginPath(); g.moveTo(50 * u, 22 * u); g.lineTo(92 * u, 40 * u); g.lineTo(50 * u, 58 * u); g.lineTo(8 * u, 40 * u); g.closePath(); g.fill(); g.beginPath(); g.moveTo(26 * u, 50 * u); g.lineTo(26 * u, 72 * u); g.quadraticCurveTo(50 * u, 86 * u, 74 * u, 72 * u); g.lineTo(74 * u, 50 * u); g.stroke(); g.beginPath(); g.moveTo(86 * u, 44 * u); g.lineTo(86 * u, 70 * u); g.stroke(); }
      var data = g.getImageData(0, 0, w, w).data, pts = [], st = Math.max(3, Math.round(w / 58));
      for (var y = 0; y < w; y += st) { for (var x = 0; x < w; x += st) { if (data[(y * w + x) * 4 + 3] > 128) { pts.push([cx - w / 2 + x, cy - w / 2 + y, Math.random() < 0.18 ? 1 : 2, 0]); } } }
      return pts;
    };
    var assign = function () {
      var f = F[cur];
      ct = 0;
      P.forEach(function (p, i) { var t = f[i % f.length]; p.tx = t[0]; p.ty = t[1]; p.c = t[2]; p.dl = t[3] + (i >= f.length ? 0.4 : 0); p.extra = i >= f.length; p.a = cur === 0 && !quiet ? 0 : 1; });
      if (cur === 0) { SAT.forEach(function (s) { s.on = false; s.k = 0; }); }
      if (capN) { capN.textContent = FORMAS[cur].n; }
      if (capD) { capD.textContent = FORMAS[cur].d; }
      if (cap) { cap.setAttribute('href', FORMAS[cur].u); }
    };
    // Esferas: entidades alrededor del chip que se conectan a la patilla más cercana (Sergi Pique - 2026-11-24)
    var buildSat = function (W, H) {
      SAT = [];
      var pins = F[0].filter(function (q) { return q[2] === 3; });
      if (!pins.length) { chipEnd = 0; return; } // sin chip no hay patillas ni esferas
      var want = W < 560 ? 7 : 12, tries = 0;
      while (SAT.length < want && tries < 5000) {
        tries++;
        var a = Math.random() * 6.28, r = Sz * (0.95 + Math.random() * 0.55);
        var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.86;
        if (x < 24 || x > W - 24 || y < 24 || y > H - 90) { continue; }
        if (SAT.some(function (o) { return Math.hypot(o.x - x, o.y - y) < Sz * 0.3; })) { continue; }
        var tgt = pins.reduce(function (b, q) { return Math.hypot(q[0] - x, q[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? q : b; }, pins[0]);
        SAT.push({ x: x, y: y, tx: tgt[0], ty: tgt[1], ph: Math.random() * 6.28, r: 4 + Math.random() * 4, col: SCOL[SAT.length % 3], on: quiet, k: quiet ? 1 : 0, v: quiet ? 1 : 0 });
      }
      SAT.sort(function (p, q) { return Math.atan2(p.y - cy, p.x - cx) - Math.atan2(q.y - cy, q.x - cx); });
      SAT.forEach(function (s, i) { s.at = 2.7 + i * 0.32; });
      chipEnd = 2.7 + SAT.length * 0.32 + 2.2;
    };
    var build = function (W, H) {
      Wd = W; Hd = H;
      Sz = Math.min(W * 0.5, H * 0.46); cx = W / 2; cy = H * 0.46;
      F = FORMAS.map(function (f) { return iconPts(f.k); });
      var n = Math.max.apply(null, F.map(function (f) { return f.length; }));
      var old = P; P = [];
      for (var i = 0; i < n; i++) {
        var a = Math.random() * 6.28, r = Math.max(W, H) * (0.4 + Math.random() * 0.5), o = old[i];
        P.push({ x: o ? o.x : cx + Math.cos(a) * r, y: o ? o.y : cy + Math.sin(a) * r, vx: 0, vy: 0, ph: Math.random() * 6.28, sa: a, sr: Sz * (0.75 + Math.random() * 0.9), a: 0 });
      }
      buildSat(W, H);
      cur = 0; tk = 0; assign();
      if (quiet) { P.forEach(function (p) { p.x = p.tx; p.y = p.ty; p.a = 1; }); }
    };
    stage(chip, function (ctx, W, H, dt, t) {
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Sz);
      g.addColorStop(0, 'rgba(' + tinte('206,11,165') + ',.14)'); g.addColorStop(1, 'rgba(' + tinte('206,11,165') + ',0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var isChip = FORMAS[cur].k === 'chip';
      if (!quiet) {
        tk += dt; ct += dt;
        if (tk > (isChip ? chipEnd : 3)) {
          tk = 0; cur = (cur + 1) % FORMAS.length; assign();
          P.forEach(function (p) { p.vx += (Math.random() - 0.5) * 6; p.vy += (Math.random() - 0.5) * 6; });
        }
      }
      var T = quiet ? 99 : ct;
      // Barrido de montaje: un marco magenta que se abre del núcleo al borde del chip
      if (isChip && T > 0.4 && T < 2) {
        var q = Math.min(1, (T - 0.4) / 1.2), hs = Sz * (0.24 + 0.26 * q), al = (1 - q) * 0.7;
        ctx.strokeStyle = 'rgba(' + tinte('240,98,210') + ',' + al + ')'; ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - hs, cy - hs, hs * 2, hs * 2);
        ctx.fillStyle = 'rgba(' + tinte('206,11,165') + ',' + al * 0.12 + ')'; ctx.fillRect(cx - hs, cy - hs, hs * 2, hs * 2);
      }
      // Líneas de las esferas conectadas, con un pulso que viaja hacia el chip
      for (var j = 0; j < SAT.length; j++) {
        var s = SAT[j];
        s.v += ((isChip && T > s.at - 0.6 ? 1 : 0) - s.v) * Math.min(1, dt * 4);
        if (isChip && !s.on && (T > s.at || Math.hypot(s.x - mx, s.y - my) < 50) && T > 2.2) { s.on = true; }
        if (!isChip) { s.on = false; }
        s.k += ((s.on ? 1 : 0) - s.k) * Math.min(1, dt * (s.on ? 3 : 6));
        if (s.k > 0.01 && s.v > 0.01) {
          var sx = s.x + Math.sin(t * 0.8 + s.ph) * 3, sy = s.y + Math.cos(t * 0.7 + s.ph) * 3;
          var ex = sx + (s.tx - sx) * s.k, ey = sy + (s.ty - sy) * s.k;
          ctx.strokeStyle = 'rgba(' + tinte(s.col) + ',' + 0.32 * s.v + ')'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
          if (s.k > 0.97) {
            var f = (t * 0.55 + s.ph) % 1;
            ctx.fillStyle = 'rgba(' + tinte(s.col) + ',' + 0.95 * s.v + ')';
            ctx.beginPath(); ctx.arc(sx + (s.tx - sx) * f, sy + (s.ty - sy) * f, 1.8, 0, 6.28); ctx.fill();
          }
        }
      }
      // Partículas
      for (var i = 0; i < P.length; i++) {
        var p = P[i], live = !isChip || T >= p.dl;
        var gx = live ? p.tx : cx + Math.cos(p.sa + t * 0.15) * p.sr, gy = live ? p.ty : cy + Math.sin(p.sa + t * 0.15) * p.sr;
        if (!quiet) {
          var fx = (gx + Math.sin(t * 1.4 + p.ph) * 1.1 - p.x) * (live ? 0.055 : 0.02), fy = (gy + Math.cos(t * 1.2 + p.ph) * 1.1 - p.y) * (live ? 0.055 : 0.02);
          var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
          if (d2 < 8100) { var dd = Math.sqrt(d2) || 1, push = (90 - dd) / 90 * 2.6; fx += dx / dd * push; fy += dy / dd * push; }
          p.vx = (p.vx + fx) * 0.84; p.vy = (p.vy + fy) * 0.84;
          p.x += p.vx; p.y += p.vy;
          p.a += ((live ? 1 : 0.14) - p.a) * Math.min(1, dt * 5);
        }
        var base = p.extra ? 0.3 : (p.c === 3 ? 0.55 : 0.92);
        ctx.fillStyle = 'rgba(' + tinte(COL[p.c]) + ',' + base * p.a + ')';
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
      // Esferas
      for (var m = 0; m < SAT.length; m++) {
        var o = SAT[m];
        if (o.v < 0.02) { continue; }
        var ox = o.x + Math.sin(t * 0.8 + o.ph) * 3, oy = o.y + Math.cos(t * 0.7 + o.ph) * 3, rr = o.r * (0.4 + 0.6 * o.v);
        var pulse = 0.5 + 0.5 * Math.sin(t * 2 + o.ph);
        var sg = ctx.createRadialGradient(ox - rr * 0.35, oy - rr * 0.35, rr * 0.1, ox, oy, rr * 2.6);
        sg.addColorStop(0, 'rgba(' + tinte(o.col) + ',' + 0.95 * o.v + ')');
        sg.addColorStop(0.38, 'rgba(' + tinte(o.col) + ',' + 0.55 * o.v + ')');
        sg.addColorStop(1, 'rgba(' + tinte(o.col) + ',0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(ox, oy, rr * 2.6, 0, 6.28); ctx.fill();
        if (o.k > 0.97) { ctx.strokeStyle = 'rgba(' + tinte(o.col) + ',' + 0.28 * pulse * o.v + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ox, oy, rr * 2.2 + pulse * 5, 0, 6.28); ctx.stroke(); }
      }
    }, { resize: build });
    var host = chip.parentNode;
    host.addEventListener('pointermove', function (e) { var r = chip.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    host.addEventListener('pointerleave', function () { mx = my = -9999; });
  }

  // ---------- Contadores ----------
  // En español los miles llevan punto también con 4 cifras (1.000); toLocaleString no lo pone (Sergi Pique - 2026-12-07)
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var cnt = document.querySelectorAll('[data-count]');
  if (cnt.length && 'IntersectionObserver' in window && !quiet) {
    cnt.forEach(function (el) { el.textContent = '0'; });
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        cio.unobserve(e.target);
        var to = parseInt(e.target.getAttribute('data-count'), 10), st = performance.now();
        var step = function (now) {
          var k = Math.min(1, (now - st) / 1600), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          e.target.textContent = fmt(v);
          if (k < 1) { requestAnimationFrame(step); }
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    cnt.forEach(function (el) { cio.observe(el); });
  }
})();
