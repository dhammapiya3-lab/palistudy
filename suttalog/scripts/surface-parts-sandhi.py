"""'이루는 낱말'(🧩) 카드를 경전에 실제로 쓰인 꼴로 (연성 덩어리) — 원형은 문법 더 보기(baseForm·formNote)에
P = (과, 덩어리 낱말, [(실제 꼴, 뜻, 문법, 원형 설명)])  ※ 원형 설명이 None이면 원형=실제 꼴
실행: python3 scripts/surface-parts-sandhi.py [단계]  (sandhi=1단계 연성 — 이미 적용됨, phrase=2단계 띄어 쓴 구절 — 이미 적용됨, comp=3단계 복합어)"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
L = HERE.parent / 'src/features/lessons'; C = HERE / 'commentary'
sys.path.insert(0, str(HERE.parent.parent / 'scripts')); sys.path.insert(0, str(HERE))
from pali_hangul import to_hangul
M = '이루는 낱말'
K = lambda w: re.sub(r'[^a-zāīūṃṅñṭḍṇḷ]', '', w.lower())
P = [
 ('mangala','tenupasaṅkami',[('tena','그곳으로, 그분께','지시대명사, 도구격 단수 (부사로 쓰임)','ta (그)'),('upasaṅkami','다가갔다','동사, 아오리스트 3인칭 단수','upasaṅkamati (다가가다)')]),
 ('mangala','sabbatthamaparājitā',[('sabbattha','어디서나','부사',None),('aparājitā','패하지 않는 이들','과거분사, 남성 주격 복수','aparājita (패하지 않은) = a(아님) + parājita(패한)')]),
 ('metta','yanta',[('yaṃ','~인 것은','관계대명사, 중성 주격 단수','ya (~인 것)'),('taṃ','그것을','지시대명사, 중성 목적격 단수','ta (그것)')]),
 ('metta','cassa',[('ca','그리고','접속 불변화사',None),('assa','~이어야 한다, ~일 것이다','동사, 원망형 3인칭 단수','atthi (있다, √as)')]),
 ('metta','kulesvananugiddho',[('kulesu','가정들에','중성명사, 처소격 복수','kula (가정, 가문)'),('ananugiddho','탐착하지 않는','과거분사, 남성 주격 단수','anugiddha (탐착한) 앞에 an(아님)')]),
 ('metta','pāṇabhūtatthi',[('pāṇabhūtā','살아 있는 존재들이','복합어, 남성 주격 복수','pāṇabhūta = pāṇa(생명) + bhūta(존재)'),('atthi','있다','동사, 현재 3인칭 단수','atthi (있다, √as)')]),
 ('metta','vanavasesā',[('vā','또는','불변화사',None),('anavasesā','남김없이 (모두)','형용사, 남성 주격 복수','anavasesa (남김없는) = an(아님) + avasesa(나머지)')]),
 ('metta','yeva',[('ye','~인 자들은','관계대명사, 남성 주격 복수','ya (~인 것)'),('va','또는, ~이거나','불변화사(vā의 단축형)','vā (또는)')]),
 ('metta','puttamāyusā',[('puttaṃ','아들을','남성명사, 목적격 단수','putta (아들)'),('āyusā','목숨으로써','중성명사, 도구격 단수','āyu (목숨)')]),
 ('metta','ekaputtamanurakkhe',[('ekaputtaṃ','외아들을','남성명사(복합어), 목적격 단수','ekaputta (외아들) = eka(하나) + putta(아들)'),('anurakkhe','보호하듯이, 보호하기를','동사, 원망형 3인칭 단수','anurakkhati (보호하다) = anu(따라) + √rakkh(지키다)')]),
 ('metta','jātuggabbhaseyya',[('jātu','결코','강조 불변화사',None),('gabbhaseyyaṃ','모태에 듦을','여성명사(복합어), 목적격 단수 — 운율 때문에 끝의 ṃ이 빠짐','gabbhaseyyā (모태에 듦) = gabbha(모태) + seyyā(누움)')]),
 ('mn10','panetaṃ',[('pana','그런데, 한편','불변화사',None),('etaṃ','이것은','지시대명사, 중성 주격 단수','eta (이것)')]),
 ('mn10','yāyaṃ',[('yā','~인 (것)','관계대명사, 여성 주격 단수','ya (~인 것)'),('ayaṃ','이것은','지시대명사, 여성 주격 단수','ima (이것)')]),
 ('mn10','panesā',[('pana','그런데, 한편','불변화사',None),('esā','이것은','지시대명사, 여성 주격 단수','eta (이것)')]),
 ('mn10','tassāyeva',[('tassā','그것의','지시대명사, 여성 소유격 단수','ta (그것)'),('eva','바로, 오직','강조 불변화사',None)]),
 ('mn10','ayameva',[('ayaṃ','이것이','지시대명사, 남성 주격 단수','ima (이것)'),('eva','바로, 오직','강조 불변화사',None)]),
 ('ratana','samādhimānantarikaññamāhu',[('samādhiṃ','삼매를','남성명사, 목적격 단수','samādhi (삼매)'),('ānantarikaṃ','즉시 결과를 주는','형용사, 남성 목적격 단수','ānantarika (즉시 결과를 주는) = an(아님) + antarika(사이의)'),('yaṃ','~인 것을','관계대명사, 남성 목적격 단수 (samādhiṃ을 가리킴)','ya (~인 것)'),('āhu','말한다, 부른다','동사, 완료 3인칭 복수',None)]),
 ('ratana','Yathindakhīlo',[('yathā','~처럼, ~듯이','부사',None),('indakhīlo','성문 기둥이','남성명사(복합어), 주격 단수','indakhīla (성문 기둥) = inda(인드라) + khīla(기둥)')]),
 ('ratana','yadatthi',[('yad','~인 것은','관계대명사, 중성 주격 단수 (yaṃ이 모음 앞에서 yad)','ya (~인 것)'),('atthi','있다','동사, 현재 3인칭 단수','atthi (있다, √as)')]),
 ('ratana','virattacittāyatike',[('virattacittā','마음이 탐욕을 떠난 이들','소유복합어, 남성 주격 복수','virattacitta = viratta(탐욕이 빛바랜) + citta(마음)'),('āyatike','미래의','형용사, 처소격 단수 (bhavasmiṃ을 꾸밈)','āyatika (미래의)')]),
 ('sn22-59','vāti',[('vā','또는','불변화사',None),('iti','~라고','불변화사',None)]),
 ('sn22-59','panāniccaṃ',[('pana','그런데, 한편','불변화사',None),('aniccaṃ','무상한 것은','형용사, 중성 주격 단수','anicca (무상한) = a(아님) + nicca(영원한)')]),
 ('sn22-59','Tasmātiha',[('tasmā','그러므로','대명사, 탈격 단수 (부사로 쓰임)','ta (그것)'),('iha','여기서','불변화사',None)]),
 ('sn22-59','netaṃ',[('na','아니다, ~않다','부정 불변화사',None),('etaṃ','이것은','지시대명사, 중성 주격 단수','eta (이것)')]),
 ('sn22-59','nesohamasmi',[('na','아니다, ~않다','부정 불변화사',None),('eso','이것은','지시대명사, 남성 주격 단수','eta (이것)'),('ahaṃ','나','대명사, 1인칭 주격 단수',None),('asmi','~이다 (나는)','동사, 현재 1인칭 단수','atthi (있다, √as)')]),
 ('sn22-59','meso',[('me','나의','대명사, 1인칭 소유격 단수','ahaṃ (나)'),('eso','이것은','지시대명사, 남성 주격 단수','eta (이것)')]),
 ('sn22-59','evametaṃ',[('evaṃ','이와 같이','부사',None),('etaṃ','이것은','지시대명사, 중성 주격 단수 (daṭṭhabbaṃ의 주어)','eta (이것)')]),
 ('sn56-11','cāyaṃ',[('ca','그리고','접속 불변화사',None),('ayaṃ','이것은','지시대명사, 남성 주격 단수','ima (이것)')]),
 ('sn56-11','Ayameva',[('ayaṃ','이것이','지시대명사, 남성 주격 단수','ima (이것)'),('eva','바로, 오직','강조 불변화사',None)]),
 ('sn56-11','yampicchaṃ',[('yaṃ','~인 것을','관계대명사, 중성 목적격 단수','ya (~인 것)'),('pi','~도','강조 불변화사','api (~도)'),('icchaṃ','원하면서','현재분사, 남성 주격 단수','icchati (원하다)')]),
 ('sn56-11','yāyaṃ',[('yā','~인 (것)','관계대명사, 여성 주격 단수','ya (~인 것)'),('ayaṃ','이것은','지시대명사, 여성 주격 단수','ima (이것)')]),
 ('sn56-11','tassāyeva',[('tassā','그것의','지시대명사, 여성 소유격 단수','ta (그것)'),('eva','바로, 오직','강조 불변화사',None)]),
 ('sn56-11','panidaṃ',[('pana','그런데, 한편','불변화사',None),('idaṃ','이것은','지시대명사, 중성 주격 단수','ima (이것)')]),
 ('sn56-11','Yāvakīvañca',[('yāvakīvaṃ','~하는 동안','부사','yāva(~까지) + kīva(얼마나)'),('ca','그리고','접속 불변화사',None)]),
 ('sn56-11','neva',[('na','아니다, ~않다','부정 불변화사',None),('eva','바로, 오직','강조 불변화사',None)]),
 ('sn56-11','tāvāhaṃ',[('tāva','그만큼, 그때까지','부사',None),('ahaṃ','나는','대명사, 1인칭 주격 단수',None)]),
 ('sn56-11','athāhaṃ',[('atha','그때, 그러자','불변화사',None),('ahaṃ','나는','대명사, 1인칭 주격 단수',None)]),
 ('sn56-11','pāturahosi',[('pātu','드러나게','부사',None),('ahosi','~이었다, 되었다','동사, 아오리스트 3인칭 단수','hoti (있다, 되다)')]),
 ('sn56-11','tveva',[('ti','~라고','인용 불변화사 (iti의 줄임꼴)','iti (~라고)'),('eva','바로, 오직','강조 불변화사',None)]),
 ('trisarana','Dutiyampi',[('dutiyaṃ','둘째로','부사, 목적격 단수','dutiya (둘째의)'),('pi','~도','불변화사 (api의 줄임꼴)','api (~도)')]),
 ('trisarana','Tatiyampi',[('tatiyaṃ','셋째로','부사, 목적격 단수','tatiya (셋째의)'),('pi','~도','불변화사 (api의 줄임꼴)','api (~도)')]),
]

def run(P, tag, keep_note=False):
    by = {}
    for p in P: by.setdefault(p[0], []).append(p)
    total = {'changed': 0, 'added': 0, 'removed': 0, 'skipped': 0}
    for lid, plans in by.items():
        f = L / f'lesson-data-{lid}.ts'; lines = f.read_text(encoding='utf-8').split('\n')
        idx = [i for i, l in enumerate(lines) if l.strip().startswith('{"type"')]
        objs = [json.loads(lines[i].strip().rstrip(',')) for i in idx]
        assert idx == list(range(idx[0], idx[0] + len(idx)))
        new = []; old2new = {}; i = 0; plan = {p[1]: p[2] for p in plans}
        while i < len(objs):
            o = objs[i]
            if o['type'] == 'teach' and not o.get('label', '').startswith(M) and o['word'] in plan:
                pieces = plan.pop(o['word'])
                old2new[i] = len(new); new.append(o)
                j = i + 1; kids = []
                while j < len(objs) and objs[j].get('label', '').startswith(M): kids.append((j, objs[j])); j += 1
                # 뒤에 이어지는 본 카드들 (이미 따로 가르치는 낱말)
                after = [K(x['word']) for x in objs[j:j + 6] if x['type'] == 'teach' and not x.get('label', '').startswith(M)]
                used = set()
                for (w, mean, gram, orig) in pieces:
                    if orig == 'KEEP':  # 3단계: 이미 있는 낱말 카드를 그대로 둠
                        k, c = next((k, c) for k, c in kids if k not in used and K(c['word']) == K(w))
                        used.add(k); old2new[k] = len(new); new.append(c); continue
                    # 같은 원형/꼴의 옛 카드 찾기
                    cand = [(k, c) for k, c in kids if k not in used and (K(c['word']) == K(w) or (orig and K(c['word']) == K(orig.split(' ')[0])))]
                    if K(w) in after:  # 바로 뒤에 본 카드로 나오면 이 낱말 카드는 만들지 않음
                        total['skipped'] += 1; continue
                    if cand: k, c = cand[0]; used.add(k); c = dict(c); old2new[k] = len(new)
                    else: c = {kk: v for kk, v in kids[0][1].items()} if kids else {}
                    base = {'type': 'teach', 'icon': '🧩', 'word': w, 'pronKo': to_hangul(w), 'meaning': mean, 'grammar': gram,
                            'label': f'{M} · {o["word"]}'}
                    for kk in ('verseLine', 'verseLineKo', 'occurrence'):
                        if o.get(kk): base[kk] = o[kk]
                    if o.get('verseLine'): base['formInVerse'] = o.get('formInVerse') or o['word']
                    base['audio'] = True
                    note = []
                    if orig: note.append(f'· 원형: {orig}')
                    if keep_note and cand:  # 옛 설명(복합어 종류·어원 등)은 살림
                        note += [x for x in c.get('formNote', '').split('\n') if x and not x.startswith(('· 원형', '· 경전 속에서는'))]
                    old_b = c.get('baseForm') if cand else None
                    if old_b and old_b not in (orig or ''): base['baseForm'] = old_b
                    elif orig: base['baseForm'] = orig
                    note.append(f'· 경전 속에서는 {o["word"]} 안에 들어 있어요')
                    base['formNote'] = '\n'.join(note)
                    for kk in ('cmt', 'buddhism'):
                        if cand and c.get(kk): base[kk] = c[kk]
                        elif not cand and kk == 'cmt' and kids and kids[0][1].get('cmt'): base['cmt'] = kids[0][1]['cmt']
                    if cand and (c['word'] != w): total['changed'] += 1
                    if not cand: total['added'] += 1
                    new.append(base)
                total['removed'] += len([k for k, _ in kids if k not in used])
                i = j; continue
            old2new[i] = len(new); new.append(o); i += 1
        assert not plan, ('못 찾음', lid, list(plan))
        ind = lines[idx[0]][:len(lines[idx[0]]) - len(lines[idx[0]].lstrip())]
        last_comma = lines[idx[-1]].rstrip().endswith(',')
        nl = [ind + json.dumps(x, ensure_ascii=False) + ',' for x in new]
        if not last_comma: nl[-1] = nl[-1].rstrip(',')
        lines = lines[:idx[0]] + nl + lines[idx[-1] + 1:]
        f.write_text('\n'.join(lines), encoding='utf-8')
        cf = C / f'{lid}.json'
        if cf.exists():
            d = json.loads(cf.read_text(encoding='utf-8'))
            d2 = []
            for e in d:
                if e['raw'] in old2new:
                    e = dict(e, raw=old2new[e['raw']], word=new[old2new[e['raw']]]['word']); d2.append(e)
            cf.write_text('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False) for e in d2) + '\n]\n', encoding='utf-8')
    print(tag, total)

from surface_parts_phrase import P2
from surface_parts_comp import P3
STAGES = {'sandhi': (P, '연성'), 'phrase': (P2, '구절'), 'comp': (P3, '복합어', True)}
if __name__ == '__main__':
    run(*STAGES[sys.argv[1]])
