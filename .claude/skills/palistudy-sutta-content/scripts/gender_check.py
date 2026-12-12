#!/usr/bin/env python3
"""낱말 카드 문법 칸에 성(남성·여성·중성)이 빠진 형용사류 찾기 (두 앱).

쓰는 법: python3 gender_check.py <저장소>
형용사·분사·수사·지시/관계/의문/부정대명사처럼 꾸미는 명사에 따라 꼴이 바뀌는 낱말인데,
문법 칸에 격은 있고 성이 없는 카드를 보여 준다. 1·2인칭 대명사(ahaṃ·tvaṃ 등)는 성이 없으니 뺀다.
나온 카드는 경전 문장에서 그 낱말이 꾸미는 명사를 찾아 그 성을 적는다
(예: 자애경 thāvarā → pāṇabhūtā를 꾸미니 '형용사, 남성 복수 주격').
"""
import json, glob, re, sys, os
CASE = re.compile('주격|목적격|도구격|여격|탈격|소유격|처소격|호격')
GEN = re.compile('남성|여성|중성')
ADJ = re.compile('형용사|분사|서수|수사|지시 ?대명사|관계 ?대명사|의문대명사|부정대명사|대명사적')
PERSONAL = re.compile('ahaṃ|tvaṃ|1인칭|2인칭|인칭대명사|상호대명사')
root = sys.argv[1] if len(sys.argv) > 1 else '.'
files = sorted(glob.glob(os.path.join(root, 'suttalog/src/features/lessons/lesson-data-*.ts'))
               + glob.glob(os.path.join(root, 'suttalog/src/features/lessons/basics-data/*.ts'))
               + glob.glob(os.path.join(root, 'primer/src/features/grammar/*.ts')))
n = 0
for f in files:
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        items = []
        s = ln.strip().rstrip(',')
        if '"type": "teach"' in s:
            try:
                d = json.loads(s); items.append((d.get('word', ''), d.get('grammar', '')))
            except ValueError:
                pass
        else:  # 기초 다지기 형식 { pali: '…', grammar: '…' } / g: '…'
            for m in re.finditer(r"\b(?:g|grammar)\s*:\s*'([^']*)'", ln):
                w = re.search(r"\b(?:w|word|pali)\s*:\s*'([^']*)'", ln)
                items.append((w.group(1) if w else '?', m.group(1)))
        for w, g in items:
            if '절대분사' in g and not re.search('형용사|과거분사|현재분사|미래수동분사', g.replace('절대분사', '')):
                continue
            if ADJ.search(g) and CASE.search(g) and not GEN.search(g) and not PERSONAL.search(g):
                n += 1
                print(f"{os.path.relpath(f, root)}:{i} {w} | {g}")
print(f"[gender_check] 성이 빠진 후보 {n}장")
