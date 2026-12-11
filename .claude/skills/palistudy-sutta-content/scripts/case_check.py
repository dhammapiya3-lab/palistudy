#!/usr/bin/env python3
"""낱말 카드 문법 칸에 격이 빠진 곳 찾기 (경전으로 배우기).

쓰는 법: python3 case_check.py <저장소>/suttalog
경전 속 꼴(-ṃ, -o, -ehi …)로 나오거나, 구절 안에서 따로 선 낱말(jātipi의 jāti,
Āratī viratī의 viratī)인데 문법 칸에 주격·목적격 같은 격 이름이 없는 카드를 보여 준다.
복합어 앞자리(어간 꼴)는 격이 없으니 '어간'·'앞자리' 등이 적힌 카드는 건너뛴다.
나온 카드는 하나씩 문맥을 보고 판단한다(해당 없으면 그대로 둔다).
"""
import json, glob, re, sys, os
CASE = re.compile('주격|목적격|도구격|여격|탈격|소유격|처소격|호격')
ENC = ['pi', 'api', 'ca', 'va', 'eva', 'ti', 'nti', 'te']
def encl(w):
    b = w.lower(); base = b[:-1] if b.endswith('ṃ') else b
    s = set()
    for e in ENC:
        s |= {b + e, base + 'm' + e, base + 'ñ' + e, base + 'n' + e}
    return s
def short(x):
    # 연성으로 모음 길이가 바뀌는 것(kāya → kāyānupassanā)을 같게 본다
    return x.lower().translate(str.maketrans('āīū', 'aiu'))[:-1]
root = sys.argv[1] if len(sys.argv) > 1 else 'suttalog'
n = 0
for f in sorted(glob.glob(os.path.join(root, 'src/features/lessons/lesson-data-*.ts'))):
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        s = ln.strip().rstrip(',')
        if not s.startswith('{"type": "teach"'):
            continue
        d = json.loads(s); w = d.get('word', ''); g = d.get('grammar', '')
        if not re.search('명사|형용사|대명사|분사|수사', g) or CASE.search(g) or '절대분사' in g:
            continue
        if re.search('어간|앞자리|앞 낱말|앞부분|앞말|격의 뜻 없음', g) or not re.fullmatch(r"[A-Za-zāīūṃṅñṭḍṇḷ]+", w):
            continue
        lab = d.get('label', ''); parent = lab.split('· ', 1)[1] if '· ' in lab else ''
        toks = [t.lower() for t in re.findall(r"[A-Za-zāīūṃṅñṭḍṇḷ]+", parent)]
        inflected = re.search(r'(ṃ|o|ehi|esu|ena|assa|āni|āya|āhi|āsu)$', w) and not (parent and len(toks) == 1 and toks[0] != w.lower() and short(w) in short(toks[0]) and toks[0] not in encl(w))
        standalone = parent and ((w.lower() in toks and len(toks) > 1) or any(t in encl(w) for t in toks))
        if inflected or standalone:
            n += 1
            print(f"{os.path.basename(f)[12:-3]}:{i} {w} | {g} | {parent}")
print(f"[case_check] 격이 빠진 후보 {n}장")
