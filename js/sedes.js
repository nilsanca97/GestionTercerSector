/* Conócenos · mapa de sedes en puntos. Viene de la Home (B3-09, 2026-12-22). Los datos salen de data-sedes en el HTML; en WordPress, del listado de sedes */
(function () {
  'use strict';
  var stage = window.gtsLienzo;

  // ---------- Mapa de sedes en puntos ----------
  var mapa = document.getElementById('mapa');
  if (mapa) {
    var SEDES = JSON.parse(mapa.getAttribute('data-sedes'));
    var ES = [[-9.3, 43.0], [-8.2, 43.7], [-7.0, 43.55], [-5.8, 43.6], [-4.0, 43.45], [-3.0, 43.4], [-1.8, 43.38], [-1.4, 43.05], [-0.7, 42.8], [0.7, 42.85], [1.7, 42.5], [3.2, 42.4], [3.2, 41.9], [2.2, 41.3], [0.9, 41.0], [0.5, 40.6], [-0.2, 39.7], [-0.3, 39.4], [0.2, 38.8], [-0.5, 38.3], [-0.8, 37.6], [-1.6, 37.3], [-2.1, 36.7], [-3.0, 36.75], [-4.4, 36.7], [-5.3, 36.15], [-5.6, 36.0], [-6.2, 36.5], [-6.4, 36.8], [-7.4, 37.2], [-7.5, 37.6], [-7.0, 38.2], [-7.0, 38.9], [-7.3, 39.4], [-6.9, 40.3], [-6.8, 41.0], [-6.2, 41.6], [-6.7, 41.95], [-8.1, 41.9], [-8.9, 41.9], [-8.9, 42.5]];
    var BAL = [[2.35, 39.55], [3.0, 39.3], [3.48, 39.7], [3.1, 39.95], [2.4, 39.8]];
    var K = Math.cos(40 * Math.PI / 180), dots = [], pr, hot = null;
    var inPoly = function (x, y, poly) {
      var c = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        if (((poly[i][1] > y) !== (poly[j][1] > y)) && (x < (poly[j][0] - poly[i][0]) * (y - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0])) { c = !c; }
      }
      return c;
    };
    stage(mapa, function (ctx, W, H, dt, t) {
      ctx.clearRect(0, 0, W, H);
      dots.forEach(function (d) {
        var lit = 0;
        SEDES.forEach(function (s) { var q = Math.hypot(d.x - s.px, d.y - s.py); var w = Math.max(0, 1 - q / (W * 0.16)); var wave = 0.5 + 0.5 * Math.sin(t * 2.2 - q * 0.05); lit = Math.max(lit, w * wave * (hot === s.k ? 1.4 : 0.8)); });
        ctx.fillStyle = 'rgba(' + (lit > 0.05 ? '240,98,210' : '248,241,246') + ',' + (0.16 + lit * 0.7).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.28); ctx.fill();
      });
      var mad = SEDES[0];
      SEDES.slice(1).forEach(function (s, i) {
        var mx2 = (mad.px + s.px) / 2, my2 = (mad.py + s.py) / 2 - W * 0.08;
        ctx.strokeStyle = hot === s.k ? 'rgba(196,242,29,.8)' : 'rgba(196,242,29,.3)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(mad.px, mad.py); ctx.quadraticCurveTo(mx2, my2, s.px, s.py); ctx.stroke();
        var f = (t * 0.35 + i / 3) % 1, a = 1 - f;
        var bx = a * a * mad.px + 2 * a * f * mx2 + f * f * s.px, by = a * a * mad.py + 2 * a * f * my2 + f * f * s.py;
        ctx.fillStyle = '#c4f21d'; ctx.beginPath(); ctx.arc(bx, by, 2.4, 0, 6.28); ctx.fill();
      });
      SEDES.forEach(function (s) {
        var on = hot === s.k, pulse = (((t * 0.8 + s.lo) % 1) + 1) % 1;
        ctx.strokeStyle = 'rgba(240,98,210,' + (0.6 * (1 - pulse)) + ')'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(s.px, s.py, 6 + pulse * 18, 0, 6.28); ctx.stroke();
        ctx.fillStyle = '#f062d2'; ctx.beginPath(); ctx.arc(s.px, s.py, on ? 7 : 5, 0, 6.28); ctx.fill();
        ctx.font = '600 ' + (W < 420 ? 11 : 13) + 'px "Archivo Expanded", sans-serif';
        var lbl = s.n, tw = ctx.measureText(lbl).width, lx = s.px + 12, ly = s.py - 12;
        if (lx + tw + 16 > W) { lx = s.px - tw - 28; }
        ctx.fillStyle = on ? 'rgba(240,98,210,.95)' : 'rgba(13,10,13,.8)';
        ctx.beginPath(); if (ctx.roundRect) { ctx.roundRect(lx, ly - 13, tw + 16, 24, 12); } else { ctx.rect(lx, ly - 13, tw + 16, 24); } ctx.fill();
        ctx.fillStyle = on ? '#080608' : '#f8f1f6'; ctx.fillText(lbl, lx + 8, ly + 4);
      });
    }, { resize: function (W, H) {
      var all = ES.concat(BAL), minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
      all.forEach(function (p) { var x = p[0] * K, y = -p[1]; minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y); });
      var sc = Math.min((W * 0.84) / (maxx - minx), (H * 0.78) / (maxy - miny));
      var ox = (W - (maxx - minx) * sc) / 2 - minx * sc, oy = (H - (maxy - miny) * sc) / 2 - miny * sc - H * 0.03;
      pr = function (lo, la) { return [lo * K * sc + ox, -la * sc + oy]; };
      dots = [];
      var g = Math.max(7, W / 62);
      for (var x = 0; x < W; x += g) {
        for (var y = 0; y < H; y += g) {
          var lo = (x - ox) / sc / K, la = -(y - oy) / sc;
          if (inPoly(lo, la, ES) || inPoly(lo, la, BAL)) { dots.push({ x: x, y: y, r: g * 0.2 }); }
        }
      }
      SEDES.forEach(function (s) { var p = pr(s.lo, s.la); s.px = p[0]; s.py = p[1]; });
    } });
    document.querySelectorAll('.sd-l li[data-sede]').forEach(function (li) {
      var k = li.getAttribute('data-sede');
      li.addEventListener('mouseenter', function () { hot = k; li.classList.add('on'); });
      li.addEventListener('mouseleave', function () { hot = null; li.classList.remove('on'); });
    });
  }
})();
