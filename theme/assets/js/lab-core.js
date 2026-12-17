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
    FALL: '도로 밖 추락'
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
  var GEN = { SKID: genSKID, YAW: genYAW, CROSS: genCROSS, PED: genPED, FALL: genFALL };
  function parse(code) { var m = /^(SKID|YAW|CROSS|PED|FALL)-([123])-(\d{1,7})$/.exec(String(code || '').trim().toUpperCase()); return m ? { type: m[1], level: +m[2], seed: +m[3] } : null; }
  function make(code) {
    var p = parse(code); if (!p) return null;
    var c = GEN[p.type](rng(p.seed * 7919 + p.level * 31), p.level);
    c.code = p.type + '-' + p.level + '-' + p.seed; c.type = p.type; c.level = p.level; c.typeName = TYPES[p.type]; c.levelName = LEVELS[p.level];
    return c;
  }
  function randomCode(type, level) {
    var ks = Object.keys(TYPES); type = type && TYPES[type] ? type : ks[Math.floor(Math.random() * ks.length)];
    level = level || (1 + Math.floor(Math.random() * 3));
    return type + '-' + level + '-' + (1000 + Math.floor(Math.random() * 899000));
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
  W.CIRLab = { impulse: impulse, G: G, kmh: kmh, ms: ms, r2: r2, TYPES: TYPES, LEVELS: LEVELS, make: make, parse: parse, randomCode: randomCode, current: current, store: store, grade: grade, theme: theme, caseBar: caseBar };
})(window);
