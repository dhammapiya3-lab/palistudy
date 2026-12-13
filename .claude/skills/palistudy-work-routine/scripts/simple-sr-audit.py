#!/usr/bin/env python3
"""단순 화면(시각장애인용) 낭독기 글 검사 — 모든 과를 열어 낭독기에 넘어가는 글(줄 이름·제목·알림)을 모으고
낭독기가 엉뚱하게 읽을 곳을 찾는다. 2026-12-12 시각장애인 입장 검토에서 나온 문제가 다시 생기지 않게 만든 도구.

쓰는 법 (앱 폴더에서 npm run build 한 뒤):
  mkdir -p /tmp/site && ln -sfn "$PWD/dist" /tmp/site/primer && (cd /tmp/site && python3 -m http.server 4399 &)
  python3 .claude/skills/palistudy-work-routine/scripts/simple-sr-audit.py http://localhost:4399/primer/simple/
  (경전으로 배우기: /tmp/site/suttalog 로 걸고 주소를 /suttalog/simple/ 로)
옵션: --lessons N (앞의 N개 과만), --out 파일.json (모은 글 저장),
      --list 기초 다지기 (첫 화면에서 이 글이 든 줄의 과 목록을 훑음, 기본 '과 목록' — 경전 앱 기초 다지기 130개 과 약 20분)
결과: 검사 항목마다 걸린 줄 수와 예. 모두 0이면 '문제 없음'으로 끝나고, 하나라도 있으면 종료 코드 1.
필요: pip install playwright && playwright install chromium
"""
import json
import re
import sys
from collections import Counter, OrderedDict

from playwright.sync_api import sync_playwright

LATIN_MARKS = r'[āīūṃṅñṭḍṇḷĀĪŪṄÑṬḌṆḶ]'
# 낭독기가 그대로 읽으면 안 되는 것 (항목 이름 → 정규식)
CHECKS = OrderedDict([
    ('한자', r'[㐀-鿿]'),
    ('동그라미 숫자 ①', r'[①-⑳]'),
    ('표 칸 기호 |', r'\|'),
    ('글머리 •', r'•'),
    ('화살표 → ← ↔', r'[→←↔⇒]|->|=>'),
    ('물결 ~', r'~'),
    ('숨표 ʰ', r'ʰ'),
    ('쪽 표시 p.', r'(?<![가-힣A-Za-z])[pP]{1,2}\.\s*\d|피\.\s*\d'),
    ('줄표 —', r'—'),
    ('가운뎃점 ·', r'·'),
    ('발음부호 로마자가 그대로', LATIN_MARKS),
    ('빈 괄호 ()', r'\(\s*\)'),
    ('빈 자리(+ 뒤가 빔)', r'[+=]\s*(?:[,)]|$)|[+=]\s{2,}'),
    ('같은 말 겹침', r'(짧은 아|긴 아아|짧은 이|긴 이이|짧은 우|긴 우우) \1'),
    ('글자 이름 뒤 장음(와이이·에스으)', r'(와이이|에스으|엠므|엔느)'),
    ('undefined·null', r'undefined|null|NaN|\[object'),
])
# 로마자 약자(경전 출처 등)는 그대로 둬도 됨
ABBR = re.compile(r'\b(VRI|DPD|PTS|CST|Khp|KhpA|MA|DA|SA|AA|PsA|VibhA|Snp|AN|SN|MN|DN|Dhp|DhpA|Vin|Vism|Nom|Acc)\b')


