# 문장마다 풀이 — 아직 자료가 없는 문장 보기 · 자료 검사
# 사용: python3 sent_todo.py <textbook-suttalog.json> [과 id] [--check]
#   과 id 를 주면 그 과의 빠진 문장을 구절(빠알리·쉬운 미얀마어)과 함께 보여 줌. --check 는 자료 검사만.
import json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from kmbook_data import build_all
from kmbook_sent import load, split_ko, ns, check

app, args = sys.argv[1], sys.argv[2:]
lessons, _ = build_all(app)
by, vocab, grammar = load()
if '--check' in args:
    bad = [b for lid, s in by.items() if lid != '*' for b in check(lid, s, vocab, grammar)]
    print('\n'.join(bad) or '문제 0'); sys.exit(1 if bad else 0)
want = [a for a in args if not a.startswith('--')]
for L in lessons:
    if want and L['id'] not in want:
        continue
    have = {**by['*'], **by.get(L['id'], {})}
    seen, miss, tot = set(), [], 0
    for b in L['blocks']:
        if 'verse' not in b:
            continue
        v = b['verse']
        for s in split_ko(v['ko']):
            if ns(s) in seen:
                continue
            seen.add(ns(s)); tot += 1
            if ns(s) not in have:
                miss.append((s, v))
    print(f"{L['id']} 제{L['no']}과 {L['title_ko']}: 문장 {tot}개 중 자료 {tot - len(miss)}개")
    if want:
        last = None
        for s, v in miss:
            if v is not last:
                print('\n## 빠알리:', v['pali'], '\n## 미얀마어:', v['mm'])
                last = v
            print('- ' + s)
