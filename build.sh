#!/usr/bin/env bash
# MoM · 교통사고 조사·재구성 핸드북 사이트 빌드: source/(원고·차례) → docs/ → mkdocs build → dist/
#   ./build.sh            (SKIP_SYNC 는 MoM 워크플로와 맞추려고 받기만 한다)
set -euo pipefail
cd "$(dirname "$0")"
python3 scripts/convert.py
rm -rf dist
python3 scripts/seo.py
python3 -m mkdocs build --clean 2>&1 | tee .build.log
# 언어판: mkdocs.base.yml extra.langs_on 에 켠 언어만 dist/{lang}/ 으로 빌드한다(꺼져 있으면 건너뜀)
for L in $(python3 scripts/langs.py); do
  python3 scripts/convert_lang.py "$L" && python3 -m mkdocs build --clean -f "mkdocs.$L.yml" 2>&1 | tee -a .build.log
done
python3 scripts/redirects.py dist
python3 scripts/check_links.py dist
python3 scripts/check_terms.py dist
for L in en es; do if [ -d "$L/drafts" ]; then python3 scripts/lang_stale.py --lang "$L" || true; fi; done
WARN=$(grep -c -E '^(WARNING|ERROR)' .build.log || true)
echo "build: 경고 ${WARN}건 · 결과 dist/"
