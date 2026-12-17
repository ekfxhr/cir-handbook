#!/usr/bin/env python3
"""source/ (원고) → docs/ (MkDocs 입력) 변환 — MoM · 교통사고 조사·재구성 핸드북.

원고 문장은 고치지 않는다. 표시용 변환만 한다.
- 차례는 source/data/toc.json 이 단일 원천이다(Part·장 번호·수준).
- 원고 파일 이름의 앞 번호(000, 00, 01–39, 90–94)로 차례와 짝짓는다.
- 원고가 있는 장만 쪽을 만들고, 표지 차례에는 나머지를 "준비 중"으로 보인다.
- 본문의 "NN장"은 원고가 있는 장일 때만 링크가 된다.
- 장마다 출처 앞에 「관련 영상」 칸을 넣는다(source/data/videos.yml, 원고 파일은 건드리지 않는다).
"""
import os, re, json, glob, shutil, html, datetime, subprocess, sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mdutil import normalize, fix_images, link_chapters  # noqa: E402

SRC = os.path.join(SITE, 'source')
DOCS = os.path.join(SITE, 'docs')
PAGES = os.path.join(SITE, 'pages')
THEME_ASSETS = os.path.join(SITE, 'theme', 'assets')


def load_videos():
    p = os.path.join(SRC, 'data', 'videos.yml')
    if not os.path.exists(p):
        return []
    import yaml
    return [v for v in ((yaml.safe_load(read(p)) or {}).get('videos') or []) if v.get('id') and v.get('embed') != 'blocked']


def video_block(vids, n, printable=False):
    L = [v for v in vids if int(v.get('chapter', 0)) == n]
    if not L:
        return ''
    out = ['<div class="vids">']
    for v in L:
        vid = html.escape(str(v['id'])); t = html.escape(str(v.get('title', ''))); ch = html.escape(str(v.get('channel', '')))
        note = html.escape(str(v.get('note', '')))
        url = f'https://www.youtube.com/watch?v={vid}'
        if printable:
            out.append(f'<p class="vid-p"><a href="{url}" rel="noopener">{t}</a> · {ch}{" — " + note if note else ""}</p>')
        else:
            out.append(f'<figure class="vid"><div class="vid-f"><iframe src="https://www.youtube-nocookie.com/embed/{vid}" title="{t}" loading="lazy" '
                       f'allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'
                       f'<figcaption><a href="{url}" rel="noopener">{t}</a> · {ch}{"<br>" + note if note else ""}</figcaption></figure>')
    out.append('</div>')
    return '\n'.join(out)


def add_videos(md, vids, n, printable=False):
    blk = video_block(vids, n, printable)
    if not blk:
        return md
    sec = '## 관련 영상\n\n' + blk + '\n\n'
    m = re.search(r'^## 출처', md, flags=re.M)
    return md[:m.start()] + sec + md[m.start():] if m else md.rstrip() + '\n\n' + sec

def read(p):
    return open(p, encoding='utf-8').read()

def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(s)

