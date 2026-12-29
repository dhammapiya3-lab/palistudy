#!/usr/bin/env python3
"""교재 PDF에 적힌 쪽수 검사 — 완성된 PDF를 열어, 적힌 쪽수와 실제 쪽을 하나씩 견줌 (운영자 요청 2026-12-29)

  python3 scripts/check_pdf_pages.py <교재 폴더> [--no-fail]   (폴더 아래 모든 PDF, index.json 의 쪽 수도)

경전으로 배우기 교재(해설 본문판·원문 각주판·기초 다지기)와 미얀마인용 교재(두 번역·쉬운 번역만·종교성 번역만)가 대상.
 1 쪽 아래 번호가 1씩 늘어나는지
 2 차례의 쪽수, '앞에서 배움 (N쪽)', '→ 앞 ○○ 해설 참고 (N쪽)', '앞 N쪽과 같음', '→ N쪽', 'စာမျက်နှာ N' 이 가리키는 자리의 쪽 아래 번호와 같은지
 3 '앞에서 배움'·'해설 참고'의 낱말이 그 쪽에 정말 있는지(글로 따로 확인 — 과별 파일처럼 연결이 끊긴 파일도 됨)
 4 쪽수 자리가 비었거나 물음표인 곳, 자기 자리보다 뒤를 가리키는 곳
 5 index.json 의 쪽 수가 실제와 같은지
PyMuPDF 가 필요함(pip install pymupdf)."""
import collections, glob, json, multiprocessing, os, re, sys, unicodedata
import pymupdf

FOOT = 60      # 쪽 아래 번호가 있는 높이(pt)
AGAIN = re.compile(r'앞에서 배움\s*\((\d*)쪽\)')
CREF = re.compile(r'→\s*앞\s+(.+?)\s+해설(?:\s*\d+개)?\s*참고\s*\((\d*)쪽\)', re.S)
EMPTY = re.compile(r'\(\s*쪽\)|\(\?+쪽\)|앞\s+쪽과 같|စာမျက်နှာ\s*(?=\)|နှင့်|ပါ)')
flat = lambda s: re.sub(r'\s+', '', unicodedata.normalize('NFC', s))


def printed(page, tp):
    """쪽 아래 번호 — 없으면 None"""
    r = page.rect
    ws = [w for w in page.get_text('words', clip=pymupdf.Rect(0, r.height - FOOT, r.width, r.height), textpage=tp) if w[4].isdigit()]
    ws = [w for w in ws if abs((w[0] + w[2]) / 2 - r.width / 2) < 12]
    return int(max(ws, key=lambda w: w[3])[4]) if ws else None


