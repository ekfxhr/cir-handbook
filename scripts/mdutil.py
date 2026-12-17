"""MoM convert.py 에서 가져온 마크다운 정규화·장 링크 함수(원고 문장은 고치지 않는다)."""
import re
LIST_RE = re.compile(r'^(\s*)([-*+]|\d+[.)])\s+')

def normalize(md):
    md = escape_pseudo_links(md)
    lines = md.split('\n')
    out = []
    fence = False
    stack = []  # 원래 들여쓰기 목록
    prev = ''
    for ln in lines:
        if ln.lstrip().startswith('```'):
            if not fence and prev.strip() and out:
                out.append('')
            fence = not fence
            out.append(ln); prev = ln; continue
        if fence:
            out.append(ln); prev = ln; continue
        m = LIST_RE.match(ln)
        is_tbl = ln.lstrip().startswith('|')
        prev_is_list = bool(LIST_RE.match(prev)) or (prev.startswith(' ') and stack)
        prev_is_tbl = prev.lstrip().startswith('|')
        if m:
            ind = len(m.group(1).expandtabs(4))
            if not stack or not prev.strip():
                stack = [ind] if not stack or not prev.strip() else stack
            while stack and ind < stack[-1]:
                stack.pop()
            if not stack or ind > stack[-1]:
                stack.append(ind)
            level = len(stack) - 1
            ln = ' ' * (4 * level) + ln.lstrip()
            # 문단 바로 뒤에 붙은 목록은 빈 줄을 넣어야 목록으로 읽힌다
            if prev.strip() and not prev_is_list and not prev.lstrip().startswith('#'):
                out.append('')
            elif prev.strip() and prev_is_tbl:
                out.append('')
        else:
            if not ln.strip():
                stack = []
            elif is_tbl and prev.strip() and not prev_is_tbl:
                out.append('')
                stack = []
            elif not ln.startswith(' '):
                if prev_is_tbl and ln.strip() and not is_tbl:
                    out.append('')
                stack = [] if not prev_is_list else stack
            if ln.startswith(' ') and stack and not is_tbl:
                ln = ' ' * (4 * len(stack)) + ln.lstrip()
        out.append(ln); prev = ln
    return '\n'.join(out)

REAL_LINK = re.compile(r'(https?:|mailto:|\.\./|\./|#|[\w./-]+\.(png|svg|jpg|html|md)\b)')

def escape_pseudo_links(md):
    """원고의 '[n](PDF 쪽)'처럼 링크가 아닌 괄호 주석이 링크로 읽히지 않게 '(' 를 이스케이프한다."""
    def rep(m):
        rest = md[m.end():m.end() + 200]
        return m.group(0) if REAL_LINK.match(rest) else ']\\('
    return re.sub(r'\]\(', rep, md)

def fix_images(md, depth):
    up = '../' * depth
    return re.sub(r'(!\[[^\]]*\]\()\.\./\.\./([^)\s]+)\)', lambda m: f'{m.group(1)}{up}assets/img/{m.group(2)})', md)

def link_chapters(md, chap_url, self_n, depth):
    """본문 'NN장'(01~45, 50, 60)을 그 장 링크로. 제목·코드·그림·링크 텍스트는 건드리지 않는다."""
    up = '../' * depth
    out, fence = [], False
    # 한 자리·두 자리, 묶음(4·39장), 범위(9~11장, 13–15장)를 모두 잡는다.
    pat = re.compile(r'(?<![\d.\[])(\d{1,2}(?:[·~–]\d{1,2})*)장(?![\]\d])')
    def rep(m):
        # 다른 문헌의 장 번호(예: 『…』 4장, NIJ 2008 6장)는 링크하지 않는다.
        before = m.string[:m.start()].rstrip()
        if before and (before[-1].isascii() and before[-1].isalnum() or before[-1] in '』」》'):
            return m.group(0)
        toks = re.split(r'([·~–])', m.group(1))
        parts = []
        for x in toks:
            if x in '·~–':
                parts.append(x); continue
            k = int(x)
            if k in chap_url and k != self_n:
                parts.append(f'[{x}]({up}{chap_url[k][:-5]}.md)')
            else:
                parts.append(x)
        return ''.join(parts) + '장'
    refs = False
    for ln in md.split('\n'):
        if ln.lstrip().startswith('```'):
            fence = not fence; out.append(ln); continue
        if re.match(r'^##\s', ln):
            refs = bool(re.match(r'^##\s*(출처|References)', ln))
        if refs or fence or ln.startswith('#') or ln.lstrip().startswith('!['):
            out.append(ln); continue
        # 기존 링크 [..](..) 안은 피한다
        segs = re.split(r'(\[[^\]]*\]\([^)]*\))', ln)
        out.append(''.join(s if i % 2 else pat.sub(rep, s) for i, s in enumerate(segs)))
    return '\n'.join(out)

