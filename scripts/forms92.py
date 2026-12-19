#!/usr/bin/env python3
"""부록 92 「서식 모음」을 각 장의 서식 절에서 뽑아 만든다(한·영·서).
장의 서식을 고치면 이 스크립트를 다시 돌린다: python3 scripts/forms92.py
서식 위치는 한국어 원고의 제목·굵은 글씨 줄로 정하고, 영·서는 같은 순번(빈 줄 뺀 줄 번호)의 줄로 찾는다.
"""
import os, re
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (장 파일, 한국어 시작 줄 접두어) — 시작 줄부터 다음 같은 수준 이상 제목(또는 굵은 줄 서식이면 표 끝)까지
FORMS = [
    ('02_scene_survey.md', '### 실기 — 타이어 흔적 기록표'),
    ('03_pedestrian_two_wheeler_scene.md', '### 보행자 사고 현장 기록표'),
    ('03_pedestrian_two_wheeler_scene.md', '### 이륜차·자전거·개인형 이동장치 기록표'),
    ('04_vehicle_examination.md', '### 실기 — 손상 기록표'),
    ('04_vehicle_examination.md', '**찌그러짐 기록 칸(견본)**'),
    ('05_edr_video.md', '**EDR 추출 기록표(견본)**'),
    ('14_reconstruction_experiments.md', '## 실기 — 실험 계획서 양식'),
    ('14_reconstruction_experiments.md', '## 실기 — 실험 기록지'),
    ('14_reconstruction_experiments.md', '## 실기 — 실험 보고서 목차'),
]
HEAD = {
 'ko': ('# 서식 모음', '현장과 사무실에서 그대로 쓸 수 있도록 각 장의 기록표·서식을 한곳에 모았다. 서식마다 나온 장을 적었다. 설명과 근거는 그 장을 본다.', '출처: {n}장'),
 'en': ('# Forms', 'The recording sheets and forms from each chapter are collected here so that they can be used as they are at the scene and in the office. Each form notes the chapter it comes from; see that chapter for explanation and grounds.', 'Source: Chapter {n}'),
 'es': ('# Formularios', 'Se reúnen aquí las hojas de registro y los formularios de cada capítulo para usarlos tal cual en el lugar y en la oficina. Cada formulario indica el capítulo del que procede; la explicación y el fundamento están en ese capítulo.', 'Fuente: capítulo {n}'),
}
DIRS = {'ko': 'source/drafts', 'en': 'en/drafts', 'es': 'es/drafts'}

def body(path):
    t = open(path, encoding='utf-8').read()
    if t.startswith('---\n'):
        t = t[t.index('\n---\n', 4) + 5:]
    return [l for l in t.split('\n')]

def nonempty_index(lines):
    return [i for i, l in enumerate(lines) if l.strip()]

def extract(lines, start):
    first = lines[start]
    if first.startswith('#'):
        lvl = len(first) - len(first.lstrip('#'))
        end = start + 1
        while end < len(lines) and not (lines[end].startswith('#') and len(lines[end]) - len(lines[end].lstrip('#')) <= lvl):
            end += 1
    else:  # 굵은 줄 + 표
        end = start + 1
        seen = False
        while end < len(lines):
            if lines[end].startswith('|'): seen = True
            elif seen and not lines[end].startswith('|'): break
            end += 1
    blk = lines[start:end]
    # 제목은 ## 수준으로 맞추고 '실기 — ' 접두어를 뗀다
    h = blk[0]
    rest = blk[1:]
    m = re.match(r'^\*\*(.+?)\*\*\s*(.*)$', h)
    if m:
        h = m.group(1)
        if m.group(2):
            rest = [m.group(2).lstrip('—- ').strip()] + rest
    else:
        h = re.sub(r'^#+\s*', '', h).strip()
    h = re.sub(r'^(실기|Practical exercise|Practice|Practical|Ejercicio práctico|Práctica)\s*[—-]\s*', '', h)
    h = h[:1].upper() + h[1:]
    return h, rest

def main():
    ko = {f: body(os.path.join(SITE, DIRS['ko'], f)) for f, _ in FORMS}
    for lang, (title, intro, src) in HEAD.items():
        out = [title, '', intro, '']
        for f, key in FORMS:
            k = ko[f]; ne = nonempty_index(k)
            ki = [i for i in ne if k[i].startswith(key)]
            assert len(ki) == 1, (f, key)
            pos = ne.index(ki[0])
            lines = body(os.path.join(SITE, DIRS[lang], f)); lne = nonempty_index(lines)
            assert len(lne) == len(ne), (lang, f, len(lne), len(ne))
            h, rest = extract(lines, lne[pos])
            out += [f'## {h}', '', f'*{src.format(n=int(f[:2]))}*', ''] + [l for l in rest] + ['']
        txt = re.sub(r'\n{3,}', '\n\n', '\n'.join(out)).rstrip() + '\n'
        p = os.path.join(SITE, DIRS[lang], '92_forms.md')
        if lang != 'ko' and os.path.exists(p):
            fm = open(p, encoding='utf-8').read()
            if fm.startswith('---\n'):
                txt = fm[:fm.index('\n---\n', 4) + 5] + '\n' + txt
        open(p, 'w', encoding='utf-8').write(txt)
        print(lang, p)

if __name__ == '__main__':
    main()