def links(page, tp):
    """쪽 안의 연결 — 같은 자리에 겹쳐 그려진 것은 하나로. [(가리키는 쪽 순번, 적힌 숫자, 자리)]"""
    out, lines, seen = {}, [], set()
    for b in page.get_text('rawdict', textpage=tp)['blocks']:   # 글자 자리를 한 번만 뽑아 둠
        for ln in b.get('lines', ()):
            lines.append((ln['bbox'], [((c['bbox'][0] + c['bbox'][2]) / 2, c['c']) for s in ln['spans'] for c in s['chars']]))

    def text_in(r):
        return '\n'.join(''.join(c for x, c in cs if r.x0 - .5 <= x <= r.x1 + .5) for bb, cs in lines if r.y0 <= (bb[1] + bb[3]) / 2 <= r.y1)
    for l in page.get_links():
        if l.get('page', -1) < 0 or l['kind'] not in (pymupdf.LINK_GOTO, pymupdf.LINK_NAMED):
            continue
        if (l['page'], tuple(l['from'])) in seen:
            continue
        seen.add((l['page'], tuple(l['from'])))
        t = text_in(l['from'])
        m = re.findall(r'\d+', t)
        r = l['from']
        # 차례 줄은 제목·점선 조각마다 연결이 또 있음 → 같은 줄·같은 곳이면 가장 넓은 것(줄 전체)만
        k = (l['page'], round(r.y1), '' if '....' in t else round(r.x0))
        if k not in out or r.width > out[k][3].width:
            head = ''
            if re.match(r'[wg]\d+-\d+$', l.get('nameddest') or ''):   # 미얀마인용 교재: 다시 나온 낱말(w)·문법(g) — 그 줄 맨 앞의 이름
                row = sorted((bb[0], ''.join(c for x, c in cs if x < r.x0)) for bb, cs in lines if bb[1] < r.y1 - 3 and bb[3] > r.y0 + 3 and bb[0] < r.x0)
                if l['nameddest'][0] == 'w' and row and row[0][0] > 120:   # 칸 안에서 줄이 바뀐 곳 — 낱말은 바로 윗줄 왼쪽 칸에
                    up = [(bb[3], ''.join(c for x, c in cs)) for bb, cs in lines if bb[0] < 120 and r.y0 - 40 < bb[1] < r.y0]
                    row = [(0, max(up)[1])] if up else row
                head = re.split('→', row[0][1])[0] if row else ''
                # 미얀마 글자는 깨져 뽑혀 쪽마다 다르게 나오므로 한글로 된 앞부분만
                head = (re.match(r'[가-힣ㄱ-ㆎ\d\s()/~,.\-]+', head) or [''])[0].rstrip(' (')
            out[k] = (l['page'], int(m[-1]) if m else None, t.strip(), r, flat(head))
    return list(out.values())


def check(path):
    doc, bad, cnt = pymupdf.open(path), [], collections.Counter()
    name = os.path.basename(path)
    nums, texts, lks = [], [], []
    for p in doc:   # 쪽의 글은 한 번만 뽑아 함께 씀 (링크마다 뽑으면 큰 책이 몇 분씩 걸림)
        tp = p.get_textpage()
        nums.append(printed(p, tp)); texts.append(p.get_text(textpage=tp)); lks.append(links(p, tp))
    fl = [flat(t) for t in texts]
    where = {}
    for i, n in enumerate(nums):
        if n is None:
            cnt['번호 없는 쪽'] += 1
            if i > 1: bad.append(f'{name} 파일 {i + 1}째 쪽: 쪽 아래 번호가 없음')
            continue
        where[n] = i
        if n != i + 1: bad.append(f'{name} 파일 {i + 1}째 쪽: 쪽 아래 번호가 {n}')
    for i in range(len(doc)):
        for tgt, n, t, r, head in lks[i]:
            if n is None:
                continue  # 차례 줄의 제목 부분처럼 숫자 없는 조각
            is_toc = '....' in t
            if not is_toc and re.search(r'[가-힣]', t.replace('쪽', '')):
                continue  # 숫자가 든 제목 조각(제12과 …) — 줄 전체에서 따로 봄. 미얀마 글자는 PDF에서 깨져 뽑히므로 한글로만 가림
            cnt['차례' if is_toc else '참고 쪽수'] += 1
            if nums[tgt] != n:
                bad.append(f'{name} {nums[i]}쪽: "{t[:40]}" — 적힌 {n}, 실제 {nums[tgt]}쪽')
            elif not is_toc and tgt > i:
                bad.append(f'{name} {nums[i]}쪽: 앞을 가리켜야 하는데 뒤({n}쪽)를 가리킴')
            if head:
                cnt['낱말·문법 확인'] += 1
                if head not in fl[tgt]:
                    bad.append(f'{name} {nums[i]}쪽: "{head[:30]}" → {n}쪽 — 그 쪽에 없음')
        # 글로 확인
        body = texts[i].replace('‘앞에서 배움 (쪽)’', '').replace('참고 (쪽)’', '')   # 일러두기의 설명 글
        for m in EMPTY.finditer(body):
            bad.append(f'{name} {nums[i]}쪽: 쪽수가 빔 — {body[max(0, m.start() - 30):m.end()]!r}')
        for m in AGAIN.finditer(body):
            cnt['앞에서 배움'] += 1
            if not m.group(1): bad.append(f'{name} {nums[i]}쪽: 앞에서 배움 쪽수 없음'); continue
            j = where.get(int(m.group(1)))
            line = body[:m.start()].rstrip('\n').split('\n')
            seg = flat(''.join(line[-1:]))          # '낱말 발음뜻' 한 줄
            k = 1
            while len(seg) < 2 and k < 3: k += 1; seg = flat(''.join(line[-k:]))
            w = re.match(r'[^가-힣]+', seg)
            w = (w.group(0) if w else seg)[:40]
            if j is None or j > i or w not in fl[j]:
                bad.append(f'{name} {nums[i]}쪽: "{seg[:40]}" 앞에서 배움 ({m.group(1)}쪽) — 그 쪽에 낱말이 없음')
        for m in CREF.finditer(body):
            cnt['해설 참고'] += 1
            if not m.group(2): bad.append(f'{name} {nums[i]}쪽: 해설 참고 쪽수 없음'); continue
            j, w = where.get(int(m.group(2))), flat(m.group(1))
            # 해설 상자가 다음 쪽으로 넘어가면 낱말은 바로 앞 쪽에 있을 수 있음
            if j is None or j > i or not any(w in fl[x] for x in (j, j - 1) if x >= 0):
                bad.append(f'{name} {nums[i]}쪽: "{m.group(1)}" 해설 참고 ({m.group(2)}쪽) — 그 쪽에 낱말이 없음')
    return bad, cnt, len(doc)


