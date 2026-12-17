#!/usr/bin/env python3
"""검색 노출 보강: convert.py 가 만든 docs/ 에 장별 설명문·인용 목록(front matter)을 넣고,
원문 출처 색인(about/references.md)을 만들며 mkdocs.yml nav 의 '찾기'에 넣는다.
BOOK 설정은 mkdocs.base.yml 의 site_name 으로 고른다."""
import os, re, glob, json
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(SITE, 'docs')
def read(p): return open(p, encoding='utf-8').read()
def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)

BOOKS = {
 '현장감식': dict(book='MoM 현장감식 핸드북', what='현장감식 절차·체크리스트·흔한 실수',
   keys=[('NIJ', r'NIJ|ojp\.gov'), ('FBI', r'FBI'), ('영국 FSR', r'Forensic Science Regulator|FSR'), ('ISO 21043', r'ISO 21043'),
         ('NFSTC', r'NFSTC'), ('College of Policing', r'College of Policing'), ('ENFSI', r'ENFSI'), ('경찰청 규칙', r'경찰청|과학수사 기본규칙'), ('ASTM', r'ASTM'), ('SWGDE', r'SWGDE')]),
 '교통사고': dict(book='MoM 교통사고 조사·재구성 핸드북', what='교통사고 현장 조사·차량 감식·재구성 절차',
   keys=[('교통사고 조사규칙', r'교통사고 조사규칙|조사규칙'), ('NHTSA', r'NHTSA|49 CFR'), ('Royal Society', r'Royal Society'), ('IPTM', r'IPTM'), ('ACTAR', r'ACTAR'),
         ('영국 FSR', r'Forensic Science Regulator|FSR'), ('도로교통법', r'도로교통법'), ('FHWA', r'FHWA'), ('SWGDE', r'SWGDE')]),
 '디지털포렌식': dict(book='MoM 디지털포렌식 수사 핸드북', what='디지털 증거 확보·분석·법정 절차',
   keys=[('ISO/IEC 27037', r'27037'), ('NIST', r'NIST'), ('SWGDE', r'SWGDE'), ('ACPO', r'ACPO'), ('대법원 판례', r'대법원|판결'), ('형사소송법', r'형사소송법'),
         ('영국 FSR', r'Forensic Science Regulator|FSR'), ('NIJ', r'NIJ|ojp\.gov'), ('INTERPOL', r'INTERPOL'), ('경찰청 규칙', r'경찰청|디지털 증거의 처리')]),
}

MOM = 'https://ekfxhr.github.io/mom-handbook/book/'
MOMT = {'00-overview':'00 총론 — 처리 순서·표면별 선택','01-ninhydrin':'01 닌히드린','03-indanedione':'03 인단디온','12-cyanoacrylate':'12 시아노아크릴레이트 훈증',
 '31-fingerprint-powders':'31 지문 분말','32-magnetic-fluorescent-powders':'32 자성·형광 분말','60-powder-deep-dive':'60 분말 심화',
 '34-amido-black':'34 아미도 블랙','37-lcv':'37 LCV','38-luminol':'38 루미놀','39-bluestar-fluorescein':'39 Bluestar·플루오레세인',
 '40-kastle-meyer':'40 Kastle-Meyer','42-human-blood-immunochromatographic':'42 인혈 확인 면역크로마토','43-semen-tests':'43 정액 시험','44-saliva-tests':'44 타액 시험',
 '45-urine-other-fluids':'45 소변·기타 체액','50-photography':'50 관찰·촬영','91-korea-law-safety':'부록 91 국내 법령·안전'}
SISTER = {
 '현장감식': {'04':['00-overview'],'07':['00-overview'],'14':['50-photography'],
   '17':['00-overview','01-ninhydrin','03-indanedione','12-cyanoacrylate','31-fingerprint-powders','32-magnetic-fluorescent-powders','60-powder-deep-dive'],
   '18':['38-luminol','40-kastle-meyer','42-human-blood-immunochromatographic','43-semen-tests','44-saliva-tests','45-urine-other-fluids'],
   '24':['43-semen-tests','44-saliva-tests'],'28':['34-amido-black','37-lcv','38-luminol','39-bluestar-fluorescein'],
   '38':['00-overview'],'39':['91-korea-law-safety'],'94':['91-korea-law-safety']},
 '디지털포렌식': {'15':['50-photography'],'16':['50-photography']},
}
def sister_box(book, slug):
    code = slug.split('-')[0]
    keys = SISTER.get(book, {}).get(code)
    if not keys: return ''
    L = ['', '!!! info "자매편에서 이어 읽기 — 시약 핸드북"', '']
    L += [f'    - [시약 핸드북 {MOMT[k]}]({MOM}{k}.html)' for k in keys]
    L.append('    - 세 권의 역할 나눔은 [이 책에 대하여](../about/book.md#series-boundary)에 정리했다.')
    return '\n'.join(L) + '\n'

