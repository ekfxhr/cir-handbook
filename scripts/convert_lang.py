#!/usr/bin/env python3
"""언어판 변환: {lang}/drafts/*.md → docs_{lang}/ → mkdocs.{lang}.yml (dist/{lang}/ 로 빌드).

  python3 scripts/convert_lang.py en
- 스위치(mkdocs.base.yml extra.langs_on)에 그 언어가 없으면 아무것도 하지 않고 1을 돌려준다.
- 장 파일 이름·slug는 한국어판과 같다(시리즈 주소·연결 규격 v1). 주소: /cir-handbook/{lang}/book/{slug}.html
- 머리말 status 가 '검토 중' 또는 '완료'인 파일만 쪽을 만든다. '번역 전'·'영어 원문 기반 작성 중'은 빼서
  번역 전 빈 쪽이 공개되지 않게 한다.
"""
import os, re, sys, glob, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from langs import langs_on, SITE, NAMES
from mdutil import normalize, fix_images

PUBLISH = {'검토 중', '완료', 'review', 'done'}
TITLES = {'en': 'MoM · Crash/Collision Investigation and Reconstruction Handbook', 'es': 'MoM · Crash/Collision Investigation and Reconstruction Handbook'}  # es 서명은 스페인어판 때 확정(시리즈 서명 표)

def read(p): return open(p, encoding='utf-8').read()
def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)

def front(t):
    if t.startswith('---\n'):
        i = t.find('\n---\n', 4)
        if i > 0:
            meta = dict(re.findall(r'^(\w+):\s*(.*)$', t[4:i], re.M))
            return meta, t[i + 5:].lstrip('\n')
    return {}, t

def main(lang):
    if lang not in langs_on():
        print(f'convert_lang: {lang} 스위치 꺼짐 — 빌드하지 않음')
        return 1
    toc = json.load(open(os.path.join(SITE, 'source', 'data', 'toc.json'), encoding='utf-8'))
    slug = {f['code']: f['slug'] for f in toc['front']}
    slug.update({f"{c['n']:02d}": c['slug'] for p in toc['parts'] for c in p['chapters']})
    slug.update({a['code']: a['slug'] for a in toc['appendix']})
    docs = os.path.join(SITE, f'docs_{lang}')
    shutil.rmtree(docs, ignore_errors=True)
    shutil.copytree(os.path.join(SITE, 'docs', 'assets'), os.path.join(docs, 'assets'))
    pages = []
    for f in sorted(glob.glob(os.path.join(SITE, lang, 'drafts', '*.md'))):
        m = re.match(r'^(\d+)_', os.path.basename(f))
        meta, body = front(read(f))
        if not m or m.group(1) not in slug or meta.get('status', '').strip() not in PUBLISH:
            continue
        s = slug[m.group(1)]
        title = (re.search(r'^#\s+(.*)$', body, re.M) or [None, s])[1]
        write(os.path.join(docs, 'book', s + '.md'), fix_images(normalize(body), 1))
        pages.append((s, title))
    idx = [f'# {TITLES[lang]}', ''] + [f'- [{t}](book/{s}.md)' for s, t in pages]
    write(os.path.join(docs, 'index.md'), '\n'.join(idx) + '\n')
    base = read(os.path.join(SITE, 'mkdocs.base.yml'))
    from langs import alternate_yaml
    base = alternate_yaml(base)
    DESC = {'en': 'MoM (Manual of Manuals) · Crash/Collision Investigation and Reconstruction Handbook — from the scene to reconstruction and court, with a practice lab. Web edition.', 'es': 'MoM (Manual of Manuals) · Crash/Collision Investigation and Reconstruction Handbook. Web edition.'}
    rep = [(r'^site_name:.*$', f'site_name: "{TITLES[lang]}"'), (r'^site_description:.*$', f'site_description: "{DESC[lang]}"'),
           (r'^site_url:.*$', f'site_url: https://ekfxhr.github.io/cir-handbook/{lang}/'),
           (r'^docs_dir:.*$', f'docs_dir: docs_{lang}'), (r'^site_dir:.*$', f'site_dir: dist/{lang}'),
           (r'^(\s+)language: ko$', rf'\1language: {lang}'), (r'^(\s+)this_lang: ko$', rf'\1this_lang: {lang}')]
    for a, b in rep:
        base = re.sub(a, b, base, count=1, flags=re.M)
    nav = ['nav:', '  - index.md'] + [f'  - "{t}": book/{s}.md' for s, t in pages]
    write(os.path.join(SITE, f'mkdocs.{lang}.yml'), f'# 자동 생성 파일 — scripts/convert_lang.py 를 고친다\n' + base.rstrip() + '\n\n' + '\n'.join(nav) + '\n')
    print(f'convert_lang: {lang} {len(pages)}쪽 → docs_{lang}/')
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
