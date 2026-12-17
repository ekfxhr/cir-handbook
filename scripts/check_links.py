#!/usr/bin/env python3
"""dist/ 안 HTML 의 내부 링크·그림·스크립트 경로와 #앵커를 검사한다. 깨진 것이 있으면 종료 코드 1."""
import os, sys, re
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'dist')
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.refs = []; s.ids = set()
    def handle_starttag(s, tag, a):
        a = dict(a)
        if 'id' in a: s.ids.add(a['id'])
        if tag == 'a' and a.get('name'): s.ids.add(a['name'])
        for k in ('href', 'src'):
            v = a.get(k)
            if v and tag in ('a', 'img', 'script', 'link', 'source'):
                s.refs.append((tag, v))
pages = {}
for dp, _, fs in os.walk(root):
    for f in fs:
        if f.endswith('.html') and f != '404.html':
            p = os.path.join(dp, f); x = P(); x.feed(open(p, encoding='utf-8').read()); pages[p] = x
bad = []
for p, x in pages.items():
    for tag, v in x.refs:
        u = urlsplit(v)
        if u.scheme or v.startswith(('//', 'mailto:', 'tel:', 'data:', 'javascript:')): continue
        if not u.path:
            if u.fragment and unquote(u.fragment) not in x.ids and '=' not in u.fragment and u.fragment not in ('__search',):
                bad.append((p, v, '앵커 없음'))
            continue
        t = os.path.normpath(os.path.join(os.path.dirname(p), unquote(u.path)))
        if os.path.isdir(t): t = os.path.join(t, 'index.html')
        if not os.path.exists(t):
            bad.append((p, v, '파일 없음')); continue
        if u.fragment and t.endswith('.html') and '=' not in u.fragment:
            if t in pages and unquote(u.fragment) not in pages[t].ids:
                bad.append((p, v, '앵커 없음'))
n = sum(len(x.refs) for x in pages.values())
for p, v, why in bad[:60]:
    print(f'깨짐: {os.path.relpath(p, root)} → {v} ({why})')
print(f'links: HTML {len(pages)}쪽, 참조 {n}개, 깨짐 {len(bad)}개')
sys.exit(1 if bad else 0)
