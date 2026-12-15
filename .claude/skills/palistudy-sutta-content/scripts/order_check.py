# 구절 안에서 머리 낱말 카드(이루는 낱말 제외) 순서가 원문 순서와 어긋난 곳 찾기
# 사용: python3 order_check.py <저장소>/suttalog [과 id ...] → 과마다 0이어야 한다
# 구절 카드(낱말 여럿) 바로 뒤에 그 낱말 카드가 오는 것(구절 → 낱말)은 어긋남으로 보지 않음
import json,re,sys,unicodedata,glob,os
def norm(s):
    s=unicodedata.normalize('NFC',(s or '').lower()).replace('ṁ','ṃ'); s=re.sub(r"[‘’'“”\"]",'',s)
    return re.findall(r'[a-zāīūṃṅñṭḍṇḷ]+',s)
os.chdir(sys.argv[1])
ids=sys.argv[2:] or [p.split('lesson-data-')[1][:-3] for p in sorted(glob.glob('src/features/lessons/lesson-data-*.ts'))]
for lid in ids:
    L=[json.loads(x.strip().rstrip(',')) for x in open(f'src/features/lessons/lesson-data-{lid}.ts',encoding='utf-8') if x.strip().startswith('{"type"')]
    grp=[];n=0
    for i,o in enumerate(L):
        if o['type']=='intro': grp=[]
        if o['type']=='teach' and not o.get('label','').startswith('이루는'): grp.append((i,o))
        if o['type']=='verse':
            toks=norm(o['pali']); cur=-1; bad=[]
            for j,t in grp:
                w=norm(t['word']); f=t.get('formInVerse'); 
                cands=[]
                L2=len(w)
                for p in range(len(toks)-L2+1):
                    if toks[p:p+L2]==w: cands.append(p)
                if not cands and len(w)==1:
                    k=w[0]
                    cands=[p for p,x in enumerate(toks) if x==k]
                if not cands: continue
                nxt=[p for p in cands if p>cur]
                if nxt: cur=nxt[0]-(1 if L2>1 else 0)
                else: bad.append((j,t['word']))
            if bad: n+=1; print(lid,'verse',i,o['pali'][:50],'→',bad)
            grp=[]
    print('==',lid,n)
