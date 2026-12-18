"""옛 장 주소를 새 주소로 자동 연결하는 작은 HTML을 dist/에 쓴다(2026-12-18 차례 13장→15장→16장 재편).

옛 주소는 이미 게시·인용되었으므로 지우지 않는다. 장 번호를 또 바꾸면 여기에 줄을 더한다.
"""
import os, sys, html

REDIRECTS = {
    # 2026-12-18 13장→15장 재편 때 옮긴 주소(이어서 16장 재편으로 새 주소 갱신)
    'book/07-speed-momentum.html': 'book/10-speed-momentum.html',
    'book/11-reconstruction-experiments.html': 'book/14-reconstruction-experiments.html',
    # 2026-12-18 15장→16장 재편(8장 고의·위장 사고 판별 조사 신설)
    'book/09-speed-momentum.html': 'book/10-speed-momentum.html',
    'book/13-reconstruction-experiments.html': 'book/14-reconstruction-experiments.html',
}

PAGE = '''<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<title>이 장은 옮겨졌습니다</title>
<link rel="canonical" href="{to}">
<meta http-equiv="refresh" content="0; url={to}">
<meta name="robots" content="noindex">
</head><body>
<p>장 번호가 바뀌어 이 쪽은 <a href="{to}">새 주소</a>로 옮겨졌습니다.</p>
</body></html>
'''


def main(dist):
    for old, new in REDIRECTS.items():
        path = os.path.join(dist, old)
        if os.path.exists(path):
            sys.exit(f'redirects: {old} 이(가) 이미 있음 — 실제 쪽과 겹치면 안 됨')
        to = os.path.relpath(new, os.path.dirname(old))
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(PAGE.format(to=html.escape(to)))
    print(f'redirects: {len(REDIRECTS)}개')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'dist')
