"""경전으로 배우기 카드 검사 — 고친 뒤에 돌려서 '예전 방식'으로 남은 카드를 찾는다.
사용: python3 lesson_check.py <저장소>/suttalog [과 id ...]
  (과 id를 주지 않으면 모든 과를 검사)

검사하는 것
 1. 낱말 카드 뒤에 오는 첫 경전 구절(verse) 안에 그 카드의 '경전 속 문장'(verseLine)이 들어 있는가
    - 요약 줄("Vedanā anattā... Saññā anattā..."), 두 구절을 합친 문장, 다른 구절을 가리키는 카드를 찾는다
    - 따옴표·쉼표만 다른 것은 '문장부호만 다름'으로 따로 알려 준다(원문 구절 그대로 바꾸면 됨)
 2. 낱말(또는 formInVerse)이 그 구절 안에 실제로 있는가 — 경에 없는 낱말 카드(교리 분류, pe 등) 찾기
 3. 제 구절보다 앞에 몰려 있는 카드(뒤의 다른 구절을 가리키는 카드) — 제 구절 앞으로 옮길 것
 4. 한 구절 묶음 안에서 같은 표시(label)로 같은 낱말이 두 번 나오는 카드(겹친 카드)
    ※ 보배경 samādhimānantarikaṃ / samādhimānantarikaññamāhu처럼 한 낱말을 두 가지로 나눈 카드는
      이 검사로 다 못 잡으니, 묶음의 머리 카드 낱말이 원문 꼴 그대로인지 눈으로도 본다
 5. 해설 원본(scripts/commentary/<과>.json)의 단계 번호가 같은 낱말 카드를 가리키는가
    (어긋나면 inject-commentary.py를 돌릴 때 멈추거나 해설이 빠진다)
 6. 문법 더 보기(formNote)가 빈 줄로 시작하거나 끝나는가 — 화면에 큰 빈 칸이 생긴다
    (빈 formNote에 '📌 왜 ○격일까?' 덩이를 '\n\n'과 함께 붙이면 생김, 2026-12-17 대념처경 22장 고침)
'문법 공부' 묶음(teach 뒤에 teach-grammar가 오는 기초 과: 삼귀의·오계)은 일부러 그렇게 만든 것이라 건너뛴다.
"""
import json, re, sys
from pathlib import Path
from collections import defaultdict


def norm(s):
    s = re.sub(r"[‘’'“”\"]", '', s or '')  # 따옴표는 붙여서(bhikkhavo’ti → bhikkhavoti)
    s = re.sub(r"[^\w\s]", ' ', s)
    return ' '.join(s.lower().split())


def cards(path):
    out = []
    for x in path.read_text(encoding='utf-8').split('\n'):
        s = x.strip()
        if s.startswith('{"type"'):
            out.append(json.loads(s.rstrip(',')))
    return out


def form_of(o):
    f = o.get('formInVerse')
    if isinstance(f, list):
        f = f[0] if f else None
    return f or o.get('word') or ''


def check(lid, C, cmt_path):
    msgs = []
    verses = [i for i, o in enumerate(C) if o['type'] == 'verse']
    for k, o in enumerate(C):
        if o['type'] != 'teach':
            continue
        nxt = next((j for j in range(k + 1, len(C)) if C[j]['type'] != 'teach'), None)
        if nxt is None or C[nxt]['type'] != 'verse':
            if nxt is not None and C[nxt]['type'] == 'teach-grammar':
                continue
            msgs.append((k, o['word'], '뒤에 경전 구절이 없음 (다음: %s)' % (C[nxt]['type'] if nxt is not None else '끝')))
            continue
        vt = C[nxt]['pali']
        vl = o.get('verseLine') or ''
        if vl and norm(vl) not in norm(vt):
            later = [v for v in verses if v > nxt and norm(vl) == norm(C[v]['pali'])] or \
                    [v for v in verses if v > nxt and norm(vl) in norm(C[v]['pali'])]
            if later:
                msgs.append((k, o['word'], f'제 구절(단계 {later[0]})보다 앞에 있음 → 그 구절 앞으로 옮기기'))
            else:
                msgs.append((k, o['word'], '경전 속 문장이 바로 뒤 구절과 다름(요약 줄·합친 문장?) → 원문 구절로 바꾸기'))
        elif vl and vl != vt and norm(vl) == norm(vt):
            msgs.append((k, o['word'], '문장부호만 다름 → 구절 원문 그대로'))
        fn = o.get('formNote') or ''
        if fn != fn.strip('\n'):
            msgs.append((k, o['word'], '문법 더 보기가 빈 줄로 시작하거나 끝남 → 앞뒤 빈 줄 지우기'))
        w = norm(form_of(o).split(' / ')[0]).replace(' ', '')
        if w and w not in norm(vt).replace(' ', ''):
            msgs.append((k, o['word'], '낱말이 바로 뒤 구절 안에 없음(경에 없는 카드?)'))
    # 겹친 카드: 한 구절 묶음 안에서 같은 label + 같은 낱말
    grp = []
    for i, o in enumerate(C):
        if o['type'] == 'teach':
            grp.append(i)
        elif o['type'] == 'verse':
            seen = defaultdict(list)
            for j in grp:
                seen[(C[j]['word'].lower(), C[j].get('label', ''))].append(j)
            # 구절 안에 그 낱말이 여러 번 나오면(삼귀의 둘째·셋째 줄의 saraṇaṃ gacchāmi) 나온 횟수만큼은 겹쳐도 됨
            toks = re.findall(r"[^\s.,;:!?'‘’\"“”—–-]+", norm(o.get('pali') or ''))
            def times(w):
                # 여러 낱말 카드(piyehi vippayogo 등)는 낱말 묶음이 구절에 나온 횟수로 셈
                wt = re.findall(r"[^\s.,;:!?'‘’\"“”—–-]+", norm(w))
                if len(wt) < 2: return toks.count(norm(w))
                return sum(1 for a in range(len(toks) - len(wt) + 1) if toks[a:a + len(wt)] == wt)
            for (w, lab), v in seen.items():
                if len(v) > max(1, times(w)):
                    msgs.append((v[1], w, f'같은 묶음에 같은 카드가 겹침 (단계 {v})'))
            grp = []
    # 해설 원본 단계 번호
    if cmt_path.exists():
        for e in json.loads(cmt_path.read_text(encoding='utf-8')):
            r = e['raw']
            if r >= len(C) or C[r].get('word') != e['word']:
                msgs.append((r, e['word'], f'해설 원본 단계 번호 어긋남 (그 자리 카드: {C[r].get("word") if r < len(C) else "없음"})'))
    return msgs


def main():
    root = Path(sys.argv[1])
    only = set(sys.argv[2:])
    lessons = root / 'src/features/lessons'
    total = 0
    for f in sorted(lessons.glob('lesson-data-*.ts')):
        lid = f.stem.replace('lesson-data-', '')
        if only and lid not in only:
            continue
        msgs = check(lid, cards(f), root / 'scripts/commentary' / f'{lid}.json')
        print(f'== {lid}: {len(msgs)}')
        for k, w, m in sorted(msgs):
            print(f'   단계 {k} {w}: {m}')
        total += len(msgs)
    print('합계', total)
    print('※ 해설을 고친 뒤에는 inject-commentary.py를 돌려 git diff가 없는지도 확인한다.')


if __name__ == '__main__':
    main()
