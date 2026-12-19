#!/usr/bin/env python3
"""「경전으로 배우는 한국어」 문장마다 풀이 — 앞에서 나온 낱말도 문장마다 다시 넣기 (운영자 요청 2026-12-20,
dhammadana 「법문집으로 배우는 한국어」와 같은 방식: 사이트는 문장마다 모든 낱말, PDF 는 '앞에서 배움 (N쪽)' 한 줄)

  python3 scripts/kmbook/tools/sent_repeat.py            # 미리 보기 → /tmp/kmbook_repeat.tsv
  python3 scripts/kmbook/tools/sent_repeat.py --write    # sent/<과>.json 의 문장마다 "va" 를 새로 씀

손으로 쓴 낱말(v)은 그대로 두고, 그 문장에 들어 있는데 v 에 없는 낱말만 "va": [[기본형, 문장 속 꼴]…] 로 적는다(돌릴 때마다 새로 — 두 번 돌려도 같음).
찾는 법 ① 손으로 쓴 v 의 '문장 속 꼴'(두 글자 넘게, 한 기본형만 가리키는 것)과 어절이 같으면 그 기본형
        ② 형태소 분석(kiwipiepy)의 원형이 낱말 사전(sent/_vocab.json)에 있고 품사가 맞으면 — ¹²… 로 갈린 같은 꼴 낱말은 ① 로만
뺄 것은 SKIP(문장 열쇠 앞 20자 + 기본형)에 적는다.
"""
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
from kmbook_sent import ns, SDIR
from kiwipiepy import Kiwi

WRITE = '--write' in sys.argv
K = Kiwi()
V = json.load(open(os.path.join(SDIR, '_vocab.json'), encoding='utf-8'))
FILES = sorted(f for f in os.listdir(SDIR) if f.endswith('.json') and not f.startswith('_'))
DATA = {f: json.load(open(os.path.join(SDIR, f), encoding='utf-8')) for f in FILES}
SKIP_LESSON = {('ratana.json', '간')}   # 가야 할 그대로 간(tathāgata) — 간(肝)이 아님
SKIP = set()   # {(문장 앞 20자, 기본형)} — 잘못 잡힌 것
SKIP_FORM = {('같이', '같다'), ('나모', '나'), ('일', '일'), ('일만', '일')}   # '이와 같이'의 같이는 부사(같다의 꼴로 적힌 곳이 있어도 넣지 않음)

PUN = re.compile(r'^[\s"“”‘’(\[「『<—–-]+|[\s"“”‘’)\]」』>.,?!:;·—–-]+$')
SUP = '¹²³⁴'
TAGPOS = {'NNG': {'명사'}, 'NNP': {'고유명사', '명사'}, 'NNB': {'의존명사', '명사'}, 'NP': {'대명사'}, 'NR': {'수사'},
          'MM': {'관형사', '수사'}, 'MAG': {'부사'}, 'VV': {'동사'}, 'VA': {'형용사'}, 'IC': {'감탄사'}}

# ① 손으로 쓴 꼴 → 기본형
FORM = collections.defaultdict(set)
for d in DATA.values():
    for s in d['sents']:
        for v in s.get('v', []):
            for fm in re.split(r'\s*[,/·]\s*|\s*…\s*|\s*=\s*.*$', v[1]):
                fm = PUN.sub('', fm)
                if len(fm) >= 2 and ' ' not in fm:
                    FORM[fm].add(v[0])
FORM = {k: next(iter(b)) for k, b in FORM.items() if len(b) == 1}


def variants(w):
    return [k for k in [w] + [w + c for c in SUP] if k in V]


SEP = re.compile(r'[\s·()\[\]“”‘’"「」—–,.?!:;]+')


def parts(ko):
    """문장 → [(시작, 끝, 글)] — 빈칸·가운뎃점·괄호·따옴표로 가른 조각"""
    out, i = [], 0
    for m in SEP.finditer(ko + ' '):
        if m.start() > i:
            out.append((i, m.start(), ko[i:m.start()]))
        i = m.end()
    return out


def part_of(P, pos):
    for a, b, t in P:
        if a <= pos < b:
            return a, b, t
    return None


STEM = lambda k: k[:-1] if k.endswith('다') else k
LONG = collections.defaultdict(list)   # 첫 글자 → 사전 낱말(¹² 없는 것)
for k in V:
    if not any(c in k for c in SUP) and len(k) > 1:
        LONG[k[0]].append(k)


def longer(c, text):
    """조각 글이 c 보다 긴 사전 낱말로 시작하면 그 낱말"""
    for k in LONG.get(c[0], []):
        if k != c and len(STEM(k)) > len(STEM(c)) and STEM(k).startswith(STEM(c)) and text.startswith(STEM(k)):
            return k
    return None


