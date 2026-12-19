/* 연습실 화면들. 각 쪽의 <div data-lab="..."> 를 찾아 그린다. */
(function (W, D) {
  'use strict';
  var L = W.CIRLab, r2 = L.r2;
  function h(tag, attrs, kids) {
    var e = D.createElement(tag); attrs = attrs || {};
    for (var k in attrs) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? D.createTextNode(c) : c); });
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hidpi(cv, w, hgt) { var d = W.devicePixelRatio || 1; cv.width = Math.round(w * d); cv.height = Math.round(hgt * d); cv.style.width = w + 'px'; cv.style.height = hgt + 'px'; var x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return x; }
  function linkFor(tool, c) { return tool + '.html' + (c ? '#c=' + c.code : ''); }
  var TOOLNAME = { scene: '현장 측정', sled: '견인 시험', video: '영상 분석', edr: 'EDR 판독', calc: '재구성 계산기', sim: '충돌 시뮬레이터' };

  /* ---------- 사건 생성기·문제 은행 ---------- */
  function pageCase(root) {
    var c = L.current();
    var sel = h('select', { 'aria-label': '사건 유형' }, [h('option', { value: '', text: '유형 무작위' })].concat(Object.keys(L.TYPES).map(function (k) { return h('option', { value: k, text: L.TYPES[k] }); })));
    var lv = h('select', { 'aria-label': '난이도' }, [h('option', { value: '', text: '난이도 무작위' })].concat([1, 2, 3].map(function (k) { return h('option', { value: k, text: L.LEVELS[k] }); })));
    var codeIn = h('input', { type: 'text', placeholder: '사건 번호 예: SKID-1-20817', 'aria-label': '사건 번호', size: 22 });
    var out = h('div', { class: 'lab-case' });
    function load(code) { var cc = L.make(code); if (!cc) { codeIn.setCustomValidity('사건 번호 형식이 맞지 않는다'); codeIn.reportValidity(); return; } codeIn.setCustomValidity(''); L.store.set('case', cc.code); history.replaceState(null, '', '#c=' + cc.code); render(cc); }
    root.appendChild(h('div', { class: 'lab-toolbar' }, [sel, lv, h('button', { class: 'lab-btn lab-btn-p', text: '새 사건', onclick: function () { load(L.randomCode(sel.value, +lv.value || 0)); } }),
      h('span', { class: 'lab-sep' }), codeIn, h('button', { class: 'lab-btn', text: '번호로 열기', onclick: function () { load(codeIn.value); } })]));
    // 문제 은행: 고정 번호
    var bank = h('details', { class: 'lab-bank' }, [h('summary', { text: '문제 은행 — 유형·난이도별 고정 사건' })]);
    var tb = h('table', { class: 'lab-tbl' }), hr = h('tr', {}, [h('th', { text: '유형' })].concat([1, 2, 3].map(function (k) { return h('th', { text: L.LEVELS[k] }); })));
    tb.appendChild(hr);
    Object.keys(L.TYPES).forEach(function (t, ti) {
      tb.appendChild(h('tr', {}, [h('th', { text: L.TYPES[t] })].concat([1, 2, 3].map(function (k) {
        return h('td', {}, [1, 2, 3].map(function (n) { var code = t + '-' + k + '-' + (100 + ti * 10 + n); return h('a', { href: '#c=' + code, text: '#' + n, onclick: function (e) { e.preventDefault(); load(code); } }); }));
      }))));
    });
    bank.appendChild(tb); root.appendChild(bank); root.appendChild(out);
    function render(c) {
      out.innerHTML = '';
      out.appendChild(h('p', { class: 'lab-kicker', html: '<b>' + c.code + '</b> · ' + c.typeName + ' · ' + c.levelName + ' <span class="lab-badge">교육용 가상 값</span>' }));
      out.appendChild(h('h2', { text: c.title }));
      out.appendChild(h('h3', { text: '사건 개요' }));
      out.appendChild(h('ul', {}, c.brief.map(function (b) { return h('li', { text: b }); })));
      out.appendChild(h('h3', { text: '조사 과제' }));
      out.appendChild(h('ol', { class: 'lab-tasks' }, c.tasks.map(function (t) { var m = /^(\w+): (.*)$/.exec(t); return h('li', {}, [h('a', { href: linkFor(m[1], c), class: 'lab-chip', text: TOOLNAME[m[1]] }), ' ' + m[2]]); })));
      if (c.type === 'CROSS' || c.type === 'XCROSS') out.appendChild(h('p', {}, [h('a', { href: linkFor('sim', c), class: 'lab-chip', text: TOOLNAME.sim }), ' 조사한 값으로 입력 조건표를 채우고 충돌을 다시 돌려 최종 정지 위치를 현장과 맞춰 본다']));
      out.appendChild(h('h3', { text: '답안' }));
      var form = h('div', { class: 'lab-answers' }), res = h('div', { class: 'lab-result', 'aria-live': 'polite' }), inputs = {};
      var saved = {}; try { saved = JSON.parse(L.store.get('ans-' + c.code) || '{}'); } catch (e) { }
      c.questions.forEach(function (q, i) {
        var row = h('div', { class: 'lab-q' }, [h('p', { class: 'lab-q-t', text: (i + 1) + '. ' + q.label + (q.unit ? ' (' + q.unit + ')' : '') })]);
        if (q.kind === 'range') {
          var lo = h('input', { type: 'number', step: 'any', 'aria-label': '최솟값', value: (saved[q.id] || {}).lo || '' }), hi = h('input', { type: 'number', step: 'any', 'aria-label': '최댓값', value: (saved[q.id] || {}).hi || '' });
          inputs[q.id] = function () { return { lo: lo.value, hi: hi.value }; };
          row.appendChild(h('div', { class: 'lab-range' }, [lo, h('span', { text: '–' }), hi, h('span', { class: 'lab-unit', text: q.unit })]));
        } else {
          var name = 'q-' + q.id, grp = h('div', { class: 'lab-choice' });
          q.options.forEach(function (o) { var rb = h('input', { type: 'radio', name: name, value: o }); if (saved[q.id] === o) rb.checked = true; grp.appendChild(h('label', {}, [rb, ' ' + o])); });
          inputs[q.id] = function () { var ch = grp.querySelector('input:checked'); return ch ? ch.value : ''; };
          row.appendChild(grp);
        }
        form.appendChild(row);
      });
      form.appendChild(h('div', { class: 'lab-toolbar' }, [h('button', { class: 'lab-btn lab-btn-p', text: '채점', onclick: function () {
        var all = {}, n = 0; res.innerHTML = '';
        c.questions.forEach(function (q, i) { var a = inputs[q.id](); all[q.id] = a; var g = L.grade(q, a); if (g.ok) n++;
          res.appendChild(h('div', { class: 'lab-g ' + (g.ok ? 'ok' : 'no') }, [h('p', { html: '<b>' + (i + 1) + '. ' + (g.ok ? '통과' : '다시') + '</b> — ' + esc(g.msg) }), h('details', {}, [h('summary', { text: '해설' }), h('p', { text: (q.kind === 'range' ? '참값 ' + r2(q.truth, 1) + ' ' + q.unit + '. ' : '') + q.sol })])])); });
        res.insertBefore(h('p', { class: 'lab-score', text: c.questions.length + '문항 중 ' + n + '문항 통과' }), res.firstChild);
        L.store.set('ans-' + c.code, JSON.stringify(all));
      } })]));
      out.appendChild(form); out.appendChild(res);
    }
    if (c) render(c); else load(L.randomCode('SKID', 1));
  }

  /* ---------- 현장 측정 ---------- */
  function pageScene(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c);
    if (!c) return;
    var tools = [['tape', '줄자'], ['offset', '오프셋'], ['angle', '각도'], ['level', '높이차']], tool = 'tape', picks = [];
    var tbar = h('div', { class: 'lab-toolbar', role: 'toolbar' });
    var btns = tools.map(function (t) { var b = h('button', { class: 'lab-btn' + (t[0] === tool ? ' on' : ''), text: t[1], 'aria-pressed': t[0] === tool, onclick: function () { tool = t[0]; picks = []; btns.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); } }); return b; });
    btns.forEach(function (b) { tbar.appendChild(b); });
    tbar.appendChild(h('span', { class: 'lab-sep' }));
    tbar.appendChild(h('button', { class: 'lab-btn', text: '전체 보기', onclick: function () { fit(); draw(); } }));
    tbar.appendChild(h('button', { class: 'lab-btn', text: '현장도 PNG 저장', onclick: function () { var a = h('a', { href: cv.toDataURL('image/png'), download: c.code + '_현장도.png' }); D.body.appendChild(a); a.click(); a.remove(); } }));
    var wrap = h('div', { class: 'lab-scene' }), cv = h('canvas', { 'aria-label': '사고 현장 평면도' }), side = h('div', { class: 'lab-side' });
    var hover = h('p', { class: 'lab-hover', text: ' ' });
    var log = h('table', { class: 'lab-tbl lab-log' }, [h('tr', {}, ['번호', '도구', '대상', '값'].map(function (t) { return h('th', { text: t }); }))]);
    side.appendChild(h('p', { class: 'lab-h', text: '측정 기록부' })); side.appendChild(log);
    side.appendChild(h('div', { class: 'lab-toolbar' }, [h('button', { class: 'lab-btn', text: 'CSV 저장', onclick: function () {
      var rows = [['번호', '도구', '대상', '값']].concat(meas.map(function (m, i) { return [i + 1, m.tool, m.target, m.val]; }));
      var blob = new Blob(['\ufeff' + rows.map(function (r) { return r.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(','); }).join('\n')], { type: 'text/csv' });
      var a = h('a', { href: URL.createObjectURL(blob), download: c.code + '_측정기록부.csv' }); D.body.appendChild(a); a.click(); a.remove();
    } }), h('button', { class: 'lab-btn', text: '기록 지우기', onclick: function () { meas = []; save(); renderLog(); draw(); } })]));
    wrap.appendChild(cv); wrap.appendChild(side);
    root.appendChild(tbar); root.appendChild(hover); root.appendChild(wrap);
    var meas = []; try { meas = JSON.parse(L.store.get('meas-' + c.code) || '[]'); } catch (e) { }
    function save() { L.store.set('meas-' + c.code, JSON.stringify(meas)); }
    function renderLog() { while (log.rows.length > 1) log.deleteRow(1); meas.forEach(function (m, i) { log.appendChild(h('tr', {}, [i + 1, m.tool, m.target, m.val].map(function (t) { return h('td', { text: String(t) }); }))); }); }
    renderLog();
    // 좌표
    var snaps = []; c.features.forEach(function (f) { if (f.nosnap) return; f.pts.forEach(function (p) { snaps.push({ p: p, f: f }); }); });
    var W0 = 0, H0 = 0, ctx, sc = 6, ox = 0, oy = 0;
    function bounds() { var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; c.features.forEach(function (f) { if (f.kind === 'edge' || f.kind === 'center') return; f.pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); }); return [x0 - 8, x1 + 8, Math.min(y0, -6) - 4, Math.max(y1, 6) + 4]; }
    function size() { W0 = Math.max(320, wrap.clientWidth - (W.innerWidth > 900 ? 300 : 0)); H0 = Math.round(Math.min(560, Math.max(320, W0 * 0.62))); ctx = hidpi(cv, W0, H0); }
    function fit() { var b = bounds(); sc = Math.min(W0 / (b[1] - b[0]), H0 / (b[3] - b[2])); ox = W0 / 2 - sc * (b[0] + b[1]) / 2; oy = H0 / 2 + sc * (b[2] + b[3]) / 2; }
    function X(x) { return ox + sc * x; } function Y(y) { return oy - sc * y; }
    function inv(px, py) { return [(px - ox) / sc, (oy - py) / sc]; }
    function draw() {
      var T = L.theme(), LD = W.LabDraw; LD.verge(ctx, W0, H0);
      if (c.type === 'CROSS' || c.type === 'XCROSS') LD.ground(ctx, W0, H0, X, Y, sc, { cross: [0, 0] });
      else { var ex = []; c.features.forEach(function (f) { if (f.kind === 'edge' && f.id !== 'EDGE') f.pts.forEach(function (p) { ex.push(p[0]); }); }); LD.strip(ctx, X, Y, Math.min.apply(0, ex), Math.max.apply(0, ex), -3.5, 3.5); }
      // 격자 5 m
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 0.5; var g0 = inv(0, H0), g1 = inv(W0, 0);
      for (var gx = Math.floor(g0[0] / 5) * 5; gx <= g1[0]; gx += 5) { ctx.beginPath(); ctx.moveTo(X(gx), 0); ctx.lineTo(X(gx), H0); ctx.stroke(); }
      for (var gy = Math.floor(g0[1] / 5) * 5; gy <= g1[1]; gy += 5) { ctx.beginPath(); ctx.moveTo(0, Y(gy)); ctx.lineTo(W0, Y(gy)); ctx.stroke(); }
      c.features.forEach(function (f) {
        var P = f.pts; ctx.setLineDash([]);
        if (f.kind === 'edge' || f.kind === 'center') { if ((c.type === 'CROSS' || c.type === 'XCROSS') && f.kind === 'center') return; ctx.strokeStyle = f.kind === 'center' ? '#e0b52e' : '#f2f2ee'; ctx.lineWidth = f.kind === 'center' ? 2 : 2.5; if (f.kind === 'center') ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(X(P[0][0]), Y(P[0][1])); ctx.lineTo(X(P[1][0]), Y(P[1][1])); ctx.stroke(); ctx.setLineDash([]); }
        else if (f.kind === 'mark' || f.kind === 'scuff') { ctx.strokeStyle = f.kind === 'mark' ? 'rgba(18,18,20,.92)' : 'rgba(230,200,160,.9)'; ctx.lineWidth = Math.max(1.5, sc * (f.kind === 'mark' ? 0.22 : 0.12)); if (f.kind === 'scuff') ctx.setLineDash([4, 4]); ctx.beginPath(); P.forEach(function (p, i) { i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.stroke(); ctx.setLineDash([]); }
        else if (f.kind === 'pole') { ctx.fillStyle = '#5f5868'; ctx.beginPath(); ctx.arc(X(P[0][0]), Y(P[0][1]), Math.max(4, sc * 0.2), 0, 7); ctx.fill(); lab(f.label, P[0], T); }
        else if (f.kind === 'ref') { var x = X(P[0][0]), y = Y(P[0][1]); ctx.fillStyle = '#2d5f8f'; ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 6, y + 5); ctx.lineTo(x - 6, y + 5); ctx.closePath(); ctx.fill(); lab(f.label.split('(')[0], P[0], T); }
        else if (f.kind === 'gouge') { var gx2 = X(P[0][0]), gy2 = Y(P[0][1]); ctx.strokeStyle = '#a4552b'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(gx2 - 6, gy2 - 6); ctx.lineTo(gx2 + 6, gy2 + 6); ctx.moveTo(gx2 + 6, gy2 - 6); ctx.lineTo(gx2 - 6, gy2 + 6); ctx.stroke(); lab(f.label.split('(')[0], P[0], T); }
        else if (f.kind === 'veh') { var p = P[0], hd = f.head || 0, fr = /앞 범퍼/.test(f.label); var cx = fr ? p[0] - Math.cos(hd) * f.len / 2 : p[0], cy = fr ? p[1] - Math.sin(hd) * f.len / 2 : p[1];
          LD.car(ctx, X(cx), Y(cy), hd, sc * f.len, sc * f.wid, f.id === 'V2' ? 'b' : 'a', '');
          ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1d1a21'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), 3.5, 0, 7); ctx.fill(); ctx.stroke(); lab(f.label.split('(')[0], p, T); }
      });
      // 측정 그림
      meas.forEach(function (m) { if (!m.pts) return; ctx.strokeStyle = 'rgba(164,85,43,.85)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath(); m.pts.forEach(function (p, i) { i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.stroke(); ctx.setLineDash([]); });
      picks.forEach(function (s) { ctx.strokeStyle = '#a4552b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(s.p[0]), Y(s.p[1]), 7, 0, 7); ctx.stroke(); });
      if (hov) { ctx.strokeStyle = T.acc; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(hov.p[0]), Y(hov.p[1]), 6, 0, 7); ctx.stroke(); }
      // 축척·방위
      var sb = Math.pow(10, Math.floor(Math.log10(120 / sc))); if (sb * sc < 50) sb *= 5; else if (sb * sc < 90) sb *= 2;
      ctx.fillStyle = 'rgba(255,255,255,.9)'; W.LabDraw.rr(ctx, 8, H0 - 40, sb * sc + 16, 32, 6); ctx.fill(); ctx.fillStyle = '#1d1a21'; ctx.fillRect(16, H0 - 16, sb * sc / 2, 4); ctx.strokeStyle = '#1d1a21'; ctx.lineWidth = 1; ctx.strokeRect(16, H0 - 16, sb * sc, 4); ctx.font = '600 11px ' + getComputedStyle(D.body).fontFamily; ctx.fillText(sb + ' m', 16, H0 - 22);
      ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(W0 - 24, 30, 18, 0, 7); ctx.fill(); ctx.fillStyle = '#a4552b'; ctx.beginPath(); ctx.moveTo(W0 - 24, 14); ctx.lineTo(W0 - 30, 32); ctx.lineTo(W0 - 18, 32); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1d1a21'; ctx.textAlign = 'center'; ctx.fillText('N', W0 - 24, 44); ctx.textAlign = 'left';
    }
    function lab(t, p, T) { if (!t) return; ctx.font = '600 11px ' + getComputedStyle(D.body).fontFamily; var tw = ctx.measureText(t).width, x = X(p[0]) + 9, y = Y(p[1]) - 18; ctx.fillStyle = 'rgba(255,255,255,.88)'; W.LabDraw.rr(ctx, x - 4, y, tw + 8, 16, 4); ctx.fill(); ctx.fillStyle = '#1d1a21'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y + 8); ctx.textBaseline = 'alphabetic'; }
    var hov = null;
    function near(px, py) { var best = null, bd = 14; snaps.forEach(function (s) { var k = s.f.kind, pri = (k === 'gouge' || k === 'veh' || k === 'ref' || k === 'pole') ? 10 : 0, d = Math.hypot(X(s.p[0]) - px, Y(s.p[1]) - py); if (d < 14 + pri && d - pri < bd) { bd = d - pri; best = s; } }); return best; }
    function nm(s) { return s.f.label; }
    var drag = null;
    cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, ox: ox, oy: oy, moved: false }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) {
      if (drag) { var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (drag.moved) { ox = drag.ox + dx; oy = drag.oy + dy; draw(); return; } }
      hov = near(e.offsetX, e.offsetY); hover.textContent = hov ? hov.f.label + (c.level >= 2 || c.type === 'FALL' ? '' : '') : ' '; draw();
    });
    cv.addEventListener('pointerup', function (e) { var d = drag; drag = null; if (d && d.moved) return; var s = near(e.offsetX, e.offsetY); if (!s) return; picks.push(s); act(); draw(); });
    cv.addEventListener('wheel', function (e) { e.preventDefault(); var k = e.deltaY < 0 ? 1.15 : 1 / 1.15, w = inv(e.offsetX, e.offsetY); sc *= k; ox = e.offsetX - sc * w[0]; oy = e.offsetY + sc * w[1]; draw(); }, { passive: false });
    function tape(a, b) { return r2(Math.hypot(a[0] - b[0], a[1] - b[1]), 2); }
    function act() {
      var need = tool === 'offset' ? 3 : 2; if (picks.length < need) return;
      var a = picks[0].p, b = picks[1].p, m;
      if (tool === 'tape') m = { tool: '줄자', target: nm(picks[0]) + ' → ' + nm(picks[1]), val: tape(a, b).toFixed(2) + ' m', pts: [a, b] };
      else if (tool === 'level') m = { tool: '높이차', target: nm(picks[0]) + ' → ' + nm(picks[1]), val: (r2(b[2] - a[2], 2) >= 0 ? '+' : '') + r2(b[2] - a[2], 2).toFixed(2) + ' m', pts: [a, b] };
      else if (tool === 'angle') { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; m = { tool: '각도', target: nm(picks[0]) + ' → ' + nm(picks[1]) + ' (기준선 동쪽 +x, 반시계)', val: r2(ang, 1).toFixed(1) + '°', pts: [a, b] }; }
      else { var p = picks[2].p, dx = b[0] - a[0], dy = b[1] - a[1], Lab = Math.hypot(dx, dy), off = Math.abs(dx * (a[1] - p[1]) - dy * (a[0] - p[0])) / Lab, t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (Lab * Lab), foot = [a[0] + t * dx, a[1] + t * dy];
        m = { tool: '오프셋', target: nm(picks[2]) + ' ⟂ (' + nm(picks[0]) + '–' + nm(picks[1]) + ' 선)', val: r2(off, 2).toFixed(2) + ' m', pts: [a, b, foot, p] }; }
      meas.push(m); picks = []; save(); renderLog();
    }
    var ro = new ResizeObserver(function () { size(); fit(); draw(); }); ro.observe(wrap);
  }

  /* ---------- 견인 시험 ---------- */
  function pageSled(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c); if (!c) return;
    if (!c.sled.length) { root.appendChild(h('p', { text: '이 사건에는 견인 시험 과제가 없다.' })); return; }
    c.sled.forEach(function (s, i) {
      var box = h('section', { class: 'lab-card' }, [h('p', { class: 'lab-h', text: s.label })]);
      var tbl = h('table', { class: 'lab-tbl' }, [h('tr', {}, [h('th', { text: '구분' }), h('th', { text: '값' })]), h('tr', {}, [h('td', { text: '끄는 물체 무게' }), h('td', { text: s.weight + ' ' + s.unit })])]);
      var shown = 0, rows = [];
      var pull = h('button', { class: 'lab-btn lab-btn-p', text: '끌기 1회', onclick: function () { if (shown >= s.readings.length) return; tbl.appendChild(h('tr', {}, [h('td', { text: (shown + 1) + '회 견인력(일정하게 끌 때 눈금)' }), h('td', { text: s.readings[shown] + ' ' + s.unit })])); shown++; if (shown >= s.readings.length) pull.disabled = true; } });
      box.appendChild(h('div', { class: 'lab-sled' }, [h('div', { class: 'lab-sled-fig', html: sledSvg(i) }), h('div', {}, [tbl, h('div', { class: 'lab-toolbar' }, [pull, h('a', { class: 'lab-btn', href: linkFor('calc', c) + '&t=f', text: '마찰계수 계산' })])])]));
      root.appendChild(box);
    });
  }
  function sledSvg(i) { return '<svg viewBox="0 0 260 90" role="img" aria-label="견인 시험"><path d="M0 70H260" stroke="currentColor" stroke-width="2"/><rect x="150" y="44" width="70" height="26" rx="3" fill="#2d5f8f" opacity=".25" stroke="#2d5f8f"/><path d="M150 57H70" stroke="currentColor" stroke-width="1.5"/><rect x="40" y="48" width="30" height="18" rx="3" fill="none" stroke="#a4552b" stroke-width="2"/><text x="55" y="61" text-anchor="middle" font-size="9" fill="#a4552b">kgf</text><path d="M40 57H10" stroke="currentColor" stroke-width="1.5"/><path d="M14 52l-6 5 6 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'; }

  /* ---------- 영상 분석 ---------- */
  function pageVideo(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c);
    var tabs = h('div', { class: 'lab-toolbar', role: 'tablist' }), body = h('div');
    var bCase = h('button', { class: 'lab-btn on', text: '사건 영상', onclick: function () { sw(0); } }), bOwn = h('button', { class: 'lab-btn', text: '내 영상 파일 열기', onclick: function () { sw(1); } });
    tabs.appendChild(bCase); tabs.appendChild(bOwn); root.appendChild(tabs); root.appendChild(body);
    function sw(k) { bCase.classList.toggle('on', !k); bOwn.classList.toggle('on', !!k); body.innerHTML = ''; k ? own(body) : caseVid(body); }
    sw(c && c.video ? 0 : 1);
    function panel(getFrame, total, fps, setFrame, defDist) {
      var cur = h('input', { type: 'number', min: 0, max: total - 1, value: 0, 'aria-label': '프레임 번호', class: 'lab-num' });
      var sl = h('input', { type: 'range', min: 0, max: total - 1, value: 0, 'aria-label': '프레임 위치', class: 'lab-slider' });
      function go(n) { n = Math.max(0, Math.min(total - 1, n)); cur.value = n; sl.value = n; setFrame(n); }
      cur.addEventListener('change', function () { go(+cur.value); }); sl.addEventListener('input', function () { go(+sl.value); });
      var A = null, B = null, out = h('div', { class: 'lab-out' });
      var fpsIn = h('input', { type: 'number', step: 'any', value: fps, class: 'lab-num', 'aria-label': '프레임 간격 기준 fps' });
      var dIn = h('input', { type: 'number', step: 'any', value: defDist || '', class: 'lab-num', 'aria-label': '두 지점 사이 거리 m', placeholder: 'm' });
      var aL = h('span', { text: '—' }), bL = h('span', { text: '—' });
      function calc() {
        if (A == null || B == null || !(+dIn.value > 0) || !(+fpsIn.value > 0)) { out.textContent = ''; return; }
        var n = Math.abs(B - A), f = +fpsIn.value, d = +dIn.value; if (n < 2) { out.textContent = '두 표시 사이가 2프레임 이상이어야 한다'; return; }
        var t = n / f, v = d / t, lo = d / ((n + 1) / f), hi = d / ((n - 1) / f);
        out.innerHTML = '프레임 차 <b>' + n + '</b> → 시간 ' + r2(t, 3) + '초 → 속도 <b>' + r2(v * 3.6, 1) + ' km/h</b> (±1프레임 범위 ' + r2(lo * 3.6, 1) + '–' + r2(hi * 3.6, 1) + ' km/h)';
      }
      [fpsIn, dIn].forEach(function (x) { x.addEventListener('input', calc); });
      var ctl = h('div', { class: 'lab-transport' }, [
        h('button', { class: 'lab-btn', text: '|◀', 'aria-label': '처음', onclick: function () { go(0); } }), h('button', { class: 'lab-btn', text: '◀ 10', onclick: function () { go(+cur.value - 10); } }), h('button', { class: 'lab-btn', text: '◀ 1', onclick: function () { go(+cur.value - 1); } }),
        cur, h('span', { text: '/ ' + (total - 1) }), h('button', { class: 'lab-btn', text: '1 ▶', onclick: function () { go(+cur.value + 1); } }), h('button', { class: 'lab-btn', text: '10 ▶', onclick: function () { go(+cur.value + 10); } }), sl]);
      var marks = h('div', { class: 'lab-toolbar' }, [h('button', { class: 'lab-btn lab-btn-p', text: 'A 지점 통과 표시', onclick: function () { A = +cur.value; aL.textContent = A; calc(); } }), h('span', {}, ['A: ', aL]),
        h('button', { class: 'lab-btn lab-btn-p', text: 'B 지점 통과 표시', onclick: function () { B = +cur.value; bL.textContent = B; calc(); } }), h('span', {}, ['B: ', bL]),
        h('label', {}, ['기준 fps ', fpsIn]), h('label', {}, ['A–B 거리 ', dIn, ' m'])]);
      D.addEventListener('keydown', function (e) { if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') { go(+cur.value + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(+cur.value - 1); e.preventDefault(); } });
      return [ctl, marks, out];
    }
    function caseVid(el) {
      if (!c || !c.video) { el.appendChild(h('p', { text: c ? '이 사건에는 확보된 영상이 없다.' : '사건을 먼저 고른다.' })); return; }
      var V = c.video, fps = V.fps, x0 = V.x0, ped = V.ped, tEnd = ped ? ped.tImp + 0.4 : (V.x1 - x0 + V.carLen) / V.v, total = Math.round(tEnd * fps);
      var cv = h('canvas', { class: 'lab-video', 'aria-label': V.label + ' 화면' }); el.appendChild(h('p', { class: 'lab-h', text: V.label + ' — 공칭 ' + fps + ' fps' }));
      el.appendChild(cv); var Wd = Math.min(760, el.clientWidth || 760), Hd = Math.round(Wd * 0.5), ctx = hidpi(cv, Wd, Hd);
      var xa = x0 - 4, xb = (ped ? ped.x + 10 : V.x1 + 4), S = Wd / (xb - xa), base = Hd * 0.72;
      function sx(x) { return (x - xa) * S; }
      function frame(n) {
        var k = Math.floor(n / V.dupe) * V.dupe, t = k / fps, carX = x0 + V.v * t, LD = W.LabDraw;
        var g = LD.side(ctx, Wd, Hd, {});
        V.poles.forEach(function (px, i) { LD.pole(ctx, sx(px), Hd * 0.08, g.curb, i ? 'B' : 'A'); });
        if (ped) { var tc = ped.tImp - (ped.yCurb - ped.yImp) / ped.vp, ty = ped.y0 - Math.max(0, t - tc + (ped.y0 - ped.yCurb) / ped.vp) * ped.vp; ty = Math.max(ped.yImp, Math.min(ped.y0, ty));
          var py = g.curb + (ped.yCurb - ty) * (g.base - g.curb) / (ped.yCurb - ped.yImp + 1.2); LD.person(ctx, sx(ped.x), py, Hd * 0.12); }
        LD.sideCar(ctx, sx(carX), g.base + Hd * 0.03, Math.max(V.carLen * S, Wd * 0.13), V.carLen > 6 ? ['#e6e2d6', '#8d8a80'] : ['#9fb4c8', '#3f566c']);
        ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(8, 8, 172, 24); ctx.fillStyle = '#fff'; ctx.font = '600 13px ui-monospace, Menlo, Consolas, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        var ts = (c.type === 'PED' ? 19 * 3600 + 20 * 60 : 22 * 3600 + 40 * 60) + 7 + t, hh = Math.floor(ts / 3600), mm = Math.floor(ts % 3600 / 60), ss = (ts % 60);
        ctx.fillText(String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + ss.toFixed(2).padStart(5, '0'), 16, 20);
        ctx.fillText('CAM 02', Wd - 70, 20); ctx.textBaseline = 'alphabetic';
      }
      frame(0);
      var pole = null; try { var ms = JSON.parse(L.store.get('meas-' + c.code) || '[]'); ms.forEach(function (m) { if (/전신주 A/.test(m.target) && /전신주 B/.test(m.target) && m.tool === '줄자') pole = parseFloat(m.val); }); } catch (e) { }
      panel(null, total, fps, frame, pole).forEach(function (x) { el.appendChild(x); });
      el.appendChild(h('p', { class: 'lab-note', text: '차량 앞 범퍼가 전신주와 겹치는 프레임을 표시한다. A–B 거리는 현장 측정의 줄자 값이 있으면 자동으로 들어온다.' }));
    }
    function own(el) {
      var file = h('input', { type: 'file', accept: 'video/*', 'aria-label': '영상 파일' }), v = h('video', { class: 'lab-video', muted: '', playsinline: '', preload: 'auto' }), wrap = h('div');
      el.appendChild(h('div', { class: 'lab-toolbar' }, [file])); el.appendChild(v); el.appendChild(wrap);
      el.appendChild(h('p', { class: 'lab-note', text: '영상은 이 컴퓨터의 브라우저 안에서만 열리고 어디로도 보내지 않는다. 브라우저의 프레임 이동은 근사값이므로, 녹화기의 실제 저장 간격을 확인해 기준 fps를 넣는다.' }));
      file.addEventListener('change', function () {
        var f = file.files[0]; if (!f) return; v.src = URL.createObjectURL(f);
        v.addEventListener('loadedmetadata', function () {
          var fps = 30, total = Math.max(2, Math.floor(v.duration * fps)); wrap.innerHTML = '';
          panel(null, total, fps, function (n) { v.currentTime = Math.min(v.duration, (n + 0.5) / fps); }, '').forEach(function (x) { wrap.appendChild(x); });
        }, { once: true });
      });
    }
  }

  /* ---------- EDR 판독 ---------- */
  function pageEDR(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c); if (!c) return;
    if (!c.edr.length) { root.appendChild(h('p', { class: 'lab-card', text: c.edrNote || '이 사건에는 사고기록장치 자료가 없다.' })); return; }
    c.edr.forEach(function (e, k) {
      var s = h('section', { class: 'lab-card lab-edr' });
      s.appendChild(h('p', { class: 'lab-h', text: '사고기록장치 판독 보고서(연습용) — ' + e.veh }));
      s.appendChild(h('table', { class: 'lab-tbl' }, [['사건 종류', e.event], ['기록 상태', e.lock], ['운전석 안전띠', e.belt], ['사전 사고 자료', '충돌 전 5.0초 – 0초, 0.5초 간격(2 Hz)'], ['충돌 자료', '속도 변화량(Δv) 0 – 250 ms, 10 ms 간격']].map(function (r) { return h('tr', {}, [h('th', { text: r[0] }), h('td', { text: r[1] })]); })));
      s.appendChild(h('p', { class: 'lab-h2', text: '사전 사고 자료(Pre-Crash Data)' }));
      var t = h('table', { class: 'lab-tbl lab-num-tbl' }, [h('tr', {}, ['시간(초)', '차량 속도(km/h)', '가속 페달(%)', '제동 스위치', 'ABS', '엔진 회전수(rpm)', '조향각(°)'].map(function (x) { return h('th', { text: x }); }))]);
      e.pre.forEach(function (r) { t.appendChild(h('tr', {}, [r.t.toFixed(1), r.v, r.acc, r.brake, r.abs, r.rpm, r.steer].map(function (x) { return h('td', { text: String(x) }); }))); });
      s.appendChild(t);
      s.appendChild(h('div', { class: 'lab-chart', html: chart(e.pre.map(function (r) { return [r.t, r.v]; }), '시간(초)', '속도(km/h)') }));
      s.appendChild(h('p', { class: 'lab-h2', text: '충돌 자료 — 속도 변화량(Δv, km/h, 앞 +, 오른쪽 +)' }));
      var t2 = h('table', { class: 'lab-tbl lab-num-tbl lab-dv' }, [h('tr', {}, ['시간(ms)'].concat(e.dv.filter(function (_, i) { return i % 3 === 0; }).map(function (r) { return String(r.t); })).map(function (x) { return h('th', { text: x }); }))]);
      t2.appendChild(h('tr', {}, [h('th', { text: '앞뒤 Δv' })].concat(e.dv.filter(function (_, i) { return i % 3 === 0; }).map(function (r) { return h('td', { text: String(r.x) }); }))));
      t2.appendChild(h('tr', {}, [h('th', { text: '좌우 Δv' })].concat(e.dv.filter(function (_, i) { return i % 3 === 0; }).map(function (r) { return h('td', { text: String(r.y) }); }))));
      s.appendChild(t2);
      s.appendChild(h('div', { class: 'lab-toolbar' }, [h('button', { class: 'lab-btn', text: 'CSV 저장', onclick: function () {
        var rows = ['시간(초),속도(km/h),가속(%),제동,ABS,rpm,조향(°)'].concat(e.pre.map(function (r) { return [r.t, r.v, r.acc, r.brake, r.abs, r.rpm, r.steer].join(','); })).concat(['', '시간(ms),앞뒤 Δv,좌우 Δv']).concat(e.dv.map(function (r) { return [r.t, r.x, r.y].join(','); }));
        var a = h('a', { href: URL.createObjectURL(new Blob(['\ufeff' + rows.join('\n')], { type: 'text/csv' })), download: c.code + '_EDR_' + (k + 1) + '.csv' }); D.body.appendChild(a); a.click(); a.remove(); } })]));
      root.appendChild(s);
    });
    root.appendChild(h('p', { class: 'lab-note', text: '연습용 보고서는 실제 판독 프로그램의 출력이 아니다. 시간 0은 사건 기록이 시작된 시점이며, 실제 충돌 순간과 어긋날 수 있다(5장).' }));
  }
  function chart(pts, xl, yl) {
    var w = 520, hh = 200, m = 40, xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = 0, y1 = Math.ceil(Math.max.apply(0, ys) / 10) * 10 + 10;
    var X = function (x) { return m + (x - x0) / (x1 - x0) * (w - m - 10); }, Y = function (y) { return hh - 30 - (y - y0) / (y1 - y0) * (hh - 45); };
    var s = '<svg viewBox="0 0 ' + w + ' ' + hh + '" role="img" aria-label="속도 그래프"><g stroke="currentColor" opacity=".25">';
    for (var y = 0; y <= y1; y += 10) s += '<path d="M' + m + ' ' + Y(y) + 'H' + (w - 10) + '"/>';
    s += '</g><g font-size="10" fill="currentColor">';
    for (var y2 = 0; y2 <= y1; y2 += 20) s += '<text x="' + (m - 6) + '" y="' + (Y(y2) + 3) + '" text-anchor="end">' + y2 + '</text>';
    pts.forEach(function (p, i) { if (i % 2 === 0) s += '<text x="' + X(p[0]) + '" y="' + (hh - 14) + '" text-anchor="middle">' + p[0].toFixed(1) + '</text>'; });
    s += '<text x="' + (w / 2) + '" y="' + (hh - 1) + '" text-anchor="middle">' + xl + '</text><text x="4" y="12">' + yl + '</text></g>';
    s += '<polyline fill="none" stroke="#2d5f8f" stroke-width="2" points="' + pts.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '"/>';
    pts.forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3" fill="#2d5f8f"/>'; });
    return s + '</svg>';
  }

  /* ---------- 재구성 계산기 ---------- */
  function pageCalc(root) {
    var c = L.current(); var bar = h('div', { class: 'lab-casebar' }); root.appendChild(bar); L.caseBar(bar, c);
    var G = L.G, defs = {
      f: { name: '마찰계수(견인 시험)', ins: [['F', '견인력 읽음값들(쉼표로 구분)', 'kgf', 'text'], ['W', '끄는 물체 무게', 'kgf']],
        run: function (v) { var a = String(v.F).split(/[,\s]+/).map(Number).filter(isFinite); if (!a.length || !(v.W > 0)) return null; var mean = a.reduce(function (s, x) { return s + x; }, 0) / a.length; return [['평균 f', r2(mean / v.W, 3)], ['범위 f', r2(Math.min.apply(0, a) / v.W, 3) + ' – ' + r2(Math.max.apply(0, a) / v.W, 3)], ['읽음 횟수', a.length]]; } },
      skid: { name: '스키드 속도', ins: [['d', '흔적 길이', 'm'], ['f1', '마찰계수 최솟값', ''], ['f2', '마찰계수 최댓값', ''], ['g', '경사(오르막 +, %)', '%', 'number', 0], ['ve', '흔적 끝 속도', 'km/h', 'number', 0]],
        run: function (v) { if (!(v.d > 0 && v.f1 > 0 && v.f2 > 0)) return null; var gr = (v.g || 0) / 100, ve = (v.ve || 0) / 3.6; function s(f) { return Math.sqrt(ve * ve + 2 * G * (f + gr) * v.d) * 3.6; } return [['속도 범위', r2(s(Math.min(v.f1, v.f2)), 1) + ' – ' + r2(s(Math.max(v.f1, v.f2)), 1) + ' km/h'], ['식', 'v = √(ve² + 2g(f + 경사)d)']]; } },
      curve: { name: '곡선(요마크) 한계 속도', ins: [['C', '현의 길이', 'm'], ['M', '중앙 종거', 'm'], ['f1', '마찰계수 최솟값', ''], ['f2', '마찰계수 최댓값', ''], ['e', '편경사(%)', '%', 'number', 0]],
        run: function (v) { if (!(v.C > 0 && v.M > 0 && v.f1 > 0)) return null; var R = v.C * v.C / (8 * v.M) + v.M / 2, e = (v.e || 0) / 100; function s(f) { return Math.sqrt(G * R * (f + e) / (1 - f * e)) * 3.6; } return [['반지름 R', r2(R, 2) + ' m'], ['속도 범위', r2(s(Math.min(v.f1, v.f2)), 1) + ' – ' + r2(s(Math.max(v.f1, v.f2 || v.f1)), 1) + ' km/h'], ['식', 'R = C²/(8M) + M/2, v = √(gR(f+e)/(1−fe))']]; } },
      fall: { name: '낙하(투사)', ins: [['d', '수평 거리', 'm'], ['hgt', '낙하 높이(이탈점 − 착지점)', 'm'], ['th', '이탈 각도(오르막 +, 도)', '°', 'number', 0]],
        run: function (v) { if (!(v.d > 0 && v.hgt > 0)) return null; var t = (v.th || 0) * Math.PI / 180, den = 2 * (v.d * Math.tan(t) + v.hgt); if (den <= 0) return [['결과', '입력값으로는 계산할 수 없다']]; var s = v.d / Math.cos(t) * Math.sqrt(G / den); return [['이탈 속도', r2(s * 3.6, 1) + ' km/h'], ['식', 'v = d/cosθ · √(g / 2(d·tanθ + h))']]; } },
      mom: { name: '운동량(2차원)', ins: [['m1', '1번 차 질량', 'kg'], ['m2', '2번 차 질량', 'kg'], ['a1', '1번 차 진입 각도', '°', 'number', 0], ['a2', '2번 차 진입 각도', '°', 'number', 90], ['u1', '1번 차 이탈 속도', 'km/h'], ['b1', '1번 차 이탈 각도', '°'], ['u2', '2번 차 이탈 속도', 'km/h'], ['b2', '2번 차 이탈 각도', '°']],
        run: function (v) { var d = Math.PI / 180; if (!(v.m1 > 0 && v.m2 > 0)) return null; var Px = v.m1 * v.u1 * Math.cos(v.b1 * d) + v.m2 * v.u2 * Math.cos(v.b2 * d), Py = v.m1 * v.u1 * Math.sin(v.b1 * d) + v.m2 * v.u2 * Math.sin(v.b2 * d);
          var A = v.m1 * Math.cos(v.a1 * d), B = v.m2 * Math.cos(v.a2 * d), C = v.m1 * Math.sin(v.a1 * d), E = v.m2 * Math.sin(v.a2 * d), det = A * E - B * C; if (Math.abs(det) < 1e-6) return [['결과', '두 진입 방향이 평행하면 이 방법으로 풀 수 없다']];
          var v1 = (Px * E - B * Py) / det, v2 = (A * Py - C * Px) / det; return [['1번 차 충돌 속도', r2(v1, 1) + ' km/h'], ['2번 차 충돌 속도', r2(v2, 1) + ' km/h'], ['식', 'm1v1 + m2v2 = m1u1 + m2u2 (x·y 성분)']]; } },
      slide: { name: '충돌 후 이탈 속도', ins: [['d', '충돌 지점 → 정지 위치 거리', 'm'], ['f1', '견인계수 최솟값', ''], ['f2', '견인계수 최댓값', '']],
        run: function (v) { if (!(v.d > 0 && v.f1 > 0)) return null; function s(f) { return Math.sqrt(2 * G * f * v.d) * 3.6; } return [['이탈 속도 범위', r2(s(Math.min(v.f1, v.f2 || v.f1)), 1) + ' – ' + r2(s(Math.max(v.f1, v.f2 || v.f1)), 1) + ' km/h']]; } },
      td: { name: '시간–거리(정지 가능성)', ins: [['v', '속도', 'km/h'], ['t1', '인지·반응 시간 최솟값', '초', 'number', 1.0], ['t2', '인지·반응 시간 최댓값', '초', 'number', 1.5], ['f', '마찰계수', ''], ['D', '위험 인지 순간 충돌 지점까지 거리', 'm']],
        run: function (v) { if (!(v.v > 0 && v.f > 0)) return null; var s = v.v / 3.6; function S(t) { return s * t + s * s / (2 * G * v.f); } var r = [['정지 거리', r2(S(v.t1), 1) + ' m – ' + r2(S(v.t2), 1) + ' m'], ['반응 거리', r2(s * v.t1, 1) + ' – ' + r2(s * v.t2, 1) + ' m']];
          if (v.D > 0) { r.push(['판단', S(v.t2) <= v.D ? '정지 가능' : (S(v.t1) > v.D ? '정지 불가' : '반응 시간에 따라 달라짐')]); var rem = v.D - s * v.t2; r.push(['반응 최댓값일 때 충돌 속도', rem <= 0 ? r2(v.v, 1) + ' km/h(제동 전 충돌)' : (s * s - 2 * G * v.f * rem > 0 ? r2(Math.sqrt(s * s - 2 * G * v.f * rem) * 3.6, 1) + ' km/h' : '정지')]); }
          return r; } }
    };
    var order = ['f', 'skid', 'curve', 'fall', 'slide', 'mom', 'td'], tabs = h('div', { class: 'lab-toolbar', role: 'tablist' }), body = h('div', { class: 'lab-card' });
    var start = (/[&#]t=(\w+)/.exec(W.location.hash) || [])[1] || 'skid';
    var btn = {}; order.forEach(function (k) { btn[k] = h('button', { class: 'lab-btn', role: 'tab', text: defs[k].name, onclick: function () { show(k); } }); tabs.appendChild(btn[k]); });
    root.appendChild(tabs); root.appendChild(body);
    function show(k) {
      order.forEach(function (x) { btn[x].classList.toggle('on', x === k); btn[x].setAttribute('aria-selected', x === k); });
      var d = defs[k], ins = {}, out = h('table', { class: 'lab-tbl lab-res' }); body.innerHTML = '';
      var saved = {}; try { saved = JSON.parse(L.store.get('calc-' + k) || '{}'); } catch (e) { }
      var grid = h('div', { class: 'lab-form' });
      d.ins.forEach(function (x) { var i = h('input', { type: x[3] || 'number', step: 'any', value: saved[x[0]] != null ? saved[x[0]] : (x[4] != null ? x[4] : '') }); ins[x[0]] = i; i.addEventListener('input', go); grid.appendChild(h('label', {}, [h('span', { text: x[1] }), i, h('em', { text: x[2] })])); });
      body.appendChild(grid); body.appendChild(out);
      function go() { var v = {}, sv = {}; d.ins.forEach(function (x) { sv[x[0]] = ins[x[0]].value; v[x[0]] = x[3] === 'text' ? ins[x[0]].value : parseFloat(ins[x[0]].value); }); L.store.set('calc-' + k, JSON.stringify(sv)); out.innerHTML = ''; var bad = [], warn = []; d.ins.forEach(function (x) { var n = x[0], val = v[n]; if (x[3] === 'text' || isNaN(val)) return; if (POS[n] && val <= 0) bad.push(x[1] + ': 0보다 큰 값을 넣는다.'); if (FRIC[n] && val > 0 && (val < 0.1 || val > 1.2)) warn.push(x[1] + ' ' + val + ': 보통 범위(0.1–1.2) 밖이다. 소수점을 확인한다.'); }); if (bad.length) { bad.forEach(function (m) { out.appendChild(h('tr', {}, [h('th', { text: '입력 확인' }), h('td', { text: m })])); }); return; } var r = d.run(v); (r || []).forEach(function (p) { out.appendChild(h('tr', {}, [h('th', { text: p[0] }), h('td', { text: String(p[1]) })])); }); warn.forEach(function (m) { out.appendChild(h('tr', {}, [h('th', { text: '주의' }), h('td', { text: m })])); }); }
      go();
    }
    var POS = { d: 1, C: 1, M: 1, D: 1, W: 1, m1: 1, m2: 1, v: 1 }, FRIC = { f1: 1, f2: 1, f: 1 };
    show(defs[start] ? start : 'skid');
    root.appendChild(h('p', { class: 'lab-note', text: '결과는 입력 범위의 양 끝으로 계산한 범위다. 계산식과 한계는 10장을 본다.' }));
  }

  var PAGES = { case: pageCase, scene: pageScene, sled: pageSled, video: pageVideo, edr: pageEDR, calc: pageCalc };
  W.CIRLabUI = { h: h, hidpi: hidpi, linkFor: linkFor };
  var ICON = {
    case: 'M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h6', scene: 'M3 20L9 4l6 16M6 13h6M17 8l4 12', sled: 'M3 17h18M6 17V9h8v8M14 13h7M2 13h4', video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3', edr: 'M4 4h16v16H4zM8 15l3-4 3 2 3-5', calc: 'M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2', sim: 'M4 18c4-1 6-6 8-6s4 5 8 6M7 8h4v3H7zM13 5h4v3h-4z', home: 'M3 11l9-7 9 7v9H3z'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICON[k] || ICON.home) + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>'; }
  function frame(el, kind) {
    var c = L.current(), app = h('div', { class: 'lab-app' }), body = h('div', { class: 'lab-body' });
    var nav = h('nav', { class: 'lab-appnav', 'aria-label': '연습실 도구' }, ['case', 'scene', 'sled', 'video', 'edr', 'calc', 'sim'].map(function (k) { var a = h('a', { href: linkFor(k, c), html: icon(k) + '<span>' + (k === 'case' ? '사건' : TOOLNAME[k]) + '</span>' }); if (k === kind) a.className = 'on'; return a; }));
    app.appendChild(h('div', { class: 'lab-title' }, [h('span', { class: 'lab-logo', text: 'CIR' }), h('span', { class: 'lab-appname', text: 'MoM 교통사고 조사 연습실' }), h('span', { class: 'lab-title-tool', text: kind === 'case' ? '사건 생성기·문제 은행' : TOOLNAME[kind] }), h('span', { class: 'lab-title-case', text: c ? c.code : '사건 없음' })]));
    app.appendChild(nav); app.appendChild(body);
    app.appendChild(h('div', { class: 'lab-status' }, [h('span', { text: '교육용 연습 프로그램 — 결과는 감정이나 재구성 보고서를 대신하지 않는다' }), h('span', { text: c ? c.typeName + ' · ' + c.levelName : '' })]));
    el.appendChild(app); return body;
  }
  W.CIRLabUI.frame = frame; W.CIRLabUI.icon = icon;
  function boot() { D.querySelectorAll('[data-lab]').forEach(function (el) { var k = el.getAttribute('data-lab'), f = PAGES[k]; if (f && !el.dataset.done) { el.dataset.done = 1; f(frame(el, k)); } }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
  W.addEventListener('hashchange', function () { if (/c=/.test(W.location.hash)) W.location.reload(); });
})(window, document);
