# 반복 낱말 카드(같은 과에서 앞에 이미 나온 머리 카드) 뒤에 이루는 낱말 카드가 붙어 있는지 점검
# 사용: python3 repeat_parts_check.py <저장소>/suttalog → 과마다 0장이어야 한다
# (붙여 쓴 꼴 sattamāsāni와 띄어 쓴 꼴 satta māsāni는 다른 카드로 본다)
import json,re,sys,unicodedata
from pathlib import Path
root=Path(sys.argv[1])
def key(s):
    s=unicodedata.normalize('NFC',(s or '').lower()).replace('ṁ','ṃ')
    return ' '.join(re.findall(r'[a-zāīūṃṅñṭḍṇḷ]+',s))
tot=0
for f in sorted(root.glob('src/features/lessons/lesson-data-*.ts')):
    seen=set(); rep=None; bad=[]
    for x in f.read_text(encoding='utf-8').split('\n'):
        if not x.strip().startswith('{"type"'): continue
        c=json.loads(x.strip().rstrip(','))
        if c.get('type')!='teach' or 'word' not in c: rep=None; continue
        if (c.get('label') or '').startswith('이루는 낱말'):
            if rep: bad.append(f'{rep} → {c["word"]}')
            continue
        k=key(c['word']); rep=c['word'] if k in seen else None; seen.add(k)
    tot+=len(bad)
    print(f'== {f.stem[12:]}: {len(bad)}장', *bad[:10], sep='\n   ')
print('합계',tot)