def number_tables(md, label):
    """웹판 표 번호·캡션(팀장 관리). 원고는 그대로."""
    import html as _h
    if 'class="tbl-cap"' in md: return md
    out, head, k, prev, seen, fence = [], '', 0, '', {}, False
    for ln in md.split('\n'):
        if ln.lstrip().startswith('```'): fence = not fence
        hm = re.match(r'^#{2,4}\s+(.*)$', ln)
        if hm and not fence:
            t = re.sub(r'\s*\{[^}]*\}\s*$', '', hm.group(1))
            t = re.sub(r'(\s+[A-Za-z][A-Za-z,&/\-\.\(\)\s]*)$', '', t).strip()
            head = re.sub(r'^표\s*[\d\-]+\.\s*', '', re.sub(r'[*`]', '', t))
            head = re.sub(r'^\d+(\.\d+)*\s+', '', head)
        if not fence and ln.startswith('|') and not prev.startswith('|'):
            k += 1; seen[head] = seen.get(head, 0) + 1
            title = head + (f' ({seen[head]})' if seen[head] > 1 else '')
            if out and out[-1].strip(): out.append('')
            out.append(f'<p class="tbl-cap">표 {label}-{k}. {_h.escape(title)}</p>'); out.append('')
        out.append(ln); prev = ln
    return '\n'.join(out)

REF_LINE = re.compile(r'^- \[([0-9A-Za-z]+)\]\s+(.*)$')
CATS = [
 ('국내 법령·판례·기관', r'국가법령|law\.go\.kr|법제처|대법원|헌법재판소|판결|경찰청|국립과학수사|국과수|검찰|법무부|국립국어원|한국|KOLAS|국가기술표준원|scourt'),
 ('영국 정부·규제기관', r'Home Office|Forensic Science Regulator|gov\.uk|College of Policing|ACPO|NPCC|CPS|Crown Prosecution|UKAS|Scotland|SPA'),
 ('미국 연방·표준(NIJ·FBI·NIST·SWG)', r'FBI|NIJ|ojp\.gov|NIST|OSAC|SWG|NFSTC|ncjrs|Department of Justice|DOJ|OSHA|CDC|NIOSH|EPA|ASTM'),
 ('국제기구·국제표준', r'ISO|INTERPOL|ENFSI|UNODC|Council of Europe|Europol|ILAC|IAI|International Association|IFSA|ANZPAA|NIFS'),
 ('국외 수사기관·감정기관', r'Police|Sheriff|State|Crime Lab|Laboratory|RCMP|AFP|Bureau|Department of Forensic|New Zealand|Canada|Australia|NFI|BKA'),
 ('학술지·논문·단행본', r'doi\.org|Journal|J Forensic|Forensic Sci|Sci Justice|Digital Investigation|Forensic Science International|Proceedings|thesis|Elsevier|Wiley|Springer|CRC|Academic Press|Taylor|논문|학회|koreascience|kci\.go|대학|univ|ISBN'),
 ('제조사·도구 자료', r'Cellebrite|Magnet|Oxygen|MSAB|Exterro|AccessData|OpenText|EnCase|X-Ways|Belkasoft|Paraben|Tableau|Sirchie|Lightning|Foster|Arrowhead|Leica|FARO|Evident|Loci|SDS|User Guide|manual|매뉴얼|제품'),
]
def cat(t):
    for n, rx in CATS:
        if re.search(rx, t, re.I): return n
    return '기타 자료'
def key(t):
    m = re.search(r'\]\((https?://[^)\s]+)\)', t)
    if m: return m.group(1).rstrip('/').lower()
    return re.sub(r'\s+', ' ', re.sub(r'[\[\]()*]', '', t)).lower()[:90]
def refs(md):
    i = md.find('## 출처')
    if i < 0: return []
    return [m.group(2).strip() for l in md[i:].splitlines() if (m := REF_LINE.match(l.strip()))]

