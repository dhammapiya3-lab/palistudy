"""빠진 '이루는 낱말'(🧩) 카드 보충 (2026-11-30) — 복합어·연성 덩어리를 이루는 낱말 가운데
같은 묶음 어디에도 카드가 없던 것만. 이미 넣었으면 다시 넣지 않음. 뜻 깊이 이해하기(commentary) raw 번호도 함께 고침.
실행: python3 scripts/add-missing-parts.py"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
LESSONS = HERE.parent / 'src/features/lessons'
sys.path.insert(0, str(HERE.parent.parent / 'scripts'))
from pali_hangul import to_hangul
MARK = '이루는 낱말'
IN = lambda f: f'· 경전 속에서는 {f} 안에 들어 있어요'

# (과, 덩어리 낱말, 이 🧩 카드 뒤에 넣기(None이면 덩어리 바로 뒤), [카드])
SPEC = [
 ('metta', 'Karaṇīyamatthakusalena', 'karaṇīyaṃ', [
   dict(word='attha', meaning='이익, 이로움', grammar='남성명사', baseForm='√ar(움직이다, 이르다) + tha',
        formNote='· 복합어 atthakusala(이익에 능숙한)의 앞 낱말이라 어간 꼴 그대로\n' + IN('Karaṇīyamatthakusalena')),
   dict(word='kusalena', meaning='능숙한 이에 의해', grammar='형용사(명사처럼 쓰임), 남성 단수 도구격', baseForm='kusala (능숙한, 유익한)',
        formNote='· kusala → kusalena (-a → -ena): 단수 도구격 — 미래수동분사(의무분사)의 행위자 "~에 의해"\n· 복합어는 맨 끝 낱말만 꼴이 바뀌어요: atthakusalena = attha + kusalena\n' + IN('Karaṇīyamatthakusalena'))]),
 ('metta', 'cassa', None, [
   dict(word='assa', meaning='~이어야 한다, ~일 것이다', grammar='동사, 원망형 3인칭 단수', baseForm='√as(있다) + a',
        formNote='· atthi(있다)의 원망형 3인칭 단수\n· ca + assa → cassa (a + a가 하나로)\n' + IN('cassa'))]),
 ('ratana', 'samādhimānantarikaññamāhu', 'ānantarika', [
   dict(word='yaṃ', meaning='~인 것을', grammar='관계대명사, 남성 단수 목적격 (samādhiṃ을 가리킴)', baseForm='ya + aṃ',
        formNote='· ānantarikaṃ + yaṃ → ānantarikaññaṃ (ṃ + y → ññ)\n' + IN('samādhimānantarikaññamāhu'))]),
 ('ratana', 'sīlabbataṃ', 'sīla', [
   dict(word='vataṃ', meaning='의례, 서계(誓戒)', grammar='중성명사, 단수 주격', baseForm='vata (의례, 맹세하고 지키는 행)',
        formNote='· 복합어 안에서는 v가 bb로 바뀌어 -bbata (sīla + vata → sīlabbata)\n· 끝 낱말이라 꼴이 바뀜: vataṃ, 단수 주격\n' + IN('sīlabbataṃ'))]),
 ('mn10', 'tamenaṃ', 'taṃ', [
   dict(word='enaṃ', meaning='그것을 (앞에서 말한)', grammar='지시대명사, 단수 목적격', baseForm='ena (그, 앞에서 말한 것)',
        formNote='· taṃ + enaṃ → tamenaṃ (모음 앞의 ṃ은 m)\n' + IN('tamenaṃ'))]),
 ('mn10', 'pātubhāvo', None, [
   dict(word='pātu', meaning='드러나게, 밖으로', grammar='부사(불변화사)', baseForm='pātu',
        formNote='· 복합어 pātubhāva(나타남)의 앞 낱말\n' + IN('pātubhāvo')),
   dict(word='bhāvo', meaning='됨, 생겨남', grammar='남성명사, 단수 주격', baseForm='√bhū(있다, 되다) + a',
        formNote='· bhāva → bhāvo (-a → -o): 단수 주격\n· 복합어는 맨 끝 낱말만 꼴이 바뀌어요: pātubhāvo = pātu + bhāvo\n' + IN('pātubhāvo'))]),
 ('mn10', 'upādisese', None, [
   dict(word='upādi', meaning='취착 (다시 태어남의 연료)', grammar='남성명사', baseForm='upa + ā + √dā(잡다) + i',
        formNote='· 복합어 upādisesa(취착의 잔여)의 앞 낱말\n' + IN('upādisese')),
   dict(word='sese', meaning='남은 것이 (있을 때)', grammar='남성명사, 단수 처소격', baseForm='sesa (남은 것, 잔여)',
        formNote='· sesa → sese (-a → -e): 단수 처소격 — sati와 함께 절대 처소격\n· 복합어는 맨 끝 낱말만 꼴이 바뀌어요: upādisese = upādi + sese\n' + IN('upādisese'))]),
 ('sn22-59', 'pañcavaggiye', None, [
   dict(word='pañca', meaning='다섯', grammar='수사', baseForm='pañca', formNote='· 복합어 pañcavaggiya(다섯 무리인)의 앞 낱말\n' + IN('pañcavaggiye')),
   dict(word='vaggiye', meaning='무리에 속한 이들을', grammar='형용사, 남성 복수 목적격', baseForm='vaggiya (무리에 속한: vagga 무리 + -iya)',
        formNote='· vaggiya → vaggiye (-a → -e): 복수 목적격\n' + IN('pañcavaggiye'))]),
 ('sn56-11', 'pañcavaggiye', None, [
   dict(word='pañca', meaning='다섯', grammar='수사', baseForm='pañca', formNote='· 복합어 pañcavaggiya(다섯 무리인)의 앞 낱말\n' + IN('pañcavaggiye')),
   dict(word='vaggiye', meaning='무리에 속한 이들을', grammar='형용사, 남성 복수 목적격', baseForm='vaggiya (무리에 속한: vagga 무리 + -iya)',
        formNote='· vaggiya → vaggiye (-a → -e): 복수 목적격\n' + IN('pañcavaggiye'))]),
 ('sn56-11', 'appaṭivattiyaṃ', None, [
   dict(word='paṭivattiyaṃ', meaning='되돌릴 수 있는', grammar='미래수동분사(의무분사), 중성 단수 주격', baseForm='paṭi(거슬러) + √vatt(구르다) + iya',
        formNote='· a(아님) + paṭivattiya → appaṭivattiya (자음이 겹침)\n' + IN('appaṭivattiyaṃ'))]),
 ('mangala', 'bāhusaccaṃ', None, [
   dict(word='bahu', meaning='많은', grammar='형용사', baseForm='bahu',
        formNote='· bahussuta(많이 들은) = bahu + suta — 여기에서 bāhusacca(많이 들음)가 나옴\n' + IN('bāhusaccaṃ')),
   dict(word='suta', meaning='들은, 배운', grammar='과거분사', baseForm='√su(듣다) + ta(과거분사 어미)',
        formNote='· suṇāti(듣다)의 과거분사\n· bahussuta(많이 들은) = bahu + suta\n' + IN('bāhusaccaṃ'))]),
 ('mangala', 'sovacassatā', None, [
   dict(word='vaca', meaning='말', grammar='형용사', baseForm='√vac(말하다) + a',
        formNote='· suvaca(말을 잘 듣는, 가르치기 쉬운) = su(잘) + vaca(말)\n' + IN('sovacassatā'))]),
]

def card(o, c):
    x = {'type': 'teach', 'icon': c.get('icon', '💬'), 'word': c['word'], 'pronKo': to_hangul(c['word']), 'meaning': c['meaning'],
         'grammar': c['grammar'], 'label': f'{MARK} · {o["word"]}'}
    for k in ('verseLine', 'verseLineKo'):
        if o.get(k): x[k] = o[k]
    if o.get('verseLine'): x['formInVerse'] = o.get('formInVerse') or o['word']
    x['audio'] = True
    if o.get('occurrence'): x['occurrence'] = o['occurrence']
    x['baseForm'] = c['baseForm']; x['formNote'] = c['formNote']
    if o.get('cmt'):
        x['cmt'] = [dict(e, text=f"〔이 낱말이 들어 있는 '{o['word']}'에 대한 해설〕\n" + e['text']) if not e['text'].startswith('〔') else e for e in o['cmt']]
    return x

total = 0
for lid in sorted({s[0] for s in SPEC}):
    f = LESSONS / f'lesson-data-{lid}.ts'
    lines = f.read_text(encoding='utf-8').split('\n')
    def steps(): return [(i, json.loads(l.strip().rstrip(','))) for i, l in enumerate(lines) if l.strip().startswith('{"type"')]
    old = steps(); old_ids = [id(None)] * len(old)
    # 원래 raw 번호 → 새 raw 번호 (넣은 카드 수만큼 밀림)
    inserted_at = []   # 새 카드가 들어간 '원래 raw 다음' 위치들
    for (l2, word, after, cards) in [s for s in SPEC if s[0] == lid]:
        st = steps()
        pi = next(k for k, (li, o) in enumerate(st) if o['type'] == 'teach' and o['word'] == word and not o.get('label', '').startswith(MARK))
        o = st[pi][1]
        j = pi + 1; have = []
        while j < len(st) and st[j][1].get('label', '').startswith(MARK): have.append(st[j][1]['word']); j += 1
        if after is None: pos = pi
        else: pos = pi + 1 + have.index(after)
        new = [card(o, c) for c in cards if c['word'] not in have]
        if not new: continue
        li = st[pos][0]
        ind = lines[li][:len(lines[li]) - len(lines[li].lstrip())]
        if not lines[li].rstrip().endswith(','): lines[li] = lines[li].rstrip() + ','
        add = [ind + json.dumps(c, ensure_ascii=False) + ',' for c in new]
        # 마지막 줄이 배열 끝이면 쉼표 처리
        nxt = lines[li + 1].strip() if li + 1 < len(lines) else ''
        if not nxt.startswith('{'): add[-1] = add[-1].rstrip(',')
        lines[li + 1:li + 1] = add
        inserted_at.append((pos, len(new)))
        print(lid, word, '+', [c['word'] for c in new]); total += len(new)
    # tamenaṃ의 taṃ: 여기서는 목적격
    if lid == 'mn10':
        for i, l in enumerate(lines):
            if '"word": "taṃ"' in l and '이루는 낱말 · tamenaṃ' in l:
                lines[i] = l.replace('"grammar": "대명사, 중성 단수 주격"', '"grammar": "대명사, 단수 목적격"').replace('"formNote": "· ta(그(것))의 중성 단수 주격"', '"formNote": "· ta(그(것))의 단수 목적격\\n· 경전 속에서는 tamenaṃ 안에 들어 있어요"')
    f.write_text('\n'.join(lines), encoding='utf-8')
    # 뜻 깊이 이해하기 raw 번호 고치기 (원래 순서 기준으로 넣은 위치 뒤는 밀림)
    cf = HERE / 'commentary' / f'{lid}.json'
    if cf.exists() and inserted_at:
        data = json.loads(cf.read_text(encoding='utf-8'))
        # inserted_at의 pos는 그때그때의 새 번호이므로 원래 번호로 환산하며 누적
        shifts = []; acc = 0
        for pos, n in inserted_at:
            shifts.append((pos - acc, n)); acc += n
        for e in data:
            e['raw'] += sum(n for p, n in shifts if e['raw'] > p)
        cf.write_text('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False) for e in data) + '\n]\n', encoding='utf-8')
print('합계', total)
