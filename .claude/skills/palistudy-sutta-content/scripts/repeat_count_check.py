# 한 구절 안에서 두 번 이상 나오는 낱말에 나온 횟수만큼 낱말 카드가 있는지 점검(이루는 낱말 카드는 세지 않음)
# 사용: python3 repeat_count_check.py <저장소>/suttalog [과 id] → 모자란 반복 0이어야 한다
import json,re,sys,glob,os,unicodedata,collections
os.chdir(sys.argv[1])
def norm(s):
    s=unicodedata.normalize('NFC',s.lower()).replace('ṁ','ṃ'); s=re.sub(r"[‘’'“”\"]",'',s)
    return re.findall(r'[a-zāīūṃṅñṭḍṇḷ]+',s)
only=sys.argv[2:]; grand=0
for p in sorted(glob.glob('src/features/lessons/lesson-data-*.ts')):
    lid=p.split('lesson-data-')[1][:-3]
    if only and lid not in only: continue
    cs=[json.loads(x.strip().rstrip(',')) for x in open(p,encoding='utf-8') if x.strip().startswith('{"type"')]
    grp=[];tot=0;out=[];split=False
    for i,o in enumerate(cs):
        # '단어 분해' 묶음(원형을 모아 보이는 카드들) 뒤의 구절은 전체 읽기 구절이라 자리 카드가 없음 — 세지 않음(삼귀의 아홉 줄)
        if o['type']=='intro': split='분해' in o.get('title','')
        if o['type']=='teach': grp.append(o)
        elif o['type']=='verse':
            if grp and not split:
                toks=norm(o['pali']); need=collections.Counter(toks)
                have=collections.Counter()
                for t in grp:
                    if t.get('label','').startswith('이루는 낱말'): continue
                    w=norm(t['word']); f=t.get('formInVerse'); ff=[f] if isinstance(f,str) else (f or [])
                    keys=set([''.join(w)]+w+[''.join(norm(x)) for x in ff])
                    for k in keys:
                        # 'yathā yathā'처럼 한 카드 안에 같은 낱말이 두 번 들면 두 자리로 셈
                        if k in need: have[k]+=max(1,w.count(k))
                miss={w:need[w]-have[w] for w in need if need[w]>1 and have[w]>0 and need[w]>have[w] and w!='pe'}
                if miss: tot+=sum(miss.values()); out.append((i,o['pali'][:60],miss))
            grp=[];split=False
    grand+=tot
    print(f'== {lid}: 모자란 반복 {tot}')
    for i,v,m in out[:400]: print(f'  [{i}] {v} → {m}')
print('합계',grand)
