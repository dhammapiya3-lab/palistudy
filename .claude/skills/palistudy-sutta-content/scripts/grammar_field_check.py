"""문법 칸(grammar)에 문헌 출처·능동 근거가 들어간 낱말 카드를 찾는다 (두 앱, 기초 다지기 제외).
쓰는 법: python3 grammar_field_check.py <저장소>
운영자 결정 2026-12-13: 문법 칸에는 품사·성·수·격만, 설명·출처는 '문법 더 보기'(formNote)로."""
import glob, re, sys
root = sys.argv[1] if len(sys.argv) > 1 else '.'
files = [f for f in glob.glob(f'{root}/suttalog/src/**/*.ts', recursive=True) + glob.glob(f'{root}/primer/src/**/*.ts', recursive=True)
         if 'generated' not in f and 'basics-data' not in f]
pat = re.compile(r'"grammar":\s*"((?:[^"\\]|\\.)*)"|grammar:\s*\'((?:[^\'\\]|\\.)*)\'')
src = re.compile(r'목갈라나|문법 \d|\d+쪽|주석서|복주|삿다니띠|청정도론|위방가|Vism|능동 \(|관례상 능동|문맥에 따라 능동|\b(?:DN|MN|SN|AN|KhpA|SA|MA|DA) \d')
n = 0
for f in files:
    for m in pat.finditer(open(f, encoding='utf-8').read()):
        g = m.group(1) or m.group(2) or ''
        if src.search(g):
            n += 1
            print(f.replace(root + '/', ''), '|', g)
print('문법 칸에 설명·출처가 든 카드:', n)
