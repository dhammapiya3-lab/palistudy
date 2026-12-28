#!/usr/bin/env python3
"""앱에서 고친 것이 단순 화면·미얀마인용 교재(PDF·Word·TXT)·미얀마어 사이트까지 빠짐없이 갔는지 검사 (운영자 요청 2026-12-29)

  python3 scripts/kmbook/tools/sync_check.py --since <고치기 전 커밋>
  (먼저 suttalog 에서 npm ci. 고치기 전 커밋은 작업을 시작할 때의 git rev-parse HEAD)

'고칠 곳'이 모두 0 이 될 때까지 고치고 다시 돌린다. '눈으로 볼 곳'은 하나씩 읽고 맞는지 판단한다(0 이 아니어도 됨).
 고칠 곳  1 구절·낱말 짝(check.txt 와 같음)  2 문장 대역 없음  3 문장 자료 오류
          4 문법 예문·낱말 풀이·일러두기·단순 화면 글에 남은 옛말, 단순 화면에 베껴 둔 뜻이 앱과 다름
 눈으로   5 한국어는 바뀌었는데 미얀마어가 그대로인 구절·낱말  6 바뀐 구절의 미얀마어가 문장 대역의 미얀마어와 다름(겹치거나 빠진 문장이 여기서 보임)
"""
import difflib, glob, json, os, re, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
KM = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(KM))
sys.path.insert(0, KM)
from kmbook_data import build_all, ns
from kmbook_sent import load, split_ko, check as sent_check, ns as sns

if '--since' not in sys.argv:
    sys.exit(__doc__)
REF = sys.argv[sys.argv.index('--since') + 1]
sh = lambda *a, **k: subprocess.run(a, check=True, stdout=subprocess.DEVNULL, **k)


def export(root, out):
    sh('npx', 'tsx', 'scripts/export-textbook-data.mts', out, cwd=os.path.join(root, 'suttalog'))
    return json.load(open(out, encoding='utf-8'))


T = tempfile.mkdtemp()
OLD = os.path.join(T, 'old')
sh('git', '-C', ROOT, 'worktree', 'add', '-q', '--detach', OLD, REF)
try:
    os.symlink(os.path.join(ROOT, 'suttalog/node_modules'), os.path.join(OLD, 'suttalog/node_modules'))
    new, old = export(ROOT, T + '/new.json'), export(OLD, T + '/old.json')
    old_mm = {os.path.basename(f)[:-5]: json.load(open(f, encoding='utf-8')) for f in glob.glob(OLD + '/scripts/kmbook/mm/[a-z]*.json')}
    old_sent = {}
    for f in glob.glob(OLD + '/scripts/kmbook/sent/[a-z]*.json'):
        i = os.path.basename(f)[:-5]
        old_sent[i] = {sns(x['ko']): x for x in json.load(open(f, encoding='utf-8'))['sents']}
        old_sent.setdefault('*', {}).update({k: x for k, x in old_sent[i].items() if k not in old_sent.get('*', {})})
finally:
    sh('git', '-C', ROOT, 'worktree', 'remove', '--force', OLD)

fix, look = [], []
lessons, chk = build_all(T + '/new.json')
fix += ['[1] ' + c for c in chk]
by, vocab, grammar = load()
for L in lessons:
    have = {**by['*'], **by.get(L['id'], {})}
    for b in L['blocks']:
        if 'verse' in b:
            fix += [f"[2] {L['id']} 대역 없음: {s}" for s in split_ko(b['verse']['ko']) if sns(s) not in have]
fix += ['[3] ' + b for i, s in by.items() if i != '*' for b in sent_check(i, s, vocab, grammar)]

# 앱에서 없어진 말: 예전 번역·뜻의 낱말(띄어쓰기 단위) 가운데 지금 앱 번역·뜻 어디에도 없는 것
WORD = re.compile(r'[가-힣]+')
val = lambda s: (s.get('translation') if s.get('type') == 'verse' else s.get('meaning')) or ''
key = lambda s: ns(s.get('pali') if s.get('type') == 'verse' else s.get('word'))
every = lambda app: '\n'.join(val(s) for l in app for s in l['steps'])
NOW, WAS = every(new), every(old)
gone = {w for w in WORD.findall(WAS) if len(w) > 1 and w not in NOW}
# 두 낱말 이어진 말('높은 자리'처럼 낱말은 남았어도 이어진 말은 없어진 것) — 바뀐 구절·카드에서만
pairs = lambda t: {' '.join(p) for ln in re.split(r'[^가-힣 ]', t) for w in [ln.split()] for p in zip(w, w[1:])}
gone2 = {p for p in pairs(WAS) if p not in NOW}


def stale(where, text):
    t = text or ''
    hit = [w for w in WORD.findall(t) if w in gone] + [p for p in pairs(t) if p in gone2]
    if hit:
        fix.append(f"[4] {where} | 옛말 {' · '.join(dict.fromkeys(hit))} | {t[:160]}")


for L in new:
    p = os.path.join(KM, 'mm', L['id'] + '.json')
    if not os.path.exists(p):
        continue
    m = json.load(open(p, encoding='utf-8'))
    for g in m['grammar']:
        for k in ('title', 'body', 'example'):
            stale(f"mm/{L['id']} 문법 {g['no']} {k}", g[k])
    for x in m['vocab']:
        stale(f"mm/{L['id']} 낱말표", x['ko'])
    stale(f"mm/{L['id']} 어순", json.dumps(m.get('word_order') or '', ensure_ascii=False))
    for s in json.load(open(os.path.join(KM, 'sent', L['id'] + '.json'), encoding='utf-8'))['sents']:
        w = f"sent/{L['id']} 「{s['ko'][:20]}」"
        stale(w + ' 메모', s.get('note'))
        for v in s.get('v', []):
            stale(w + ' 낱말', ' / '.join(v[2:]))  # 기본형·문장 속 꼴은 문장과 함께 [3]이 봄
        for v in s.get('g', []):
            stale(w + ' 문법', v if isinstance(v, str) else v[1])