def main():
    root = sys.argv[1]
    pages, allbad, total = {}, [], collections.Counter()
    files = sorted(glob.glob(os.path.join(root, '**', '*.pdf'), recursive=True))
    pool = multiprocessing.Pool()   # 큰 책은 한 권에 1~2분 — 여러 권을 함께
    for f, (bad, cnt, n) in zip(files, pool.imap(check, files, chunksize=1)):
        pages[os.path.abspath(f)] = n
        allbad += bad; total += cnt
        print(f'{os.path.relpath(f, root)}: {n}쪽 · ' + ' · '.join(f'{k} {v}' for k, v in cnt.items()) + f' · 잘못 {len(bad)}', flush=True)

    def walk(x, d):
        if isinstance(x, dict):
            f = x.get('file') or x.get('pdf')
            if f and 'pages' in x:
                p = os.path.abspath(os.path.join(d, f)); total['목록 쪽 수'] += 1
                if pages.get(p) != x['pages']:
                    allbad.append(f'{f}: 목록에는 {x["pages"]}쪽, 실제 {pages.get(p)}쪽')
            for v in x.values(): walk(v, d)
        elif isinstance(x, list):
            for v in x: walk(v, d)
    for ip in glob.glob(os.path.join(root, '**', 'index.json'), recursive=True):
        walk(json.load(open(ip, encoding='utf-8')), os.path.dirname(ip))
    for b in allbad[:60]: print('✗', b)
    broken = sum('\ufffd' in b for b in allbad)   # 글자가 깨져 뽑혀 낱말을 못 찾은 것 — 쪽수 잘못과 나눠 셈
    if broken: total['잘못 가운데 글자 깨짐'] = broken
    msg = f'PDF {len(pages)}개 {sum(pages.values())}쪽 — ' + ', '.join(f'{k} {v}' for k, v in total.items()) + f' · 잘못 {len(allbad)}'
    print(msg)
    if os.environ.get('GITHUB_ACTIONS'):  # 배포 기록 첫 화면에 한 줄로
        print(f'::{"error" if allbad else "notice"} title=교재 쪽수 검사 {os.path.basename(os.path.normpath(root))}::{msg}' + (' / ' + ' / '.join(allbad[:5]) if allbad else ''))
    sys.exit(1 if allbad and '--no-fail' not in sys.argv else 0)


if __name__ == '__main__':
    main()