def eul(w):
    c = w[-1]
    return '을' if '가' <= c <= '힣' and (ord(c) - 0xAC00) % 28 else '를'

def main():
    base = read(os.path.join(SITE, 'mkdocs.base.yml'))
    bkey = next(k for k in BOOKS if k in base.split('\n')[0]); cfg = BOOKS[bkey]
    idx = {}; nchap = 0; CH = {}
    for p in sorted(glob.glob(os.path.join(DOCS, 'book', '*.md'))):
        s = read(p)
        if not s.startswith('---\n'): continue
        j = s.index('\n---\n', 4); fm, body = s[4:j], s[j+5:]
        rs = refs(body)
        name = os.path.basename(p)[:-3]
        h1 = next((l[2:].strip() for l in body.splitlines() if l.startswith('# ')), name)
        for t in rs:
            e = idx.setdefault(key(t), dict(text=t, pages={}))
            e['pages'][name] = h1
        m = re.search(r'^chap: "?(\d+)"?', fm, re.M)
        if m: CH[name] = m.group(1)
        if m:
            body = number_tables(body, str(int(m.group(1))))
        _sb = sister_box(bkey, os.path.basename(p)[:-3])
        if _sb and '자매편에서 이어 읽기 — 시약' not in body:
            _i = body.find('\n## 출처')
            body = body[:_i] + '\n' + _sb + body[_i:] if _i >= 0 else body + _sb
        if not m or not rs:
            write(p, '---\n' + fm + '\n---\n' + body)
            continue
        nchap += 1
        blob = ' '.join(rs)
        hits = [lab for lab, rx in cfg['keys'] if re.search(rx, blob)]
        title = re.sub(r'^\d+\s*', '', h1).split(' — ')[0]
        desc = f"{m.group(1)} {title}: {cfg['what']}{eul(cfg['what'])} {'·'.join(hits[:4]) or '기관 지침·논문'} 등 원문 출처 {len(rs)}건과 링크로 정리. {cfg['book']} — 오익준"
        cites = list(dict.fromkeys(re.findall(r'\]\((https?://[^)\s]+)\)', '\n'.join(rs))))[:60]
        fm = '\n'.join(l for l in fm.split('\n') if not l.startswith(('description:', 'cites:')))
        fm += f"\ndescription: {json.dumps(desc, ensure_ascii=False)}\ncites: {json.dumps(cites, ensure_ascii=False)}"
        write(p, '---\n' + fm + '\n---\n' + body)
    cats = {}
    for e in idx.values(): cats.setdefault(cat(e['text']), []).append(e)
    order = [c for c, _ in CATS] + ['기타 자료']
    out = ['---', 'title: 원문 출처 색인',
           f'description: {json.dumps(cfg["book"] + "이 인용한 원문 출처 %d건(법령·판례, 기관 지침, 국제표준, 논문, 제조사 자료)을 기관별로 모으고 인용한 장을 연결했습니다." % len(idx), ensure_ascii=False)}',
           '---', '', '# 원문 출처 색인', '',
           f'이 책이 인용한 원문 **{len(idx)}건**을 기관·자료 성격별로 모았습니다. 항목 끝의 장 번호를 누르면 그 자료를 인용한 장으로 갑니다. 링크는 원문 공개 위치입니다.', '',
           ' · '.join(f'[{c} ({len(cats[c])})](#c{i})' for i, c in enumerate(order) if c in cats), '']
    for i, c in enumerate(order):
        if c not in cats: continue
        out += [f'## {c} {{#c{i}}}', '']
        for e in sorted(cats[c], key=lambda e: re.sub(r'[\[\]]', '', e['text']).lower()):
            links = ' '.join(f"[{CH.get(n, n)}](../book/{n}.md)" for n in sorted(e['pages'], key=lambda n: CH.get(n, n)))
            out.append(f"- {re.sub(r' *\[확인 필요\]', '', e['text'])} — 인용: {links}")
        out.append('')
    write(os.path.join(DOCS, 'about', 'references.md'), '\n'.join(out))
    y = os.path.join(SITE, 'mkdocs.yml'); s = read(y)
    if 'about/references.md' not in s:
        s = s.replace('  - 찾기:\n', '  - 찾기:\n    - 원문 출처 색인: about/references.md\n', 1); write(y, s)
    print(f'seo: 장 설명문 {nchap}개, 출처 색인 {len(idx)}건')
if __name__ == '__main__': main()
