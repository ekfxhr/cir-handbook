#!/usr/bin/env python3
"""게시하면 안 되는 표현이 dist/ 에 남았는지 알린다(빌드는 멈추지 않는다).
- 2013 서울청 매뉴얼 언급(저자 작성 「서울청 권고문(2013)」은 허용)
- 조사 과정이 드러나는 표현
- 표기 규칙 위반(1회성)
"""
import os, re, sys
root = sys.argv[1] if len(sys.argv) > 1 else 'dist'
GROUPS = {
    '2013 서울청 매뉴얼': [r'2013[^<\n]{0,12}(서울|매뉴얼|핸드북)', r'(서울청|서울지방경찰청)[^<\n]{0,20}2013', r'2013년 판', r'잠재지문 처리 핸드북'],
    '조사 과정 표현': [r'열지 못', r'접속(이)? 차단', r'검색 결과 없', r'URL 확보 실패', r'원문을 열'],
    '표기': [r'1회성'],
    '풀어 쓴 말(저자 금지)': [r'넘[기긴겨길]', r'거두[어었]?|거둔|거둬', r'약포지'],
    '판단 주체(담당→저자)': [r'담당 계산', r'담당 정리', r'담당 작성', r'담당의 (추론|판단|비교|해석|정리)', r'담당이 (그림|흐름도|표로|만든)'],
}
for name, pats in GROUPS.items():
    hits = {}
    for dp, _, fs in os.walk(root):
        for f in fs:
            if f.endswith(('.html', '.json', '.svg')) and 'search' not in dp:
                t = open(os.path.join(dp, f), encoding='utf-8', errors='ignore').read()
                t = re.sub(r'서울청 권고문\(2013\)', '', t)  # 저자 작성 권고문(허용) — 2013 시약 매뉴얼만 금지
                n = sum(len(re.findall(p, t)) for p in pats)
                if n: hits[os.path.relpath(os.path.join(dp, f), root)] = n
    print(f'terms: {name} ' + (f'{sum(hits.values())}곳 — ' + ', '.join(f'{k}({v})' for k, v in sorted(hits.items())[:12]) if hits else '0곳'))
