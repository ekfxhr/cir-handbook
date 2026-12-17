/* MoM · 현장감식 핸드북 사이트 스크립트: 가로로 넘치는 표 표시(첫 열 고정용) */
(function () {
  const mark = () => document.querySelectorAll('.md-typeset__scrollwrap').forEach(w => {
    const t = w.querySelector('table'); if (!t) return;
    w.classList.toggle('is-wide', t.scrollWidth > w.clientWidth + 2);
  });
  let r; window.addEventListener('resize', () => { cancelAnimationFrame(r); r = requestAnimationFrame(mark); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
  window.addEventListener('load', mark);
})();

/* 계산 도구: 원고의 <div class="calc" data-calc="…"></div> 자리에 그린다. 화면에만 보이고 인쇄에는 빠진다. */
(function () {
  const R = Math.PI / 180, f2 = v => (Math.round(v * 100) / 100).toFixed(2);
  const h = (t, a = {}, ...c) => { const e = document.createElement(t); for (const k in a) k === 'text' ? e.textContent = a[k] : e.setAttribute(k, a[k]); c.forEach(x => x && e.append(x)); return e; };
  const num = (lab, v, step = 'any', w) => { const i = h('input', { type: 'number', step, value: v, inputmode: 'decimal' }); if (w) i.style.width = w; return [h('label', {}, h('span', { text: lab }), i), i]; };
  const NICE = [10, 20, 25, 50, 100, 200, 250, 500, 1000];

  function scale(box) {
    const [l1, W] = num('현장 가로(m)', 6), [l2, H] = num('현장 세로(m)', 4.5), [l3, PW] = num('종이 가로(mm)', 180), [l4, PH] = num('종이 세로(mm)', 267);
    const [l5, S] = num('축척 1 :', 50, 1), [l6, D] = num('실제 길이(m)', 1.25), [l7, P] = num('도면 길이(mm)', 25);
    const o1 = h('p', { class: 'calc-o' }), o2 = h('p', { class: 'calc-o' });
    const run = () => {
      const w = +W.value * 1000, hh = +H.value * 1000, pw = +PW.value, ph = +PH.value;
      const need = Math.max(Math.min(w / pw, hh / ph), 0), need2 = Math.max(Math.min(w / ph, hh / pw), 0);
      const best = Math.min(Math.max(w / pw, hh / ph), Math.max(w / ph, hh / pw));
      const pick = NICE.find(n => n >= best) || Math.ceil(best);
      const rot = Math.max(w / pw, hh / ph) > Math.max(w / ph, hh / pw);
      o1.textContent = `필요한 분모 ${f2(best)} 이상 → 1:${pick}${rot ? ' (종이를 가로로)' : ''} · 그림 크기 ${f2(w / pick)} × ${f2(hh / pick)} mm`;
    };
    const conv = src => { const s = +S.value; if (src === 'd') P.value = f2(+D.value * 1000 / s); else D.value = f2(+P.value * s / 1000); o2.textContent = `1:${s}에서 도면 1 mm = 실제 ${f2(s)} mm, 모눈 5 mm = 실제 ${f2(5 * s / 1000)} m`; };
    [W, H, PW, PH].forEach(i => i.addEventListener('input', run));
    S.addEventListener('input', () => conv('d')); D.addEventListener('input', () => conv('d')); P.addEventListener('input', () => conv('p'));
    box.append(h('p', { class: 'calc-t', text: '축척 정하기' }), h('div', { class: 'calc-r' }, l1, l2, l3, l4), o1,
      h('p', { class: 'calc-t', text: '축척 환산' }), h('div', { class: 'calc-r' }, l5, l6, l7), o2);
    run(); conv('d');
  }

  function plot(box) {
    const [lb, AB] = num('기준선 A–B(m)', 4), [ld, DEC] = num('자기 편각(°, 동+ 서−)', 0);
    const tb = h('tbody'), out = h('tbody'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'calc-svg'); svg.setAttribute('role', 'img');
    const row = (n, m, a, b, s) => {
      const tr = h('tr'), sel = h('select'); [['tri', '삼각측량법'], ['xy', '직교좌표법'], ['pol', '극좌표법']].forEach(([v, t]) => sel.append(h('option', { value: v, text: t })));
      sel.value = m; const name = h('input', { value: n }), i1 = h('input', { type: 'number', step: 'any', value: a }), i2 = h('input', { type: 'number', step: 'any', value: b });
      const side = h('select'); [['1', '왼쪽(+Y)'], ['-1', '오른쪽(−Y)']].forEach(([v, t]) => side.append(h('option', { value: v, text: t }))); side.value = s;
      const del = h('button', { type: 'button', class: 'calc-x', 'aria-label': '줄 삭제', text: '×' });
      del.onclick = () => { tr.remove(); draw(); };
      tr.append(...[name, sel, i1, i2, side, del].map(e => h('td', {}, e)));
      tr.querySelectorAll('input,select').forEach(e => e.addEventListener('input', draw));
      tb.append(tr);
    };
    const hd = h('thead', {}, h('tr', {}, ...['증거', '방법', '값 1', '값 2', '기준선의', ''].map(t => h('th', { text: t }))));
    const add = h('button', { type: 'button', class: 'calc-b', text: '줄 추가' });
    add.onclick = () => { row(String(tb.rows.length + 1), 'tri', 2, 2, '1'); draw(); };
    function draw() {
      const ab = +AB.value, pts = [{ n: 'A', x: 0, y: 0, f: 1 }, { n: 'B', x: ab, y: 0, f: 1 }]; out.innerHTML = '';
      [...tb.rows].forEach(tr => {
        const [n, m, a, b, s] = [...tr.querySelectorAll('input,select')].map(e => e.value), A = +a, B = +b; let x, y, note = '';
        if (m === 'tri') { x = (A * A - B * B + ab * ab) / (2 * ab); const q = A * A - x * x; if (q < 0 || !ab) { note = '두 거리로 만나지 않음'; } y = Math.sqrt(Math.max(q, 0)) * +s; }
        else if (m === 'xy') { x = A; y = B * +s; }
        else { const t = (B + +DEC.value) * R; x = A * Math.sin(t); y = A * Math.cos(t); note = `진북 방위각 ${f2(B + +DEC.value)}°`; }
        tr.cells[2].firstChild.title = m === 'tri' ? 'A에서 거리(m)' : m === 'xy' ? '기준선 따라(m)' : '거리(m)';
        tr.cells[3].firstChild.title = m === 'tri' ? 'B에서 거리(m)' : m === 'xy' ? '기준선에서 수직(m)' : '나침반 방위각(°)';
        tr.cells[4].style.visibility = m === 'pol' ? 'hidden' : '';
        pts.push({ n, x, y }); out.append(h('tr', {}, h('td', { text: n }), h('td', { text: f2(x) }), h('td', { text: f2(y) }), h('td', { text: note })));
      });
      const xs = pts.map(p => p.x), ys = pts.map(p => p.y), x0 = Math.min(...xs) - .5, x1 = Math.max(...xs) + .5, y0 = Math.min(...ys) - .5, y1 = Math.max(...ys) + .5;
      const W = x1 - x0, H = y1 - y0; svg.setAttribute('viewBox', `${x0} ${-y1} ${W} ${H}`);
      const k = Math.max(W, H) / 60; let g = '';
      for (let gx = Math.ceil(x0); gx <= x1; gx++) g += `<line x1="${gx}" y1="${-y1}" x2="${gx}" y2="${-y0}" class="g"/>`;
      for (let gy = Math.ceil(y0); gy <= y1; gy++) g += `<line x1="${x0}" y1="${-gy}" x2="${x1}" y2="${-gy}" class="g"/>`;
      g += `<line x1="0" y1="0" x2="${ab}" y2="0" class="bl"/>`;
      pts.forEach(p => { g += `<circle cx="${p.x}" cy="${-p.y}" r="${k * (p.f ? 1.1 : .9)}" class="${p.f ? 'f' : 'p'}"/><text x="${p.x + k * 1.6}" y="${-p.y - k * 1.2}" font-size="${k * 3}">${String(p.n).replace(/[<&]/g, '')}</text>`; });
      svg.innerHTML = g; svg.setAttribute('aria-label', `기준점 A·B와 증거 ${pts.length - 2}점의 배치, 모눈 1 m`);
    }
    [AB, DEC].forEach(i => i.addEventListener('input', draw));
    row('3', 'tri', 2.5, 3.2, '-1'); row('7', 'pol', 3, 65, '1'); row('9', 'xy', 1.2, 0.8, '1');
    box.append(h('p', { class: 'calc-t', text: '잰 값을 좌표와 배치도로' }), h('div', { class: 'calc-r' }, lb, ld),
      h('div', { class: 'calc-w' }, h('table', { class: 'calc-tab' }, hd, tb)), add,
      h('div', { class: 'calc-two' }, h('div', { class: 'calc-w' }, h('table', { class: 'calc-tab' }, h('thead', {}, h('tr', {}, ...['증거', 'X(m)', 'Y(m)', ''].map(t => h('th', { text: t })))), out)), svg),
      h('p', { class: 'calc-n', text: 'A를 원점, B 방향을 +X로 한다. 극좌표법은 A를 기준점으로 놓고 +Y를 진북으로 본다. 모눈 1칸은 1 m.' }));
    draw();
  }

  function impact(box) {
    const tb = h('tbody'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), o = h('p', { class: 'calc-o' });
    svg.setAttribute('class', 'calc-svg'); svg.setAttribute('role', 'img');
    const row = (n, w, l, x, y, g) => {
      const tr = h('tr'), ins = [n, w, l, x, y, g].map((v, i) => h('input', i ? { type: 'number', step: 'any', value: v } : { value: v }));
      const a = h('td', { class: 'calc-a' }), del = h('button', { type: 'button', class: 'calc-x', 'aria-label': '줄 삭제', text: '×' });
      del.onclick = () => { tr.remove(); run(); };
      ins.forEach(i => { tr.append(h('td', {}, i)); i.addEventListener('input', run); }); tr.insertBefore(a, tr.cells[3]); tr.append(h('td', {}, del)); tb.append(tr);
    };
    function run() {
      const S = [...tb.rows].map(tr => { const v = [...tr.querySelectorAll('input')].map(i => i.value), r = +v[1] / +v[2]; const ang = r > 0 && r <= 1 ? Math.asin(r) / R : NaN; tr.cells[3].textContent = isNaN(ang) ? '폭 ≤ 길이' : f2(ang) + '°'; return { n: v[0], x: +v[3], y: +v[4], g: +v[5] * R }; });
      // 평면집중부위: 각 혈흔의 방향선(진행 방향의 반대쪽으로 연장)에 대한 최소제곱 교점
      let a = 0, b = 0, c = 0, d = 0, e = 0;
      S.forEach(s => { const ux = Math.sin(s.g), uy = Math.cos(s.g), nx = -uy, ny = ux, k = nx * s.x + ny * s.y; a += nx * nx; b += nx * ny; c += ny * ny; d += nx * k; e += ny * k; });
      const det = a * c - b * b, cx = (c * d - b * e) / det, cy = (a * e - b * d) / det, ok = S.length > 1 && Math.abs(det) > 1e-9;
      o.textContent = ok ? `평면집중부위(방향선 ${S.length}개의 최소제곱 교점): X ${f2(cx)} cm, Y ${f2(cy)} cm` : '방향이 다른 혈흔이 두 개 이상 있어야 한다';
      const xs = S.map(s => s.x).concat(ok ? [cx] : []), ys = S.map(s => s.y).concat(ok ? [cy] : []);
      const x0 = Math.min(...xs) - 10, x1 = Math.max(...xs) + 10, y0 = Math.min(...ys) - 10, y1 = Math.max(...ys) + 10, k = Math.max(x1 - x0, y1 - y0) / 90;
      svg.setAttribute('viewBox', `${x0} ${-y1} ${x1 - x0} ${y1 - y0}`); let g = '';
      S.forEach(s => { const ux = Math.sin(s.g), uy = Math.cos(s.g), L = 2 * Math.max(x1 - x0, y1 - y0); g += `<line x1="${s.x}" y1="${-s.y}" x2="${s.x - ux * L}" y2="${-(s.y - uy * L)}" class="ln"/><circle cx="${s.x}" cy="${-s.y}" r="${k}" class="p"/><text x="${s.x + k * 1.5}" y="${-s.y + k * 3}" font-size="${k * 3}">${String(s.n).replace(/[<&]/g, '')}</text>`; });
      if (ok) g += `<circle cx="${cx}" cy="${-cy}" r="${k * 1.6}" class="f"/><text x="${cx + k * 2}" y="${-cy + k * 3}" font-size="${k * 3}">평면집중부위</text>`;
      svg.innerHTML = g; svg.setAttribute('aria-label', '혈흔 위치와 방향선, 평면집중부위');
    }
    const hd = h('thead', {}, h('tr', {}, ...['혈흔', '폭(mm)', '길이(mm)', '충돌각', 'X(cm)', 'Y(cm)', '방향각(°)', ''].map(t => h('th', { text: t }))));
    const add = h('button', { type: 'button', class: 'calc-b', text: '줄 추가' });
    add.onclick = () => { row(String(tb.rows.length + 1), 4, 8, 0, 0, 0); run(); };
    row('1', 4, 8, 60, 40, 33.7); row('2', 3, 7, 20, 45, 330.3); row('3', 5, 7.5, 75, 20, 74.1);
    box.append(h('p', { class: 'calc-t', text: '충돌각과 평면집중부위' }), h('div', { class: 'calc-w' }, h('table', { class: 'calc-tab' }, hd, tb)), add, o, svg,
      h('p', { class: 'calc-n', text: '충돌각 = arcsin(폭 ÷ 길이). 방향각은 +Y(위)에서 시계 방향으로 잰 혈흔의 진행 방향. 방향선은 진행 방향의 반대쪽으로 긋는다.' }));
    run();
  }

  function printForms() {
    const art = document.querySelector('.md-content article'); if (!art || !/서식/.test(document.title) || !document.querySelector('h2[id^="1-"]')) return;
    art.querySelectorAll('h2').forEach(h2 => {
      if (!/^\d+\./.test(h2.textContent.trim()) || h2.querySelector('.calc-pr')) return;
      const b = h('button', { type: 'button', class: 'calc-b calc-pr', text: '인쇄' });
      b.onclick = () => {
        const sec = [h2]; let n = h2.nextElementSibling; while (n && n.tagName !== 'H2') { sec.push(n); n = n.nextElementSibling; }
        const added = [];
        sec.forEach(el => el.querySelectorAll('table').forEach(t => { const bd = t.tBodies[0]; if (!bd || bd.rows.length < 3) return; const last = bd.rows[bd.rows.length - 1]; if ([...last.cells].slice(1).some(c => c.textContent.trim())) return; const num = /^\d+$/.test(last.cells[0].textContent.trim()); for (let i = bd.rows.length; i < 18; i++) { const r = last.cloneNode(true); if (num) r.cells[0].textContent = i + 1; bd.append(r); added.push(r); } }));
        document.body.classList.add('pr-one'); sec.forEach(e => e.classList.add('pr-on'));
        const done = () => { document.body.classList.remove('pr-one'); sec.forEach(e => e.classList.remove('pr-on')); added.forEach(r => r.remove()); window.removeEventListener('afterprint', done); };
        window.addEventListener('afterprint', done); window.print(); setTimeout(() => { if (!matchMedia('print').matches) done(); }, 1500);
      };
      h2.append(b);
    });
  }

  const T = { scale, plot, impact };
  const init = () => { document.querySelectorAll('div.calc[data-calc]').forEach(b => { if (b.dataset.ok || !T[b.dataset.calc]) return; b.dataset.ok = 1; T[b.dataset.calc](b); }); printForms(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