def crawl(url, max_lessons, list_name='과 목록'):
    rows = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(url)
        pg.wait_for_selector('#s-list li')

        def labels():
            return pg.evaluate("()=>[...document.querySelectorAll('#s-list li')].map(l=>l.getAttribute('aria-label'))")

        def title():
            return pg.evaluate("()=>{const h=document.getElementById('s-title');return h.getAttribute('aria-label')||h.textContent}")

        def toast():
            return pg.evaluate("()=>document.getElementById('s-toast').textContent")

        def click(i, w=200):
            pg.evaluate(f"()=>{{const l=document.querySelectorAll('#s-list li')[{i}]; if(l) l.click()}}")
            pg.wait_for_timeout(w)

        def back(w=120):
            pg.keyboard.press('Backspace')
            pg.wait_for_timeout(w)

        def rec(lesson, where):
            rows.append({'lesson': lesson, 'where': where, 'label': title(), 'kind': 'title'})
            for l in labels():
                rows.append({'lesson': lesson, 'where': where, 'label': l, 'kind': 'line'})

        def opened(before):  # 줄을 눌러 새 화면이 열렸는지
            return title() != before

        # 과 목록 → (묶음) → 과
        home = labels()
        click(next(i for i, l in enumerate(home) if l.startswith(list_name) or f' {list_name}' in l), 300)
        lessons = []
        top = labels()
        grouped = any('개 과' in l for l in top[1:])
        if grouped:
            for g in range(1, len(top)):
                click(g, 250)
                lessons += [(g, k) for k in range(1, len(labels()))]
                back()
        else:
            lessons = [(None, k) for k in range(1, len(top))]
        lessons = lessons[:max_lessons] if max_lessons else lessons
        for g, k in lessons:
            if g is not None:
                click(g, 250)
            click(k, 900)
            lt = title()
            t_after = toast()
            pg.wait_for_timeout(200)
            if toast() and toast() == t_after and '불러오는 중' in toast():
                rows.append({'lesson': lt, 'where': '과 폴더', 'label': '[늦은 알림] ' + toast(), 'kind': 'stale'})
            rec(lt, '과 폴더')
            for j, l in enumerate(labels()):
                if not l.startswith(('문법', '더 알아보기', '이 과 소개', '문장 차례로', '소리 내어 따라', '낱말 모두',
                                     '글자 하나씩', '소리 내는 법', '짝 소리', '경전 구절', '게송', '예문')) and '차례로 배우기' not in l:
                    continue
                t0 = title()
                click(j, 220)
                if not opened(t0):
                    continue
                rec(lt, l[:30])
                sub = labels()
                for m in range(1, len(sub)):  # 한 단계 더(문장·짝 묶음)
                    if not sub[m].startswith(('문장 ', '따라 읽기', '계 ', '번째', '경전 구절', '게송', '예문')) and not (l.startswith('짝 소리') or '차례로' in l):
                        continue
                    t1 = title()
                    click(m, 150)
                    if opened(t1):
                        rec(lt, f'{l[:10]} {m}')
                        back()
                back()
            # 확인 문제: 늘 1번을 골라 피드백까지 모음(틀린 문제 다시 풀기 전까지)
            L = labels()
            j = next((i for i, l in enumerate(L) if l.startswith('확인 문제')), None)
            if j is not None:
                click(j, 250)
                for _ in range(300):
                    t = title()
                    if t == '확인 문제 끝' or '다시 푸는' in t:
                        break
                    L = labels()
                    rows.append({'lesson': lt, 'where': '문제: ' + t, 'label': '\t'.join(L), 'kind': 'quiz'})
                    i1 = next((i for i, l in enumerate(L) if l.startswith('1번')), None)
                    if i1 is None:
                        break
                    click(i1, 40)
                    L = labels()
                    rows.append({'lesson': lt, 'where': '문제(답함): ' + t, 'label': L[-1], 'kind': 'line'})
                    click(len(L) - 1, 40)
                back(150)
            back(150)
            if g is not None:
                back(150)
            print('  과:', lt, flush=True)
        b.close()
    return rows, errs


def check(rows):
    found = OrderedDict((k, []) for k in CHECKS)
    found['남은 로마자 낱말'] = []
    found['보기가 똑같이 들림'] = []
    found['문제 글이 답을 알려 줌'] = []
    found['늦게 읽히는 알림'] = []
    seen = set()
    for r in rows:
        if r['kind'] == 'stale':
            found['늦게 읽히는 알림'].append(r)
            continue
        if r['kind'] == 'quiz':
            ls = r['label'].split('\t')
            q = next((l for l in ls if l.endswith('Enter로 듣기') or l.endswith('?')), '')
            opts = [re.sub(r'^\d번, ', '', l) for l in ls if re.match(r'^\d번, ', l)]
            if len(set(opts)) < len(opts):
                found['보기가 똑같이 들림'].append({**r, 'label': q + ' | ' + ' / '.join(opts)})
            # '"bhagavā"의 원형은?'처럼 물은 꼴이 틀린 보기로 들어가는 문제는 답을 알려 주지 않음(경전 앱 초전법륜경)
            for t in ([] if '원형' in q else re.findall(r'"([^"]+)"', q)):
                if any(t.strip() == re.sub(r'"', '', o).strip() for o in opts):
                    found['문제 글이 답을 알려 줌'].append({**r, 'label': q + ' | ' + ' / '.join(opts)})
            lines = ls
        else:
            lines = [r['label']]
        for l in lines:
            if not l or l in seen:
                continue
            seen.add(l)
            for k, p in CHECKS.items():
                if re.search(p, l):
                    found[k].append({**r, 'label': l})
            rest = ABBR.sub('', l)
            if re.search(r'(?<![A-Za-z])[a-z]{2,}(?![A-Za-z])', rest):
                found['남은 로마자 낱말'].append({**r, 'label': l})
    return found


def main():
    args = sys.argv[1:]
    url = next((a for a in args if a.startswith('http')), 'http://localhost:4399/primer/simple/')
    n = int(args[args.index('--lessons') + 1]) if '--lessons' in args else 0
    lst = args[args.index('--list') + 1] if '--list' in args else '과 목록'
    rows, errs = crawl(url, n, lst)
    if '--out' in args:
        json.dump(rows, open(args[args.index('--out') + 1], 'w'), ensure_ascii=False)
    found = check(rows)
    total = 0
    print(f'\n모은 글 {len(rows)}줄 (과 {len(Counter(r["lesson"] for r in rows))}개)')
    for k, v in found.items():
        total += len(v)
        print(f'- {k}: {len(v)}')
        for r in v[:5]:
            print(f'    · {r["lesson"]} | {r["where"][:16]} | {r["label"][:140]}')
    if errs:
        print('자바스크립트 오류:', errs[:5])
    print('문제 없음' if total == 0 and not errs else f'고칠 곳 {total}줄')
    sys.exit(0 if total == 0 and not errs else 1)


if __name__ == '__main__':
    main()
