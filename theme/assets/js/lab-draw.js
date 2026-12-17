/* 연습실 공통 그림: 아스팔트 질감, 위에서 본 차량, 옆에서 본 CCTV 화면, 정보 표시 */
(function (W, D) {
  'use strict';
  var pat = null;
  function asphalt(ctx) {
    if (!pat) {
      var c = D.createElement('canvas'); c.width = c.height = 160; var x = c.getContext('2d');
      x.fillStyle = '#4a4e53'; x.fillRect(0, 0, 160, 160);
      for (var i = 0; i < 2600; i++) { var g = 60 + Math.floor(Math.random() * 60), a = 0.25 + Math.random() * 0.35; x.fillStyle = 'rgba(' + g + ',' + g + ',' + (g + 4) + ',' + a + ')'; x.fillRect(Math.random() * 160, Math.random() * 160, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6); }
      pat = c;
    }
    return ctx.createPattern(pat, 'repeat');
  }
  function verge(ctx, w, h) { var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c9d2b8'); g.addColorStop(1, '#b9c4a6'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
  function strip(ctx, X, Y, x0, x1, y0, y1) { ctx.fillStyle = asphalt(ctx); ctx.fillRect(Math.min(X(x0), X(x1)), Math.min(Y(y0), Y(y1)), Math.abs(X(x1) - X(x0)), Math.abs(Y(y1) - Y(y0))); }
  function ground(ctx, w, h, X, Y, sc, opt) {
    verge(ctx, w, h); opt = opt || {};
    var c = opt.cross;
    if (c) xroad(ctx, X, Y, sc, c);
  }
  // 교차로: 한 방향 2차로(차로 3.25 m, 차도 13 m), 양쪽 보도 2 m, 네 접근로 횡단보도(폭 4 m)·정지선
  var XR = { half: 6.75, lane: 3.25, cl: 0.25, walk: 2, cw0: 7.75, cw1: 11.75, stop: 12.75 };
  function xroad(ctx, X, Y, sc, c) {
    var cx = c[0], cy = c[1], H = XR.half, Wk = H + XR.walk, B = 400;
    function box(x0, x1, y0, y1, fill) { ctx.fillStyle = fill; ctx.fillRect(Math.min(X(x0), X(x1)), Math.min(Y(y0), Y(y1)), Math.abs(X(x1) - X(x0)), Math.abs(Y(y1) - Y(y0))); }
    box(-B, B, cy - Wk, cy + Wk, '#cfccc4'); box(cx - Wk, cx + Wk, -B, B, '#cfccc4');
    // 북동쪽 모퉁이: 노면 높이가 같은 상가 주차장(포장, 연석 없음)
    box(cx + H, cx + 60, cy + H, cy + 60, '#7b7f84'); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, sc * 0.1); for (var pk = cx + Wk + 2; pk < cx + 58; pk += 2.5) { ctx.beginPath(); ctx.moveTo(X(pk), Y(cy + 40)); ctx.lineTo(X(pk), Y(cy + 45)); ctx.stroke(); }
    strip(ctx, X, Y, -B, B, cy - H, cy + H); strip(ctx, X, Y, cx - H, cx + H, -B, B);
    function ln(x0, y0, x1, y1, col, w, dash) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(X(x0), Y(y0)); ctx.lineTo(X(x1), Y(y1)); ctx.stroke(); ctx.setLineDash([]); }
    var lw = Math.max(1.2, sc * 0.15), dsh = [sc * 3, sc * 5], S = XR.stop;
    // 연석 선
    [-1, 1].forEach(function (k) {
      ln(-B, cy + k * H, cx - H, cy + k * H, '#8d8a82', lw); if (k < 0) ln(cx + H, cy + k * H, B, cy + k * H, '#8d8a82', lw);
      ln(cx + k * H, -B, cx + k * H, cy - H, '#8d8a82', lw); if (k < 0) ln(cx + k * H, cy + H, cx + k * H, B, '#8d8a82', lw);
    });
    // 중앙선(노랑 두 줄)과 차로 경계(흰 점선): 정지선 바깥에만
    [-XR.cl, XR.cl].forEach(function (o) { ln(-B, cy + o, cx - S, cy + o, '#e0b52e', lw); ln(cx + S, cy + o, B, cy + o, '#e0b52e', lw); ln(cx + o, -B, cx + o, cy - S, '#e0b52e', lw); ln(cx + o, cy + S, cx + o, B, '#e0b52e', lw); });
    [-1, 1].forEach(function (k) { var o = k * (XR.cl + XR.lane); ln(-B, cy + o, cx - S, cy + o, 'rgba(255,255,255,.85)', lw, dsh); ln(cx + S, cy + o, B, cy + o, 'rgba(255,255,255,.85)', lw, dsh); ln(cx + o, -B, cx + o, cy - S, 'rgba(255,255,255,.85)', lw, dsh); ln(cx + o, cy + S, cx + o, B, 'rgba(255,255,255,.85)', lw, dsh); });
    // 정지선: 오른쪽 통행 차로 쪽에만
    var sw = Math.max(2, sc * 0.45);
    ln(cx - S, cy - H, cx - S, cy, '#fff', sw); ln(cx + S, cy, cx + S, cy + H, '#fff', sw); ln(cx, cy - S, cx + H, cy - S, '#fff', sw); ln(cx - H, cy + S, cx, cy + S, '#fff', sw);
    // 횡단보도 줄무늬(0.5 m 폭, 0.5 m 간격)
    ctx.fillStyle = 'rgba(255,255,255,.88)';
    for (var q = -H + 0.25; q < H - 0.2; q += 1) {
      box(cx - XR.cw1, cx - XR.cw0, cy + q, cy + q + 0.5, ctx.fillStyle); box(cx + XR.cw0, cx + XR.cw1, cy + q, cy + q + 0.5, ctx.fillStyle);
      box(cx + q, cx + q + 0.5, cy - XR.cw1, cy - XR.cw0, ctx.fillStyle); box(cx + q, cx + q + 0.5, cy + XR.cw0, cy + XR.cw1, ctx.fillStyle);
    }
  }
  function lane(ctx, X, Y, p) { ctx.strokeStyle = '#e0b52e'; ctx.lineWidth = 2; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(X(p[0][0]), Y(p[0][1])); ctx.lineTo(X(p[1][0]), Y(p[1][1])); ctx.stroke(); }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  var COL = { a: ['#3d78b5', '#24527f'], b: ['#d27a45', '#9c4f24'], c: ['#d9dde2', '#8f969d'] };
  function car(ctx, x, y, hd, L, Wd, style, label) {
    L = Math.max(L, 14); Wd = Math.max(Wd, 7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-hd);
    if (style === 'ghost') { ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(29,26,33,.55)'; ctx.lineWidth = 1.5; rr(ctx, -L / 2, -Wd / 2, L, Wd, Wd * 0.25); ctx.stroke(); ctx.setLineDash([]); if (label) { ctx.rotate(hd); ctx.fillStyle = 'rgba(29,26,33,.7)'; ctx.font = '700 13px Pretendard Variable, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label + '번 현장', 0, 4); } ctx.restore(); return; }
    var c = COL[style] || COL.c;
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#1b1b1d'; [[-0.32, -0.5], [0.3, -0.5], [-0.32, 0.5], [0.3, 0.5]].forEach(function (p) { ctx.fillRect(p[0] * L - L * 0.08, p[1] * Wd - Wd * 0.1, L * 0.16, Wd * 0.2); });
    var g = ctx.createLinearGradient(0, -Wd / 2, 0, Wd / 2); g.addColorStop(0, c[1]); g.addColorStop(0.35, c[0]); g.addColorStop(0.65, c[0]); g.addColorStop(1, c[1]);
    ctx.fillStyle = g; rr(ctx, -L / 2, -Wd / 2, L, Wd, Wd * 0.28); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(20,28,38,.85)'; rr(ctx, L * 0.08, -Wd * 0.36, L * 0.16, Wd * 0.72, 3); ctx.fill();
    ctx.fillStyle = 'rgba(20,28,38,.7)'; rr(ctx, -L * 0.36, -Wd * 0.33, L * 0.1, Wd * 0.66, 3); ctx.fill();
    var g2 = ctx.createLinearGradient(-L * 0.25, 0, L * 0.08, 0); g2.addColorStop(0, 'rgba(255,255,255,.08)'); g2.addColorStop(1, 'rgba(255,255,255,.28)'); ctx.fillStyle = g2; rr(ctx, -L * 0.25, -Wd * 0.38, L * 0.33, Wd * 0.76, 4); ctx.fill();
    ctx.fillStyle = '#fff3c4'; ctx.fillRect(L / 2 - 3, -Wd * 0.38, 2.5, Wd * 0.16); ctx.fillRect(L / 2 - 3, Wd * 0.22, 2.5, Wd * 0.16);
    ctx.fillStyle = '#b3261e'; ctx.fillRect(-L / 2 + 0.5, -Wd * 0.38, 2, Wd * 0.14); ctx.fillRect(-L / 2 + 0.5, Wd * 0.24, 2, Wd * 0.14);
    if (label) { ctx.rotate(hd); ctx.fillStyle = '#fff'; ctx.font = '800 16px Pretendard Variable, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 4; ctx.strokeText(label, 0, 0); ctx.fillText(label, 0, 0); }
    ctx.restore();
  }
  function carBase(ctx, x, y, hd, L, Wd, col) { L = Math.max(L, 14); Wd = Math.max(Wd, 7); ctx.save(); ctx.translate(x, y); ctx.rotate(-hd); ctx.fillStyle = col; rr(ctx, -L / 2, -Wd / 2, L, Wd, Wd * 0.28); ctx.fill(); ctx.restore(); }
  function shadow(ctx, x, y, hd, L, Wd) { ctx.save(); ctx.translate(x + 3, y + 3); ctx.rotate(-hd); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.filter = 'blur(3px)'; rr(ctx, -L / 2 - 2, -Wd / 2 - 2, L + 4, Wd + 4, Wd * 0.3); ctx.fill(); ctx.restore(); }
  function hud(ctx, w, text) { ctx.font = '600 12px ui-monospace, Menlo, Consolas, monospace'; var tw = ctx.measureText(text).width + 20; ctx.fillStyle = 'rgba(18,22,28,.78)'; rr(ctx, 10, 10, tw, 24, 12); ctx.fill(); ctx.fillStyle = '#e8eef5'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, 20, 22); }
  // 옆에서 본 화면(CCTV): 밤 장면
  var skyline = null;
  function side(ctx, w, h, o) {
    var base = h * 0.74, far = base - h * 0.2;
    var sky = ctx.createLinearGradient(0, 0, 0, far); sky.addColorStop(0, '#0d1420'); sky.addColorStop(1, '#2a3446'); ctx.fillStyle = sky; ctx.fillRect(0, 0, w, far);
    if (!skyline) { skyline = []; var x = 0; while (x < 2000) { var bw = 40 + Math.random() * 90, bh = 0.25 + Math.random() * 0.35; skyline.push([x, bw, bh, Math.random()]); x += bw + 4; } }
    skyline.forEach(function (b) { var bx = b[0] * w / 1000, bw = b[1] * w / 1000, bh = b[2] * h; ctx.fillStyle = '#161c27'; ctx.fillRect(bx, far - bh, bw, bh); ctx.fillStyle = 'rgba(255,214,140,.55)'; for (var yy = far - bh + 8; yy < far - 8; yy += 14) for (var xx = bx + 6; xx < bx + bw - 6; xx += 12) if (((xx * 7 + yy * 13 + b[3] * 100) | 0) % 5 === 0) ctx.fillRect(xx, yy, 5, 6); });
    ctx.fillStyle = '#5b6168'; ctx.fillRect(0, far, w, h * 0.06); // 건너편 보도
    ctx.fillStyle = '#8f969c'; ctx.fillRect(0, far + h * 0.06 - 2, w, 3); // 경계석
    var road = ctx.createLinearGradient(0, far + h * 0.06, 0, h); road.addColorStop(0, '#30353a'); road.addColorStop(1, '#1f2327'); ctx.fillStyle = road; ctx.fillRect(0, far + h * 0.06, w, h);
    ctx.strokeStyle = 'rgba(224,181,46,.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, base - h * 0.06); ctx.lineTo(w, base - h * 0.06); ctx.stroke();
    ctx.fillStyle = '#6a7076'; ctx.fillRect(0, h - h * 0.06, w, h * 0.06);
    return { base: base, curb: far + h * 0.06 };
  }
  function pole(ctx, x, top, bottom, label) {
    var g = ctx.createLinearGradient(x - 4, 0, x + 4, 0); g.addColorStop(0, '#6d747a'); g.addColorStop(0.5, '#b7bec4'); g.addColorStop(1, '#6d747a');
    ctx.fillStyle = g; ctx.fillRect(x - 4, top, 8, bottom - top); ctx.fillStyle = '#9aa1a7'; ctx.fillRect(x - 16, top + 6, 32, 3);
    var gl = ctx.createRadialGradient(x, top + 4, 2, x, top + 4, 60); gl.addColorStop(0, 'rgba(255,226,160,.55)'); gl.addColorStop(1, 'rgba(255,226,160,0)'); ctx.fillStyle = gl; ctx.fillRect(x - 60, top - 56, 120, 120);
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(x - 11, bottom - 34, 22, 20); ctx.fillStyle = '#ffe08a'; ctx.font = '700 13px Pretendard Variable, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, bottom - 24); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  }
  function sideCar(ctx, xf, y, L, col) {
    var x = xf - L, hgt = L * 0.3;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    var g = ctx.createLinearGradient(0, y - hgt, 0, y); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x + L * 0.02, y - hgt * 0.25); ctx.lineTo(x + L * 0.05, y - hgt * 0.55); ctx.lineTo(x + L * 0.25, y - hgt * 0.62); ctx.lineTo(x + L * 0.38, y - hgt); ctx.lineTo(x + L * 0.7, y - hgt); ctx.lineTo(x + L * 0.82, y - hgt * 0.62); ctx.lineTo(x + L * 0.98, y - hgt * 0.52); ctx.lineTo(x + L, y - hgt * 0.25); ctx.lineTo(x + L * 0.98, y - hgt * 0.12); ctx.lineTo(x + L * 0.02, y - hgt * 0.12); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(30,40,55,.9)'; ctx.beginPath(); ctx.moveTo(x + L * 0.4, y - hgt * 0.93); ctx.lineTo(x + L * 0.68, y - hgt * 0.93); ctx.lineTo(x + L * 0.78, y - hgt * 0.62); ctx.lineTo(x + L * 0.3, y - hgt * 0.62); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#111'; [0.2, 0.8].forEach(function (k) { ctx.beginPath(); ctx.arc(x + L * k, y - hgt * 0.12, hgt * 0.24, 0, 7); ctx.fill(); ctx.fillStyle = '#777'; ctx.beginPath(); ctx.arc(x + L * k, y - hgt * 0.12, hgt * 0.1, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; });
    var beam = ctx.createLinearGradient(xf, 0, xf + L * 1.6, 0); beam.addColorStop(0, 'rgba(255,246,200,.45)'); beam.addColorStop(1, 'rgba(255,246,200,0)'); ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(xf, y - hgt * 0.45); ctx.lineTo(xf + L * 1.6, y - hgt * 0.8); ctx.lineTo(xf + L * 1.6, y + hgt * 0.15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff6d0'; ctx.fillRect(xf - 4, y - hgt * 0.5, 4, hgt * 0.12);
    ctx.fillStyle = '#c0392b'; ctx.fillRect(x, y - hgt * 0.5, 3, hgt * 0.12);
  }
  function person(ctx, x, y, s) { ctx.fillStyle = '#d8d2c2'; ctx.beginPath(); ctx.arc(x, y - s * 1.7, s * 0.22, 0, 7); ctx.fill(); ctx.fillStyle = '#3f5c7a'; ctx.fillRect(x - s * 0.2, y - s * 1.45, s * 0.4, s * 0.75); ctx.fillStyle = '#2a2f36'; ctx.fillRect(x - s * 0.18, y - s * 0.72, s * 0.14, s * 0.72); ctx.fillRect(x + s * 0.04, y - s * 0.72, s * 0.14, s * 0.72); }
  function grain(ctx, w, h) { ctx.fillStyle = 'rgba(255,255,255,.025)'; for (var i = 0; i < 300; i++) ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1); }
  W.LabDraw = { xroad: xroad, XR: XR, carBase: carBase, shadow: shadow, asphalt: asphalt, verge: verge, strip: strip, ground: ground, car: car, hud: hud, side: side, pole: pole, sideCar: sideCar, person: person, grain: grain, rr: rr };
})(window, document);
