#!/usr/bin/env python3
"""Part Ⅷ(교통사고 조사) 그림 생성 — source/img/fig4x_*.svg

담당이 본문 내용을 바탕으로 직접 그린 설명도다. 다른 교재·매뉴얼의 그림을 옮기지 않는다.
양식은 기존 그림(fig12_triangulation.svg 등)과 같다: 흰 바탕, 같은 글꼴과 색.
  python3 scripts/figs_traffic.py
"""
import math, os
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'source', 'img')
INK, BLUE, ORANGE, GRAY, GRID, RED, GREEN = '#1d1a21', '#2d5f8f', '#a4552b', '#5f5868', '#eeeaf1', '#b23a3a', '#3f7a4a'
FONT = "Pretendard, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"


def svg(name, w, h, label, body):
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{label}">'
         f'<rect width="{w}" height="{h}" fill="#fff"/><g font-family="{FONT}" fill="{INK}">'
         f'<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
         f'<path d="M0,0 L10,5 L0,10 z" fill="{GRAY}"/></marker>'
         f'<marker id="arb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
         f'<path d="M0,0 L10,5 L0,10 z" fill="{BLUE}"/></marker>'
         f'<marker id="aro" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
         f'<path d="M0,0 L10,5 L0,10 z" fill="{ORANGE}"/></marker></defs>'
         + ''.join(body) + '</g></svg>')
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(s)


def t(x, y, s, size=13, anchor='middle', color=INK, weight=400):
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{color}" font-weight="{weight}">{s}</text>'


