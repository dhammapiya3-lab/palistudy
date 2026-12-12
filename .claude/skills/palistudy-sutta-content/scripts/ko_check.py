# 구절 번역 일치 검사: 낱말 카드의 '경전 속 문장' 번역(verseLineKo)이 자기 구절(verse) 카드 번역과 같은지 본다.
# 쓰는 법: python3 ko_check.py <저장소>/suttalog  → 마지막 줄 '어긋난 카드 0'이어야 한다
import json,glob,re,sys
norm=lambda t:re.sub(r'\s+',' ',(t or '').replace('\n',' ')).strip()
bad=0
for p in sorted(glob.glob(sys.argv[1]+'/src/features/lessons/lesson-data-*.ts')):
    rows=[]
    for l in open(p,encoding='utf-8'):
        l=l.strip().rstrip(',')
        if l.startswith('{'):
            try: rows.append(json.loads(l))
            except: pass
    pend=[]
    for d in rows:
        if d.get('type')=='teach' and d.get('verseLine'): pend.append(d)
        elif d.get('type')=='verse':
            for t in pend:
                if norm(t['verseLine'])==norm(d['pali']) and t.get('verseLineKo') and norm(t['verseLineKo'])!=norm(d.get('translation')):
                    bad+=1; print(p.split('/')[-1], t['word'], '\n  카드:', norm(t['verseLineKo'])[:120], '\n  구절:', norm(d['translation'])[:120])
            pend=[]
print('어긋난 카드', bad)
