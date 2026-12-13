#!/usr/bin/env python3
"""형용사·분사 낱말 카드 중 뜻을 동사처럼 쓴 것 찾기 (두 앱).

쓰는 법: python3 adjective_meaning_check.py <저장소>
문법 칸이 형용사·과거분사·현재분사·미래수동분사인데 뜻 칸이 '~다'(닦아졌다, 버려졌다)처럼
동사 끝맺음으로 된 카드를 보여 준다. 뜻은 꾸미는 꼴(닦아진, 버려진, 하는, 해야 할)로 고친다.
서술어로 쓰인 자리라도 꾸미는 꼴을 먼저 적고 '(=> 닦아졌다)'처럼 쓰인 뜻을 잇는다.
명사로 쓰인 것('과거분사에서 온 명사'), 절대분사, 여러 낱말로 된 구절 카드는 빼고 본다.
"""
import json, glob, re, sys, os
ADJ = re.compile('형용사|과거분사|현재분사|미래수동분사')
NOUN_USE = re.compile('에서 온 명사|명사로 쓰|행위명사')
root = sys.argv[1] if len(sys.argv) > 1 else '.'
files = sorted(glob.glob(os.path.join(root, 'suttalog/src/features/lessons/lesson-data-*.ts'))
               + glob.glob(os.path.join(root, 'suttalog/src/features/lessons/basics-data/*.ts'))
               + glob.glob(os.path.join(root, 'primer/src/features/grammar/*.ts')))


def verbal(meaning: str) -> bool:
    """뜻의 첫 풀이(괄호·'=>' 앞)가 '다'로 끝나면 동사처럼 쓴 것"""
    first = re.split(r'\s*\(=>|,', meaning)[0]
    first = re.sub(r'\([^)]*\)|\[[^\]]*\]', '', first).strip().rstrip('.!')
    return first.endswith('다') and not first.endswith(' 다')  # '둘 다'는 동사 아님


n = 0
for f in files:
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        items = []
        s = ln.strip().rstrip(',')
        if '"type": "teach"' in s:
            try:
                d = json.loads(s); items.append((d.get('word', ''), d.get('meaning', ''), d.get('grammar', '')))
            except ValueError:
                pass
        else:  # 프라이머·기초 다지기 형식 { word: '…', meaning: '…', grammar: '…' }
            g = re.search(r"\b(?:g|grammar)\s*:\s*'([^']*)'", ln)
            m = re.search(r"\b(?:m|meaning)\s*:\s*'([^']*)'", ln)
            w = re.search(r"\b(?:w|word|pali)\s*:\s*'([^']*)'", ln)
            if g and m:
                items.append((w.group(1) if w else '?', m.group(1), g.group(1)))
        for w, mean, g in items:
            g2 = g.replace('절대분사', '')
            if not ADJ.search(g2) or NOUN_USE.search(g) or ' ' in w.strip() or '+' in g:
                continue  # 구절 카드(여러 낱말)는 문장 뜻이라 뺌
            if verbal(mean):
                n += 1
                print(f"{os.path.relpath(f, root)}:{i} {w} | {mean} | {g}")
print(f"[adjective_meaning_check] 동사처럼 쓴 형용사·분사 뜻 {n}장")
