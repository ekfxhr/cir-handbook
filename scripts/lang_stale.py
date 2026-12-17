#!/usr/bin/env python3
"""언어판(en·es/drafts/*.md)이 한국어 원고(source/drafts/*.md)보다 낡았는지 알려 준다(경고만).

번역 파일 머리말의 source_commit 이후 원고가 바뀌었으면 '낡음'으로 표시한다.
git 저장소가 아니거나 en/drafts 가 없으면 아무것도 하지 않는다(빌드를 멈추지 않음).
"""
import os, re, glob, subprocess, sys
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 언어: 기본 en. --lang es 면 es/drafts. 머리말 source_commit 이 기준 한국어 커밋이다.
LANG = sys.argv[sys.argv.index('--lang') + 1] if '--lang' in sys.argv else 'en'
SRCDIR = os.path.join('source', 'drafts')  # 기준은 언제나 한국어 원고
EN = os.path.join(SITE, LANG, 'drafts')

def git(*a):
    return subprocess.run(['git', '-C', SITE, *a], capture_output=True, text=True)

def main():
    if not os.path.isdir(EN) or git('rev-parse').returncode != 0:
        return
    # 머리말 status 가 '번역 전'인 자리 파일은 번역으로 세지 않는다
    files = [f for f in sorted(glob.glob(os.path.join(EN, '*.md'))) if not re.search(r'^status:\s*번역 전', open(f, encoding='utf-8').read(400), re.M)]
    ko = sorted(glob.glob(os.path.join(SITE, SRCDIR, '*.md')))
    stale, missing_meta = [], []
    for f in files:
        head = open(f, encoding='utf-8').read(800)
        m = re.search(r'^source_commit:\s*([0-9a-f]{6,40})', head, re.M)
        src = os.path.join(SRCDIR, os.path.basename(f))
        if not m:
            missing_meta.append(os.path.basename(f)); continue
        r = git('diff', '--quiet', m.group(1), 'HEAD', '--', src)
        if r.returncode == 1:
            stale.append(os.path.basename(f))
    done = {os.path.basename(f) for f in files}
    todo = [os.path.basename(k) for k in ko if os.path.basename(k) not in done]
    print(f'{LANG}: 번역 {len(files)}/{len(ko)}장 · 낡음 {len(stale)} · 머리말 없음 {len(missing_meta)}')
    for s in stale: print('  낡음:', s)
    for s in missing_meta: print('  머리말 없음:', s)
    if '--todo' in sys.argv:
        for t in todo: print('  미번역:', t)

if __name__ == '__main__':
    main()
