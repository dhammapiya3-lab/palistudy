# 구절마다 그 앞 낱말 카드 묶음에 빠진 낱말(원문 꼴)이 있는지 찾기
# 사용: python3 missing_check.py <저장소>/suttalog [과 id ...]
# 낱말 카드의 word와 formInVerse(경전 속 꼴)로 덮인 낱말은 있는 것으로 봄. 카드가 하나도 없는 구절(과 끝 전체 읽기)은 건너뜀
# 채우기: fill_missing.py (같은 과의 같은 꼴 카드를 옮겨 오고 해설 단계 번호를 맞춤)
import json,re,sys,glob,os,unicodedata
os.chdir(sys.argv[1])
def norm(s):
    s=unicodedata.normalize('NFC',s.lower()).replace('ṁ','ṃ')
    s=re.sub(r"[‘’'“”\"]",'',s)
    return re.findall(r'[a-zāīūṃṅñṭḍṇḷ]+',s)
only=sys.argv[2:]
for p in sorted(glob.glob('src/features/lessons/lesson-data-*.ts')):
    lid=p.split('lesson-data-')[1][:-3]
    if only and lid not in only: continue
    cs=[json.loads(x.strip().rstrip(',')) for x in open(p,encoding='utf-8') if x.strip().startswith('{"type"')]
    grp=[];tot=0;out=[]
    for i,o in enumerate(cs):
        if o['type']=='teach': grp.append(o)
        elif o['type']=='verse':
            have=set()
            for t in grp:
                w=norm(t['word'])
                if len(w)>0: have.add(''.join(w))
                for x in w: have.add(x)
                f=t.get('formInVerse')
                for ff in (f if isinstance(f,list) else [f] if f else []):
                    fw=norm(ff); have.add(''.join(fw)); have.update(fw)
            miss=list(dict.fromkeys(w for w in norm(o['pali']) if w not in have and w!='pe'))
            if miss and grp:
                tot+=len(miss); out.append((i,o['pali'][:70],miss))
            grp=[]
    print(f'== {lid}: 빠진 후보 {tot}')
    for i,v,m in out: print(f'  [{i}] {v} → {", ".join(m)}')
