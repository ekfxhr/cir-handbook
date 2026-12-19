/* 연습실 — 2차원 충돌 시뮬레이터(교육용). 입력 조건표를 다 채워야 실행된다.
   모형: 충돌 순간 충격량(접촉면 법선·반발계수·차량 간 마찰), 충돌 후 견인계수로 감속, 차량 회전 생략. */
(function (W, D) {
  'use strict';
  var L = W.CIRLab, U = W.CIRLabUI, h = U.h, r2 = L.r2, G = L.G;
  function page(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c);
    if (c && c.pro) { pagePro(root, c); return; }
    if (!c || !c.sim) { root.appendChild(h('p', { class: 'lab-card', text: '충돌 시뮬레이터는 교차로 충돌 사건에서 쓴다. 사건 생성기에서 「교차로 직각 충돌」(입문) 또는 「교차로 직각 충돌(실무 — 회전 포함)」을 고른다.' })); return; }
    var S = c.sim;
    // 입력 조건표: 조사로 채우는 값
    var COND = [
      ['m1', '1번 차 질량(제원+탑승자)', 'kg', '사건 개요'], ['m2', '2번 차 질량(제원+탑승자)', 'kg', '사건 개요'],
      ['l1', '1번 차 길이(그림용)', 'm', '제원'], ['w1', '1번 차 폭(그림용)', 'm', '제원'], ['l2', '2번 차 길이(그림용)', 'm', '제원'], ['w2', '2번 차 폭(그림용)', 'm', '제원'],
      ['a1', '1번 차 진입 각도(동쪽 0°, 반시계 +)', '°', '사건 개요(진행 방향)'], ['a2', '2번 차 진입 각도(동쪽 0°, 반시계 +)', '°', '사건 개요(진행 방향)'],
      ['al', '접촉면 법선 각도(1번 → 2번, 동쪽 0°, 반시계 +)', '°', '차량 감식'],
      ['f1', '1번 차 충돌 후 견인계수', '', '견인 시험(평균)'], ['f2', '2번 차 충돌 후 견인계수', '', '견인 시험(평균)'],
      ['d1', '충돌 지점 → 1번 차 정지 거리', 'm', '현장 측정'], ['b1', '충돌 지점 → 1번 차 정지 각도(동쪽 0°, 반시계 +)', '°', '현장 측정'],
      ['d2', '충돌 지점 → 2번 차 정지 거리', 'm', '현장 측정'], ['b2', '충돌 지점 → 2번 차 정지 각도(동쪽 0°, 반시계 +)', '°', '현장 측정']
    ];
    var TRY = [['v1', '1번 차 충돌 속도', 'km/h', 50], ['v2', '2번 차 충돌 속도', 'km/h', 50], ['e', '반발계수(연습용 범위 0–0.3)', '', 0.1], ['mu', '차량 간 마찰 한계 μ(접선/법선 충격량 비, 연습용 범위 0.3–0.7)', '', 0.5]];
    // 값의 범위: [최소, 최대, 이름]. 각도는 범위 없이 0–360°로 맞춘다
    var RULE = { m1: [300, 40000], m2: [300, 40000], l1: [1, 20], w1: [0.5, 3], l2: [1, 20], w2: [0.5, 3], f1: [0.1, 1.2], f2: [0.1, 1.2], d1: [0, 200], d2: [0, 200], v1: [1, 250], v2: [1, 250], e: [0, 1], mu: [0, 1.5] };
    var SOFT = { e: [0, 0.3], mu: [0.3, 0.7] };
    var ALL = COND.concat(TRY);
    function bad(k) { var v = parseFloat(inp[k].value); if (!isFinite(v)) return '빈 칸'; var r = RULE[k]; if (r && (v < r[0] || v > r[1])) return r[0] + '–' + r[1] + ' 밖'; return ''; }
    function ang(k) { var v = parseFloat(inp[k].value) % 360; return v < 0 ? v + 360 : v; }
    var saved = {}; try { saved = JSON.parse(L.store.get('sim-' + c.code) || '{}'); } catch (e) { }
    var inp = {};
    function field(x, cls) { var i = h('input', { type: 'number', step: 'any', value: saved[x[0]] != null ? saved[x[0]] : (x[3] != null && typeof x[3] === 'number' ? x[3] : '') }); inp[x[0]] = i; i.addEventListener('input', state); i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !run.disabled) { ev.preventDefault(); simulate(); } }); return h('label', { class: cls || '' }, [h('span', { text: x[1] }), i, h('em', { text: x[2] }), typeof x[3] === 'string' ? h('small', { text: x[3] }) : null]); }
    var condBox = h('div', { class: 'lab-form lab-cond' }, COND.map(function (x) { return field(x); }));
    var tryBox = h('div', { class: 'lab-form' }, TRY.map(function (x) { return field(x); }));
    var gate = h('p', { class: 'lab-gate' });
    // 자동 정보 추출: 사건 개요·견인 시험·현장 측정 자료에서 15칸 값을 뽑아 출처와 함께 채운다
    function extract() {
      var B = c.brief, find = function (re) { for (var i = 0; i < B.length; i++) if (re.test(B[i])) return B[i]; return ''; };
      var mL = find(/질량/), sL = find(/차량 제원:/), nL = find(/법선/), gL = find(/동쪽으로 가던 1번 차/);
      var mm = /1번 차 (\d+) kg, 2번 차 (\d+) kg/.exec(mL) || [], ss = /1번 차 길이 ([\d.]+) m·폭 ([\d.]+) m, 2번 차 길이 ([\d.]+) m·폭 ([\d.]+) m/.exec(sL) || [], nn = /동쪽 기준 (-?[\d.]+)°/.exec(nL) || [];
      var F = {}; c.features.forEach(function (f) { F[f.id] = f.pts[0]; });
      function sled(i) { var t = c.sled[i], a = t.readings.reduce(function (x, y) { return x + y; }, 0) / t.readings.length; return [r2(a / t.weight, 3), '견인 시험', t.readings.join(' · ') + ' ' + t.unit + ' → 평균 ' + r2(a, 1) + ' ÷ 무게 ' + t.weight + ' ' + t.unit]; }
      function rest(id) { var p = F.POI, q = F[id], dx = q[0] - p[0], dy = q[1] - p[1]; return { d: r2(Math.hypot(dx, dy), 2), b: r2(Math.atan2(dy, dx) * 180 / Math.PI, 1), t: '충돌 지점 (' + r2(p[0], 2) + ', ' + r2(p[1], 2) + ') → 정지 (' + r2(q[0], 2) + ', ' + r2(q[1], 2) + ') m' }; }
      var R1 = rest('V1'), R2 = rest('V2'), s1 = sled(0), s2 = sled(1);
      return [
        ['m1', mm[1], '사건 개요', '「1번 차 ' + mm[1] + ' kg」(제원 + 탑승자)'], ['m2', mm[2], '사건 개요', '「2번 차 ' + mm[2] + ' kg」(제원 + 탑승자)'],
        ['l1', ss[1], '사건 개요', '「1번 차 길이 ' + ss[1] + ' m」'], ['w1', ss[2], '사건 개요', '「1번 차 폭 ' + ss[2] + ' m」'], ['l2', ss[3], '사건 개요', '「2번 차 길이 ' + ss[3] + ' m」'], ['w2', ss[4], '사건 개요', '「2번 차 폭 ' + ss[4] + ' m」'],
        ['a1', 0, '사건 개요', '1번 차 동쪽 진행 → 0°'], ['a2', 90, '사건 개요', '2번 차 북쪽 진행 → 90°'],
        ['al', nn[1], '사건 개요(차량 감식)', '「접촉면 법선(1번 차 → 2번 차)은 동쪽 기준 ' + nn[1] + '°」'],
        ['f1', s1[0], s1[1], s1[2]], ['f2', s2[0], s2[1], s2[2]],
        ['d1', R1.d, '현장 측정(줄자)', R1.t], ['b1', R1.b, '현장 측정(각도)', R1.t], ['d2', R2.d, '현장 측정(줄자)', R2.t], ['b2', R2.b, '현장 측정(각도)', R2.t]
      ].filter(function (x) { return x[1] != null && x[1] !== ''; });
    }
    var autoBox = h('div', { class: 'lab-autobox' });
    var magic = h('button', { class: 'lab-btn lab-magic', text: '✦ 자동 정보 추출', onclick: function () {
      var list = extract(), i = 0; magic.disabled = true; autoBox.innerHTML = '';
      var tbl = h('table', { class: 'lab-tbl lab-autotbl' }, [h('tr', {}, ['칸', '값', '어디서', '근거'].map(function (t) { return h('th', { text: t }); }))]); autoBox.appendChild(tbl);
      (function step() {
        if (i >= list.length) { magic.disabled = false; var miss = COND.filter(function (q) { return inp[q[0]] && inp[q[0]].value === ''; }).map(function (q) { return q[1]; }); if (miss.length) autoBox.appendChild(h('p', { class: 'lab-note', text: '자료에서 찾지 못한 칸 ' + miss.length + '개(' + miss.join(', ') + ')는 사건 개요·현장 측정·견인 시험 자료를 보고 직접 넣는다. 조건표를 모두 채워야 실행된다.' })); return; }
        var x = list[i++], el = inp[x[0]], lb = el.parentNode, nm = COND.filter(function (q) { return q[0] === x[0]; })[0][1];
        el.value = x[1]; el.dispatchEvent(new Event('input'));
        lb.classList.remove('auto'); void lb.offsetWidth; lb.classList.add('auto');
        var note = lb.querySelector('.lab-autonote') || lb.appendChild(h('div', { class: 'lab-autonote' })); note.textContent = '← ' + x[2] + ': ' + x[3];
        tbl.appendChild(h('tr', {}, [nm, String(x[1]), x[2], x[3]].map(function (t) { return h('td', { text: t }); })));
        try { lb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { }
        setTimeout(step, 180);
      })();
    } });
    var run = h('button', { class: 'lab-btn lab-btn-p', text: '▶ 실행', onclick: simulate });
    var view3d = true, last = null, n = 0, ran = false;
    var vb2 = h('button', { class: 'lab-btn', text: '평면', onclick: function () { view3d = false; vb2.classList.add('on'); vb3.classList.remove('on'); if (last) animate.apply(null, last.concat([true])); else idle(); } });
    var vb3 = h('button', { class: 'lab-btn on', text: '입체', onclick: function () { view3d = true; vb3.classList.add('on'); vb2.classList.remove('on'); if (last) animate.apply(null, last.concat([true])); else idle(); } });
    var replay = h('button', { class: 'lab-btn', text: '↻ 다시 재생', onclick: function () { if (last) animate.apply(null, last); } });
    var cv = h('canvas', { class: 'lab-simcv', 'aria-label': '시뮬레이션 화면' }), res = h('table', { class: 'lab-tbl lab-res' });
    var log = h('table', { class: 'lab-tbl lab-log' }, [h('tr', {}, ['회', 'v1(km/h)', 'v2(km/h)', '반발계수 e', 'μ', '견인계수 f1', 'f2', '1번 오차(m)', '2번 오차(m)'].map(function (t) { return h('th', { text: t }); }))]);
    var left = h('div', { class: 'lab-simside' }, [h('p', { class: 'lab-h', text: '입력 조건표 — 조사해 온 값' }), h('div', { class: 'lab-toolbar' }, [magic]), condBox, autoBox, h('p', { class: 'lab-h', text: '시험 값' }), tryBox, gate, h('div', { class: 'lab-toolbar' }, [run])]);
    var right = h('div', { class: 'lab-simmain' }, [h('div', { class: 'lab-viewbar' }, [h('span', { class: 'lab-viewlbl', text: '보기' }), vb2, vb3, h('span', { class: 'lab-sep' }), replay]), cv, res, h('p', { class: 'lab-h', text: '시도 기록' }), log, h('div', { class: 'lab-toolbar' }, [h('button', { class: 'lab-btn', text: '기록 지우기', onclick: function () { if (!W.confirm('이 사건의 시도 기록을 지울까요?')) return; logs = []; n = 0; L.store.set('simlog-' + c.code, '[]'); while (log.rows.length > 1) log.deleteRow(1); } })])]);
    root.appendChild(h('div', { class: 'lab-simwrap' }, [left, right]));
    function val(k) { return parseFloat(inp[k].value); }
    function logRow(row) { log.appendChild(h('tr', {}, row.map(function (x) { return h('td', { text: String(x) }); }))); }
    var logs = []; try { logs = JSON.parse(L.store.get('simlog-' + c.code) || '[]'); } catch (e) { logs = []; }
    logs.forEach(logRow); n = logs.length;
    function state() {
      var sv = {}; Object.keys(inp).forEach(function (k) { sv[k] = inp[k].value; }); L.store.set('sim-' + c.code, JSON.stringify(sv));
      var probs = [];
      [[condBox, COND], [tryBox, TRY]].forEach(function (g) { g[0].querySelectorAll('label').forEach(function (lb, i) { var b = bad(g[1][i][0]); lb.classList.toggle('miss', !!b); if (b) probs.push(g[1][i][1] + ' — ' + b); }); });
      run.disabled = probs.length > 0;
      if (ran) { ran = false; res.innerHTML = ''; if (typeof crushBox !== 'undefined') crushBox.innerHTML = ''; if (typeof mcBox !== 'undefined') mcBox.innerHTML = ''; res.appendChild(h('tr', {}, [h('th', { text: '판정' }), h('td', { text: '조건이 바뀌었다 — 다시 실행해야 결과가 나온다' })])); }
      gate.textContent = probs.length ? '실행 전에 고칠 칸 ' + probs.length + '개: ' + probs.slice(0, 3).join(' · ') + (probs.length > 3 ? ' 외' : '') : '조건표 완성';
      gate.className = 'lab-gate ' + (probs.length ? 'no' : 'ok');
    }
    var Wc, Hc, ctx, anim = null;
    function size() { Wc = Math.max(320, right.clientWidth); Hc = Math.round(Math.min(600, Wc * (Wc < 600 ? 0.9 : 0.62))); ctx = U.hidpi(cv, Wc, Hc); }
    function simulate() {
      var d = Math.PI / 180, v1 = L.ms(val('v1')), v2 = L.ms(val('v2'));
      var V1 = [v1 * Math.cos(ang('a1') * d), v1 * Math.sin(ang('a1') * d)], V2 = [v2 * Math.cos(ang('a2') * d), v2 * Math.sin(ang('a2') * d)];
      var o = L.impulse(val('m1'), val('m2'), V1, V2, ang('al') * d, val('e'), val('mu'));
      if (o.sep) { res.innerHTML = ''; res.appendChild(h('tr', {}, [h('th', { text: '판정' }), h('td', { text: '충돌하지 않음 — 두 차가 접촉면 법선 방향으로 서로 다가가지 않는다. 진입 각도와 접촉면 법선 각도를 확인한다' })])); return; }
      var P = [0, 0], out = [o.u1, o.u2].map(function (u, i) { var s = Math.hypot(u[0], u[1]), f = val(i ? 'f2' : 'f1'), dd = s * s / (2 * G * f); return { u: u, s: s, d: dd, rest: s > 0 ? [dd * u[0] / s, dd * u[1] / s] : [0, 0], t: s / (G * f) }; });
      var tgt = [[val('d1') * Math.cos(ang('b1') * d), val('d1') * Math.sin(ang('b1') * d)], [val('d2') * Math.cos(ang('b2') * d), val('d2') * Math.sin(ang('b2') * d)]];
      var err = out.map(function (q, i) { return Math.hypot(q.rest[0] - tgt[i][0], q.rest[1] - tgt[i][1]); });
      var soft = [];
      var dang = out.map(function (q, i) { var a = Math.atan2(q.rest[1], q.rest[0]) - Math.atan2(tgt[i][1], tgt[i][0]); a = Math.atan2(Math.sin(a), Math.cos(a)); return r2(Math.abs(a) / d, 1); });
      ['a1', 'a2', 'al', 'b1', 'b2'].forEach(function (k) { var v = val(k); if (v >= 360 || v < -360) soft.push(k + ' ' + v + '° → ' + r2(ang(k), 1) + '°로 계산'); });
      var soft0 = Object.keys(SOFT).filter(function (k) { return val(k) < SOFT[k][0] || val(k) > SOFT[k][1]; }).map(function (k) { return (k === 'e' ? '반발계수 ' : '차량 간 마찰 한계 ') + val(k) + ' — 연습용 범위 밖'; }); soft = soft0.concat(soft);
      res.innerHTML = '';
      [['1번 차 충돌 직후 속도·방향', r2(q2k(out[0].s), 1) + ' km/h · ' + r2(Math.atan2(out[0].u[1], out[0].u[0]) / d, 1) + '°'], ['2번 차 충돌 직후 속도·방향', r2(q2k(out[1].s), 1) + ' km/h · ' + r2(Math.atan2(out[1].u[1], out[1].u[0]) / d, 1) + '°'],
        ['1번 차 정지 위치 오차', r2(err[0], 2) + ' m (동 ' + sg(out[0].rest[0] - tgt[0][0]) + ' m, 북 ' + sg(out[0].rest[1] - tgt[0][1]) + ' m, 방향 차이 ' + dang[0] + '°)'], ['2번 차 정지 위치 오차', r2(err[1], 2) + ' m (동 ' + sg(out[1].rest[0] - tgt[1][0]) + ' m, 북 ' + sg(out[1].rest[1] - tgt[1][1]) + ' m, 방향 차이 ' + dang[1] + '°)'],
        ['판정', err[0] < 0.5 && err[1] < 0.5 ? '두 차 모두 허용 오차(0.5 m) 안 — 이 범위에 드는 속도 조합은 여럿일 수 있다' : '허용 오차 밖 — 시험 값을 조정한다']].concat(soft.length ? [['확인', soft.join(' · ')]] : [])
        .forEach(function (p) { res.appendChild(h('tr', {}, [h('th', { text: p[0] }), h('td', { text: p[1] })])); });
      n++; var row = [n, val('v1'), val('v2'), val('e'), val('mu'), val('f1'), val('f2'), r2(err[0], 2), r2(err[1], 2)]; logRow(row); logs.push(row); L.store.set('simlog-' + c.code, JSON.stringify(logs.slice(-200)));
      ran = true; animate(V1, V2, out, tgt);
    }
    function q2k(s) { return s * 3.6; }
    function sg(x) { x = r2(x, 2); return (x > 0 ? '+' : '') + x; }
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
      var cx = -S.poi[0], cy = -S.poi[1]; LD.xroad(ctx, X, Y, sc, [cx, cy]);
      if (view3d) { plane(0, true); var fg = ctx.createLinearGradient(0, 0, 0, Hc * 0.42); fg.addColorStop(0, 'rgba(178,198,218,1)'); fg.addColorStop(0.35, 'rgba(205,218,228,.85)'); fg.addColorStop(1, 'rgba(225,232,238,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 0, Wc, Hc * 0.42); plane(0); }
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
    function idle() { var sc = Math.min(Wc, Hc) / 40, X = function (x) { return Wc / 2 + x * sc; }, Y = function (y) { return Hc / 2 - y * sc; }; scene(X, Y, sc); plane(0, true); W.LabDraw.hud(ctx, Wc, '조건표를 채우고 실행'); }
    function animate(V1, V2, out, tgt, still) {
      if (anim) cancelAnimationFrame(anim); last = [V1, V2, out, tgt];
      var pre = 1.2, T = Math.max(out[0].t, out[1].t), t0 = performance.now();
      var cx0 = -S.poi[0], cy0 = -S.poi[1], RW = W.LabDraw.XR.half + W.LabDraw.XR.walk + 1;
      var pts = [[-V1[0] * 0.7, -V1[1] * 0.7], [-V2[0] * 0.7, -V2[1] * 0.7], out[0].rest, out[1].rest, tgt[0], tgt[1], [0, 0], [cx0 - RW - 6, cy0 - RW - 6], [cx0 + RW + 6, cy0 + RW + 6]];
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
  /* ---------- 실무 모드(XCROSS): 회전 포함 평면 충돌 + 바퀴 힘 적분 ---------- */
  function pagePro(root, c) {
    var P0 = c.pro.p, d = Math.PI / 180, LD = W.LabDraw;
    var COND = [
      ['m1', '1번 차 질량', 'kg', '사건 개요'], ['m2', '2번 차 질량', 'kg', '사건 개요'],
      ['I1', '1번 차 요 관성 모멘트', 'kg·m²', '사건 개요(제원)'], ['I2', '2번 차 요 관성 모멘트', 'kg·m²', '사건 개요(제원)'],
      ['L1', '1번 차 길이', 'm', '제원'], ['W1', '1번 차 폭', 'm', '제원'], ['wb1', '1번 차 축간거리', 'm', '제원'], ['tr1', '1번 차 윤거', 'm', '제원'],
      ['L2', '2번 차 길이', 'm', '제원'], ['W2', '2번 차 폭', 'm', '제원'], ['wb2', '2번 차 축간거리', 'm', '제원'], ['tr2', '2번 차 윤거', 'm', '제원'],
      ['a1', '1번 차 진입 방향(동쪽 0°, 반시계 +)', '°', '사건 개요(진행 방향)'], ['a2', '2번 차 진입 방향(동쪽 0°, 반시계 +)', '°', '사건 개요(진행 방향)'],
      ['al', '접촉면 법선(1번 → 2번, 동쪽 0°, 반시계 +)', '°', '차량 감식'],
      ['o1', '1번 차 찌그러짐 중심(앞면 중앙에서 오른쪽 +)', 'm', '차량 감식'], ['s2', '2번 차 찌그러짐 중심(옆면 차체 중심에서 앞쪽 +)', 'm', '차량 감식'],
      ['mr', '노면 마찰계수', '', '노면 마찰 시험(평균)'],
      ['d1', '충돌 지점 → 1번 차 정지(차체 중심) 거리', 'm', '현장 측정'], ['b1', '충돌 지점 → 1번 차 정지 각도(동쪽 0°, 반시계 +)', '°', '현장 측정'], ['h1f', '1번 차 정지 방향(뒤 → 앞 범퍼, 동쪽 0°, 반시계 +)', '°', '현장 측정'],
      ['d2', '충돌 지점 → 2번 차 정지(차체 중심) 거리', 'm', '현장 측정'], ['b2', '충돌 지점 → 2번 차 정지 각도(동쪽 0°, 반시계 +)', '°', '현장 측정'], ['h2f', '2번 차 정지 방향(뒤 → 앞 범퍼, 동쪽 0°, 반시계 +)', '°', '현장 측정']
    ];
    var TRY = [['v1', '1번 차 충돌 속도', 'km/h', 50], ['v2', '2번 차 충돌 속도', 'km/h', 50], ['e', '반발계수', '', 0.1], ['mu', '충격량비 μ(접선/법선, 붙음 한계를 넘으면 한계로 제한)', '', 0.5]];
    var RULE = { m1: [300, 40000], m2: [300, 40000], I1: [200, 200000], I2: [200, 200000], L1: [1, 20], W1: [0.5, 3], wb1: [1, 10], tr1: [0.8, 3], L2: [1, 20], W2: [0.5, 3], wb2: [1, 10], tr2: [0.8, 3], o1: [-2, 2], s2: [-4, 4], mr: [0.1, 1.2], d1: [0, 200], d2: [0, 200], v1: [1, 250], v2: [1, 250], e: [0, 1], mu: [0, 2] };
    var saved = {}; try { saved = JSON.parse(L.store.get('simx-' + c.code) || '{}'); } catch (e) { }
    var inp = {}, ran = false;
    function field(x) { var i = h('input', { type: 'number', step: 'any', value: saved[x[0]] != null ? saved[x[0]] : (typeof x[3] === 'number' ? x[3] : '') }); inp[x[0]] = i; i.addEventListener('input', state); i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !run.disabled) { ev.preventDefault(); simulate(); } }); return h('label', {}, [h('span', { text: x[1] }), i, h('em', { text: x[2] }), typeof x[3] === 'string' ? h('small', { text: x[3] }) : null]); }
    function val(k) { return parseFloat(inp[k].value); }
    function bad(k) { var v = val(k); if (!isFinite(v)) return '빈 칸'; var r = RULE[k]; if (r && (v < r[0] || v > r[1])) return r[0] + '–' + r[1] + ' 밖'; return ''; }
    var condBox = h('div', { class: 'lab-form lab-cond' }, COND.map(field)), tryBox = h('div', { class: 'lab-form' }, TRY.map(field));
    var whTxt = function (w) { return w.map(function (x, i) { return ['왼앞', '오른앞', '왼뒤', '오른뒤'][i] + ' ' + ({ lock: '잠김', abs: 'ABS 제동', roll: '구름' })[x]; }).join(' · '); };
    var wheelNote = h('p', { class: 'lab-note', text: '바퀴 상태(사건 개요): 1번 차 — ' + whTxt(P0.wh1) + ' / 2번 차 — ' + whTxt(P0.wh2) });
    var gate = h('p', { class: 'lab-gate' }), res = h('table', { class: 'lab-tbl lab-res' }), autoBox = h('div', { class: 'lab-autobox' });
    var run = h('button', { class: 'lab-btn lab-btn-p', text: '▶ 실행', onclick: simulate });
    var log = h('table', { class: 'lab-tbl lab-log' }, [h('tr', {}, ['회', 'v1', 'v2', 'e', 'μ', '1번 위치(m)', '1번 방향(°)', '2번 위치(m)', '2번 방향(°)'].map(function (t) { return h('th', { text: t }); }))]);
    var logs = []; try { logs = JSON.parse(L.store.get('simxlog-' + c.code) || '[]'); } catch (e) { logs = []; }
    function logRow(row) { log.appendChild(h('tr', {}, row.map(function (x) { return h('td', { text: String(x) }); }))); }
    logs.forEach(logRow); var n = logs.length;
    var magic = h('button', { class: 'lab-btn lab-magic', text: '✦ 자동 정보 추출', onclick: autoFill });
    var cv = h('canvas', { class: 'lab-simcv', 'aria-label': '실무 모드 시뮬레이션 화면' });
    var replay = h('button', { class: 'lab-btn', text: '↻ 다시 재생', onclick: function () { if (last) animate(last); } });
    var left = h('div', { class: 'lab-simside' }, [h('p', { class: 'lab-h', text: '입력 조건표 — 조사해 온 값' }), h('div', { class: 'lab-toolbar' }, [magic]), condBox, wheelNote, autoBox, h('p', { class: 'lab-h', text: '시험 값' }), tryBox, gate, h('div', { class: 'lab-toolbar' }, [run])]);
    var right = h('div', { class: 'lab-simmain' }, [h('div', { class: 'lab-viewbar' }, [h('span', { class: 'lab-viewlbl', text: '평면 · 실무 모드(회전 포함)' }), h('span', { class: 'lab-sep' }), replay]), cv, res, h('p', { class: 'lab-h', text: '시도 기록' }), log,
      h('div', { class: 'lab-toolbar' }, [h('button', { class: 'lab-btn', text: '기록 지우기', onclick: function () { if (!W.confirm('이 사건의 시도 기록을 지울까요?')) return; logs = []; n = 0; L.store.set('simxlog-' + c.code, '[]'); while (log.rows.length > 1) log.deleteRow(1); } })])]);
    root.appendChild(h('div', { class: 'lab-simwrap' }, [left, right]));
    function state() {
      var sv = {}; Object.keys(inp).forEach(function (k) { sv[k] = inp[k].value; }); L.store.set('simx-' + c.code, JSON.stringify(sv));
      var probs = []; [[condBox, COND], [tryBox, TRY]].forEach(function (g) { g[0].querySelectorAll('label').forEach(function (lb, i) { var b = bad(g[1][i][0]); lb.classList.toggle('miss', !!b); if (b) probs.push(g[1][i][1] + ' — ' + b); }); });
      run.disabled = probs.length > 0;
      gate.textContent = probs.length ? '실행 전에 고칠 칸 ' + probs.length + '개: ' + probs.slice(0, 3).join(' · ') + (probs.length > 3 ? ' 외' : '') : '조건표 완성';
      gate.className = 'lab-gate ' + (probs.length ? 'no' : 'ok');
      if (ran) { ran = false; res.innerHTML = ''; res.appendChild(h('tr', {}, [h('th', { text: '판정' }), h('td', { text: '조건이 바뀌었다 — 다시 실행해야 결과가 나온다' })])); }
    }
    function extract() {
      var B = c.brief, find = function (re) { for (var i = 0; i < B.length; i++) if (re.test(B[i])) return B[i]; return ''; };
      var mL = find(/질량/), sL = find(/차량 제원:/), kL = find(/차량 감식/);
      var mm = /1번 차 (\d+) kg, 2번 차 (\d+) kg/.exec(mL) || [];
      var g1 = /1번 차 길이 ([\d.]+) m·폭 ([\d.]+) m·축간거리 ([\d.]+) m·윤거 ([\d.]+) m·요 관성 모멘트 (\d+)/.exec(sL) || [], g2 = /2번 차 길이 ([\d.]+) m·폭 ([\d.]+) m·축간거리 ([\d.]+) m·윤거 ([\d.]+) m·요 관성 모멘트 (\d+)/.exec(sL) || [];
      var oo = /1번 차 앞면 중앙에서 (오른쪽|왼쪽) ([\d.]+) m/.exec(kL) || [], ss = /옆면 차체 중심에서 (앞쪽|뒤쪽) ([\d.]+) m/.exec(kL) || [], nn = /동쪽 기준 (-?[\d.]+)°/.exec(kL) || [];
      var F = {}; c.features.forEach(function (f) { F[f.id] = f.pts[0]; });
      var t = c.sled[0], av = t.readings.reduce(function (x, y) { return x + y; }, 0) / t.readings.length;
      function rest(id) { var p = F.POI, q = F[id], dx = q[0] - p[0], dy = q[1] - p[1]; return { d: r2(Math.hypot(dx, dy), 2), b: r2(Math.atan2(dy, dx) / d, 1), t: '충돌 지점 → ' + (id === 'V1' ? '1' : '2') + '번 차 중심 (' + r2(dx, 2) + ', ' + r2(dy, 2) + ') m' }; }
      function hd(f, r_) { var a = F[f], b = F[r_]; return { v: r2(Math.atan2(a[1] - b[1], a[0] - b[0]) / d, 1), t: '뒤 범퍼 중앙 → 앞 범퍼 중앙 각도' }; }
      var R1 = rest('V1'), R2 = rest('V2'), H1 = hd('V1F', 'V1R'), H2 = hd('V2F', 'V2R');
      return [['m1', mm[1], '사건 개요', '「1번 차 ' + mm[1] + ' kg」'], ['m2', mm[2], '사건 개요', '「2번 차 ' + mm[2] + ' kg」'],
        ['I1', g1[5], '사건 개요(제원)', '「요 관성 모멘트 ' + g1[5] + ' kg·m²」'], ['I2', g2[5], '사건 개요(제원)', '「요 관성 모멘트 ' + g2[5] + ' kg·m²」'],
        ['L1', g1[1], '제원', '「길이 ' + g1[1] + ' m」'], ['W1', g1[2], '제원', '「폭 ' + g1[2] + ' m」'], ['wb1', g1[3], '제원', '「축간거리 ' + g1[3] + ' m」'], ['tr1', g1[4], '제원', '「윤거 ' + g1[4] + ' m」'],
        ['L2', g2[1], '제원', '「길이 ' + g2[1] + ' m」'], ['W2', g2[2], '제원', '「폭 ' + g2[2] + ' m」'], ['wb2', g2[3], '제원', '「축간거리 ' + g2[3] + ' m」'], ['tr2', g2[4], '제원', '「윤거 ' + g2[4] + ' m」'],
        ['a1', 0, '사건 개요', '1번 차 동쪽 진행 → 0°'], ['a2', 90, '사건 개요', '2번 차 북쪽 진행 → 90°'], ['al', nn[1], '차량 감식', '「접촉면 법선 … 동쪽 기준 ' + nn[1] + '°」'],
        ['o1', oo[1] === '왼쪽' ? -parseFloat(oo[2]) : oo[2], '차량 감식', '「앞면 중앙에서 ' + oo[1] + ' ' + oo[2] + ' m」 → 오른쪽 +'], ['s2', ss[1] === '뒤쪽' ? -parseFloat(ss[2]) : ss[2], '차량 감식', '「옆면 차체 중심에서 ' + ss[1] + ' ' + ss[2] + ' m」 → 앞쪽 +'],
        ['mr', r2(av / t.weight, 3), '노면 마찰 시험', t.readings.join(' · ') + ' ' + t.unit + ' → 평균 ' + r2(av, 1) + ' ÷ 무게 ' + t.weight + ' ' + t.unit],
        ['d1', R1.d, '현장 측정(줄자)', R1.t], ['b1', R1.b, '현장 측정(각도)', R1.t], ['h1f', H1.v, '현장 측정(각도)', H1.t],
        ['d2', R2.d, '현장 측정(줄자)', R2.t], ['b2', R2.b, '현장 측정(각도)', R2.t], ['h2f', H2.v, '현장 측정(각도)', H2.t]].filter(function (x) { return x[1] != null && x[1] !== '' && !(typeof x[1] === 'number' && isNaN(x[1])); });
    }
    function autoFill() {
      var list = extract(), i = 0; magic.disabled = true; autoBox.innerHTML = '';
      var tbl = h('table', { class: 'lab-tbl lab-autotbl' }, [h('tr', {}, ['칸', '값', '어디서', '근거'].map(function (t) { return h('th', { text: t }); }))]); autoBox.appendChild(tbl);
      (function step() {
        if (i >= list.length) { magic.disabled = false; var miss = COND.filter(function (q) { return inp[q[0]] && inp[q[0]].value === ''; }).map(function (q) { return q[1]; }); if (miss.length) autoBox.appendChild(h('p', { class: 'lab-note', text: '자료에서 찾지 못한 칸 ' + miss.length + '개(' + miss.join(', ') + ')는 사건 개요·현장 측정·견인 시험 자료를 보고 직접 넣는다. 조건표를 모두 채워야 실행된다.' })); return; }
        var x = list[i++], el = inp[x[0]], lb = el.parentNode, nm = COND.filter(function (q) { return q[0] === x[0]; })[0][1];
        el.value = x[1]; el.dispatchEvent(new Event('input')); lb.classList.remove('auto'); void lb.offsetWidth; lb.classList.add('auto');
        var note = lb.querySelector('.lab-autonote') || lb.appendChild(h('div', { class: 'lab-autonote' })); note.textContent = '← ' + x[2] + ': ' + x[3];
        tbl.appendChild(h('tr', {}, [nm, String(x[1]), x[2], x[3]].map(function (t) { return h('td', { text: t }); })));
        try { lb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { }
        setTimeout(step, 120);
      })();
    }
    function angd(a, b) { var x = a - b; x = Math.atan2(Math.sin(x), Math.cos(x)); return Math.abs(x) / d; }
    var last = null, Wc, Hc, ctx, anim = null;
    function size() { Wc = Math.max(320, right.clientWidth); Hc = Math.round(Math.min(620, Wc * (Wc < 600 ? 0.9 : 0.7))); ctx = U.hidpi(cv, Wc, Hc); }
    function simulate() {
      var F = {}; c.features.forEach(function (f) { F[f.id] = f.pts[0]; }); var Pp = F.POI;
      var p = { m1: val('m1'), m2: val('m2'), I1: val('I1'), I2: val('I2'), L1: val('L1'), L2: val('L2'), W1: val('W1'), W2: val('W2'), wb1: val('wb1'), wb2: val('wb2'), tr1: val('tr1'), tr2: val('tr2'),
        h1: val('a1') * d, h2: val('a2') * d, P: [Pp[0], Pp[1]], al: val('al') * d, o1: val('o1'), s2: val('s2'), v1: L.ms(val('v1')), v2: L.ms(val('v2')), e: val('e'), mu: val('mu'), muRoad: val('mr'), wh1: P0.wh1, wh2: P0.wh2 };
      var R = L.xRun(p); res.innerHTML = ''; ran = true;
      if (R.sep) { res.appendChild(h('tr', {}, [h('th', { text: '판정' }), h('td', { text: '충돌하지 않음 — 충격점에서 두 차가 법선 방향으로 다가가지 않는다. 진입 방향·법선·찌그러짐 위치를 확인한다' })])); return; }
      var tg = [[Pp[0] + val('d1') * Math.cos(val('b1') * d), Pp[1] + val('d1') * Math.sin(val('b1') * d), val('h1f') * d], [Pp[0] + val('d2') * Math.cos(val('b2') * d), Pp[1] + val('d2') * Math.sin(val('b2') * d), val('h2f') * d]];
      var ep = R.post.map(function (q, i) { return Math.hypot(q.x - tg[i][0], q.y - tg[i][1]); }), eh = R.post.map(function (q, i) { return angd(q.h, tg[i][2]); });
      var ok = ep[0] < 0.5 && ep[1] < 0.5 && eh[0] < 5 && eh[1] < 5, I = R.imp, k = function (v) { return r2(Math.hypot(v.vx, v.vy) * 3.6, 1); };
      [['충돌 방식', I.mode + (I.mode === '붙음' ? ' — 충격점 미끄럼이 멈춤(μ0 ' + r2(I.mu0, 2) + ' ≤ μ)' : ' — 충격점이 끝까지 미끄러짐(μ < μ0 ' + r2(I.mu0, 2) + ')')],
        ['충돌 직후 속도·회전', '1번 ' + k(I.A) + ' km/h · ' + r2(I.A.w / d, 0) + '°/s, 2번 ' + k(I.B) + ' km/h · ' + r2(I.B.w / d, 0) + '°/s'],
        ['Δv(속도 변화)', '1번 ' + r2(Math.hypot(I.A.vx - p.v1 * Math.cos(p.h1), I.A.vy - p.v1 * Math.sin(p.h1)) * 3.6, 1) + ' km/h, 2번 ' + r2(Math.hypot(I.B.vx - p.v2 * Math.cos(p.h2), I.B.vy - p.v2 * Math.sin(p.h2)) * 3.6, 1) + ' km/h'],
        ['충돌 손실 에너지', r2(I.Eloss / 1000, 1) + ' kJ (찌그러짐 에너지와 견줄 값)'],
        ['1번 차 정지', '위치 오차 ' + r2(ep[0], 2) + ' m, 방향 차이 ' + r2(eh[0], 1) + '°, 충돌 뒤 ' + r2(R.post[0].t, 1) + ' s'],
        ['2번 차 정지', '위치 오차 ' + r2(ep[1], 2) + ' m, 방향 차이 ' + r2(eh[1], 1) + '°, 충돌 뒤 ' + r2(R.post[1].t, 1) + ' s'],
        ['판정', ok ? '두 차 모두 위치 0.5 m·방향 5° 안 — 이 범위에 드는 시험 값 조합은 여럿일 수 있다' : '허용 오차 밖 — 시험 값을 조정한다']].forEach(function (q) { res.appendChild(h('tr', {}, [h('th', { text: q[0] }), h('td', { text: q[1] })])); });
      crushCheck(I.Eloss, p);
      n++; var row = [n, val('v1'), val('v2'), val('e'), val('mu'), r2(ep[0], 2), r2(eh[0], 1), r2(ep[1], 2), r2(eh[1], 1)]; logRow(row); logs.push(row); L.store.set('simxlog-' + c.code, JSON.stringify(logs.slice(-200)));
      last = { R: R, tg: tg, p: p }; animate(last);
    }
    var crushBox = h('div', { class: 'lab-crush' }); right.insertBefore(crushBox, res.nextSibling);
    var mcBtn = h('button', { class: 'lab-btn', text: '◆ 속도 범위 구하기(측정 오차 400회)', onclick: monte }), mcBox = h('div', { class: 'lab-mc' }), mcBar = h('div', { class: 'lab-toolbar' }, [mcBtn]);
    right.insertBefore(mcBox, crushBox.nextSibling); right.insertBefore(mcBar, mcBox);
    /* 5단계: 공개 충돌 시험 대조 — NHTSA NCAP 정면 고정벽 56 km/h 시험 보고서 Data Sheet 13 값(미국 정부 공개 자료).
       되튐 속도 = Δv − 충돌 속도, 흡수 에너지 = ½m(v² − 되튐²), 에너지 등가 속도 EBS = √(2E/m).
       b0 = 8 km/h 가정, b1 = (EBS − b0)/평균 찌그러짐(사다리꼴), A·B는 3단계와 같은 식. 한 대씩 빼고 나머지 네 대 평균 b1로 그 차의 EBS를 추정한다. */
    var NCAP = [
      ['2023 Honda CR-V', 'v14439', 1805.5, 56.53, 67.2, [487, 611, 600, 609, 597, 435], 1612],
      ['2019 Nissan Armada', 'v10562', 2933.0, 56.61, 63.06, [350, 470, 480, 475, 485, 302], 1524],
      ['2025 Nissan Murano', 'v15406', 2144.0, 56.66, 67.32, [403, 431, 447, 434, 420, 422], 1220],
      ['2023 Honda Accord', 'v15005', 1647.5, 56.24, 66.8, [315, 417, 377, 383, 405, 301], 1524],
      ['2024 Kia Seltos', 'v15046', 1590.4, 56.55, 64.53, [353, 399, 414, 406, 397, 382], 1220]];
    var vBox = h('div', { class: 'lab-mc' }), vBtn = h('button', { class: 'lab-btn', text: '◇ 공개 충돌 시험으로 모형 점검(NCAP 5건)', onclick: valid });
    right.insertBefore(vBox, mcBox.nextSibling); right.insertBefore(h('div', { class: 'lab-toolbar' }, [vBtn]), vBox);
    function valid() {
      vBox.innerHTML = ''; var b0 = 8 / 3.6;
      var R = NCAP.map(function (q) {
        var m = q[2], v = q[3] / 3.6, vr = (q[4] - q[3]) / 3.6, E = 0.5 * m * (v * v - vr * vr), C = q[5].map(function (x) { return x / 1000; }), w = q[6] / 1000, ca = 0;
        for (var i = 0; i < 5; i++) ca += (C[i] + C[i + 1]) / 10;
        var ebs = Math.sqrt(2 * E / m); return { q: q, m: m, E: E, C: C, w: w, ebs: ebs, b1: (ebs - b0) / ca, vr: vr };
      });
      var t = h('table', { class: 'lab-tbl lab-res' }, [h('tr', {}, ['NCAP 정면 고정벽 시험(NHTSA 보고서)', '질량(kg)', '충돌 · 되튐(km/h)', '실측 EBS(km/h)', '이 차 b1(1/s)', '다른 네 대 평균 강성으로 추정한 EBS', '차이'].map(function (x) { return h('th', { text: x }); }))]);
      var ab = 0;
      R.forEach(function (r, i) {
        var b1 = 0; R.forEach(function (o, j) { if (j !== i) b1 += o.b1 / 4; });
        var A = r.m * b0 * b1 / r.w, B = r.m * b1 * b1 / r.w, est = Math.sqrt(2 * L.crushE(A, B, r.w, r.C) / r.m) * 3.6, d = est - r.ebs * 3.6; ab += Math.abs(d) / 5;
        t.appendChild(h('tr', {}, [r.q[0] + ' (' + r.q[1] + ')', String(r.m), r2(r.q[3], 1) + ' · ' + r2(r.vr * 3.6, 1), r2(r.ebs * 3.6, 1), r2(r.b1, 1), r2(est, 1), (d >= 0 ? '+' : '') + r2(d, 1) + ' km/h (' + (d >= 0 ? '+' : '') + r2(d / r.ebs / 3.6 * 100, 0) + '%)'].map(function (x) { return h('td', { text: x }); })));
      });
      t.appendChild(h('tr', {}, [h('th', { text: '평균 절대 차이' }), h('td', { text: r2(ab, 1) + ' km/h', colspan: 6 })]));
      vBox.appendChild(t);
      vBox.appendChild(h('p', { class: 'lab-note', text: '같은 시험 속도(약 56 km/h)에서도 차마다 b1이 크게 다르다. 강성계수를 같은 차종의 시험에서 구하면 에너지가 시험값과 맞지만, 다른 차의 평균 강성을 쓰면 EBS가 차에 따라 2–35% 어긋난다(이 다섯 건 기준). 감정에서는 그 차종의 공개 시험 자료로 강성계수를 구하고, 출처를 적는다. 이 사건 차의 강성계수도 같은 방법으로 만든 교육용 값이다. b0(손상 없는 한계 속도)는 8 km/h로 가정했다.' }));
    }
    function monte() {
      if (run.disabled) { mcBox.innerHTML = ''; mcBox.appendChild(h('p', { class: 'lab-gate no', text: '조건표를 먼저 완성한다' })); return; }
      var F = {}; c.features.forEach(function (f) { F[f.id] = f.pts[0]; }); var Pp = F.POI;
      var base = { m1: val('m1'), m2: val('m2'), I1: val('I1'), I2: val('I2'), L1: val('L1'), L2: val('L2'), W1: val('W1'), W2: val('W2'), wb1: val('wb1'), wb2: val('wb2'), tr1: val('tr1'), tr2: val('tr2'), h1: val('a1') * d, h2: val('a2') * d, P: [Pp[0], Pp[1]], al: val('al') * d, o1: val('o1'), s2: val('s2'), v1: 0, v2: 0, e: 0, mu: 0, muRoad: val('mr'), wh1: P0.wh1, wh2: P0.wh2 };
      var meas = { d1: val('d1'), b1: val('b1') * d, h1: val('h1f') * d, d2: val('d2'), b2: val('b2') * d, h2: val('h2f') * d }, v0 = [L.ms(val('v1')), L.ms(val('v2'))];
      var seed = 20261218, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, N = 400, i = 0, A = [];
      mcBtn.disabled = true; mcBox.innerHTML = ''; var prog = h('p', { class: 'lab-note' }); mcBox.appendChild(prog);
      (function chunk() {
        for (var k = 0; k < 8 && i < N; k++, i++) { var o = L.xMonteOne(base, meas, base.P, v0, rnd); if (o && o.ok) A.push(o); }
        prog.textContent = '계산 중 ' + i + ' / ' + N + ' (맞은 표본 ' + A.length + ')';
        if (i < N) { setTimeout(chunk, 0); return; }
        mcBtn.disabled = false; mcBox.innerHTML = '';
        var t = h('table', { class: 'lab-tbl lab-res' });
        function row(a, b) { t.appendChild(h('tr', {}, [h('th', { text: a }), h('td', { text: b })])); }
        if (A.length < 20) { row('속도 범위', '맞은 표본이 ' + A.length + '개뿐이다 — 시험 값을 먼저 현장에 맞춘 뒤 다시 구한다'); mcBox.appendChild(t); return; }
        function pc(arr, f) { arr = arr.slice().sort(function (x, y) { return x - y; }); return arr[Math.floor(f * (arr.length - 1))]; }
        function band(key, sc, dg) { var a = A.map(function (o) { return key(o) * sc; }); return r2(pc(a, 0.05), dg) + ' – ' + r2(pc(a, 0.95), dg) + ' (가운데 ' + r2(pc(a, 0.5), dg) + ')'; }
        row('속도 범위(4단계)', '교육용 가정 오차 — 실제 감정 범위 아님. 측정값을 오차 분포에서 ' + N + '번 뽑아 정지 위치에 다시 맞춘 결과, 위치 0.5 m·방향 10° 안으로 맞은 표본 ' + A.length + '개');
        row('1번 차 충돌 속도(5–95%)', band(function (o) { return o.v[0]; }, 3.6, 1) + ' km/h');
        row('2번 차 충돌 속도(5–95%)', band(function (o) { return o.v[1]; }, 3.6, 1) + ' km/h');
        row('맞은 표본의 반발계수', band(function (o) { return o.e; }, 1, 2));
        row('맞은 표본의 충격량비 μ', band(function (o) { return o.mu; }, 1, 2));
        var S = L.MC_SD; row('넣은 오차(가정)', '정지 거리 표준편차 ' + S.d + ' m · 정지 각도 ' + S.b + '° · 정지 방향 ' + S.h + '° · 노면 마찰계수 ' + S.mr + ' · 질량 ' + S.m * 100 + '% · 법선 ' + S.al + '° · 찌그러짐 위치 ' + S.off + ' m, 반발계수 ' + S.e.join('–') + '·충격량비 ' + S.mu.join('–') + ' 고르게');
        mcBox.appendChild(t);
      })();
    }
    function crushCheck(Eloss, p) {
      crushBox.innerHTML = ''; var K = c.pro.crush; if (!K) return;
      var t = h('table', { class: 'lab-tbl lab-res' }, [h('tr', {}, ['찌그러짐 에너지(3단계)', 'C1–C6(cm)', 'A(N/m) · B(N/m²) · 손상 폭(m)', '흡수 에너지'].map(function (x) { return h('th', { text: x }); }))]);
      var Es = K.map(function (k, i) { var E = L.crushE(k.A, k.B, k.w, k.C); t.appendChild(h('tr', {}, [(i + 1) + '번 차 ' + (i ? '옆면' : '앞면'), k.C.map(function (x) { return Math.round(x * 100); }).join(' · '), k.A + ' · ' + k.B + ' · ' + k.w.toFixed(2), r2(E / 1000, 1) + ' kJ'].map(function (x) { return h('td', { text: x }); }))); return E; });
      var Ec = Es[0] + Es[1], diff = (Eloss - Ec) / Ec * 100, mr = p.m1 * p.m2 / (p.m1 + p.m2), e = p.e;
      var du = Math.sqrt(2 * Ec / (mr * Math.max(1e-6, 1 - e * e))), dv1 = (1 + e) * p.m2 / (p.m1 + p.m2) * du, dv2 = (1 + e) * p.m1 / (p.m1 + p.m2) * du;
      var ed = c.edr && c.edr[0] && c.edr[0].dv, last = ed ? ed[ed.length - 1] : null, edv = last ? Math.hypot(last.x, last.y) : null;
      [['찌그러짐 에너지 합', r2(Ec / 1000, 1) + ' kJ'],
        ['시험 값의 충돌 손실 에너지', r2(Eloss / 1000, 1) + ' kJ — 찌그러짐 에너지와 ' + (diff >= 0 ? '+' : '') + r2(diff, 0) + '%'],
        ['에너지로 구한 Δv(정면 중심 충돌 가정, 반발계수 ' + r2(e, 2) + ')', '1번 ' + r2(dv1 * 3.6, 1) + ' km/h, 2번 ' + r2(dv2 * 3.6, 1) + ' km/h'],
        ['1번 차 EDR Δv(최종값 합성)', edv != null ? r2(edv, 1) + ' km/h' : '자료 없음']].forEach(function (q) { t.appendChild(h('tr', {}, [h('th', { text: q[0] }), h('td', { text: q[1], colSpan: 3 })])); });
      crushBox.appendChild(t);
      crushBox.appendChild(h('p', { class: 'lab-note', text: '찌그러짐 에너지는 운동량 계산과 따로 나온 값이다. 두 값이 크게 다르면 속도·반발계수·충격량비 가운데 무엇이 어긋났는지 다시 본다. 에너지로 구한 Δv는 충격이 무게중심을 지나는 정면 충돌을 가정하므로, 차가 많이 도는 충돌에서는 운동량 모형의 Δv보다 크게 나올 수 있다.' }));
    }
    function animate(o) {
      if (anim) cancelAnimationFrame(anim);
      var R = o.R, p = o.p, pts = [o.tg[0], o.tg[1], R.C[0], R.C[1], [R.C[0][0] - p.v1 * Math.cos(p.h1), R.C[0][1] - p.v1 * Math.sin(p.h1)], [R.C[1][0] - p.v2 * Math.cos(p.h2), R.C[1][1] - p.v2 * Math.sin(p.h2)], [-16, -16], [16, 16]];
      R.post.forEach(function (q) { q.path.forEach(function (s) { pts.push(s); }); });
      var x0 = Math.min.apply(0, pts.map(function (q) { return q[0]; })) - 3, x1 = Math.max.apply(0, pts.map(function (q) { return q[0]; })) + 3, y0 = Math.min.apply(0, pts.map(function (q) { return q[1]; })) - 3, y1 = Math.max.apply(0, pts.map(function (q) { return q[1]; })) + 3;
      var sc = Math.min(Wc / (x1 - x0), Hc / (y1 - y0)), ox = Wc / 2 - sc * (x0 + x1) / 2, oy = Hc / 2 + sc * (y0 + y1) / 2;
      function X(x) { return ox + sc * x; } function Y(y) { return oy - sc * y; }
      var pre = 1.0, T = Math.max(R.post[0].t, R.post[1].t), t0 = performance.now(), DPR = W.devicePixelRatio || 1;
      function at(i, t) { var q = R.post[i], V = i ? [p.v2 * Math.cos(p.h2), p.v2 * Math.sin(p.h2)] : [p.v1 * Math.cos(p.h1), p.v1 * Math.sin(p.h1)], C = R.C[i], h0 = i ? p.h2 : p.h1; if (t < 0) return [C[0] + V[0] * t, C[1] + V[1] * t, h0]; var f = Math.min(1, t / Math.max(q.t, 1e-6)) * (q.path.length - 1), j = Math.floor(f), a = q.path[Math.min(j, q.path.length - 1)], b = q.path[Math.min(j + 1, q.path.length - 1)], u = f - j; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
      function frame(now) {
        var t = (now - t0) / 1000 - pre; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); LD.verge(ctx, Wc, Hc); LD.xroad(ctx, X, Y, sc, [0, 0]);
        c.features.forEach(function (f) { if (f.kind !== 'mark') return; ctx.strokeStyle = 'rgba(18,18,20,.75)'; ctx.lineWidth = Math.max(1.5, sc * 0.2); ctx.beginPath(); f.pts.forEach(function (q, k) { k ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])); }); ctx.stroke(); });
        o.tg.forEach(function (g, i) { LD.car(ctx, X(g[0]), Y(g[1]), g[2], sc * (i ? p.L2 : p.L1), sc * (i ? p.W2 : p.W1), 'ghost', String(i + 1)); });
        [0, 1].forEach(function (i) { ctx.strokeStyle = i ? 'rgba(164,85,43,.85)' : 'rgba(45,95,143,.85)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); for (var k = -pre; k <= Math.min(t, T); k += 0.04) { var q = at(i, k); k === -pre ? ctx.moveTo(X(q[0]), Y(q[1])) : ctx.lineTo(X(q[0]), Y(q[1])); } ctx.stroke(); ctx.setLineDash([]); });
        ctx.fillStyle = '#a4552b'; ctx.beginPath(); ctx.arc(X(p.P[0]), Y(p.P[1]), 5, 0, 7); ctx.fill();
        [0, 1].forEach(function (i) { var q = at(i, Math.min(t, T)); LD.car(ctx, X(q[0]), Y(q[1]), q[2], sc * (i ? p.L2 : p.L1), sc * (i ? p.W2 : p.W1), i ? 'b' : 'a', String(i + 1)); });
        LD.hud(ctx, Wc, 't = ' + (t < 0 ? t.toFixed(2) : '+' + Math.min(t, T).toFixed(2)) + ' s');
        if (t < T + 0.3) anim = requestAnimationFrame(frame);
      }
      anim = requestAnimationFrame(frame);
    }
    function idle() { var sc = Math.min(Wc, Hc) / 40, X = function (x) { return Wc / 2 + x * sc; }, Y = function (y) { return Hc / 2 - y * sc; }; ctx.setTransform(W.devicePixelRatio || 1, 0, 0, W.devicePixelRatio || 1, 0, 0); LD.verge(ctx, Wc, Hc); LD.xroad(ctx, X, Y, sc, [0, 0]); LD.hud(ctx, Wc, '조건표를 채우고 실행'); }
    size(); state(); idle();
    new ResizeObserver(function () { var w = right.clientWidth; if (Math.abs(w - Wc) > 4) { size(); if (last) animate(last); else idle(); } }).observe(right);
  }
  function boot() { D.querySelectorAll('[data-lab="sim"]').forEach(function (el) { if (!el.dataset.done) { el.dataset.done = 1; page(U.frame(el, 'sim')); } }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})(window, document);
