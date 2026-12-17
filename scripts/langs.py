#!/usr/bin/env python3
"""언어판 스위치 읽기(시리즈 주소·연결 규격 v1).

스위치는 mkdocs.base.yml 의 extra.langs_on 하나다. 비어 있으면 한국어판만 빌드·배포한다.
  python3 scripts/langs.py        → 켜진 언어를 한 줄에 하나씩 출력(build.sh 용)
"""
import os, re
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAMES = {'ko': '한국어', 'en': 'English', 'es': 'Español'}

def langs_on():
    t = open(os.path.join(SITE, 'mkdocs.base.yml'), encoding='utf-8').read()
    m = re.search(r'^\s*langs_on:\s*\[([^\]]*)\]', t, re.M)
    return [x.strip() for x in m.group(1).split(',') if x.strip()] if m else []

def alternate_yaml(base):
    """켜진 언어가 있으면 extra.alternate(언어 메뉴) 항목을 넣은 설정 문자열을 돌려준다."""
    on = langs_on()
    if not on:
        return base
    # alternate 는 켜짐 표시(1)만 둔다. 목록으로 두면 Material base.html 이 head 에 link="/" hreflang 을
    # 따로 넣어 겹친다. 메뉴 항목은 theme/overrides/partials/alternate.html 이 langs_on 으로 만든다.
    rows = ['  alternate: 1', '  lang_names: {' + ', '.join(f'{l}: "{NAMES[l]}"' for l in NAMES) + '}']
    return base.replace('\nextra:\n', '\nextra:\n' + '\n'.join(rows) + '\n', 1)

if __name__ == '__main__':
    print('\n'.join(langs_on()))
