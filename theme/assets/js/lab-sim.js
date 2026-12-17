/* 연습실 — 2차원 충돌 시뮬레이터(교육용). 입력 조건표를 다 채워야 실행된다.
   모형: 충돌 순간 충격량(접촉면 법선·반발계수·차량 간 마찰), 충돌 후 견인계수로 감속, 차량 회전 생략. */
(function (W, D) {
  'use strict';
  var L = W.CIRLab, U = W.CIRLabUI, h = U.h, r2 = L.r2, G = L.G;
  function page(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c);
    if (!c || !c.sim) { root.appendChild(h('p', { class: 'lab-card', text: '충돌 시뮬레이터는 교차로 충돌 사건(CROSS)에서 쓴다. 사건 생성기에서 교차로 직각 충돌을 고른다.' })); return; }
    var S = c.sim;
    // 입력 조건표: 조사로 채우는 값
    var COND = [
      ['m1', '1번 차 질량(제원+탑승자)', 'kg', '사건 개요'], ['m2', '2번 차 질량(제원+탑승자)', 'kg', '사건 개요'],
      ['l1', '1번 차 길이', 'm', '제원'], ['w1', '1번 차 폭', 'm', '제원'], ['l2', '2번 차 길이', 'm', '제원'], ['w2', '2번 차 폭', 'm', '제원'],
      ['a1', '1번 차 진입 각도(동쪽 기준)', '°', '도로·흔적'], ['a2', '2번 차 진입 각도(동쪽 기준)', '°', '도로·흔적'],
      ['al', '접촉면 법선 각도(1번 → 2번)', '°', '차량 감식'],
      ['f1', '1번 차 충돌 후 견인계수', '', '견인 시험'], ['f2', '2번 차 충돌 후 견인계수', '', '견인 시험'],
      ['d1', '충돌 지점 → 1번 차 정지 거리', 'm', '현장 측정'], ['b1', '충돌 지점 → 1번 차 정지 각도', '°', '현장 측정'],
      ['d2', '충돌 지점 → 2번 차 정지 거리', 'm', '현장 측정'], ['b2', '충돌 지점 → 2번 차 정지 각도', '°', '현장 측정']
    ];
    var TRY = [['v1', '1번 차 충돌 속도', 'km/h', 50], ['v2', '2번 차 충돌 속도', 'km/h', 50], ['e', '반발계수(연습용 범위 0–0.3)', '', 0.1], ['mu', '차량 간 마찰(연습용 범위 0.3–0.7)', '', 0.5]];
    var saved = {}; try { saved = JSON.parse(L.store.get('sim-' + c.code) || '{}'); } catch (e) { }
    var inp = {};
    function field(x, cls) { var i = h('input', { type: 'number', step: 'any', value: saved[x[0]] != null ? saved[x[0]] : (x[3] != null && typeof x[3] === 'number' ? x[3] : '') }); inp[x[0]] = i; i.addEventListener('input', state); return h('label', { class: cls || '' }, [h('span', { text: x[1] }), i, h('em', { text: x[2] }), typeof x[3] === 'string' ? h('small', { text: x[3] }) : null]); }
    var condBox = h('div', { class: 'lab-form lab-cond' }, COND.map(function (x) { return field(x); }));
    var tryBox = h('div', { class: 'lab-form' }, TRY.map(function (x) { return field(x); }));
    var gate = h('p', { class: 'lab-gate' });
    var run = h('button', { class: 'lab-btn lab-btn-p', text: '▶ 실행', onclick: simulate });
    var view3d = true, last = null;
    var vb2 = h('button', { class: 'lab-btn', text: '평면', onclick: function () { view3d = false; vb2.classList.add('on'); vb3.classList.remove('on'); if (last) animate.apply(null, last.concat([true])); else idle(); } });
    var vb3 = h('button', { class: 'lab-btn on', text: '입체', onclick: function () { view3d = true; vb3.classList.add('on'); vb2.classList.remove('on'); if (last) animate.apply(null, last.concat([true])); else idle(); } });
    var replay = h('button', { class: 'lab-btn', text: '↻ 다시 재생', onclick: function () { if (last) animate.apply(null, last); } });
    var cv = h('canvas', { class: 'lab-simcv', 'aria-label': '시뮬레이션 화면' }), res = h('table', { class: 'lab-tbl lab-res' });
    var log = h('table', { class: 'lab-tbl lab-log' }, [h('tr', {}, ['회', 'v1', 'v2', 'e', 'μ', '1번 오차', '2번 오차'].map(function (t) { return h('th', { text: t }); }))]);
    var left = h('div', { class: 'lab-simside' }, [h('p', { class: 'lab-h', text: '입력 조건표 — 조사해 온 값' }), condBox, gate, h('p', { class: 'lab-h', text: '시험 값' }), tryBox, h('div', { class: 'lab-toolbar' }, [run])]);
    var right = h('div', { class: 'lab-simmain' }, [h('div', { class: 'lab-viewbar' }, [h('span', { class: 'lab-viewlbl', text: '보기' }), vb2, vb3, h('span', { class: 'lab-sep' }), replay]), cv, res, h('p', { class: 'lab-h', text: '시도 기록' }), log]);
    root.appendChild(h('div', { class: 'lab-simwrap' }, [left, right]));
    function val(k) { return parseFloat(inp[k].value); }
    function state() {
      var sv = {}; Object.keys(inp).forEach(function (k) { sv[k] = inp[k].value; }); L.store.set('sim-' + c.code, JSON.stringify(sv));
      var miss = COND.filter(function (x) { return !isFinite(val(x[0])); });
      condBox.querySelectorAll('label').forEach(function (lb, i) { lb.classList.toggle('miss', !isFinite(val(COND[i][0]))); });
      run.disabled = miss.length > 0;
      gate.textContent = miss.length ? '조건표에 빈 칸 ' + miss.length + '개 — 조사해 온 값을 모두 넣어야 실행된다' : '조건표 완성';
      gate.className = 'lab-gate ' + (miss.length ? 'no' : 'ok');
    }
    var Wc, Hc, ctx, anim = null, n = 0;
    function size() { Wc = Math.max(320, right.clientWidth); Hc = Math.round(Math.min(600, Wc * 0.62)); ctx = U.hidpi(cv, Wc, Hc); }
    function simulate() {
      var d = Math.PI / 180, v1 = L.ms(val('v1')), v2 = L.ms(val('v2'));
      var V1 = [v1 * Math.cos(val('a1') * d), v1 * Math.sin(val('a1') * d)], V2 = [v2 * Math.cos(val('a2') * d), v2 * Math.sin(val('a2') * d)];
      var o = L.impulse(val('m1'), val('m2'), V1, V2, val('al') * d, val('e'), val('mu'));
      var P = [0, 0], out = [o.u1, o.u2].map(function (u, i) { var s = Math.hypot(u[0], u[1]), f = val(i ? 'f2' : 'f1'), dd = s * s / (2 * G * f); return { u: u, s: s, d: dd, rest: s > 0 ? [dd * u[0] / s, dd * u[1] / s] : [0, 0], t: s / (G * f) }; });
      var tgt = [[val('d1') * Math.cos(val('b1') * d), val('d1') * Math.sin(val('b1') * d)], [val('d2') * Math.cos(val('b2') * d), val('d2') * Math.sin(val('b2') * d)]];
      var err = out.map(function (q, i) { return Math.hypot(q.rest[0] - tgt[i][0], q.rest[1] - tgt[i][1]); });
      res.innerHTML = '';
      [['1번 차 이탈 속도·방향', r2(q2k(out[0].s), 1) + ' km/h · ' + r2(Math.atan2(out[0].u[1], out[0].u[0]) / d, 1) + '°'], ['2번 차 이탈 속도·방향', r2(q2k(out[1].s), 1) + ' km/h · ' + r2(Math.atan2(out[1].u[1], out[1].u[0]) / d, 1) + '°'],
        ['1번 차 정지 위치 오차', r2(err[0], 2) + ' m'], ['2번 차 정지 위치 오차', r2(err[1], 2) + ' m'], ['판정', err[0] < 0.5 && err[1] < 0.5 ? '두 차 모두 0.5 m 안 — 현장과 맞음' : '현장과 어긋남 — 시험 값을 조정한다']]
        .forEach(function (p) { res.appendChild(h('tr', {}, [h('th', { text: p[0] }), h('td', { text: p[1] })])); });
      n++; log.appendChild(h('tr', {}, [n, val('v1'), val('v2'), val('e'), val('mu'), r2(err[0], 2), r2(err[1], 2)].map(function (x) { return h('td', { text: String(x) }); })));
      animate(V1, V2, out, tgt);
    }
    function q2k(s) { return s * 3.6; }
    var DPR = W.devicePixelRatio || 1;
    // 입체 보기: 노면을 비스듬히 눕히고(아핀 변환), 차체는 층을 쌓아 높이를 낸다
    function plane(lift, flat) {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); if (flat || !view3d) return;
      ctx.translate(0, -lift); ctx.translate(Wc / 2, Hc * 0.6); ctx.scale(1, 0.56); ctx.rotate(-0.5); ctx.translate(-Wc / 2, -Hc / 2);
    }
    function scene(X, Y, sc) {
      plane(0, true);
      if (view3d) { var g = ctx.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#9fb6cc'); g.addColorStop(0.35, '#dfe7ee'); g.addColorStop(1, '#c9d2b8'); ctx.fillStyle = g; ctx.fillRect(0, 0, Wc, Hc); }
      plane(0);
      var LD = W.LabDraw, big = Math.max(Wc, Hc) * 2;
      if (view3d) { ctx.fillStyle = '#c3cdb2'; ctx.fillRect(-big, -big, big * 3, big * 3); } else LD.verge(ctx, Wc, Hc);
      var cx = -S.poi[0], cy = -S.poi[1]; LD.strip(ctx, X, Y, -400, 400, cy - 3.5, cy + 3.5); LD.strip(ctx, X, Y, cx - 3.5, cx + 3.5, -400, 400);
      ctx.strokeStyle = '#e0b52e'; ctx.lineWidth = 2; [[[-400, cy], [cx - 4, cy]], [[cx + 4, cy], [400, cy]], [[cx, -400], [cx, cy - 4]], [[cx, cy + 4], [cx, 400]]].forEach(function (p) { ctx.beginPath(); ctx.moveTo(X(p[0][0]), Y(p[0][1])); ctx.lineTo(X(p[1][0]), Y(p[1][1])); ctx.stroke(); });
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; [[cy - 3.5], [cy + 3.5]].forEach(function (y) { ctx.beginPath(); ctx.moveTo(X(-400), Y(y[0])); ctx.lineTo(X(cx - 3.5), Y(y[0])); ctx.moveTo(X(cx + 3.5), Y(y[0])); ctx.lineTo(X(400), Y(y[0])); ctx.stroke(); });
      [cx - 3.5, cx + 3.5].forEach(function (x) { ctx.beginPath(); ctx.moveTo(X(x), Y(-400)); ctx.lineTo(X(x), Y(cy - 3.5)); ctx.moveTo(X(x), Y(cy + 3.5)); ctx.lineTo(X(x), Y(400)); ctx.stroke(); });
      if (view3d) { plane(0, true); var fg = ctx.createLinearGradient(0, 0, 0, Hc * 0.42); fg.addColorStop(0, 'rgba(178,198,218,1)'); fg.addColorStop(0.35, 'rgba(205,218,228,.85)'); fg.addColorStop(1, 'rgba(225,232,238,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 0, Wc, Hc * 0.42); plane(0); }
      // 횡단보도 줄무늬
      ctx.fillStyle = 'rgba(255,255,255,.8)'; for (var k = -3; k <= 3; k += 1) { ctx.fillRect(X(cx - 6), Y(cy + k + 0.25), sc * 1.6, sc * 0.5); ctx.fillRect(X(cx + 4.4), Y(cy + k + 0.25), sc * 1.6, sc * 0.5); }
    }
    function vehicle(x, y, hd, Lp, Wp, st, label) {
      var LD = W.LabDraw, col = st === 'b' ? ['#7a3b18', '#9c4f24'] : ['#183a5e', '#24527f'];
      if (!view3d) { LD.car(ctx, x, y, hd, Lp, Wp, st, label); return; }
      plane(0); LD.shadow(ctx, x, y, hd, Lp, Wp);
      var Hpx = Math.max(10, Lp * 0.33), n = 9;
      for (var i = 0; i < n; i++) { plane(Hpx * i / n); LD.carBase(ctx, x, y, hd, Lp, Wp, i < n / 2 ? col[0] : col[1]); }
      plane(Hpx); LD.car(ctx, x, y, hd, Lp, Wp, st, label);
    }
    function timebar(t, T, pre) {
      plane(0, true); var w = Wc - 40, x = 20, y = Hc - 22, f = Math.max(0, Math.min(1, (t + pre) / (T + pre)));
      ctx.fillStyle = 'rgba(18,22,28,.7)'; W.LabDraw.rr(ctx, x - 8, y - 12, w + 16, 24, 12); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(x, y - 2, w, 4); ctx.fillStyle = '#d07a3d'; ctx.fillRect(x, y - 2, w * f, 4);
      var xi = x + w * pre / (T + pre); ctx.fillStyle = '#fff'; ctx.fillRect(xi - 1, y - 7, 2, 14); ctx.font = '600 10px Pretendard Variable, sans-serif'; ctx.fillText('충돌', xi + 4, y - 4);
      ctx.beginPath(); ctx.arc(x + w * f, y, 6, 0, 7); ctx.fill();
    }
    function idle() { var sc = 7, X = function (x) { return Wc / 2 + x * sc; }, Y = function (y) { return Hc / 2 - y * sc; }; scene(X, Y, sc); plane(0, true); W.LabDraw.hud(ctx, Wc, '조건표를 채우고 실행'); }
    function animate(V1, V2, out, tgt, still) {
      if (anim) cancelAnimationFrame(anim); last = [V1, V2, out, tgt];
      var pre = 1.2, T = Math.max(out[0].t, out[1].t), t0 = performance.now();
      var pts = [[-V1[0] * 0.7, -V1[1] * 0.7], [-V2[0] * 0.7, -V2[1] * 0.7], out[0].rest, out[1].rest, tgt[0], tgt[1], [0, 0]];
      var x0 = Math.min.apply(0, pts.map(function (p) { return p[0]; })) - 4, x1 = Math.max.apply(0, pts.map(function (p) { return p[0]; })) + 4, y0 = Math.min.apply(0, pts.map(function (p) { return p[1]; })) - 4, y1 = Math.max.apply(0, pts.map(function (p) { return p[1]; })) + 4;
      var sc, ox, oy;
      if (!view3d) { sc = Math.min(Wc / (x1 - x0), Hc / (y1 - y0)); }
      else { var cs = Math.cos(-0.5), sn = Math.sin(-0.5), ex = 0, ey = 0, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(function (q) { var a = q[0] - mx, b = -(q[1] - my); ex = Math.max(ex, Math.abs(a * cs - b * sn)); ey = Math.max(ey, Math.abs((a * sn + b * cs) * 0.56)); });
        sc = Math.min(Wc * 0.47 / ex, Hc * 0.36 / ey); }
      ox = Wc / 2 - sc * (x0 + x1) / 2; oy = Hc / 2 + sc * (y0 + y1) / 2;
      function X(x) { return ox + sc * x; } function Y(y) { return oy - sc * y; }
      function pos(i, t) { var V = i ? V2 : V1, q = out[i]; if (t < 0) return [V[0] * t, V[1] * t]; var tt = Math.min(t, q.t), f = val(i ? 'f2' : 'f1'), s = Math.max(0, q.s * tt - 0.5 * G * f * tt * tt); return q.s > 0 ? [q.u[0] / q.s * s, q.u[1] / q.s * s] : [0, 0]; }
      function frame(now) {
        var t = still ? T : (now - t0) / 1000 - pre; scene(X, Y, sc);
        // 목표(현장 정지 위치)
        tgt.forEach(function (p, i) { W.LabDraw.car(ctx, X(p[0]), Y(p[1]), Math.atan2(p[1], p[0]), sc * val(i ? 'l2' : 'l1'), sc * val(i ? 'w2' : 'w1'), 'ghost', String(i + 1)); });
        // 궤적
        [0, 1].forEach(function (i) { ctx.strokeStyle = i ? 'rgba(164,85,43,.8)' : 'rgba(45,95,143,.8)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); for (var k = -pre; k <= Math.min(t, T); k += 0.05) { var p = pos(i, k); k === -pre ? ctx.moveTo(X(p[0]), Y(p[1])) : ctx.lineTo(X(p[0]), Y(p[1])); } ctx.stroke(); ctx.setLineDash([]); });
        ctx.fillStyle = '#a4552b'; ctx.beginPath(); ctx.arc(X(0), Y(0), 5, 0, 7); ctx.fill();
        [0, 1].forEach(function (i) { var p = pos(i, t), V = i ? V2 : V1, hd = Math.atan2(V[1], V[0]); vehicle(X(p[0]), Y(p[1]), hd, sc * val(i ? 'l2' : 'l1'), sc * val(i ? 'w2' : 'w1'), i ? 'b' : 'a', String(i + 1)); });
        plane(0, true);
        W.LabDraw.hud(ctx, Wc, 't = ' + (t < 0 ? t.toFixed(2) : '+' + Math.min(t, T).toFixed(2)) + ' s');
        timebar(t, T, pre);
        if (!still && t < T + 0.3) anim = requestAnimationFrame(frame);
      }
      anim = requestAnimationFrame(frame);
    }
    size(); state(); idle();
    new ResizeObserver(function () { var w = right.clientWidth; if (Math.abs(w - Wc) > 4) { size(); DPR = W.devicePixelRatio || 1; if (last) animate.apply(null, last.concat([true])); else idle(); } }).observe(right);
  }
  function boot() { D.querySelectorAll('[data-lab="sim"]').forEach(function (el) { if (!el.dataset.done) { el.dataset.done = 1; page(U.frame(el, 'sim')); } }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})(window, document);
