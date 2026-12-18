/* MoM 교통사고 조사·재구성 핸드북 — 연습실 공통 엔진
   사건 번호(유형-난이도-씨앗) 하나로 같은 사건을 다시 만든다. 교관이 번호를 나눠 주면 모두 같은 문제를 푼다.
   모든 값은 교육용으로 만든 것이며 실제 사건의 값이 아니다. */
(function (W) {
  'use strict';
  var G = 9.81;
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  var kmh = function (ms) { return ms * 3.6; }, ms = function (k) { return k / 3.6; };
  var r2 = function (x, n) { var p = Math.pow(10, n == null ? 2 : n); return Math.round(x * p) / p; };

  var TYPES = {
    SKID: '직선 제동 단독 사고',
    YAW: '곡선 요마크 이탈 사고',
    CROSS: '교차로 직각 충돌',
    PED: '보행자 충돌',
    FALL: '도로 밖 추락',
    XCROSS: '교차로 직각 충돌(실무 — 회전 포함)'
  };
  var LEVELS = { 1: '기초', 2: '중급', 3: '고급' };

  // 현장 공통: 동서 방향 2차로(폭 7 m), 중앙선 y=0, 남쪽 차로가 동쪽(+x)으로 진행
  function road(x0, x1) {
    return [
      { id: 'edgeN', kind: 'edge', label: '북쪽 도로 경계', pts: [[x0, 3.5, 0], [x1, 3.5, 0]], nosnap: true },
      { id: 'edgeS', kind: 'edge', label: '남쪽 도로 경계', pts: [[x0, -3.5, 0], [x1, -3.5, 0]], nosnap: true },
      { id: 'cl', kind: 'center', label: '중앙선', pts: [[x0, 0, 0], [x1, 0, 0]], nosnap: true }
    ];
  }
  function refs(x) {
    return [
      { id: 'RP1', kind: 'ref', label: '기준점 RP1(남쪽 경계석)', pts: [[x, -4.2, 0]] },
      { id: 'RP2', kind: 'ref', label: '기준점 RP2(남쪽 경계석)', pts: [[x + 30, -4.2, 0]] }
    ];
  }
  function poles(xA, L, y) {
    return [
      { id: 'PA', kind: 'pole', label: '전신주 A', pts: [[xA, y, 0]] },
      { id: 'PB', kind: 'pole', label: '전신주 B', pts: [[xA + L, y, 0]] }
    ];
  }
  function line(id, kind, label, a, b, step, zf) {
    var n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)), p = [];
    for (var i = 0; i <= n; i++) { var x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; p.push([x, y, zf ? zf(x, y) : 0]); }
    return { id: id, kind: kind, label: label, pts: p };
  }
  function sled(r, label, W, f, n, unit) {
    var v = []; for (var i = 0; i < (n || 5); i++) v.push(r2(W * (f + 0.015 * gauss(r)), 1));
    return { label: label, weight: r2(W, 1), unit: unit || 'kgf', readings: v };
  }
  function rangeQ(id, label, unit, truth, sol, tol) { return { id: id, kind: 'range', label: label, unit: unit, truth: truth, sol: sol, tol: tol || 0.25 }; }

  // 영상: 옆에서 본 단순 화면(정사영). 차량 앞 범퍼 x(t)와 보행자 위치를 프레임마다 그린다.
  function video(opt) { return opt; }

  function genSKID(r, L) {
    var v = ms(55 + 40 * r()), f = 0.62 + 0.18 * r(), Gd = L >= 2 ? (r() * 0.1 - 0.05) : 0;
    var d = v * v / (2 * G * (f + Gd));
    var xA = -(45 + 15 * r()), Lp = 10 + 8 * r();
    var zf = function (x) { return Gd * x; };
    var F = road(xA - 30, d + 40).concat(refs(-10), poles(xA, Lp, 5.2));
    F.push(line('SL', 'mark', '스키드마크(왼쪽 바퀴)', [0, -0.95], [d, -0.95], 0.5, zf));
    F.push(line('SR', 'mark', '스키드마크(오른쪽 바퀴)', [0, -2.55], [d, -2.55], 0.5, zf));
    F.push({ id: 'V1', kind: 'veh', label: '화물차 최종 정지(앞 범퍼 중앙)', pts: [[d + 0.9, -1.75, zf(d)]], len: 6.6, wid: 2.2, head: 0 });
    var t0 = -(Math.abs(xA) + 20) / v;
    return {
      title: '야간 직선 도로 화물차 급제동', vehicles: [{ name: '1톤 화물차', mass: null }],
      brief: [
        '22시 40분, 편도 1차로 직선 도로에서 화물차가 급제동한 뒤 정지했다. 앞서 무단횡단하던 보행자는 피했다고 진술한다.',
        '운전자는 "50 km/h 정도로 달렸다"고 진술한다. 노면은 건조한 아스팔트이고, 노면에 두 줄의 스키드마크가 남았다.',
        L >= 2 ? '도로는 진행 방향으로 약간 기울어 있다. 높이는 레벨로 측정할 수 있다.' : '도로는 평탄하다.',
        '인근 가게 CCTV가 전신주 A·B 사이를 지나는 화물차를 찍었다. 이 화물차는 사고기록장치(EDR)가 없는 차종이다(제조사 회신).'
      ],
      tasks: ['scene: 스키드마크 길이' + (L >= 2 ? '와 시작·끝 높이차' : '') + ', 전신주 A·B 사이 거리를 잰다', 'sled: 스키드마크 구간에서 견인 시험을 한다', 'video: CCTV에서 전신주 A·B 통과 프레임으로 제동 전 속도를 잰다', 'calc: 마찰계수와 스키드 속도를 계산하고 영상 속도와 비교한다'],
      features: F,
      sled: [sled(r, '스키드마크 구간 노면(견인 썰매)', 20 + 10 * r(), f)],
      video: video({ fps: 30, dupe: L >= 3 ? 2 : 1, x0: xA - 18, x1: xA + Lp + 14, v: v, poles: [xA, xA + Lp], carLen: 6.6, label: '가게 CCTV' }),
      edr: [], edrNote: '이 차량은 사고기록장치가 장착되지 않은 차종이다.',
      questions: [rangeQ('v0', '제동 시작 직전 속도', 'km/h', kmh(v),
        '참값: 마찰계수 ' + r2(f, 3) + (L >= 2 ? ', 경사 ' + r2(Gd * 100, 1) + '%' : '') + ', 스키드 길이 ' + r2(d, 2) + ' m → v = √(2g(f' + (L >= 2 ? '+경사' : '') + ')d) = ' + r2(kmh(v), 1) + ' km/h. 영상의 전신주 사이 거리 ' + r2(Lp, 2) + ' m.' + (L >= 3 ? ' 이 CCTV는 같은 화면을 2프레임씩 저장한다(실제 간격 1/15초).' : ''))]
    };
  }

  function genYAW(r, L) {
    var R = 60 + 80 * r(), f = 0.62 + 0.18 * r(), v = Math.sqrt(G * f * R), Lm = 34, F = road(-60, 70).concat(refs(-20));
    var pts = [], Phi = Lm / R;
    for (var i = 0; i <= Math.round(Lm / 0.25); i++) { var ph = Phi * i / Math.round(Lm / 0.25); pts.push([R * Math.sin(ph), -1.2 + R * (1 - Math.cos(ph)), 0]); }
    F.push({ id: 'YM', kind: 'mark', label: '요마크(바깥 앞바퀴)', pts: pts });
    var e = pts[pts.length - 1];
    F.push({ id: 'V1', kind: 'veh', label: '승용차 최종 정지(차체 중심)', pts: [[e[0] + 6, e[1] + 4.5, 0]], len: 4.7, wid: 1.85, head: 0.9 });
    var xA = -45, Lp = 12 + 6 * r();
    if (L >= 2) F = F.concat(poles(xA, Lp, 5.2));
    return {
      title: '직선 도로에서 급조향 뒤 도로 이탈', vehicles: [{ name: '승용차' }],
      brief: ['새벽 3시, 승용차가 직선 도로에서 갑자기 왼쪽으로 꺾어 중앙선을 넘고 도로 밖 화단에 멈췄다. 운전자는 "앞에 고양이가 있었다"고 진술한다.',
        '노면에 휘어진 요마크 한 줄이 남았다. 노면은 건조한 아스팔트이고 평탄하다.',
        L >= 2 ? '도로변 블랙박스 주차 차량의 영상이 전신주 A·B 사이를 지나는 승용차를 찍었다.' : '확보된 영상은 없다.',
        '에어백은 전개되지 않았다. 사고기록장치는 저장된 사건이 없다고 회신되었다.'],
      tasks: ['scene: 요마크 위 두 점으로 현(C)을 잡고, 그 가운데에서 현까지의 중앙 종거(M)를 잰다', 'sled: 요마크 구간에서 견인 시험을 한다'].concat(L >= 2 ? ['video: 전신주 A·B 통과 프레임으로 속도를 잰다'] : []).concat(['calc: 반지름과 한계 속도를 계산한다']),
      features: F, sled: [sled(r, '요마크 구간 노면(견인 썰매)', 20 + 10 * r(), f)],
      video: L >= 2 ? video({ fps: 30, dupe: L >= 3 ? 2 : 1, x0: xA - 16, x1: xA + Lp + 12, v: v, poles: [xA, xA + Lp], carLen: 4.7, label: '주차 차량 블랙박스' }) : null,
      edr: [], edrNote: '사고기록장치에 저장된 사건이 없다(에어백 비전개, 저장 기준 미달).',
      questions: [rangeQ('v', '요마크 시작 지점의 속도', 'km/h', kmh(v), '참값: 바퀴 궤적 반지름 ' + r2(R, 1) + ' m, 마찰계수 ' + r2(f, 3) + ' → v = √(g·f·R) = ' + r2(kmh(v), 1) + ' km/h. 현과 중앙 종거는 요마크의 처음 부분에서 잡는다. 반지름 R = C²/(8M) + M/2.')]
    };
  }

  function genCROSS(r, L) {
    var m1 = Math.round(1350 + 500 * r()) + 75, m2 = Math.round(1350 + 600 * r()) + 75 * (1 + (r() < 0.5 ? 1 : 0));
    var v1 = ms(35 + 35 * r()), v2 = ms(30 + 35 * r());
    var al = (r() - 0.5) * 30 * Math.PI / 180, e = 0.05 + 0.2 * r(), mu = 0.35 + 0.3 * r();
    var o = impulse(m1, m2, [v1, 0], [0, v2], al, e, mu), u1 = o.u1, u2 = o.u2;
    var fp1 = 0.4 + 0.2 * r(), fp2 = 0.4 + 0.2 * r();
    var s1 = Math.hypot(u1[0], u1[1]), s2 = Math.hypot(u2[0], u2[1]);
    var d1 = s1 * s1 / (2 * G * fp1), d2 = s2 * s2 / (2 * G * fp2);
    // 충돌 지점: 1번 차(동쪽 진행)는 남쪽 두 차로, 2번 차(북쪽 진행)는 동쪽 두 차로 중 한 차로 중심 근처(중앙선 두 줄 간격 0.5 m, 차로 3.25 m)
    function laneC(u) { return (u < 0.5 ? 1.875 : 5.125) + ((u * 2) % 1 - 0.5) * 0.8; }
    var poi = [r2(laneC(r()), 2), r2(-laneC(r()), 2)];
    var R1 = [poi[0] + d1 * u1[0] / s1, poi[1] + d1 * u1[1] / s1], R2 = [poi[0] + d2 * u2[0] / s2, poi[1] + d2 * u2[1] / s2];
    var F = [
      { id: 'e1', kind: 'edge', label: '', pts: [[-60, 6.75, 0], [-6.75, 6.75, 0]], nosnap: true }, { id: 'e2', kind: 'edge', label: '', pts: [[6.75, 6.75, 0], [60, 6.75, 0]], nosnap: true },
      { id: 'e3', kind: 'edge', label: '', pts: [[-60, -6.75, 0], [-6.75, -6.75, 0]], nosnap: true }, { id: 'e4', kind: 'edge', label: '', pts: [[6.75, -6.75, 0], [60, -6.75, 0]], nosnap: true },
      { id: 'e5', kind: 'edge', label: '', pts: [[-6.75, -60, 0], [-6.75, -6.75, 0]], nosnap: true }, { id: 'e6', kind: 'edge', label: '', pts: [[-6.75, 6.75, 0], [-6.75, 60, 0]], nosnap: true },
      { id: 'e7', kind: 'edge', label: '', pts: [[6.75, -60, 0], [6.75, -6.75, 0]], nosnap: true }, { id: 'e8', kind: 'edge', label: '', pts: [[6.75, 6.75, 0], [6.75, 60, 0]], nosnap: true },
      { id: 'c1', kind: 'center', label: '', pts: [[-60, 0, 0], [-12.75, 0, 0]], nosnap: true }, { id: 'c2', kind: 'center', label: '', pts: [[12.75, 0, 0], [60, 0, 0]], nosnap: true },
      { id: 'c3', kind: 'center', label: '', pts: [[0, -60, 0], [0, -12.75, 0]], nosnap: true }, { id: 'c4', kind: 'center', label: '', pts: [[0, 12.75, 0], [0, 60, 0]], nosnap: true },
      { id: 'RP1', kind: 'ref', label: '기준점 RP1(남서 보도 모서리)', pts: [[-7.25, -7.25, 0]] }, { id: 'RP2', kind: 'ref', label: '기준점 RP2(남동 보도 모서리)', pts: [[7.25, -7.25, 0]] },
      { id: 'POI', kind: 'gouge', label: '충돌 지점(노면 패임·파편 집중)', pts: [[poi[0], poi[1], 0]] },
      { id: 'V1', kind: 'veh', label: '1번 차 최종 정지(차체 중심)', pts: [[R1[0], R1[1], 0]], len: 4.7, wid: 1.85, head: Math.atan2(u1[1], u1[0]) + 0.6 },
      { id: 'V2', kind: 'veh', label: '2번 차 최종 정지(차체 중심)', pts: [[R2[0], R2[1], 0]], len: 4.6, wid: 1.85, head: Math.PI / 2 - 0.7 },
      line('T1', 'scuff', '1번 차 충돌 후 이동 흔적', poi, R1, 0.5), line('T2', 'scuff', '2번 차 충돌 후 이동 흔적', poi, R2, 0.5)
    ];
    // EDR: 1번 차는 충돌 tb초 전부터 0.7g로 제동
    var tb = 0.5 + 0.7 * r(), vb = v1 + 0.7 * G * tb;
    function pre(vImp, vB, tB, rr) {
      var rows = [];
      for (var i = -10; i <= 0; i++) {
        var t = i / 2, br = -t <= tB, sp = br ? vImp + 0.7 * G * (-t) : vB;
        rows.push({ t: t, v: Math.round(kmh(sp) + (rr() - 0.5)), acc: br ? 0 : Math.round(18 + 8 * rr()), brake: br ? 'ON' : 'OFF', rpm: Math.round(sp * 3.6 * 28 + 600), steer: Math.round((rr() - 0.5) * 6), abs: br ? '작동' : '—' });
      }
      return rows;
    }
    function pulse(dvLong, dvLat) { var rows = []; for (var t = 0; t <= 250; t += 10) { var s = t >= 120 ? 1 : (1 - Math.cos(Math.PI * t / 120)) / 2; rows.push({ t: t, x: r2(kmh(dvLong) * s, 1), y: r2(kmh(dvLat) * s, 1) }); } return rows; }
    var dv1 = [u1[0] - v1, u1[1]], dv2 = [u2[0], u2[1] - v2];
    var edr = [{ veh: '1번 차(승용, 2022년식)', event: '전개 사건(운전석 에어백)', lock: '잠김', pre: pre(v1, vb, tb, r), dv: pulse(dv1[0], -dv1[1]), belt: '착용' }];
    if (L >= 2) edr.push({ veh: '2번 차(SUV, 2020년식)', event: '전개 사건(측면 커튼 에어백)', lock: '잠김', pre: pre(v2, v2, -1, r), dv: pulse(dv2[1], dv2[0]), belt: r() < 0.5 ? '착용' : '미착용' });
    var Q = [
      rangeQ('v1', '1번 차의 충돌 속도', 'km/h', kmh(v1), ''),
      rangeQ('v2', '2번 차의 충돌 속도', 'km/h', kmh(v2), '')
    ];
    var sol = '참값: 질량 m1 ' + m1 + ' kg, m2 ' + m2 + ' kg. 충돌 후 이동 거리 ' + r2(d1, 2) + ' m · ' + r2(d2, 2) + ' m, 충돌 후 견인계수 ' + r2(fp1, 3) + ' · ' + r2(fp2, 3) + ' → 이탈 속도 ' + r2(kmh(s1), 1) + ' · ' + r2(kmh(s2), 1) + ' km/h, 이탈 각도 ' + r2(Math.atan2(u1[1], u1[0]) * 180 / Math.PI, 1) + '° · ' + r2(Math.atan2(u2[1], u2[0]) * 180 / Math.PI, 1) + '°. 운동량 보존으로 1번 차 ' + r2(kmh(v1), 1) + ' km/h, 2번 차 ' + r2(kmh(v2), 1) + ' km/h. 1번 차 EDR 충돌 시점 속도와 비교해 본다(차량 회전 에너지는 생략한 모형).';
    Q[0].sol = Q[1].sol = sol + ' 시뮬레이터 참값: 반발계수 ' + r2(e, 2) + ', 차량 간 마찰 ' + r2(mu, 2) + '.';
    return {
      title: '신호 없는 교차로 직각 충돌', vehicles: [{ name: '1번 차(동쪽으로 진행)', mass: m1 }, { name: '2번 차(북쪽으로 진행)', mass: m2 }],
      brief: ['14시 10분, 신호기가 없는 교차로에서 동쪽으로 가던 1번 차와 북쪽으로 가던 2번 차가 직각으로 부딪혔다. 두 운전자 모두 "상대가 빨랐다"고 진술한다.',
        '차량 제원과 탑승자를 더한 질량: 1번 차 ' + m1 + ' kg, 2번 차 ' + m2 + ' kg(제원표 공차중량 + 탑승자 체중).',
        '차량 제원: 1번 차 길이 4.70 m·폭 1.85 m, 2번 차 길이 4.60 m·폭 1.85 m.', '교차로: 두 도로 모두 한 방향 2차로(차로 폭 3.25 m, 중앙선 두 줄 간격 0.5 m, 차도 13.5 m), 양쪽 보도 2 m, 네 접근로에 횡단보도와 정지선이 있다. 북동쪽 모퉁이는 노면 높이가 같은 상가 주차장(연석 없음, 포장 노면)이다.',
        '충돌 지점은 노면 패임과 파편 집중으로 특정되었다. 두 차는 충돌 뒤 미끄러져 멈췄다.',
        '차량 감식: 1번 차 앞면이 2번 차 왼쪽 옆면을 눌렀다. 찌그러짐 방향으로 본 접촉면 법선(1번 차 → 2번 차)은 동쪽 기준 ' + r2(al * 180 / Math.PI, 0) + '°이다.',
        L >= 2 ? '두 차 모두 에어백이 전개되었고 사고기록장치를 추출했다.' : '1번 차의 에어백이 전개되었고 사고기록장치를 추출했다.'],
      tasks: ['scene: 충돌 지점에서 두 차의 최종 정지 위치까지 거리와 각도(기준선 = 동쪽 +x, 반시계 방향)를 잰다', 'sled: 두 사고차량의 견인 시험 값을 확인한다', 'edr: 사고기록장치 보고서에서 충돌 시점 속도와 제동 시작을 읽는다', 'calc: 이탈 속도와 운동량 계산으로 충돌 속도를 구하고 EDR과 비교한다'],
      features: F,
      sled: [sled(r, '1번 차 견인 시험(충돌 후 이동 구간, 차량 무게 기준)', m1, fp1, 3), sled(r, '2번 차 견인 시험(충돌 후 이동 구간, 차량 무게 기준)', m2, fp2, 3)],
      video: null, edr: edr, questions: Q,
      sim: { m1: m1, m2: m2, len: [4.7, 4.6], wid: [1.85, 1.85], a1: 0, a2: 90, al: r2(al * 180 / Math.PI, 0), fp: [fp1, fp2], poi: poi, rest: [R1, R2], e: e, mu: mu }
    };
  }

  function genPED(r, L) {
    var v = ms(40 + 30 * r()), f = 0.65 + 0.15 * r(), vp = 1.2 + 0.6 * r(), yImp = -1.0 - 0.8 * r(), xImp = 0;
    var tp = (3.5 - yImp) / vp, D = v * tp, xA = -(D + 12 + 10 * r()), Lp = 10 + 6 * r();
    var stop = v * v / (2 * G * f), rest = xImp + 0.15 * v + stop;
    var F = road(Math.min(xA, -D) - 25, rest + 30).concat(refs(-20), poles(xA, Lp, 5.2));
    F.push({ id: 'IMP', kind: 'gouge', label: '충돌 지점(신발 끌림·유리 파편 시작)', pts: [[xImp, yImp, 0]] });
    F.push({ id: 'CURB', kind: 'ref', label: '보행자 진입 지점(북쪽 경계석)', pts: [[xImp, 3.5, 0]] });
    F.push(line('BM', 'mark', '충돌 뒤 ABS 제동흔', [xImp + 0.15 * v, -1.75], [rest - 1.0, -1.75], 0.5));
    F.push({ id: 'V1', kind: 'veh', label: '승용차 최종 정지(앞 범퍼 중앙)', pts: [[rest, -1.75, 0]], len: 4.6, wid: 1.85, head: 0 });
    var trs = [1.0, 1.5], S = trs.map(function (t) { return v * t + v * v / (2 * G * f); }), verdict = S[1] <= D ? '정지 가능' : (S[0] > D ? '정지 불가' : '반응 시간에 따라 달라짐');
    var tImp = (14 - xA) / v;
    return {
      title: '야간 도로 횡단 보행자 충돌', vehicles: [{ name: '승용차' }],
      brief: ['19시 20분, 편도 1차로 도로를 북쪽에서 남쪽으로 건너던 보행자가 동쪽으로 가던 승용차에 부딪혔다. 횡단보도는 없다.',
        '운전자는 "갑자기 튀어나왔다"고 진술한다. 충돌 전 제동 흔적은 없고, 충돌 뒤 ABS 제동흔이 이어진다.',
        '도로 건너편 상가 CCTV가 보행자의 진입과 충돌 장면, 전신주 A·B를 지나는 승용차를 함께 찍었다.',
        '에어백은 전개되지 않았고, 사고기록장치에는 저장된 사건이 없다.'],
      tasks: ['scene: 전신주 A·B 사이 거리, 보행자 진입 지점에서 충돌 지점까지 거리를 잰다', 'video: 승용차 속도, 보행자가 경계석을 넘은 프레임과 충돌 프레임 사이 시간을 잰다', 'sled: 제동 구간 견인 시험을 한다', 'calc: 시간–거리 분석으로 보행자 진입 순간 차와 충돌 지점 사이 거리와 정지 가능성을 판단한다(인지·반응 시간 1.0–1.5초)'],
      features: F, sled: [sled(r, '제동 구간 노면(견인 썰매)', 20 + 10 * r(), f)],
      video: video({ fps: 30, dupe: L >= 3 ? 2 : 1, x0: xA - 14, x1: xImp + 8, v: v, poles: [xA, xA + Lp], carLen: 4.6, label: '상가 CCTV', ped: { x: xImp, y0: 4.3, yCurb: 3.5, yImp: yImp, vp: vp, tImp: tImp, xCar0: xA - 14 } }),
      edr: [], edrNote: '사고기록장치에 저장된 사건이 없다(에어백 비전개, 저장 기준 미달).',
      questions: [
        rangeQ('v', '충돌 직전 승용차 속도', 'km/h', kmh(v), '참값: 전신주 사이 ' + r2(Lp, 2) + ' m를 ' + r2(Lp / v, 3) + '초에 지남 → ' + r2(kmh(v), 1) + ' km/h.'),
        rangeQ('D', '보행자가 경계석을 넘은 순간, 승용차 앞 범퍼와 충돌 지점 사이 거리', 'm', D, '참값: 보행자 이동 ' + r2(3.5 - yImp, 2) + ' m ÷ 보행 속도 ' + r2(vp, 2) + ' m/s = ' + r2(tp, 2) + '초 → D = v·t = ' + r2(D, 1) + ' m.'),
        { id: 'avoid', kind: 'choice', label: '인지·반응 1.0–1.5초, 측정 마찰계수로 제동했을 때 충돌 지점 앞에 정지할 수 있었는가', options: ['정지 가능', '정지 불가', '반응 시간에 따라 달라짐'], truth: verdict,
          sol: '참값: 마찰계수 ' + r2(f, 3) + ', 정지 거리 ' + r2(S[0], 1) + ' m(1.0초) – ' + r2(S[1], 1) + ' m(1.5초), D = ' + r2(D, 1) + ' m → ' + verdict + '. 보행자가 보이기 시작한 시점은 영상·조명 조건으로 따로 다투어진다(10장).' }]
    };
  }

  function genFALL(r, L) {
    var v = ms(45 + 45 * r()), h = 2.5 + 3.5 * r(), th = L >= 2 ? -(0.02 + 0.04 * r()) : 0;
    var vs = v * Math.sin(th), vc = v * Math.cos(th), t = (vs + Math.sqrt(vs * vs + 2 * G * h)) / G, d = vc * t;
    var F = road(-60, 0).concat(refs(-40));
    F[0].pts[1][0] = 0; F[1].pts[1][0] = 0; F[2].pts[1][0] = 0;
    F.push({ id: 'EDGE', kind: 'edge', label: '옹벽 끝선', pts: [[0, -6, 0], [0, 6, 0]], nosnap: true });
    F.push({ id: 'TO', kind: 'ref', label: '이탈 지점(옹벽 끝 바퀴 자국)', pts: [[0, -1.6, 0]] });
    F.push(line('AP', 'scuff', '이탈 전 바퀴 자국', [-20, -1.6], [0, -1.6], 0.5, function (x) { return r2(Math.tan(th) * x, 3); }));
    F.push({ id: 'FC', kind: 'gouge', label: '첫 착지 흔적(지면 패임)', pts: [[d, -1.6, r2(-h, 2)]] });
    F.push({ id: 'V1', kind: 'veh', label: '승용차 최종 정지(차체 중심)', pts: [[d + 7, -0.5, r2(-h, 2)]], len: 4.6, wid: 1.85, head: 0.3 });
    return {
      title: '옹벽 끝 도로에서 아래 공터로 추락', vehicles: [{ name: '승용차' }],
      brief: ['새벽 1시, 막다른 도로 끝에서 승용차가 옹벽을 넘어 아래 공터로 떨어졌다. 운전자는 "브레이크가 듣지 않았다"고 진술한다.',
        '옹벽 끝에 바퀴가 떨어져 나간 자국, 공터 지면에 첫 착지 패임이 남았다.',
        L >= 2 ? '이탈 직전 도로는 내리막이다. 이탈 각도는 이탈 전 바퀴 자국의 높이차로 구한다.' : '이탈 직전 도로는 평탄하다.',
        '레벨로 이탈 지점과 착지 지점의 높이차를 잴 수 있다.'],
      tasks: ['scene: 이탈 지점에서 첫 착지 흔적까지 수평 거리와 높이차를 잰다' + (L >= 2 ? '. 이탈 전 바퀴 자국 두 점의 높이차와 거리로 경사를 구한다' : ''), 'calc: 낙하(투사) 공식으로 이탈 속도를 구한다'],
      features: F, sled: [], video: null, edr: [], edrNote: '이 차량의 사고기록장치는 추출을 의뢰했으나 아직 회신이 없다.',
      questions: [rangeQ('v', '옹벽 이탈 순간 속도', 'km/h', kmh(v), '참값: 수평 거리 ' + r2(d, 2) + ' m, 낙하 높이 ' + r2(h, 2) + ' m' + (L >= 2 ? ', 이탈 각도 ' + r2(th * 180 / Math.PI, 2) + '°' : '') + ' → ' + r2(kmh(v), 1) + ' km/h. 착지 흔적은 차체의 첫 접촉이므로 무게중심 높이 보정이 실제 감정에서는 필요하다.', 0.2)]
    };
  }

  // 충돌 충격량 모형(차량 회전 생략): 접촉면 법선 n(1번 차 → 2번 차), 반발계수 e, 차량 간 마찰 mu
  function impulse(m1, m2, v1, v2, al, e, mu) {
    var n = [Math.cos(al), Math.sin(al)], t = [-n[1], n[0]], vr = [v1[0] - v2[0], v1[1] - v2[1]];
    var vrn = vr[0] * n[0] + vr[1] * n[1], vrt = vr[0] * t[0] + vr[1] * t[1], k = 1 / m1 + 1 / m2;
    if (vrn <= 0) return { u1: v1.slice(), u2: v2.slice(), J: [0, 0], sep: true };
    var Jn = (1 + e) * vrn / k, Js = vrt / k, Jt = Math.abs(Js) <= mu * Jn ? Js : Math.sign(Js) * mu * Jn;
    var J = [Jn * n[0] + Jt * t[0], Jn * n[1] + Jt * t[1]];
    return { u1: [v1[0] - J[0] / m1, v1[1] - J[1] / m1], u2: [v2[0] + J[0] / m2, v2[1] + J[1] / m2], J: J };
  }
  /* ---------- 실무 모형: 회전 포함 평면 충돌 + 충돌 뒤 바퀴 힘 적분 ----------
     충돌: 강체 평면 충격 모형(Brach 1984; Scurlock·Ipser 2014, arXiv:1404.0250 식 31–34b).
       충격점 P, 지렛대 팔 r = P − 무게중심, 접촉면 법선 n(1번 → 2번), 반발계수 e(법선 상대속도 비),
       충격량비 μ(접선/법선 충격량). 충격점 상대 미끄럼이 멈추는 한계 μ0보다 크면 μ0로 제한(붙음).
     충돌 뒤: 차체를 강체로, 바퀴 4개 노면 힘(잠긴 바퀴 = 미끄럼 마찰, 굴러가는 바퀴 = 구름 저항 + 옆 미끄럼 마찰)을 시간 적분. */
  function cross2(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function perp(r) { return [-r[1], r[0]]; }
  function impact2D(A, B, P, al, e, mu) {
    var n = [Math.cos(al), Math.sin(al)], t = [-n[1], n[0]];
    var r1 = [P[0] - A.x, P[1] - A.y], r2_ = [P[0] - B.x, P[1] - B.y], p1 = perp(r1), p2 = perp(r2_);
    var u = [A.vx + A.w * p1[0] - B.vx - B.w * p2[0], A.vy + A.w * p1[1] - B.vy - B.w * p2[1]];
    var vn = u[0] * n[0] + u[1] * n[1], vt = u[0] * t[0] + u[1] * t[1];
    if (vn <= 0) return { sep: true };
    var k = 1 / A.m + 1 / B.m;
    var K = [[k + p1[0] * p1[0] / A.I + p2[0] * p2[0] / B.I, p1[0] * p1[1] / A.I + p2[0] * p2[1] / B.I], [0, k + p1[1] * p1[1] / A.I + p2[1] * p2[1] / B.I]]; K[1][0] = K[0][1];
    function Kv(J) { return [K[0][0] * J[0] + K[0][1] * J[1], K[1][0] * J[0] + K[1][1] * J[1]]; }
    // 붙음 풀이: 충돌 뒤 법선 상대속도 = −e·vn, 접선 상대속도 = 0
    var d = [u[0] - (-e * vn * n[0]), u[1] - (-e * vn * n[1])], det = K[0][0] * K[1][1] - K[0][1] * K[1][0];
    var J = [(K[1][1] * d[0] - K[0][1] * d[1]) / det, (-K[1][0] * d[0] + K[0][0] * d[1]) / det];
    var Jn = J[0] * n[0] + J[1] * n[1], Jt = J[0] * t[0] + J[1] * t[1], mu0 = Math.abs(Jt / Jn), mode = '붙음';
    if (Math.abs(Jt) > mu * Jn) { var s = Jt >= 0 ? 1 : -1, dir = [n[0] + s * mu * t[0], n[1] + s * mu * t[1]], Kd = Kv(dir); Jn = (1 + e) * vn / (n[0] * Kd[0] + n[1] * Kd[1]); J = [Jn * dir[0], Jn * dir[1]]; Jt = s * mu * Jn; mode = '미끄럼'; }
    var A2 = { vx: A.vx - J[0] / A.m, vy: A.vy - J[1] / A.m, w: A.w - cross2(r1, J) / A.I }, B2 = { vx: B.vx + J[0] / B.m, vy: B.vy + J[1] / B.m, w: B.w + cross2(r2_, J) / B.I };
    var T0 = 0.5 * (A.m * (A.vx * A.vx + A.vy * A.vy) + A.I * A.w * A.w + B.m * (B.vx * B.vx + B.vy * B.vy) + B.I * B.w * B.w);
    var T1 = 0.5 * (A.m * (A2.vx * A2.vx + A2.vy * A2.vy) + A.I * A2.w * A2.w + B.m * (B2.vx * B2.vx + B2.vy * B2.vy) + B.I * B2.w * B2.w);
    return { A: A2, B: B2, J: J, Jn: Jn, Jt: Jt, mu0: mu0, mode: mode, Eloss: T0 - T1 };
  }
  // 차체: {m, I, wb(축간), tr(윤거), x, y, h(방향), vx, vy, w}, wheels: ['lock'(잠김·흔적)|'abs'(최대 제동·흔적 없음)|'roll'(구름)] × 4(왼앞·오른앞·왼뒤·오른뒤)
  function postRun(V, wheels, mu, opt) {
    opt = opt || {}; var dt = opt.dt || 0.004, crr = 0.015, eps = 0.25, Fz = V.m * G / 4, a = V.wb / 2, tr = V.tr / 2;
    var WP = [[a, tr], [a, -tr], [-a, tr], [-a, -tr]], s = { x: V.x, y: V.y, h: V.h, vx: V.vx, vy: V.vy, w: V.w }, path = [[s.x, s.y, s.h]], marks = [[], [], [], []], t = 0;
    function acc(q) {
      var c = Math.cos(q.h), sn = Math.sin(q.h), Fx = 0, Fy = 0, M = 0;
      for (var i = 0; i < 4; i++) {
        var rx = WP[i][0] * c - WP[i][1] * sn, ry = WP[i][0] * sn + WP[i][1] * c, wx = q.vx - q.w * ry, wy = q.vy + q.w * rx, sp = Math.hypot(wx, wy), fx, fy;
        if (wheels[i] === 'lock' || wheels[i] === 'abs') { var g = mu * Fz / Math.max(sp, eps); fx = -g * wx; fy = -g * wy; }
        else { var vl = wx * c + wy * sn, vt = -wx * sn + wy * c, fl = -crr * Fz * vl / Math.max(Math.abs(vl), eps), ft = -mu * Fz * vt / Math.max(sp, eps); fx = fl * c - ft * sn; fy = fl * sn + ft * c; }
        Fx += fx; Fy += fy; M += rx * fy - ry * fx;
      }
      return [Fx / V.m, Fy / V.m, M / V.I];
    }
    for (var k = 0; k < 6000; k++) {
      var a1 = acc(s), mid = { x: s.x + s.vx * dt / 2, y: s.y + s.vy * dt / 2, h: s.h + s.w * dt / 2, vx: s.vx + a1[0] * dt / 2, vy: s.vy + a1[1] * dt / 2, w: s.w + a1[2] * dt / 2 }, a2 = acc(mid);
      s = { x: s.x + mid.vx * dt, y: s.y + mid.vy * dt, h: s.h + mid.w * dt, vx: s.vx + a2[0] * dt, vy: s.vy + a2[1] * dt, w: s.w + a2[2] * dt }; t += dt;
      if (k % 10 === 0) { path.push([s.x, s.y, s.h]); var c = Math.cos(s.h), sn = Math.sin(s.h); for (var i = 0; i < 4; i++) if (wheels[i] === 'lock') marks[i].push([s.x + WP[i][0] * c - WP[i][1] * sn, s.y + WP[i][0] * sn + WP[i][1] * c]); }
      if (Math.hypot(s.vx, s.vy) < 0.05 && Math.abs(s.w) < 0.03) break;
    }
    path.push([s.x, s.y, s.h]);
    return { x: s.x, y: s.y, h: s.h, t: t, path: path, marks: marks };
  }
  // 충돌 순간 차체 위치: 1번 앞면 중앙이 P에서 옆으로 o1, 2번 왼쪽 옆면이 P(차체 중심에서 앞쪽 s2)
  function xGeom(P, h1, h2, L1, W2, o1, s2) {
    var c1 = [P[0] - L1 / 2 * Math.cos(h1) - o1 * Math.sin(h1), P[1] - L1 / 2 * Math.sin(h1) + o1 * Math.cos(h1)];
    var c2 = [P[0] + W2 / 2 * Math.sin(h2) - s2 * Math.cos(h2), P[1] - W2 / 2 * Math.cos(h2) - s2 * Math.sin(h2)];
    return [c1, c2];
  }
  function xRun(p) {
    // p: m1,m2,I1,I2,L1,L2,W1,W2,wb1,wb2,tr1,tr2,h1,h2,P,al,o1,s2,v1,v2,e,mu,muRoad,wh1,wh2
    var C = xGeom(p.P, p.h1, p.h2, p.L1, p.W2, p.o1, p.s2);
    var A = { m: p.m1, I: p.I1, x: C[0][0], y: C[0][1], vx: p.v1 * Math.cos(p.h1), vy: p.v1 * Math.sin(p.h1), w: 0 }, B = { m: p.m2, I: p.I2, x: C[1][0], y: C[1][1], vx: p.v2 * Math.cos(p.h2), vy: p.v2 * Math.sin(p.h2), w: 0 };
    var o = impact2D(A, B, p.P, p.al, p.e, p.mu); if (o.sep) return { sep: true, C: C };
    var r1 = postRun({ m: p.m1, I: p.I1, wb: p.wb1, tr: p.tr1, x: A.x, y: A.y, h: p.h1, vx: o.A.vx, vy: o.A.vy, w: o.A.w }, p.wh1, p.muRoad);
    var r2_ = postRun({ m: p.m2, I: p.I2, wb: p.wb2, tr: p.tr2, x: B.x, y: B.y, h: p.h2, vx: o.B.vx, vy: o.B.vy, w: o.B.w }, p.wh2, p.muRoad);
    return { C: C, imp: o, pre: [A, B], post: [r1, r2_] };
  }
  /* ---------- 3단계: 찌그러짐 에너지(CRASH3식 선형 강성 모형) ----------
     힘(단위 폭) = A + B·C, 흡수 에너지 E = ∫ (A·C + B·C²/2 + A²/2B) dw (Scurlock 식 13·17; Batista 2005 식 11–13).
     A·B는 b0(손상 없는 한계 속도)·b1(속도–찌그러짐 기울기)에서 A = m·b0·b1/w, B = m·b1²/w (Batista 식 8·12, 손상 폭 w로 나눔).
     측정점 C1–C6은 손상 폭을 다섯 등분한 여섯 점, 사다리꼴 적분. */
  function crushE(A, B, w, C) {
    var G = A * A / (2 * B), f = C.map(function (c) { return A * c + B * c * c / 2 + G; }), dw = w / (C.length - 1), E = 0;
    for (var i = 0; i < C.length - 1; i++) E += (f[i] + f[i + 1]) / 2 * dw;
    return E;
  }
  function crushMake(r, E, A, B, w) {
    // 모양: 한쪽으로 치우친 사다리꼴 + 잔물결, 에너지 E에 맞게 배율을 이분법으로 맞춤
    var pk = r(), base = [0, 1, 2, 3, 4, 5].map(function (i) { var x = i / 5; return Math.max(0.15, 1 - 1.4 * Math.abs(x - pk)) + 0.08 * (r() - 0.5); });
    var lo = 0, hi = 3;
    for (var k = 0; k < 60; k++) { var mid = (lo + hi) / 2; if (crushE(A, B, w, base.map(function (b) { return b * mid; })) > E) hi = mid; else lo = mid; }
    return base.map(function (b) { return Math.round(b * lo * 100) / 100; });
  }
  function crushSplit(Et, S1, S2) {
    // 두 차가 같은 최대 힘을 받는다고 보고(작용·반작용) 균일 찌그러짐 기준으로 에너지를 나눔
    function Eu(S, F) { var c = Math.max(0, (F / S.w - S.A) / S.B); return S.w * (S.A * c + S.B * c * c / 2 + S.A * S.A / (2 * S.B)); }
    var lo = 0, hi = 5e6;
    for (var k = 0; k < 80; k++) { var F = (lo + hi) / 2; if (Eu(S1, F) + Eu(S2, F) > Et) hi = F; else lo = F; }
    var e1 = Eu(S1, lo); return [e1, Et - e1];
  }
  /* ---------- 4단계: 측정 오차를 넣은 속도 범위(몬테카를로) ----------
     표본마다 측정값을 오차 분포에서 뽑고, 정지 위치 4개 좌표에 맞도록 v1·v2를 가우스–뉴턴법으로 다시 맞춘다.
     맞춤 뒤 위치 오차 0.5 m·방향 차이 10° 안인 표본만 남겨 v1·v2의 분포를 낸다. */
  function xFit(p, tg, v) {
    var cur = [v[0], v[1]];
    function res(vv) { var q = {}; for (var k in p) q[k] = p[k]; q.v1 = vv[0]; q.v2 = vv[1]; var R = xRun(q); if (R.sep) return null; return { e: [R.post[0].x - tg[0][0], R.post[0].y - tg[0][1], R.post[1].x - tg[1][0], R.post[1].y - tg[1][1]], R: R }; }
    var f = res(cur); if (!f) return null;
    for (var it = 0; it < 8; it++) {
      var hstep = 0.15, J = [];
      for (var j = 0; j < 2; j++) { var vv = cur.slice(); vv[j] += hstep; var g = res(vv); if (!g) return null; J.push(g.e.map(function (x, i) { return (x - f.e[i]) / hstep; })); }
      var a = 0, b = 0, c = 0, ga = 0, gb = 0; for (var i = 0; i < 4; i++) { a += J[0][i] * J[0][i]; b += J[0][i] * J[1][i]; c += J[1][i] * J[1][i]; ga += J[0][i] * f.e[i]; gb += J[1][i] * f.e[i]; }
      a += 1e-3; c += 1e-3; var det = a * c - b * b; if (Math.abs(det) < 1e-12) break;
      var d0 = -(c * ga - b * gb) / det, d1 = -(-b * ga + a * gb) / det, lam = 1, ok = false;
      for (var t = 0; t < 6; t++) { var nv = [Math.max(0.5, cur[0] + lam * d0), Math.max(0.5, cur[1] + lam * d1)], g2 = res(nv); if (g2 && norm(g2.e) < norm(f.e)) { cur = nv; f = g2; ok = true; break; } lam /= 2; }
      if (!ok || norm(f.e) < 0.02) break;
    }
    return { v: cur, R: f.R, err: [Math.hypot(f.e[0], f.e[1]), Math.hypot(f.e[2], f.e[3])] };
    function norm(e) { return e[0] * e[0] + e[1] * e[1] + e[2] * e[2] + e[3] * e[3]; }
  }
  // base: 조사값(p), meas: {d1,b1,h1,d2,b2,h2(라디안)}, P: 충돌 지점, SD: 오차 가정, v0: 시작 속도(m/s)
  var MC_SD = { d: 0.05, b: 0.5, h: 2, mr: 0.03, m: 0.01, al: 2, off: 0.05, e: [0, 0.3], mu: [0.3, 0.8] };
  function xSample(base, meas, P, rnd) {
    function gauss() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    var S = MC_SD, d = Math.PI / 180, q = {}; for (var k in base) q[k] = base[k];
    q.m1 = base.m1 * (1 + S.m * gauss()); q.m2 = base.m2 * (1 + S.m * gauss()); q.muRoad = base.muRoad + S.mr * gauss();
    q.al = base.al + S.al * d * gauss(); q.o1 = base.o1 + S.off * gauss(); q.s2 = base.s2 + S.off * gauss();
    q.e = S.e[0] + (S.e[1] - S.e[0]) * rnd(); q.mu = S.mu[0] + (S.mu[1] - S.mu[0]) * rnd();
    var d1 = meas.d1 + S.d * gauss(), b1 = meas.b1 + S.b * d * gauss(), d2 = meas.d2 + S.d * gauss(), b2 = meas.b2 + S.b * d * gauss();
    var tg = [[P[0] + d1 * Math.cos(b1), P[1] + d1 * Math.sin(b1), meas.h1 + S.h * d * gauss()], [P[0] + d2 * Math.cos(b2), P[1] + d2 * Math.sin(b2), meas.h2 + S.h * d * gauss()]];
    return { p: q, tg: tg };
  }
  function angDiff(a, b) { var x = a - b; return Math.abs(Math.atan2(Math.sin(x), Math.cos(x))); }
  function xMonteOne(base, meas, P, v0, rnd) {
    var s = xSample(base, meas, P, rnd), f = xFit(s.p, s.tg, v0); if (!f) return null;
    var okp = f.err[0] < 0.5 && f.err[1] < 0.5, okh = angDiff(f.R.post[0].h, s.tg[0][2]) < 10 * Math.PI / 180 && angDiff(f.R.post[1].h, s.tg[1][2]) < 10 * Math.PI / 180;
    return { v: f.v, ok: okp && okh, e: s.p.e, mu: s.p.mu };
  }
  function genXCROSS(r, L, ver) {
    var m1 = Math.round(1350 + 500 * r()) + 75, m2 = Math.round(1450 + 600 * r()) + 75;
    var L1 = 4.7, W1 = 1.85, L2 = 4.6, W2 = 1.85, wb1 = 2.80, wb2 = 2.75, tr1 = 1.60, tr2 = 1.60;
    /* 요 관성 모멘트: 공개 자료가 없을 때 Iz ≈ m·a·b(a·b = 무게중심에서 앞·뒤 축까지 거리의 곱)로 어림한다 — Allen·Rosenthal·Chrstos(1998), FHWA-RD-98-030 부록 B 137쪽(1994 Taurus 표 B-1은 Iz/(m·a·b) ≈ 1.1). 무게중심을 축간 가운데로 둔 이 사건 차는 k²/(a·b) ≈ 0.89–1.01이 되게 회전반경 k를 뽑는다. */
    var k1 = 1.33 + 0.08 * r(), k2 = 1.30 + 0.08 * r(), I1 = Math.round(m1 * k1 * k1 / 10) * 10, I2 = Math.round(m2 * k2 * k2 / 10) * 10;
    var v1 = ms(35 + 30 * r()), v2 = ms(30 + 30 * r()), al = (r() - 0.5) * 20 * Math.PI / 180, e = 0.05 + 0.15 * r(), mu = 0.3 + 0.4 * r();
    var o1 = r2((r() - 0.5) * 0.8, 2), s2 = r2(-0.6 + 1.8 * r(), 2), muRoad = r2(0.68 + 0.12 * r(), 3);
    function laneC(u) { return (u < 0.5 ? 1.875 : 5.125) + ((u * 2) % 1 - 0.5) * 0.8; }
    var P = [r2(laneC(r()), 2), r2(-laneC(r()), 2)];
    var wh1 = ['lock', 'lock', 'lock', 'lock'], wh2 = L >= 2 ? ['lock', 'abs', 'abs', 'abs'] : ['abs', 'abs', 'abs', 'abs'];
    var p = { m1: m1, m2: m2, I1: I1, I2: I2, L1: L1, L2: L2, W1: W1, W2: W2, wb1: wb1, wb2: wb2, tr1: tr1, tr2: tr2, h1: 0, h2: Math.PI / 2, P: P, al: al, o1: o1, s2: s2, v1: v1, v2: v2, e: e, mu: mu, muRoad: muRoad, wh1: wh1, wh2: wh2 };
    var R = xRun(p), q1 = R.post[0], q2 = R.post[1];
    var deg = function (x) { return r2(x * 180 / Math.PI, 1); };
    function marks(id, lab, M) { var out = []; M.forEach(function (m, i) { if (m.length > 2) out.push({ id: id + i, kind: 'mark', label: lab + ['왼앞', '오른앞', '왼뒤', '오른뒤'][i] + ' 바퀴 미끄럼 흔적', pts: m.map(function (q) { return [q[0], q[1], 0]; }) }); }); return out; }
    function bump(id, lab, q, Lh, sgn) { return { id: id, kind: 'ref', label: lab, pts: [[q.x + sgn * Lh * Math.cos(q.h), q.y + sgn * Lh * Math.sin(q.h), 0]] }; }
    var F = [
      { id: 'e1', kind: 'edge', label: '', pts: [[-60, 6.75, 0], [-6.75, 6.75, 0]], nosnap: true }, { id: 'e2', kind: 'edge', label: '', pts: [[6.75, 6.75, 0], [60, 6.75, 0]], nosnap: true },
      { id: 'e3', kind: 'edge', label: '', pts: [[-60, -6.75, 0], [-6.75, -6.75, 0]], nosnap: true }, { id: 'e4', kind: 'edge', label: '', pts: [[6.75, -6.75, 0], [60, -6.75, 0]], nosnap: true },
      { id: 'e5', kind: 'edge', label: '', pts: [[-6.75, -60, 0], [-6.75, -6.75, 0]], nosnap: true }, { id: 'e6', kind: 'edge', label: '', pts: [[-6.75, 6.75, 0], [-6.75, 60, 0]], nosnap: true },
      { id: 'e7', kind: 'edge', label: '', pts: [[6.75, -60, 0], [6.75, -6.75, 0]], nosnap: true }, { id: 'e8', kind: 'edge', label: '', pts: [[6.75, 6.75, 0], [6.75, 60, 0]], nosnap: true },
      { id: 'RP1', kind: 'ref', label: '기준점 RP1(남서 보도 모서리)', pts: [[-7.25, -7.25, 0]] }, { id: 'RP2', kind: 'ref', label: '기준점 RP2(남동 보도 모서리)', pts: [[7.25, -7.25, 0]] },
      { id: 'POI', kind: 'gouge', label: '충돌 지점(노면 패임·파편 집중)', pts: [[P[0], P[1], 0]] },
      { id: 'V1', kind: 'veh', label: '1번 차 최종 정지(차체 중심)', pts: [[q1.x, q1.y, 0]], len: L1, wid: W1, head: q1.h },
      { id: 'V2', kind: 'veh', label: '2번 차 최종 정지(차체 중심)', pts: [[q2.x, q2.y, 0]], len: L2, wid: W2, head: q2.h },
      bump('V1F', '1번 차 앞 범퍼 중앙(정지)', q1, L1 / 2, 1), bump('V1R', '1번 차 뒤 범퍼 중앙(정지)', q1, L1 / 2, -1),
      bump('V2F', '2번 차 앞 범퍼 중앙(정지)', q2, L2 / 2, 1), bump('V2R', '2번 차 뒤 범퍼 중앙(정지)', q2, L2 / 2, -1)
    ].concat(marks('M1', '1번 차 ', q1.marks), marks('M2', '2번 차 ', q2.marks));
    var dv1 = [R.imp.A.vx - v1, R.imp.A.vy], dv2 = [R.imp.B.vx, R.imp.B.vy - v2];
    function pulse(dl, dt_) { var rows = []; for (var t = 0; t <= 250; t += 10) { var s = t >= 120 ? 1 : (1 - Math.cos(Math.PI * t / 120)) / 2; rows.push({ t: t, x: r2(kmh(dl) * s, 1), y: r2(kmh(dt_) * s, 1) }); } return rows; }
    function preX(vImp, rr) { var rows = []; for (var i = -10; i <= 0; i++) { var tt = i / 2, br = -tt <= 0.8, sp = br ? vImp + 0.7 * G * (-tt) : vImp + 0.7 * G * 0.8; rows.push({ t: tt, v: Math.round(kmh(sp) + (rr() - 0.5)), acc: br ? 0 : 20, brake: br ? 'ON' : 'OFF', rpm: Math.round(sp * 3.6 * 28 + 600), steer: Math.round((rr() - 0.5) * 6), abs: '—' }); } return rows; }
    var edr = [{ veh: '1번 차(승용, 2022년식)', event: '전개 사건(운전석 에어백)', lock: '잠김', pre: preX(v1, r), dv: pulse(dv1[0], -dv1[1]), belt: '착용' }];
    var sol = '참값(실무 모형): 반발계수 ' + r2(e, 2) + ', 충격량비 ' + r2(mu, 2) + '(붙음 한계 μ0 ' + r2(R.imp.mu0, 2) + ', ' + R.imp.mode + '), 충돌 직후 회전 1번 ' + r2(R.imp.A.w * 180 / Math.PI, 1) + '°/s · 2번 ' + r2(R.imp.B.w * 180 / Math.PI, 1) + '°/s, 충돌 손실 에너지 ' + r2(R.imp.Eloss / 1000, 1) + ' kJ.';
    var Q = [rangeQ('v1', '1번 차의 충돌 속도', 'km/h', kmh(v1), sol, 0.15), rangeQ('v2', '2번 차의 충돌 속도', 'km/h', kmh(v2), sol, 0.15)];
    var out = {
      title: '신호 없는 교차로 직각 충돌(실무 — 회전 포함)', vehicles: [{ name: '1번 차(동쪽으로 진행)', mass: m1 }, { name: '2번 차(북쪽으로 진행)', mass: m2 }],
      brief: ['14시 10분, 신호기가 없는 교차로에서 동쪽으로 가던 1번 차와 북쪽으로 가던 2번 차가 직각으로 부딪혔다. 두 차는 부딪힌 뒤 돌면서 미끄러져 멈췄다.',
        '차량 제원과 탑승자를 더한 질량: 1번 차 ' + m1 + ' kg, 2번 차 ' + m2 + ' kg(제원표 공차중량 + 탑승자 체중).',
        '차량 제원: 1번 차 길이 4.70 m·폭 1.85 m·축간거리 2.80 m·윤거 1.60 m·요 관성 모멘트 ' + I1 + ' kg·m², 2번 차 길이 4.60 m·폭 1.85 m·축간거리 2.75 m·윤거 1.60 m·요 관성 모멘트 ' + I2 + ' kg·m²(무게중심은 축간 가운데로 본다).',
        '교차로: 두 도로 모두 한 방향 2차로(차로 폭 3.25 m, 중앙선 두 줄 간격 0.5 m, 차도 13.5 m), 양쪽 보도 2 m, 네 접근로에 횡단보도와 정지선. 북동쪽 모퉁이는 노면 높이가 같은 상가 주차장(포장 노면)이다.',
        '차량 감식: 1번 차 앞면이 2번 차 왼쪽 옆면을 눌렀다. 찌그러짐 중심은 1번 차 앞면 중앙에서 ' + (o1 >= 0 ? '오른쪽 ' : '왼쪽 ') + Math.abs(o1).toFixed(2) + ' m, 2번 차 옆면 차체 중심에서 ' + (s2 >= 0 ? '앞쪽 ' : '뒤쪽 ') + Math.abs(s2).toFixed(2) + ' m이다. 접촉면 법선(1번 차 → 2번 차)은 동쪽 기준 ' + r2(al * 180 / Math.PI, 0) + '°이다.',
        '바퀴 상태: 1번 차는 충돌 때 바퀴가 잠긴 채 제동 중이었다(미끄럼 흔적 4줄). 2번 차 운전자는 충돌 직후 끝까지 제동했고 ABS가 작동해 흔적이 거의 남지 않았다' + (L >= 2 ? '. 다만 왼쪽 앞바퀴는 충돌로 휠이 휘어 잠겼다(흔적 1줄).' : '.') + ' 두 차 모두 충돌 뒤 노면 마찰을 다 쓰며 감속한 것으로 본다.',
        '노면 마찰 시험: 사고 노면에서 시험용 타이어 썰매로 3회 끌었다.',
        '1번 차의 에어백이 전개되었고 사고기록장치를 추출했다.'],
      tasks: ['scene: 충돌 지점에서 두 차의 최종 정지 위치(차체 중심)까지 거리·각도와, 앞·뒤 범퍼 중앙으로 정지 방향(요각)을 잰다', 'sled: 노면 마찰계수를 구한다', 'edr: 1번 차 충돌 시점 속도와 Δv를 읽는다', 'sim: 실무 모드로 충돌 속도·반발계수·충격량비를 맞춘다'],
      features: F,
      sled: [sled(r, '노면 마찰 시험(시험용 타이어 썰매, 무게 기준)', 50, muRoad, 3)],
      video: null, edr: edr, questions: Q,
      pro: { p: p, out: { rest: [[q1.x, q1.y, q1.h], [q2.x, q2.y, q2.h]] }, imp: R.imp }
    };
    // 3단계 찌그러짐 자료 — 기존 참값·측정값이 바뀌지 않도록 모든 난수 사용 뒤에 만든다
    var wd1 = 1.50, wd2 = 1.70, b01 = 2.2 + 1.1 * r(), b11 = ver >= 2 ? 22 + 13 * r() : 26 + 8 * r(), b02 = 2.2 + 1.1 * r(), b12 = 16 + 6 * r();
    var S1 = { A: Math.round(m1 * b01 * b11 / wd1 / 100) * 100, B: Math.round(m1 * b11 * b11 / wd1 / 1000) * 1000, w: wd1 }, S2 = { A: Math.round(m2 * b02 * b12 / wd2 / 100) * 100, B: Math.round(m2 * b12 * b12 / wd2 / 1000) * 1000, w: wd2 };
    var Es = crushSplit(R.imp.Eloss, S1, S2), C1 = crushMake(r, Es[0], S1.A, S1.B, wd1), C2 = crushMake(r, Es[1], S2.A, S2.B, wd2);
    var cm = function (C) { return C.map(function (x) { return Math.round(x * 100); }).join(' · '); };
    out.brief.splice(5, 0, '찌그러짐 측정(손상 폭을 다섯 등분한 여섯 점, cm): 1번 차 앞면 손상 폭 ' + wd1.toFixed(2) + ' m — C1–C6 ' + cm(C1) + ' / 2번 차 왼쪽 옆면 손상 폭 ' + wd2.toFixed(2) + ' m — C1–C6 ' + cm(C2) + '. 강성계수(같은 차종의 공개 충돌 시험 자료에서 구한 값으로 본다): 1번 차 앞면 A ' + S1.A + ' N/m · B ' + S1.B + ' N/m², 2번 차 옆면 A ' + S2.A + ' N/m · B ' + S2.B + ' N/m².');
    out.pro.crush = [{ A: S1.A, B: S1.B, w: wd1, C: C1, E: crushE(S1.A, S1.B, wd1, C1) }, { A: S2.A, B: S2.B, w: wd2, C: C2, E: crushE(S2.A, S2.B, wd2, C2) }];
    out.tasks.splice(3, 0, 'sim: 찌그러짐 측정값과 강성계수로 흡수 에너지를 구해, 시험 값의 충돌 손실 에너지와 EDR Δv에 견준다(실무 모드 결과표 아래)');
    return out;
  }
  var GEN = { SKID: genSKID, YAW: genYAW, CROSS: genCROSS, PED: genPED, FALL: genFALL, XCROSS: genXCROSS };
  /* 사건 번호 끝의 -V2: 판 표시. 판이 없는 옛 번호는 옛 범위로 같은 사건을 다시 만든다(XCROSS 앞면 b1: 옛 26–34 /s, V2 22–35 /s — NHTSA NCAP 5건 실측 22.9–34.7). */
  function parse(code) { var m = /^(SKID|YAW|CROSS|PED|FALL|XCROSS)-([123])-(\d{1,7})(?:-V([2-9]))?$/.exec(String(code || '').trim().toUpperCase()); return m ? { type: m[1], level: +m[2], seed: +m[3], ver: m[4] ? +m[4] : 1 } : null; }
  function make(code) {
    var p = parse(code); if (!p) return null;
    var c = GEN[p.type](rng(p.seed * 7919 + p.level * 31), p.level, p.ver);
    c.code = p.type + '-' + p.level + '-' + p.seed + (p.ver > 1 ? '-V' + p.ver : ''); c.ver = p.ver; c.type = p.type; c.level = p.level; c.typeName = TYPES[p.type]; c.levelName = LEVELS[p.level];
    return c;
  }
  function randomCode(type, level) {
    var ks = Object.keys(TYPES); type = type && TYPES[type] ? type : ks[Math.floor(Math.random() * ks.length)];
    level = level || (1 + Math.floor(Math.random() * 3));
    return type + '-' + level + '-' + (1000 + Math.floor(Math.random() * 899000)) + (type === 'XCROSS' ? '-V2' : '');
  }
  var store = {
    get: function (k) { try { return W.localStorage.getItem('cir-lab-' + k); } catch (e) { return null; } },
    set: function (k, v) { try { W.localStorage.setItem('cir-lab-' + k, v); } catch (e) { } }
  };
  function current() {
    var h = /[#&]c=([A-Z0-9-]+)/i.exec(W.location.hash || '');
    var code = h ? h[1] : store.get('case');
    var c = code ? make(code) : null;
    if (c) store.set('case', c.code);
    return c;
  }
  function grade(q, a) {
    if (q.kind === 'choice') return { ok: a === q.truth, msg: a === q.truth ? '맞음' : '참값과 다름' };
    var lo = +a.lo, hi = +a.hi;
    if (!(isFinite(lo) && isFinite(hi)) || hi < lo) return { ok: false, msg: '범위를 "최솟값–최댓값"으로 넣는다' };
    var inR = lo <= q.truth * 1.02 && hi >= q.truth * 0.98, w = (hi - lo) / q.truth;
    return { ok: inR && w <= q.tol, msg: (inR ? '참값을 포함' : '참값을 포함하지 않음') + ' · 범위 폭 ' + Math.round(w * 100) + '%' + (inR && w > q.tol ? '(너무 넓음, 기준 ' + Math.round(q.tol * 100) + '% 이하)' : '') };
  }
  function theme() { var s = getComputedStyle(document.body); return { ink: s.getPropertyValue('--mom-ink').trim() || '#1d1a21', mut: s.getPropertyValue('--mom-mut').trim() || '#5f5868', rule: s.getPropertyValue('--mom-rule').trim() || '#e4e0e8', pan: s.getPropertyValue('--mom-pan').trim() || '#f6f4f8', paper: s.getPropertyValue('--mom-paper').trim() || '#fff', acc: s.getPropertyValue('--mom-acc').trim() || '#2d5f8f' }; }
  function caseBar(el, c, tool) {
    if (!el) return;
    el.innerHTML = c ? '<span class="lab-case-code">' + c.code + '</span><span class="lab-badge">교육용 가상 값</span><span>' + c.typeName + ' · ' + c.levelName + ' — ' + c.title + '</span><a href="case.html#c=' + c.code + '">사건 기록으로</a>'
      : '<span>불러온 사건이 없다.</span><a href="case.html">사건 생성기에서 사건을 고른다</a>';
  }
  W.CIRLab = { xFit: xFit, xMonteOne: xMonteOne, MC_SD: MC_SD, crushE: crushE, impact2D: impact2D, postRun: postRun, xRun: xRun, xGeom: xGeom, impulse: impulse, G: G, kmh: kmh, ms: ms, r2: r2, TYPES: TYPES, LEVELS: LEVELS, make: make, parse: parse, randomCode: randomCode, current: current, store: store, grade: grade, theme: theme, caseBar: caseBar };
})(window);