def ln(x1, y1, x2, y2, color=INK, w=1.5, dash=None, marker=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    m = f' marker-end="url(#{marker})"' if marker else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{w}"{d}{m}/>'


def rect(x, y, w, h, fill='none', stroke=INK, sw=1.5, rx=0, extra=''):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{extra}/>'


def circ(x, y, r, fill=ORANGE, stroke='none'):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{fill}" stroke="{stroke}"/>'


def car(x, y, w=44, h=80, angle=0, fill='#dde6ef', stroke=BLUE, dash=None, label=''):
    """위에서 본 차량(앞이 위). x,y는 중심."""
    d = f' stroke-dasharray="{dash}"' if dash else ''
    g = [f'<g transform="translate({x:.1f},{y:.1f}) rotate({angle})">',
         f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="1.8"{d}/>',
         f'<rect x="{-w/2+6}" y="{-h/2+12}" width="{w-12}" height="14" rx="3" fill="#fff" stroke="{stroke}" stroke-width="1"{d}/>']
    for sx in (-1, 1):
        for sy in (-1, 1):
            g.append(f'<rect x="{sx*w/2-3:.1f}" y="{sy*h/3-7:.1f}" width="6" height="14" fill="{INK}"/>')
    g.append('</g>')
    if label:
        g.append(t(x, y + 6, label, 14, color=stroke, weight=700))
    return ''.join(g)


# 41-1 타이어 흔적의 종류 -------------------------------------------------------
def fig41_tire_marks():
    b = []
    cols = [(80, '스키드마크', '바퀴가 잠긴 채 미끄러짐\n직선, 진하고 고름'),
            (220, '요마크', '바퀴가 돌며 옆으로 미끄러짐\n곡선, 비스듬한 줄무늬'),
            (360, 'ABS 흔적', '잠김 방지 제동\n흐리고 끊김'),
            (500, '타이어 자국', '구르는 바퀴가 무른 면에\n남긴 홈 무늬')]
    for x, name, desc in cols:
        b.append(t(x, 34, name, 15, weight=700))
        for i, line in enumerate(desc.split('\n')):
            b.append(t(x, 372 + i * 18, line, 12, color=GRAY))
    # 스키드
    b.append(rect(66, 60, 10, 280, fill='#2a272d', stroke='none'))
    b.append(rect(86, 60, 10, 280, fill='#2a272d', stroke='none'))
    b.append(ln(40, 330, 40, 70, GRAY, 1.2, marker='ar'))
    b.append(t(30, 200, '진행', 11, 'end', GRAY))
    # 요마크: 곡선 + 비스듬 줄무늬
    path = []
    for k in range(0, 29):
        yy = 340 - k * 10
        xx = 200 + 0.012 * (340 - yy) ** 1.55 / 2.2
        path.append((xx, yy))
    b.append('<path d="M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in path) + f'" fill="none" stroke="#2a272d" stroke-width="12" stroke-opacity="0.85"/>')
    for x, y in path[::2]:
        b.append(ln(x - 6, y + 4, x + 6, y - 4, '#fff', 1.2))
    # ABS
    for k in range(9):
        y0 = 70 + k * 31
        b.append(rect(355, y0, 9, 20, fill='#2a272d', stroke='none', extra=' opacity="0.35"'))
    # 타이어 자국
    b.append(rect(475, 60, 50, 280, fill='#efe6dc', stroke='none', rx=4))
    for k in range(14):
        y0 = 70 + k * 19
        b.append(f'<path d="M482,{y0} l12,8 l12,-8 l12,8 l6,-4" fill="none" stroke="#7b5a3c" stroke-width="2.4"/>')
    b.append(t(300, 420, '담당 작성 설명도 — 실제 흔적은 노면·타이어·속도에 따라 모양이 다르다', 11, color=GRAY))
    svg('fig41_tire_marks.svg', 600, 432, '타이어 흔적의 네 가지 종류: 스키드마크, 요마크, ABS 흔적, 타이어 자국', b)


# 41-2 2점·3점 방식 -------------------------------------------------------------
def fig41_two_three_point():
    b = []
    # 도로
    b.append(rect(40, 90, 520, 200, fill='#f4f2f6', stroke='none'))
    b.append(ln(40, 90, 560, 90, INK, 2))
    b.append(ln(40, 290, 560, 290, INK, 2))
    b.append(ln(40, 190, 560, 190, '#c9a400', 2, dash='14 10'))
    # 기점
    A, B, C = (90, 70), (330, 70), (470, 305)
    for (x, y), nm in ((A, '기점 ① 전신주'), (B, '기점 ② 소화전'), (C, '기점 ③ 표지판')):
        b.append(circ(x, y, 7))
        b.append(t(x, y - 12, nm, 13, weight=700) if y < 100 else t(x + 12, y + 5, nm, 13, 'start', weight=700))
    P = (250, 230)
    b.append(circ(*P, 8, fill=BLUE))
    b.append(t(P[0] + 12, P[1] + 5, '사고 지점(충돌 지점)', 13, 'start', BLUE, 700))
    for (x, y), lab in ((A, '①에서 9.4 m'), (B, '②에서 7.1 m'), (C, '③에서 13.0 m')):
        b.append(ln(x, y, P[0], P[1], BLUE, 1.6, dash='6 4' if (x, y) == C else None))
        mx, my = (x + P[0]) / 2, (y + P[1]) / 2
        b.append(t(mx + (12 if x > P[0] else -12), my, lab, 12, 'start' if x > P[0] else 'end', BLUE, 600))
    b.append(t(300, 352, '2점 방식: 기점 ①·② 두 곳에서 거리를 잰다. 3점 방식: 기점 ③을 더해 세 곳에서 잰다(점선).', 12, color=GRAY))
    b.append(t(300, 374, '기점은 옮겨지지 않는 고정물로 정한다. 숫자는 예시다.', 12, color=GRAY))
    svg('fig41_two_three_point.svg', 600, 395, '사고 지점 확정의 2점 방식과 3점 방식', b)


# 41-3 국내 현장도면 표시 규칙 ---------------------------------------------------
def fig41_diagram_rules():
    b = []
    # 교차로
    b.append(rect(220, 40, 160, 440, fill='#f4f2f6', stroke='none'))
    b.append(rect(40, 190, 520, 140, fill='#f4f2f6', stroke='none'))
    for x in (220, 380):
        b.append(ln(x, 40, x, 190, INK, 2)); b.append(ln(x, 330, x, 480, INK, 2))
    for y in (190, 330):
        b.append(ln(40, y, 220, y, INK, 2)); b.append(ln(380, y, 560, y, INK, 2))
    # 가해차량: 아래에서 위로 진행
    b.append(car(270, 430, label='A', dash='5 4', fill='#fff'))
    b.append(ln(270, 385, 270, 270, BLUE, 2, dash='7 5', marker='arb'))
    b.append(car(285, 225, angle=12, label='A'))
    # 피해차량: 왼쪽에서 오른쪽
    b.append(car(90, 290, angle=90, label='B', dash='5 4', fill='#fff', stroke=ORANGE))
    b.append(ln(135, 290, 235, 285, ORANGE, 2, dash='7 5', marker='aro'))
    b.append(car(330, 300, angle=70, label='B', stroke=ORANGE, fill='#f6e7dc'))
    # 충돌 지점
    b.append(f'<path d="M296,276 l10,-10 M296,266 l10,10" stroke="{RED}" stroke-width="3"/>')
    b.append(t(312, 262, 'X 충돌 지점(도면 가운데)', 12, 'start', RED, 700))
    # 지점 부호
    for (x, y, s, c) in ((262, 380, '1', BLUE), (262, 330, '2', BLUE), (262, 280, '3', BLUE), (150, 278, '가', ORANGE), (200, 276, '나', ORANGE)):
        b.append(circ(x - 14, y, 9, fill='#fff', stroke=c)); b.append(t(x - 14, y + 4, s, 11, color=c, weight=700))
    # 방위·축척
    b.append(ln(520, 120, 520, 60, INK, 2, marker='ar')); b.append(t(520, 52, 'N', 14, weight=700))
    b.append(ln(440, 455, 540, 455, INK, 3)); b.append(ln(440, 449, 440, 461, INK, 2)); b.append(ln(540, 449, 540, 461, INK, 2))
    b.append(t(490, 475, '축척 1/400 (예: 10 m)', 12))
    # 범례
    lg = [(f'<line x1="40" y1="510" x2="80" y2="510" stroke="{BLUE}" stroke-width="2" stroke-dasharray="7 5"/>', '이동 경로 — 점선'),
          (rect(40, 528, 40, 16, fill='#dde6ef', stroke=BLUE), '정지 위치 — 실선'),
          (circ(60, 566, 9, fill='#fff', stroke=BLUE), '가해자 진로 지점 1·2·3'),
          (circ(330, 510, 9, fill='#fff', stroke=ORANGE), '피해자 진로 지점 가·나·다')]
    for i, (sym, txt) in enumerate(lg):
        x = 40 if i < 3 else 330
        y = 510 + (i if i < 3 else 0) * 28
        b.append(sym); b.append(t(x + 52, y + 5, txt, 12, 'start'))
    b.append(t(300, 18, '가해차량 진행 방향이 위로 가게, 사고 지점을 가운데에, 축척과 방위를 반드시 표시', 12, color=GRAY))
    svg('fig41_diagram_rules.svg', 600, 590, '국내 교통사고 현장도면의 표시 규칙: 사고 지점 가운데, 가해차량 진행 방향 위로, 이동은 점선, 정지 위치는 실선, 지점 부호, 축척과 방위', b)


# 42 찌그러짐 6점 측정 ----------------------------------------------------------
def fig42_crush():
    b = []
    x0, x1, yb = 120, 480, 140   # 손상 전 앞면(기준선)
    b.append(t(300, 30, '위에서 본 차량 앞부분 — 손상 전 면(기준선)에서 손상 면까지 깊이를 6점에서 잰다', 13, color=GRAY))
    # 차체(손상 전 윤곽, 점선)
    b.append(ln(80, yb, 520, yb, INK, 2.5))
    b.append(t(530, yb + 5, '기준선', 13, 'start', weight=700))
    depths = [10, 38, 70, 82, 55, 20]
    xs = [x0 + i * (x1 - x0) / 5 for i in range(6)]
    pts = [(x, yb + d) for x, d in zip(xs, depths)]
    b.append('<path d="M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + f' L{x1},420 L{x0},420 Z" fill="#dde6ef" stroke="{BLUE}" stroke-width="2"/>')
    for i, ((x, y), d) in enumerate(zip(pts, depths), 1):
        b.append(ln(x, yb, x, y, ORANGE, 2, marker='aro'))
        b.append(t(x, yb - 22, f'C{i}', 14, color=ORANGE, weight=700))
    # Field-L
    b.append(ln(x0, 450, x1, 450, INK, 1.4, marker='ar')); b.append(ln(x1, 450, x0, 450, INK, 1.4, marker='ar'))
    b.append(t(300, 470, '손상 길이(Field-L): C1–C6 사이를 다섯 칸으로 똑같이 나눈다', 13))
    # 직접·유발 손상
    b.append(rect(x0 + 70, 225, 200, 26, fill='#f6e7dc', stroke=ORANGE, sw=1))
    b.append(t(x0 + 170, 243, '직접 손상(상대와 닿은 부분)', 12, color=ORANGE, weight=600))
    b.append(t(300, 300, '나머지 손상 = 유발 손상(충격이 전해져 생김)', 12, color=BLUE))
    b.append(t(300, 500, '앞면 충돌: C1 = 왼쪽 앞 범퍼 모서리, C6 = 오른쪽 앞 범퍼 모서리. 같은 높이에서 두 사람이 따로 잰다.', 12, color=GRAY))
    svg('fig42_crush.svg', 600, 515, '찌그러짐 6점 측정: 기준선, C1부터 C6, 손상 길이, 직접 손상과 유발 손상', b)


# 43 영상 고정점 통과 시간 --------------------------------------------------------
def fig43_video_points():
    b = []
    # 카메라 시점(원근) 도로
    b.append(f'<path d="M60,380 L250,120 L350,120 L540,380 Z" fill="#f4f2f6" stroke="{INK}" stroke-width="1.6"/>')
    b.append(f'<path d="M300,380 L300,120" stroke="#c9a400" stroke-width="2" stroke-dasharray="12 10"/>')
    # 고정점 두 곳
    for y, nm in ((320, '고정점 1 — 정지선'), (190, '고정점 2 — 횡단보도 끝')):
        k = (y - 120) / 260
        xl, xr = 250 - 190 * k, 350 + 190 * k
        b.append(ln(xl, y, xr, y, INK, 3))
        b.append(t(xl + 14, y - 8, nm, 13, 'start', weight=700) if y > 250 else t(xr + 10, y + 5, nm, 13, 'start', weight=700))
    # 차량 위치 두 프레임
    b.append(rect(320, 300, 50, 34, fill='#dde6ef', stroke=BLUE, rx=6))
    b.append(t(345, 356, '프레임 n', 12, color=BLUE, weight=600))
    b.append(rect(318, 176, 34, 24, fill='#dde6ef', stroke=BLUE, rx=5))
    b.append(t(312, 193, '프레임 n+27', 12, 'end', BLUE, 600))
    b.append(ln(345, 296, 336, 204, BLUE, 1.6, marker='arb'))
    # 식
    b.append(rect(40, 405, 520, 80, fill='#fbfaf6', stroke=GRAY, sw=1, rx=6))
    b.append(t(300, 430, '현장에서 잰 고정점 사이 거리 d = 12.0 m', 13))
    b.append(t(300, 452, '시간 t = 27프레임 × 실제 프레임 간격(1/30초) = 0.90초 → v = d ÷ t ≈ 48 km/h', 13))
    b.append(t(300, 474, '프레임을 앞뒤로 1장씩 틀릴 수 있으므로 결과는 범위(약 46–50 km/h)로 적는다', 13, color=ORANGE, weight=600))
    b.append(t(300, 40, '차량의 같은 부위(예: 앞바퀴 중심)가 두 고정점을 지나는 프레임을 찾는다(5장 예제, 숫자는 담당 작성)', 12, color=GRAY))
    svg('fig43_video_points.svg', 600, 500, '영상의 고정점 두 곳을 지나는 시간으로 평균 속도를 구하는 방법', b)


# 44-1 현과 중앙 종거 ---------------------------------------------------------
def fig44_chord_ordinate():
    b = []
    cx, cy, R = 300, 560, 420
    a0, a1 = math.radians(235), math.radians(305)
    pts = [(cx + R * math.cos(a), cy + R * math.sin(a)) for a in [a0 + (a1 - a0) * i / 40 for i in range(41)]]
    b.append('<path d="M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + '" fill="none" stroke="#2a272d" stroke-width="10" stroke-opacity="0.85"/>')
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    b.append(circ(x1, y1, 6)); b.append(circ(x2, y2, 6))
    b.append(ln(x1, y1, x2, y2, BLUE, 2))
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    top = (cx, cy - R)
    b.append(ln(mx, my, top[0], top[1] + 3, ORANGE, 2.2, marker='aro'))
    b.append(t(mx, my + 24, '현 C(흔적 위 두 점을 잇는 직선)', 13, color=BLUE, weight=700))
    b.append(t(top[0] + 12, (my + top[1]) / 2 + 5, '중앙 종거 M', 13, 'start', ORANGE, 700))
    b.append(t(300, 40, '곡선 흔적(요마크) 위 두 점을 잡아 현 C를 재고, 현의 가운데에서 흔적까지 수직 거리 M을 잰다', 12, color=GRAY))
    b.append(rect(80, 300, 440, 70, fill='#fbfaf6', stroke=GRAY, sw=1, rx=6))
    b.append(t(300, 326, '반지름 R = C² ÷ (8M) + M ÷ 2', 15, weight=700))
    b.append(t(300, 352, '예: C = 30.0 m, M = 1.50 m → R = 75.75 m (10장 예제 3)', 13))
    svg('fig44_chord_ordinate.svg', 600, 390, '곡선 흔적의 반지름을 현과 중앙 종거로 구하는 방법', b)


# 44-2 운동량 벡터 ------------------------------------------------------------
def fig44_momentum():
    b = []
    O = (250, 300)
    b.append(ln(O[0], 520, O[0], O[1] + 10, BLUE, 3, marker='arb'))
    b.append(t(O[0] - 10, 470, 'A차 1,500 kg', 13, 'end', BLUE, 700)); b.append(t(O[0] - 10, 490, '북쪽으로 vA', 13, 'end', BLUE))
    b.append(ln(40, O[1], O[0] - 10, O[1], ORANGE, 3, marker='aro'))
    b.append(t(60, O[1] - 12, 'B차 1,200 kg 동쪽으로 vB', 13, 'start', ORANGE, 700))
    ang = math.radians(40)
    L = 200
    E = (O[0] + L * math.sin(ang), O[1] - L * math.cos(ang))
    b.append(ln(O[0], O[1], E[0], E[1], INK, 3, marker='ar'))
    b.append(t(E[0] + 8, E[1], '충돌 뒤 함께 8.0 m/s', 13, 'start', weight=700))
    b.append(ln(O[0], O[1], O[0], O[1] - 230, GRAY, 1, dash='4 4'))
    b.append(f'<path d="M{O[0]},{O[1]-60} A60,60 0 0 1 {O[0]+60*math.sin(ang):.1f},{O[1]-60*math.cos(ang):.1f}" fill="none" stroke="{GRAY}" stroke-width="1.4"/>')
    b.append(t(O[0] + 22, O[1] - 70, '40°', 13, color=GRAY))
    b.append(ln(E[0], E[1], O[0], E[1], BLUE, 1.2, dash='5 4'))
    b.append(ln(E[0], E[1], E[0], O[1], ORANGE, 1.2, dash='5 4'))
    b.append(rect(330, 380, 250, 100, fill='#fbfaf6', stroke=GRAY, sw=1, rx=6))
    b.append(t(455, 405, '북쪽: 1,500·vA = 2,700 × 8.0 × cos40°', 12))
    b.append(t(455, 425, '→ vA ≈ 39.7 km/h', 12, color=BLUE, weight=700))
    b.append(t(455, 448, '동쪽: 1,200·vB = 2,700 × 8.0 × sin40°', 12))
    b.append(t(455, 468, '→ vB ≈ 41.7 km/h', 12, color=ORANGE, weight=700))
    b.append(t(300, 30, '직각 교차 충돌의 운동량 보존(10장 예제 4, 숫자는 담당 작성)', 12, color=GRAY))
    svg('fig44_momentum.svg', 600, 540, '직각 교차 충돌에서 운동량 보존으로 충돌 전 속도를 구하는 벡터도', b)


# 44-3 시간–거리 ----------------------------------------------------------------
def fig44_time_distance():
    b = []
    x0, sc = 110, 6.4     # 1 m = 6.4 px
    y = 110
    b.append(t(300, 30, '50 km/h(13.9 m/s) 차량의 정지 거리 — 반응 시간 가정에 따라 크게 달라진다(10장 예제 6)', 12, color=GRAY))
    rows = [('반응 0.5초', 6.9), ('반응 1.5초', 20.8), ('반응 3.5초', 48.6)]
    for i, (lab, rd) in enumerate(rows):
        yy = y + i * 70
        b.append(t(x0 - 8, yy + 20, lab, 13, 'end', weight=700))
        b.append(rect(x0, yy, rd * sc, 28, fill='#dde6ef', stroke=BLUE, sw=1))
        b.append(rect(x0 + rd * sc, yy, 14.0 * sc, 28, fill='#f6e7dc', stroke=ORANGE, sw=1))
        b.append(t(x0 + rd * sc / 2, yy + 19, f'{rd:.1f} m', 11, color=BLUE, weight=600))
        b.append(t(x0 + rd * sc + 7 * sc, yy + 19, '14.0 m', 11, color=ORANGE, weight=600))
        b.append(t(x0 + (rd + 14.0) * sc + 6, yy + 19, f'= {rd + 14.0:.1f} m', 12, 'start', weight=700))
    for m in range(0, 70, 10):
        b.append(ln(x0 + m * sc, y + 215, x0 + m * sc, y + 223, INK, 1)); b.append(t(x0 + m * sc, y + 240, f'{m}', 11))
    b.append(ln(x0, y + 215, x0 + 66 * sc, y + 215, INK, 1)); b.append(t(x0 + 66 * sc, y + 240, 'm', 11))
    b.append(rect(x0, 380, 24, 14, fill='#dde6ef', stroke=BLUE, sw=1)); b.append(t(x0 + 32, 392, '반응 거리(그동안 속도 그대로)', 12, 'start'))
    b.append(rect(x0 + 250, 380, 24, 14, fill='#f6e7dc', stroke=ORANGE, sw=1)); b.append(t(x0 + 282, 392, '제동 거리(μ = 0.70)', 12, 'start'))
    b.append(t(300, 425, '반응 시간 범위 0.5–3.5초는 영국 왕립학회 안내서 인용값. 1.5초 줄은 비교용 가정이다.', 12, color=GRAY))
    svg('fig44_time_distance.svg', 600, 440, '반응 시간 가정에 따른 정지 거리의 차이: 반응 거리와 제동 거리', b)


# 40 단계 대응 ---------------------------------------------------------------
def fig40_levels():
    b = []
    steps = [('기초', '1 총론 · 2 현장 조사·측정 · 3 유형별 사고 현장', 'IPTM 현장 조사(80시간) · Northwestern Crash 1', '#e6eef6', BLUE),
             ('중급', '4–9 차량·EDR·영상·신호·도주·고의 사고·도구 실습', 'IPTM 고급 조사·EDR Ⅰ · Northwestern Crash 2·Vehicle Dynamics', '#efe9f3', '#6b3f7d'),
             ('고급', '10–14 재구성·인적 요인·재현실험 · 15–16 법정·교육', 'IPTM 재구성(80시간)·EDR Ⅱ · Northwestern TCR 1·2 · ACTAR 시험', '#f6e7dc', ORANGE)]
    for i, (lv, ch, ov, fill, c) in enumerate(steps):
        x, y = 40 + i * 30, 330 - i * 120
        b.append(rect(x, y, 520 - i * 30, 100, fill=fill, stroke=c, sw=1.6, rx=8))
        b.append(t(x + 16, y + 30, lv, 18, 'start', c, 700))
        b.append(t(x + 80, y + 30, ch, 14, 'start', weight=700))
        b.append(t(x + 80, y + 58, ov, 12, 'start', GRAY))
    b.append(ln(30, 430, 30, 90, GRAY, 1.6, marker='ar'))
    b.append(t(300, 470, '이 책의 단계와 해외 과정의 대응(1장 4절 표의 그림)', 12, color=GRAY))
    svg('fig40_levels.svg', 600, 485, '교통사고 조사의 기초·중급·고급 단계와 해외 교육과정 대응', b)


if __name__ == '__main__':
    for f in (fig40_levels, fig41_tire_marks, fig41_two_three_point, fig41_diagram_rules, fig42_crush,
              fig43_video_points, fig44_chord_ordinate, fig44_momentum, fig44_time_distance):
        f()
    print('figs_traffic: 9개 그림 →', OUT)
