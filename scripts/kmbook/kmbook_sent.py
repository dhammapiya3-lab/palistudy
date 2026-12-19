# 「경전으로 배우는 한국어」 문장마다 풀이 자료 (운영자 요청 2026-12-20 — dhammadana.kr/my/talk/ 방식)
# 구절의 한국어를 문장으로 나눠, 문장마다 ① 대역(한국어 조각 → 미얀마어) ② 로마자 ③ 처음 나온 낱말·문법 ④ ☆ 외울 문장.
# 자료: sent/<과 id>.json {"sents":[{ko, pali, mm, nis:[[조각, 미얀마어]…], v:[[기본형, 문장 속 꼴(, 이 문장 풀이)]…], g:[이름 | [이름, 보기]…], note?, star?}]}
#       sent/_vocab.json {기본형: [품사, 미얀마어 뜻, 풀이]} · sent/_grammar.json {이름: [미얀마어 설명, 보기]} — 모든 과가 함께 씀(같은 이름 = 같은 설명)
# 같은 문장은 한 번만 적는다: 문장은 한국어 글(빈칸 무시)로 찾는다.
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SDIR = os.path.join(HERE, 'sent')
POS_MY = {'명사': 'နာမ်', '동사': 'ကြိယာ', '형용사': 'နာမဝိသေသန', '부사': 'ကြိယာဝိသေသန', '대명사': 'နာမ်စား', '관형사': 'နာမ်ရှေ့ အထူးပြုစကား',
          '의존명사': 'မှီခိုနာမ်', '조사': 'ပစ္စည်း', '수사': 'ဂဏန်း', '감탄사': 'အာမေဍိတ်', '고유명사': 'အမည်နာမ်', '접사': 'ရှေ့/နောက်ဆက်', '어미': 'ကြိယာ နောက်ဆက်'}


def ns(s):
    """문장 찾기 열쇠: 빈칸을 빼고, 구절 앞뒤의 큰따옴표(말씀 전체를 감싼 것)도 뺌"""
    return re.sub(r'\s+', '', s or '').strip('"“”')


def split_ko(ko):
    """구절 한국어 → 문장 목록. 줄바꿈과 문장 끝(. ? !, 닫는 따옴표 포함) 뒤 빈칸에서 나눔"""
    out = []
    for line in (ko or '').split('\n'):
        buf = ''
        for tok in re.split(r'(\s+)', line.strip()):
            buf += tok
            if re.search(r'[.?!][”"’)]*$', tok) and not re.fullmatch(r'\(?\d+\.', tok):
                out.append(buf.strip()); buf = ''
        if buf.strip():
            out.append(buf.strip())
    return [s for s in out if s]


def _load(name, default):
    p = os.path.join(SDIR, name)
    if not os.path.exists(p):
        return default
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def load():
    """모든 문장 자료 → (과별 {ns(ko): 문장}, 낱말 사전, 문법 사전)"""
    by = {}
    if os.path.isdir(SDIR):
        for fn in sorted(os.listdir(SDIR)):
            if fn.endswith('.json') and not fn.startswith('_'):
                by[fn[:-5]] = {ns(s['ko']): s for s in _load(fn, {}).get('sents', [])}
    pool = {}  # 다른 과에 같은 문장이 있으면 그 자료를 함께 씀(오계 ↔ 팔계 등)
    for d in by.values():
        for k, s in d.items():
            pool.setdefault(k, s)
    by['*'] = pool
    return by, _load('_vocab.json', {}), _load('_grammar.json', {})


REP_MY = 'ရှေ့မှာ လေ့လာခဲ့ပြီး'          # 다시 나온 낱말 표시 (「법문집으로 배우는 한국어」 tl_learned 와 같은 말)
REP_TXT = '↩ ' + REP_MY + ' (앞에서 배움)'   # TXT 셋째 줄 — 사이트 kmbook.js 가 이 줄로 '다시 나온 낱말'을 알아봄


def words(d):
    """문장의 모든 낱말 (운영자 요청 2026-12-20 — 겹치더라도 문장마다 다시): 손 풀이 v + 다시 나온 낱말 va(tools/sent_repeat.py),
    문장 속 자리 차례 → [(기본형, 문장 속 꼴, 이 문장 풀이 또는 '')]"""
    ko, out = d['ko'], []
    for v in d.get('v', []):
        out.append((v[0], v[1], v[2] if len(v) > 2 and v[2] else ''))
    for v in d.get('va', []):
        out.append((v[0], v[1], ''))

    def at(w):
        f = re.split(r'\s*=|\s*[,/·…]', w[1])[0].strip()
        i = ko.find(f) if f else -1
        return i if i >= 0 else 10 ** 6
    return sorted(out, key=at)


def base_rom(b):
    """낱말 기본형에서 발음을 낼 부분 (뒤의 '²'·'(…)' 구분 표시 빼기)"""
    return re.sub(r'[\s¹²³⁴]*(\(.*\))?$', '', b)


def check(lid, sents, vocab, grammar):
    """한 과 자료 검사 → 문제 목록 (대역 조각을 이으면 문장과 같은지, 미얀마어 칸에 한글, 사전에 없는 낱말·문법)"""
    bad = []
    for s in sents.values():
        k = s['ko'][:20]
        if ns(''.join(a for a, _ in s.get('nis', []))) != ns(s['ko']):
            bad.append(f'{lid} 「{k}」 대역 조각을 이으면 문장과 다름')
        for a, m in s.get('nis', []):
            if re.search('[가-힣]', m):
                bad.append(f'{lid} 「{k}」 대역 미얀마어 칸에 한글: {m}')
        if re.search('[가-힣]', s.get('mm', '')):
            bad.append(f'{lid} 「{k}」 미얀마어 문장에 한글')
        for v in s.get('v', []):
            if v[0] not in vocab:
                bad.append(f'{lid} 「{k}」 낱말 사전에 없음: {v[0]}')
        for g in s.get('g', []):
            n = g if isinstance(g, str) else g[0]
            if n not in grammar:
                bad.append(f'{lid} 「{k}」 문법 사전에 없음: {n}')
    for b, (pos, mean, expl) in vocab.items():
        if pos not in POS_MY:
            bad.append(f'낱말 {b}: 품사 이름 {pos}')
    return bad
