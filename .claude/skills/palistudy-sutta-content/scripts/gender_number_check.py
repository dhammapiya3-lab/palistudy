#!/usr/bin/env python3
"""낱말 카드·풀이에서 격은 있는데 성이나 수가 빠진 곳 찾기 (두 앱, 운영자 결정 2026-12-12).

쓰는 법: python3 gender_number_check.py <저장소>
- 낱말 하나짜리 카드(띄어 쓴 구절 카드는 이루는 낱말 카드가 따로 있으니 뺌)의 문법 칸,
  기초 다지기 독해의 { word, meaning } 풀이, { pali/w, grammar/g } 표를 본다.
- 성(남성·여성·중성)과 수(단수·복수)가 모두 있어야 한다. '남성명사'처럼 품사 이름에 성이 있으면 된다.
- 빼는 것: 1·2인칭 대명사(성 없음), 격을 '지배'만 하는 불변화사(saddhiṃ),
  굳은 부사·인사말(kattha·bho·āvuso·bhaddante, dūre·ajjhattaṃ처럼 '부사로 굳은' 말), -to·-so 부사(ubhato·dhātuso), musā.
- 고칠 때는 '성 → 수 → 격' 순서로 넣는다: '복합어, 남성 단수 주격'.
  복합어의 성은 끝 낱말의 성, 소유 복합어(bahubbīhi)는 꾸미는 명사의 성을 따른다.
"""
import glob, os, re, sys

CASE = re.compile('주격|목적격|도구격|여격|탈격|소유격|처소격|호격')
GEN = re.compile('남성|여성|중성')
NUM = re.compile('단수|복수')
NO_GENDER = re.compile(r'ahaṃ|tvaṃ|1인칭|2인칭|인칭대명사|^me$|^te$|^vo$|^no$|^maṃ$|^mama$|^mayaṃ$|^tumhe$')
SKIP_WORDS = {'saddhiṃ', 'kattha', 'bho', 'āvuso', 'bhaddante', 'bhaddanteti', 'devadatta',
              'ubhato', 'dhātuso', 'musā', 'tato'}
root = sys.argv[1] if len(sys.argv) > 1 else '.'
files = sorted(glob.glob(os.path.join(root, 'suttalog/src/features/lessons/lesson-data-*.ts'))
               + glob.glob(os.path.join(root, 'suttalog/src/features/lessons/basics-data/*.ts'))
               + glob.glob(os.path.join(root, 'primer/src/features/grammar/lesson-*.ts')))
PAIRS = [
    r'"word"\s*:\s*"([^"]+)".*?"grammar"\s*:\s*"((?:[^"\\]|\\.)*)"',      # 경전 과 카드(한 줄 JSON)
    r"\bword:\s*'([^']+)',[^\n]*?\bgrammar:\s*'((?:[^'\\]|\\.)*)'",        # 프라이머 카드
    r"\bword:\s*'([^']+)',\s*meaning:\s*'((?:[^'\\]|\\.)*)'",              # 기초 다지기 독해 풀이
    r"\b(?:pali|w):\s*'([^']+)',[^\n]*?\b(?:grammar|g):\s*'((?:[^'\\]|\\.)*)'",  # 기초 다지기 표
]
n = 0
for f in files:
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        for pat in PAIRS:
            for m in re.finditer(pat, ln):
                w, g = m.group(1).strip(), m.group(2)
                if ' ' in w or w in SKIP_WORDS or not CASE.search(g):
                    continue
                if re.search(r'부사로 굳은|^부사 \(|현재 3인칭', g):  # 굳은 부사, 동사 카드(격은 다른 낱말 설명)
                    continue
                miss = []
                if not GEN.search(g) and not NO_GENDER.search(g) and not NO_GENDER.search(w):
                    miss.append('성')
                if not NUM.search(g):
                    miss.append('수')
                if miss:
                    n += 1
                    print(f"{os.path.relpath(f, root)}:{i} {w} | {g[:90]} | 빠짐: {'·'.join(miss)}")
print(f"[gender_number_check] 성·수가 빠진 후보 {n}곳")
