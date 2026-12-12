# 구절마다 빠진 낱말 카드를 같은 과의 같은 꼴 카드에서 옮겨 와 채우고, 해설 원본 단계 번호를 밀어 맞춤
# 사용: python3 fill_missing.py <저장소>/suttalog 과id ...
import json,re,sys,unicodedata,copy
from pathlib import Path
root=Path(sys.argv[1]); lids=sys.argv[2:]
def norm(s):
    s=unicodedata.normalize('NFC',(s or '').lower()).replace('ṁ','ṃ'); s=re.sub(r"[‘’'“”\"]",'',s)
    return re.findall(r'[a-zāīūṃṅñṭḍṇḷ]+',s)
def key(s): return ''.join(norm(s))
def forms(t):
    f=t.get('formInVerse'); return [x for x in (f if isinstance(f,list) else [f] if f else [])]
# 과마다 따로 정한 카드(옮기면 문맥이 맞지 않는 것) — 새 과를 채울 때 격·뜻이 달라지는 낱말은 여기에 넣는다
# 옮긴 카드는 cmt(해설)를 빼고 넣는다. 그 자리에 맞는 해설은 commentary json에 따로 넣는다
MANGALA_NOM=[
 {"type":"teach","icon":"🏆","word":"maṅgalamuttamaṃ","pronKo":"망갈라뭇따망","meaning":"최상의 축복","grammar":"연성: 중성명사 단수 주격 + 형용사 중성 단수 주격 (etaṃ의 서술어)","baseForm":"maṅgalaṃ + uttamaṃ","formNote":"maṅgalaṃ + uttamaṃ → maṅgalamuttamaṃ (끝소리 ṃ이 뒤 모음 앞에서 m으로 이어짐)\n후렴 \"etaṃ maṅgalamuttamaṃ\" = \"이것이 최상의 축복이다\"\n첫 질문 게송(brūhi maṅgalamuttamaṃ)에서는 brūhi의 목적어라 목적격이지만, 여기서는 주어 etaṃ을 풀이하는 서술어라 주격이에요.","audio":True},
 {"type":"teach","icon":"🎊","word":"maṅgalaṃ","pronKo":"망갈랑","meaning":"축복","grammar":"중성명사, 단수 주격 (etaṃ의 서술어)","label":"이루는 낱말 · maṅgalamuttamaṃ","formInVerse":"maṅgalamuttamaṃ","audio":True,"baseForm":"maṅgala","formNote":"· 경전 속에서는 maṅgalamuttamaṃ 안에 들어 있어요"},
 {"type":"teach","icon":"🥇","word":"uttamaṃ","pronKo":"웃따망","meaning":"으뜸인","grammar":"형용사, 중성 단수 주격 (maṅgalaṃ을 꾸밈)","label":"이루는 낱말 · maṅgalamuttamaṃ","formInVerse":"maṅgalamuttamaṃ","audio":True,"baseForm":"uttama","formNote":"· ud(위로)에서 온 꼴\n· 경전 속에서는 maṅgalamuttamaṃ 안에 들어 있어요"},
]
SPECIAL={('mangala','maṅgalamuttamaṃ'):MANGALA_NOM}
# 원본 카드가 없거나 구절 카드만 있어 옮길 수 없던 낱말(2026-12-12 새로 씀)
MORE={
"sn56-11|saddamanussāvesuṃ": [
{
"type": "teach",
"icon": "📢",
"word": "saddamanussāvesuṃ",
"pronKo": "삿다마눗사-웨-숭",
"meaning": "소리를 외쳐 알렸다",
"grammar": "연성: saddaṃ(남성명사, 단수 목적격) + anussāvesuṃ(동사 사역, 아오리스트 3인칭 복수)",
"baseForm": "saddaṃ + anussāvesuṃ",
"audio": True,
"formNote": "saddaṃ anussāvesuṃ → saddamanussāvesuṃ (ṃ이 모음 앞에서 m)\nanussāveti = anu + √su의 사역 \"널리 알리다\"\n(\"saddamanussāveti\"라는 한 동사가 있는 것이 아님)"
},
{
"type": "teach",
"icon": "🔊",
"word": "saddaṃ",
"pronKo": "삿당",
"meaning": "소리를",
"grammar": "남성명사, 단수 목적격",
"label": "이루는 낱말 · saddamanussāvesuṃ",
"formInVerse": "saddamanussāvesuṃ",
"audio": True,
"baseForm": "sadda",
"formNote": "· 원형: sadda (소리)\n· anussāvesuṃ(외쳐 알렸다)의 목적어\n· 경전 속에서는 saddamanussāvesuṃ 안에 들어 있어요"
},
{
"type": "teach",
"icon": "📢",
"word": "anussāvesuṃ",
"pronKo": "아눗사-웨-숭",
"meaning": "외쳐 알렸다",
"grammar": "동사(사역), 아오리스트 3인칭 복수",
"label": "이루는 낱말 · saddamanussāvesuṃ",
"audio": True,
"baseForm": "anu(따라) + √su(듣다) + āpe(사역) + suṃ",
"formInVerse": "saddamanussāvesuṃ",
"formNote": "· anussāveti(널리 알리다)의 아오리스트 3인칭 복수\n· 경전 속에서는 saddamanussāvesuṃ 안에 들어 있어요"
}
],
"mn10|muttanti": [
{
"type": "teach",
"icon": "🚽",
"word": "muttanti",
"pronKo": "뭇딴띠",
"meaning": "\"오줌\"이라고",
"grammar": "중성명사, 단수 주격 + 인용 ti",
"baseForm": "muttaṃ + ti",
"audio": True,
"formNote": "muttaṃ + ti → muttanti (인용 ti 앞에서 끝소리 ṃ이 n으로 바뀜)\n· 서른두 가지 몸의 부분을 늘어놓은 끝 — '…muttaṃ'이라고 관찰한다"
},
{
"type": "teach",
"icon": "🚽",
"word": "muttaṃ",
"pronKo": "뭇땅",
"meaning": "오줌",
"grammar": "중성명사, 단수 주격",
"label": "이루는 낱말 · muttanti",
"formInVerse": "muttanti",
"audio": True,
"baseForm": "mutta",
"formNote": "· 원형: mutta (오줌)\n· 경전 속에서는 muttanti 안에 들어 있어요"
},
{
"type": "teach",
"icon": "💬",
"word": "ti",
"pronKo": "띠",
"meaning": "~라고",
"grammar": "불변화사 (iti의 줄임꼴)",
"label": "이루는 낱말 · muttanti",
"formInVerse": "muttanti",
"audio": True,
"baseForm": "iti",
"formNote": "· 인용을 끝맺는 말\n· 경전 속에서는 muttanti 안에 들어 있어요"
}
]
}
for k,v in MORE.items():
    a,b=k.split('|'); SPECIAL[(a,b)]=v