def main():
    toc = json.load(open(os.path.join(SRC, 'data', 'toc.json'), encoding='utf-8'))
    vids = load_videos()
    entries = {}
    for f in toc['front']:
        entries[f['code']] = dict(f, kind='front')
    for p in toc['parts']:
        for c in p['chapters']:
            entries[f"{c['n']:02d}"] = dict(c, kind='chap', part=p)
    for a in toc['appendix']:
        entries[a['code']] = dict(a, kind='app')

    drafts = {}
    for f in sorted(glob.glob(os.path.join(SRC, 'drafts', '*.md'))):
        m = re.match(r'^(\d+)_', os.path.basename(f))
        if not m or m.group(1) not in entries:
            raise SystemExit('차례에 없는 원고: ' + os.path.basename(f))
        drafts[m.group(1)] = f

    if os.path.isdir(DOCS):
        shutil.rmtree(DOCS)
    os.makedirs(DOCS)
    url = {code: f"book/{entries[code]['slug']}.html" for code in drafts}
    chap_url = {int(c): u for c, u in url.items() if entries[c]['kind'] == 'chap'}

    # 원고 쪽
    for code, f in drafts.items():
        e = entries[code]
        md = read(f)
        self_n = e['n'] if e['kind'] == 'chap' else -1
        md = link_chapters(fix_images(normalize(md), 1), chap_url, self_n, 1)
        if e['kind'] == 'chap':
            md = add_videos(md, vids, e['n'])
        meta = {'source_file': os.path.basename(f), 'unk': md.count('[확인 필요]')}
        if e['kind'] == 'chap':
            lv = toc['levels'][e['level']]
            meta.update(chap=f"{e['n']:02d}", part=e['part']['roman'], partname=e['part']['name'],
                        pcolor=e['part']['color'], level=e['level'], uk=lv['uk'], iai=lv['iai'])
        else:
            meta['kicker'] = '들어가며' if e['kind'] == 'front' else '부록'
        fm = '---\n' + '\n'.join(f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in meta.items()) + '\n---\n\n'
        write(os.path.join(DOCS, 'book', e['slug'] + '.md'), fm + md)

    # 전체를 한 쪽으로(인쇄·PDF)
    order = [c for c in entries if c in drafts]
    allmd = ['---', 'title: "전체 보기"', 'hide: ["navigation", "toc"]', 'search:', '  exclude: true', '---', '',
             '<div class="all-head" markdown>', '',
             '이 쪽은 지금까지 쓴 원고를 차례대로 이어 붙인 것입니다. 브라우저의 인쇄(Ctrl+P / ⌘P)에서 "PDF로 저장"을 고르면 A4, 장마다 새 쪽으로 저장됩니다.', '',
             '</div>', '']
    for code in order:
        md = link_chapters(fix_images(normalize(read(drafts[code])), 0), chap_url, -1, 0)
        if entries[code]['kind'] == 'chap':
            md = add_videos(md, vids, entries[code]['n'], printable=True)
        allmd += ['', '<div class="pb" aria-hidden="true"></div>', '', md, '']
    write(os.path.join(DOCS, 'all.md'), '\n'.join(allmd))

    # 자산
    if os.path.isdir(os.path.join(SRC, 'img')):
        shutil.copytree(os.path.join(SRC, 'img'), os.path.join(DOCS, 'assets', 'img'))
    shutil.copytree(THEME_ASSETS, os.path.join(DOCS, 'assets'), dirs_exist_ok=True)

    # 연습실(손으로 쓰는 쪽)
    if os.path.isdir(os.path.join(SITE, 'lab')):
        shutil.copytree(os.path.join(SITE, 'lab'), os.path.join(DOCS, 'lab'))

    # 손으로 쓰는 쪽
    about = os.path.join(DOCS, 'about'); os.makedirs(about)
    for f in glob.glob(os.path.join(PAGES, '*.md')):
        n = os.path.basename(f)
        shutil.copy2(f, os.path.join(DOCS if n == 'index.md' else about, n))

    # 변경 이력
    def last_change(p):
        try:
            out = subprocess.run(['git', '-C', SITE, 'log', '-1', '--format=%cs', '--', p], capture_output=True, text=True, timeout=10).stdout.strip()
            if out: return out
        except Exception:
            pass
        return datetime.date.fromtimestamp(os.path.getmtime(p)).isoformat()
    rows = ['| 원고 | 제목 | 최종 수정 |', '|---|---|---|']
    for code in order:
        rows.append(f"| {code} | [{entries[code]['title']}](../{url[code][:-5]}.md) | {last_change(drafts[code])} |")
    cl = os.path.join(about, 'changelog.md')
    write(cl, read(cl).replace('{{FILE_TABLE}}', '\n'.join(rows)))

    # 표지: Part 띠와 차례
    def li(code, num, title):
        n = f'<span class="n">{num}</span>' if num else ''
        if code in drafts:
            return f'<li><a href="{url[code]}">{n}<span class="t">{html.escape(title)}</span></a></li>'
        return f'<li class="todo">{n}<span class="t">{html.escape(title)}</span><em>준비 중</em></li>'
    cols = []
    for p in toc['parts']:
        c = p['color']; cells = ''
        for ch in p['chapters']:
            code = f"{ch['n']:02d}"
            inner = f'<span class="n">{code}</span><span class="t">{html.escape(ch["title"])}</span><span class="lvl">{ch["level"]}</span>'
            cells += (f'<li><a href="{url[code]}">{inner}</a></li>' if code in drafts
                      else f'<li><span class="life-todo">{inner}<em>준비 중</em></span></li>')
        cols.append(f'<section class="life-part" id="part-{p["chapters"][0]["n"]:02d}" style="--pc:{c}"><h3><span class="pn">Part {p["roman"]}</span>{html.escape(p["name"])}</h3><ol>{cells}</ol></section>')
    # Part Ⅴ 연습실: 장과 같은 모양의 열
    labs = [('case', '사건 생성기·문제 은행'), ('scene', '현장 측정'), ('sled', '견인 시험'), ('video', '영상 속도 분석'),
            ('edr', 'EDR 판독'), ('calc', '재구성 계산기'), ('sim', '충돌 시뮬레이터')]
    lc = '#2f7d6d'; cells = ''
    for i, (slug, title) in enumerate(labs, 1):
        cells += (f'<li><a href="lab/{slug}.html"><span class="n">L{i}</span><span class="t">{html.escape(title)}</span>'
                  f'<span class="lvl">연습</span></a></li>')
    cols.append(f'<section class="life-part" id="part-lab" style="--pc:{lc}"><h3><span class="pn">Part Ⅴ</span>'
                f'<a class="life-ph" href="lab/index.html">연습실</a></h3><ol>{cells}</ol></section>')
    life = '<div class="life" aria-label="출동에서 법정까지 순서로 놓은 장 목록">' + ''.join(cols) + '</div>'
    front = ''.join(li(f['code'], '', f['title']) for f in toc['front'])
    app = ''.join(li(a['code'], a['code'], a['title']) for a in toc['appendix'])
    toc_html = (f'<section class="toc-part"><h3><span class="pn">들어가며</span></h3><ol class="plain">{front}</ol></section>'
                + f'<section class="toc-part"><h3><span class="pn">부록</span></h3><ol>{app}</ol></section>')
    first = next((url[c] for c in ['00', '000'] if c in drafts), '#toc-h')
    n_chap = sum(len(p['chapters']) for p in toc['parts'])
    home = read(os.path.join(DOCS, 'index.md'))
    home = (home.replace('{{COVER_LIFE}}', life)
                .replace('{{TOC}}', toc_html).replace('{{FIRST}}', first)
                .replace('{{N_CHAP}}', str(n_chap)).replace('{{N_DONE}}', str(len(chap_url)))
                .replace('{{URL_000}}', url.get('000', '#toc-h')).replace('{{URL_00}}', url.get('00', '#toc-h')))
    write(os.path.join(DOCS, 'index.md'), home)

    # 수준별 보기
    lv_md = ['---', 'title: 수준별 보기', '---', '', '# 수준별 보기', '',
             '장마다 입문·실무·관리자 가운데 주로 맞는 독자를 표시했습니다. 수준마다 영국·IAI 교육 등급을 함께 적었습니다.', '']
    for L, d in toc['levels'].items():
        lv_md += [f'## {L}', '', f"{d['uk']} · {d['iai']}", '', '| 장 | 제목 | Part |', '|---|---|---|']
        for p in toc['parts']:
            for ch in p['chapters']:
                if ch['level'] != L: continue
                code = f"{ch['n']:02d}"
                t = f"[{ch['title']}](../{url[code][:-5]}.md)" if code in drafts else f"{ch['title']} (준비 중)"
                lv_md.append(f"| {code} | {t} | Part {p['roman']} {p['name']} |")
        lv_md.append('')
    write(os.path.join(DOCS, 'tools', 'levels.md'), '\n'.join(lv_md))

    # 영상 모아 보기
    vd = ['---', 'title: 영상 모아 보기', '---', '', '# 영상 모아 보기', '',
          f'각 장의 「관련 영상」을 장 순서대로 한곳에 모았습니다. 모두 {len(vids)}편입니다. 영상은 본문을 보충하는 자료이며, 본문의 근거는 각 장의 출처에 있습니다.', '']
    for p in toc['parts']:
        pch = [c for c in p['chapters'] if f"{c['n']:02d}" in drafts and any(int(v.get('chapter', 0)) == c['n'] for v in vids)]
        if not pch:
            continue
        vd += [f'## Part {p["roman"]} {p["name"]}', '']
        for c in pch:
            code = f"{c['n']:02d}"
            vd += [f"### {code} [{c['title'].split(' — ')[0]}](../{url[code][:-5]}.md)", '', video_block(vids, c['n']), '']
    if vids:
        write(os.path.join(DOCS, 'tools', 'videos.md'), '\n'.join(vd))

    # nav: 원고가 있는 쪽만
    nav = ['nav:', '  - 표지: index.md', '  - 책:']
    for f in toc['front']:
        if f['code'] in drafts:
            nav.append(f"    - \"{f['title'].split(' — ')[0]}\": book/{f['slug']}.md")
    for p in toc['parts']:
        have = [c for c in p['chapters'] if f"{c['n']:02d}" in drafts]
        if have:
            nav.append(f'    - "Part {p["roman"]} {p["name"]}":')
            nav += [f'      - "{c["n"]:02d} {c["title"].split(" — ")[0]}": book/{c["slug"]}.md' for c in have]
    have = [a for a in toc['appendix'] if a['code'] in drafts]
    if have:
        nav.append('  - 부록:')
        nav += [f'    - "{a["code"]} {a["title"].split(" — ")[0]}": book/{a["slug"]}.md' for a in have]
    nav += ['  - 연습실:', '    - 연습실: lab/index.md', '    - 사건 생성기·문제 은행: lab/case.md', '    - 현장 측정: lab/scene.md', '    - 견인 시험: lab/sled.md',
            '    - 영상 속도 분석: lab/video.md', '    - EDR 판독: lab/edr.md', '    - 재구성 계산기: lab/calc.md', '    - 충돌 시뮬레이터: lab/sim.md',
            '  - 찾기:', '    - 수준별 보기: tools/levels.md', '    - 전체를 한 쪽으로 보기: all.md', '  - 이 책에 대해:',
            '    - 이 책에 대하여: about/book.md', '    - 저자 소개: about/author.md', '    - 출처 표기 방침: about/sources.md', '    - 변경 이력: about/changelog.md']
    base = read(os.path.join(SITE, 'mkdocs.base.yml'))
    from langs import alternate_yaml  # 언어판 스위치가 켜졌을 때만 언어 메뉴를 넣는다
    base = alternate_yaml(base)
    write(os.path.join(SITE, 'mkdocs.yml'), '# 자동 생성 파일 — mkdocs.base.yml 과 scripts/convert.py 를 고친다\n' + base.rstrip() + '\n\n' + '\n'.join(nav) + '\n')
    print(f'convert: 원고 {len(drafts)}개 → docs/, 장 {len(chap_url)}/{n_chap}개 작성')

if __name__ == '__main__':
    main()