def find(ko, own=()):
    """문장 → [(자리, 기본형, 꼴)] — 앞에서부터. own: 손으로 쓴 낱말의 꼴(그 조각은 손 풀이를 따름)"""
    P = parts(ko)
    toks = K.tokenize(ko)
    covered, out = set(), []
    for a, b, t in P:
        if t in own:
            covered.add(a)
    # ① 손으로 쓴 꼴
    for a, b, t in P:
        if a in covered or t not in FORM or (t, FORM[t]) in SKIP_FORM:
            continue
        tk = [x for x in toks if a <= x.start < b]
        if tk and tk[0].tag.startswith('NN') and tk[0].form != FORM[tk[0].form if False else t] and tk[0].form in V \
                and FORM[t] != tk[0].form and all(x.tag.startswith('J') for x in tk[1:]) and len(tk) > 1:
            continue      # '귀의 접촉'의 귀의 = 귀 + 의 (손 풀이의 귀의(귀의하다)가 아님)
        out.append((a, FORM[t], t)); covered.add(a)
    # ② 형태소 분석
    for j, x in enumerate(toks):
        if x.tag not in TAGPOS:
            continue
        pp = part_of(P, x.start)
        if not pp or pp[0] in covered:
            continue
        a, b, text = pp
        before = [y for y in toks[:j] if y.start >= a]
        if any(y.tag != 'SN' for y in before):
            continue      # 조각 첫머리(숫자 뒤는 됨)가 아닌 것: 계행의 행, 위없는의 없다, 염오하면서의 하다 …
        cands = []
        if x.tag in ('VV', 'VA') and j + 2 < len(toks) and toks[j + 1].form in ('어', '아') and toks[j + 2].form == '지' and toks[j + 2].tag == 'VX':
            cands.append(x.form + toks[j + 1].form + '지다')     # 끊어진 → 끊어지다
        if x.tag in ('VV', 'VA'):
            cands.append(x.form + '다')
        if x.tag in ('NNG', 'XR', 'MAG') and j + 1 < len(toks) and toks[j + 1].form == '하' and toks[j + 1].tag in ('XSV', 'XSA', 'VV'):
            cands.append(x.form + '하다')
        if x.tag not in ('VV', 'VA'):
            cands.append(x.form)
        for c in cands:
            ks = variants(c)
            if len(ks) != 1 or ks[0] != c:      # ¹² 로 갈린 낱말은 ① 로만
                continue
            want = TAGPOS[x.tag] | ({'동사', '형용사'} if c.endswith('하다') else set())
            if V[c][0] not in want:
                continue
            rest = [y for y in toks[j + 1:] if y.start < b]
            k = longer(c, text)
            if k and not (all(y.tag.startswith('J') for y in rest) and not k.endswith('다')):
                break     # 마음챙김의 마음, 평온하게의 평온 … (더 긴 낱말이 사전에 있음)
            if x.tag == 'MAG' and c == x.form and rest and rest[0].form == '하':
                break     # 가까이하다의 가까이
            if (text, c) in SKIP_FORM:
                break
            out.append((a, c, text)); covered.add(a)
            break
    return sorted(out)


rows, tot = [], 0
for f, d in DATA.items():
    for s in d['sents']:
        have = {v[0] for v in s.get('v', [])}
        va, seen = [], set()
        own = {PUN.sub('', v[1]) for v in s.get('v', [])}
        for pos, b, fm in find(s['ko'], own):
            if b in have or b in seen or (ns(s['ko'])[:20], b) in SKIP or (f, b) in SKIP_LESSON or not fm:
                continue
            seen.add(b); va.append([b, fm])
            rows.append(f'{f}\t{s["ko"][:40]}\t{b}\t{fm}\t{V[b][0]}\t{V[b][1]}')
        tot += len(va)
        if va:
            s['va'] = va
        else:
            s.pop('va', None)
    if WRITE:
        with open(os.path.join(SDIR, f), 'w', encoding='utf-8') as fp:
            json.dump(d, fp, ensure_ascii=False, indent=1); fp.write('\n')
open('/tmp/kmbook_repeat.tsv', 'w', encoding='utf-8').write('과\t문장\t기본형\t문장 속 꼴\t품사\t뜻\n' + '\n'.join(rows) + '\n')
print(f'더할 낱말 {tot}곳 (/tmp/kmbook_repeat.tsv)' + (' — 적음' if WRITE else ' — 미리 보기, --write 로 적음'))