report=[]
def contig(a,b):
    return any(list(b[i:i+len(a)])==a for i in range(len(b)-len(a)+1))
for lid in lids:
    f=root/f'src/features/lessons/lesson-data-{lid}.ts'
    lines=f.read_text(encoding='utf-8').split('\n')
    idx=[i for i,x in enumerate(lines) if x.strip().startswith('{"type"')]
    cs=[json.loads(lines[i].strip().rstrip(',')) for i in idx]
    indent=re.match(r'\s*',lines[idx[0]]).group(0)
    # 옮겨 올 원본: 같은 꼴의 첫 '머리' 카드(+ 뒤따르는 이루는 낱말 카드 — 넣을 때는 머리 카드만 씀)
    def source(w,vt=()):
        for j,t in enumerate(cs):
            if t['type']=='teach' and not t.get('label','').startswith('이루는 낱말') and key(t['word'])==w:
                parts=[]; k=j+1
                while k<len(cs) and cs[k]['type']=='teach' and cs[k].get('label','')=='이루는 낱말 · '+t['word']:
                    parts.append(cs[k]); k+=1
                return [t]+parts
        for j,t in enumerate(cs):  # 그 낱말이 든 구절·연성 카드
            if t['type']=='teach' and not t.get('label','').startswith('이루는 낱말') and ' ' in t['word'].strip() and w in norm(t['word']) and contig(norm(t['word']),vt):
                parts=[]; k=j+1
                while k<len(cs) and cs[k]['type']=='teach' and cs[k].get('label','')=='이루는 낱말 · '+t['word']:
                    parts.append(cs[k]); k+=1
                return [t]+parts
        for t in cs:  # 이루는 낱말 카드로만 있는 꼴
            if t['type']=='teach' and key(t['word'])==w: return [t]
        return None
    inserts={}  # 카드 번호(삽입 앞자리) → 새 카드들
    start=0
    for vi,o in enumerate(cs):
        if o['type']!='verse': continue
        grp=[(j,cs[j]) for j in range(start,vi) if cs[j]['type']=='teach']
        start=vi+1
        if not grp: continue
        toks=norm(o['pali'])
        have=set()
        for _,t in grp:
            w=norm(t['word']); have.add(''.join(w)); have.update(w)
            for ff in forms(t): have.add(key(ff)); have.update(norm(ff))
        miss=list(dict.fromkeys(w for w in toks if w not in have and w!='pe'))
        if not miss: continue
        # 구절 속 위치
        def pos_of(t):
            for c in [key(x) for x in forms(t)]+[key(t['word'])]+norm(t['word']):
                if c in toks: return toks.index(c)
            return None
        gpos=[]; last=-1
        for j,t in grp:
            p=pos_of(t)
            if t.get('label','').startswith('이루는 낱말') or p is None: p=last
            gpos.append((j,p,t)); last=p
        lines_v=o['pali'].split('\n')
        covered=set()
        for w in miss:
            if w in covered: continue
            new=SPECIAL.get((lid,w)) or source(w,toks)
            if new:
                for x in new:
                    if not x.get('label','').startswith('이루는 낱말'): covered.update(norm(x['word'])); covered.add(key(x['word']))
            if not new: report.append(f'{lid} [{vi}] {w}: 원본 카드 없음'); continue
            # 반복 낱말에는 이루는 낱말 카드를 붙이지 않는다 — 머리 카드만 옮김(운영자 결정 2026-12-12).
            # 머리 카드 없이 이루는 낱말 카드만 옮겨 오는 경우(홀로 선 카드로 바뀜)는 그대로 둔다
            if not new[0].get('label','').startswith('이루는 낱말'):
                new=[x for x in new if not x.get('label','').startswith('이루는 낱말')]
            new=[copy.deepcopy(x) for x in new]
            # 경전 속 문장: 그 과가 줄 단위로 쓰면 그 낱말이 든 줄, 아니면 구절 전체
            src_full=all(t.get('verseLine')==o['pali'] for _,t in grp)
            line=o['pali'] if src_full else next((l for l in lines_v if w in norm(l) or any(w==key(x) for x in [l])),o['pali'])
            for n in new:
                n['verseLine']=line; n['verseLineKo']=o['translation']
                for k in ('cmt','occurrence','quizWord'): n.pop(k,None)
                if not n.get('label','').startswith('이루는 낱말'): n.pop('label',None)
            p=toks.index(w)
            at=next((j for j,pp,t in gpos if pp>p and not t.get('label','').startswith('이루는 낱말')),vi)
            inserts.setdefault(at,[]).extend(new)
            report.append(f'{lid} [{vi}] +{w} ({len(new)}장) ← {"새로 씀" if (lid,w) in SPECIAL else "같은 과 카드"}')
    if not inserts: continue
    # 파일에 끼우기
    out=[]; ci=0; shift={}; added=0
    pos_line={i:n for n,i in enumerate(idx)}
    for li,x in enumerate(lines):
        if li in pos_line:
            n=pos_line[li]
            for nc in inserts.get(n,[]):
                out.append(indent+json.dumps(nc,ensure_ascii=False)+','); added+=1
            shift[n]=added
        out.append(x)
    f.write_text('\n'.join(out),encoding='utf-8')
    cf=root/f'scripts/commentary/{lid}.json'
    if cf.exists():
        d=json.loads(cf.read_text(encoding='utf-8'))
        for e in d: e['raw']+=shift[e['raw']]
        cf.write_text('[\n'+',\n'.join(json.dumps(e,ensure_ascii=False) for e in d)+'\n]\n',encoding='utf-8')
    report.append(f'== {lid}: {added}장 넣음')
print('\n'.join(report))