for n, d in (('_vocab', vocab), ('_grammar', grammar)):
    for k, v in d.items():
        stale(f'sent/{n} {k}', ' / '.join(v[1:] if n == '_vocab' else v))
stale('mm/_front', json.dumps(json.load(open(os.path.join(KM, 'mm/_front.json'), encoding='utf-8')), ensure_ascii=False))
APP = {}
for l in new:
    for x in l['steps']:
        if x.get('type') == 'verse':
            APP.setdefault(key(x), []).append(val(x))
# 단순 화면: 과 내용은 일반 화면과 같은 자료를 읽음 → 따로 적어 둔 글(문자열)만 본다
for f in sorted(glob.glob(ROOT + '/shared/simple/**/*.ts', recursive=True) + glob.glob(ROOT + '/suttalog/src/simple/*.ts')):
    for i, line in enumerate(open(f, encoding='utf-8'), 1):
        # 빠알리 문장과 뜻을 함께 베껴 둔 줄(점자 과정의 삼귀의·오계)은 앱 번역과 글자까지 같아야 함
        q = re.search(r"pali: '([^']+)', meaning: '([^']+)'", line)
        if q and ns(q[1]) in APP and q[2] not in APP[ns(q[1])]:
            fix.append(f"[4] {os.path.relpath(f, ROOT)}:{i} 뜻이 앱 번역과 다름: {q[2]} ≠ {' / '.join(APP[ns(q[1])])}")
        if '/braille/' in f:
            continue  # 점자 설명 글은 앱 번역을 베끼지 않음
        for q in re.findall(r"'([^'\n]*)'|\"([^\"\n]*)\"|`([^`\n]*)`", line.split(' // ')[0]):
            stale(f'{os.path.relpath(f, ROOT)}:{i}', ''.join(q))



def gap(mm, ko, have):
    """구절 미얀마어와, 그 문장들의 미얀마어를 이은 것이 다른 자리들"""
    bare = lambda x: re.sub(r'[\s၊။,.…·—:;?!“”‘’"\'()\[\]/-]', '', x)
    x, y = bare(mm), bare(''.join(have[sns(t)].get('mm', '') for t in split_ko(ko) if sns(t) in have))
    return [f'{x[a:b]}≠{y[c:e]}' for o, a, b, c, e in difflib.SequenceMatcher(None, x, y, autojunk=False).get_opcodes() if o != 'equal']


was = {(l['id'], s['type'], key(s)): {val(x) for x in l['steps'] if x.get('type') == s['type'] and key(x) == key(s)}
       for l in old for s in l['steps'] if s.get('type') in ('verse', 'teach')}
cnt, seen = {'verse': 0, 'teach': 0}, set()
mm_now = {L['id']: L for L in lessons}
for l in new:
    if l['id'] not in mm_now:
        continue
    om = old_mm.get(l['id'], {'verses': []})
    ov = {ns(v['pali']): v['mm'] for v in om['verses'] if 'pali' in v}
    ow = {(ns(w['pali']), ns(w['ko'])): w['mm'] for v in om['verses'] for w in v.get('words', [])}
    nv = {ns(b['verse']['pali']): b['verse'] for b in mm_now[l['id']]['blocks'] if 'verse' in b}
    nw = {(ns(w['pali']), ns(w['ko'])): w['mm'] for b in mm_now[l['id']]['blocks'] for w in b.get('words', [])}
    have = {**by['*'], **by.get(l['id'], {})}
    for s in l['steps']:
        t = s.get('type')
        if t not in cnt or not key(s):
            continue
        k = (l['id'], t, key(s), val(s))
        if k in seen or val(s) in was.get(k[:3], ()):
            continue
        seen.add(k); cnt[t] += 1
        before = ' / '.join(was.get(k[:3], ())) or '(새로 넣음)'
        if t == 'teach':
            m = nw.get((k[2], ns(val(s))))
            if m in [x for (p, _), x in ow.items() if p == k[2]]:
                look.append(f"[5] {l['id']} 낱말 {s['word']}: {before} → {val(s)} | 미얀마어 그대로 {m}")
        else:
            m = nv[k[2]]['mm']
            if m == ov.get(k[2]):
                look.append(f"[5] {l['id']} 구절 미얀마어 그대로\n      전 {before}\n      후 {val(s)}\n      မြန်မာ {m}".replace('\n', ' ') if len(m) < 200 else f"[5] {l['id']} 구절 미얀마어 그대로: {val(s)[:80]}")
            # 줄여 쓴 말투처럼 고치기 전부터 있던 차이는 빼고, 이번에 새로 생긴 차이만
            d = gap(m, val(s), have)
            os_ = {**old_sent['*'], **old_sent.get(l['id'], {})}
            for w in was.get(k[:3], ()):
                d = [x for x in d if x not in gap(ov.get(k[2], ''), w, os_)]
            if d:
                look.append(f"[6] {l['id']} {val(s)[:40]} | 구절≠문장: {' , '.join(d)[:400]}")

print(f"{REF} 뒤에 바뀐 것: 구절 {cnt['verse']} · 낱말 {cnt['teach']}")
print(f'\n고칠 곳 {len(fix)}'); print('\n'.join(dict.fromkeys(fix)))
print(f'\n눈으로 볼 곳 {len(look)}'); print('\n'.join(dict.fromkeys(look)))
sys.exit(1 if fix else 0)
