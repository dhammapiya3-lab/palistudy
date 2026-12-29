# 「경전으로 배우는 한국어」 과마다 연습 문제 (운영자 요청 2026-12-20 '읽기만 하고 확인할 길이 없음')
# 그 과의 문장마다 풀이 자료(sent/*.json)에서 저절로 만든다 — 같은 자료면 늘 같은 문제(과 id 로 섞음).
#  [1] 낱말 뜻 고르기: 이 과에서 처음 나온 낱말 → 미얀마어 뜻 넷 중 하나
#  [2] 알맞은 조사 고르기: 대역 조각 '낱말+조사'의 조사를 비우고 고르기 (조각의 미얀마어 뜻을 힌트로)
#  [3] 대역 맞추기: 한 문장의 한국어 조각 ↔ 미얀마어 조각
# PDF·Word·TXT 는 문제 + 과 끝 정답, 사이트(dhammadana /my/learn/)는 TXT 의 '연습 문제 — 제N과' 덩어리를 읽어 눌러 풀고 정답 확인.
import random, re, html
from kmbook_sent import ns, split_ko, words, base_rom, POS_MY
from kpron import roman_plain

T_EX = ('연습 문제', 'လေ့ကျင့်ခန်း')
T1 = ('낱말 뜻 고르기', 'စကားလုံး၏ အဓိပ္ပာယ်ကို ရွေးပါ')
T2 = ('알맞은 조사 고르기', 'ကွက်လပ်တွင် သင့်တော်သော ပစ္စည်းကို ရွေးပါ')
T3 = ('대역 맞추기', 'ကိုရီးယား အပိုင်းနှင့် မြန်မာ အဓိပ္ပာယ်ကို တွဲပါ')
T_ANS = ('정답', 'အဖြေ')
NUM = '①②③④⑤⑥⑦⑧⑨'
LET = 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘ'

# 조사 무리 — 같은 무리(서로 바꿔 써도 말이 되는 것)는 함께 보기로 내지 않음
CLS = [('topic', '은', '는'), ('subj', '이', '가'), ('obj', '을', '를'), ('with', '과', '와'), ('instr', '으로', '로'),
       ('loc', '에', '에'), ('loc', '에서', '에서'), ('loc', '에게', '에게'), ('loc', '께', '께'), ('poss', '의', '의'),
       ('also', '도', '도'), ('subjh', '께서', '께서')]
FREE = {'topic', 'subj', 'also', 'subjh'}     # 서로 바꿔 쓰기 쉬운 무리
NEAR = {'poss': {'with'}, 'with': {'poss'}, 'loc': {'instr'}, 'instr': {'loc'}, 'topic': {'obj'}, 'obj': {'topic'}}   # 뒤 낱말에 따라 둘 다 말이 되는 것
PART = {}
for c, a, b in CLS:
    PART[a] = c; PART[b] = c
NOUNS = {'명사', '대명사', '고유명사', '의존명사', '수사'}
SKIP_POS = {'조사', '어미', '접사', '감탄사'}


def jong(s):
    ch = s[-1]
    return '가' <= ch <= '힣' and (ord(ch) - 0xAC00) % 28 != 0


def fits(p, noun):
    """조사 p 가 이 낱말 뒤에 올 수 있는 꼴인가 (받침)"""
    for c, a, b in CLS:
        if p in (a, b):
            return p == (a if jong(noun) else b) or a == b
    return False


def lesson_sents(L, data, pool):
    out, seen = [], set()
    for b in L['blocks']:
        if 'verse' not in b:
            continue
        for s in split_ko(b['verse']['ko']):
            k = ns(s)
            d = data.get(k) or pool.get(k)
            if d and k not in seen:
                seen.add(k); out.append(d)
    return out


def make(L, data, vocab, pool=None, skip=(), seed=None):
    """→ {'mean': [...], 'part': [...], 'match': {...}|None}. skip = 앞 마디에서 이미 나온 낱말(뜻 고르기에서 뺌)"""
    ss = lesson_sents(L, data, pool or {})
    if not ss:
        return None
    R = random.Random(seed or L['id'])
    # [1] 낱말 뜻
    first, seen = [], set()
    for d in ss:
        for b, form, ex in words(d):
            if b in seen or b in skip or b not in vocab or vocab[b][0] in SKIP_POS:
                continue
            seen.add(b); first.append(b)
    main = [b for b in first if vocab[b][0] in ('명사', '동사', '형용사', '부사', '고유명사') and len(base_rom(b)) >= 2]
    src = main if len(main) >= 5 else first
    pick = src if len(src) <= 5 else sorted(R.sample(src, 5), key=first.index)
    mean = []
    for b in pick:
        pos, m = vocab[b][0], vocab[b][1]
        pool_m = [vocab[x][1] for x in first if x != b and vocab[x][1] != m]
        same = [vocab[x][1] for x in first if x != b and vocab[x][0] == pos and vocab[x][1] != m]
        glob = [v[1] for k, v in sorted(vocab.items()) if v[0] == pos and v[1] != m]
        dis = []
        for src in (same, pool_m, glob):
            src = [x for x in dict.fromkeys(src) if x not in dis]
            R.shuffle(src)
            dis += src[:3 - len(dis)]
            if len(dis) >= 3:
                break
        opts = dis[:3] + [m]; R.shuffle(opts)
        mean.append({'q': base_rom(b), 'rom': roman_plain(base_rom(b)), 'pos': pos, 'opts': opts, 'a': opts.index(m)})
    # [2] 조사
    cands = []
    for d in ss:
        ws = {form: b for b, form, ex in words(d)}
        for i, (k, m) in enumerate(d['nis']):
            t = re.sub(r'^[\s"“”‘’(]+|[\s"“”‘’),.?!—–-]+$', '', k)
            b = ws.get(t)
            if not b or vocab.get(b, ['', ''])[0] not in NOUNS:
                continue
            n = base_rom(b)
            if not t.startswith(n) or t[len(n):] not in PART or not fits(t[len(n):], n):
                continue
            cands.append((len(d['ko']), d, i, n, t[len(n):], m))
    cands.sort(key=lambda x: x[0])
    part, used = [], set()
    for _, d, i, n, p, m in cands:
        c = PART[p]
        if c in used and len(used) < 5 and any(PART[x[4]] not in used for x in cands):
            continue
        if any(x['src'] == d['ko'] or x['base'] == n for x in part):
            continue
        used.add(c)
        bad = (FREE if c in FREE else ({'loc'} if c == 'loc' else set())) | NEAR.get(c, set())
        dis, cls = [], [x for x in dict.fromkeys(cc for cc, a, bb in CLS) if x != c and x not in bad]
        R.shuffle(cls)
        for cc in cls:
            ch = [a if jong(n) else bb for c2, a, bb in CLS if c2 == cc]
            ch = [x for x in ch if x not in dis]
            if ch:
                dis.append(R.choice(ch))
            if len(dis) == 3:
                break
        opts = dis + [p]; R.shuffle(opts)
        ko, at = d['ko'], 0      # 대역 조각을 문장 안에서 차례로 찾아 i 째 조각 자리를 앎(빈칸 그대로)
        for j, (k, _) in enumerate(d['nis']):
            x = ko.find(k.strip(), at)
            if x < 0:
                break
            if j == i:
                y = ko.find(n + p, x)
                q = ko[:y] + n + '(　)' + ko[y + len(n + p):] if y >= 0 else None
                break
            at = x + len(k.strip())
        else:
            q = None
        if not q:
            continue
        part.append({'src': d['ko'], 'base': n, 'q': q, 'hint': f'{n}(　) = {m}', 'mm': d.get('mm', ''), 'opts': opts, 'a': opts.index(p)})
        if len(part) == 5:
            break
    # [3] 대역 맞추기
    good = [d for d in ss if 3 <= len(d['nis']) <= 6 and len({m for _, m in d['nis']}) == len(d['nis']) and '(' not in d['ko']]
    if not good:
        good = [d for d in ss if 3 <= len(d['nis']) <= 6 and len({m for _, m in d['nis']}) == len(d['nis'])]
    match = None
    good = [d for d in good if all(re.search('[가-힣]', k) for k, _ in d['nis']) and not d['ko'].startswith('이와 같이 나는 들었다')] or good
    if good:
        d = sorted(good, key=lambda d: (not d.get('star'), abs(len(d['nis']) - 5)))[0]
        pairs = [(k.strip(), m.strip()) for k, m in d['nis']]
        opts = [m for _, m in pairs]
        for _ in range(10):
            R.shuffle(opts)
            if any(o != m for o, (_, m) in zip(opts, pairs)):
                break
        match = {'ko': d['ko'], 'mm': d.get('mm', ''), 'pairs': pairs, 'opts': opts, 'a': [opts.index(m) for _, m in pairs]}
    if not (mean or part or match):
        return None
    return {'mean': mean, 'part': part, 'match': match}


def make_parts(L, data, vocab, pool=None):
    """과 전체 연습 문제 → [(마디|None, 문제)]. 마디가 있는 과(대념처경, 운영자 결정 2026-12-20)는 마디마다 따로 —
    뜻 고르기는 앞 마디에서 나온 낱말을 빼고 그 마디에서 처음 나온 낱말로"""
    from kmbook_data import split_parts
    if not L.get('parts'):
        return [(None, make(L, data, vocab, pool))]
    out, seen = [], set()
    for part, blocks in split_parts(L):
        sub = dict(L, blocks=blocks)
        out.append((part, make(sub, data, vocab, pool, skip=set(seen), seed=f"{L['id']}-{part['n']}")))
        for d in lesson_sents(sub, data, pool or {}):
            seen.update(b for b, form, ex in words(d))
    return out


def part_label(part):
    """'마디 1 · 서문과 호흡' / 'အပိုင်း ၁ · …'"""
    my_no = str(part['n']).translate(str.maketrans('0123456789', '၀၁၂၃၄၅၆၇၈၉'))
    return f"마디 {part['n']} · {part['ko']}", f"အပိုင်း {my_no} · {part['mm']}"


def answers(ex):
    a, no = [], {k: n for n, (k, _) in enumerate(secs(ex), 1)}  # 번호는 문제 제목(secs)과 같게 — 빠진 문제가 있으면 당겨짐
    if ex['mean']:
        a.append(f'[{no["mean"]}] ' + '  '.join(f'{i}. {NUM[q["a"]]}' for i, q in enumerate(ex['mean'], 1)))
    if ex['part']:
        a.append(f'[{no["part"]}] ' + '  '.join(f'{i}. {NUM[q["a"]]} {q["opts"][q["a"]]}' for i, q in enumerate(ex['part'], 1)))
    if ex['match']:
        a.append(f'[{no["match"]}] ' + '  '.join(f'{i}-{LET[x]}' for i, x in enumerate(ex['match']['a'], 1)))
    return a


def secs(ex):
    """[(번호, 제목, 문제…)] — 있는 것만, 번호는 차례대로"""
    out = []
    if ex['mean']: out.append(('mean', T1))
    if ex['part']: out.append(('part', T2))
    if ex['match']: out.append(('match', T3))
    return out


def txt(L, ex, part=None):
    """TXT 덩어리 — 사이트 kmbook.js 가 읽음(Q: 문제·힌트·보기 넷·=정답 번호, M/O/P: 대역 맞추기).
    마디 문제는 머리줄에 '· 마디 N/M ·' — 사이트가 그 마디 구절 바로 아래에 보임"""
    if not ex:
        return []
    pm = f' · 마디 {part["n"]}/{part["of"]} {part["ko"]}' if part else ''
    t = ['', '=' * 40, f'연습 문제 — 제{L["no"]}과 {L["title_ko"]}{pm} · {T_EX[1]}']
    for n, (k, (ko, my)) in enumerate(secs(ex), 1):
        t += ['', f'[{n}] {ko} · {my}']
        if k == 'mean':
            t += ['Q\t' + q['q'] + '\t' + q['rom'] + '\t' + '\t'.join(q['opts']) + f'\t={q["a"] + 1}' for q in ex['mean']]
        elif k == 'part':
            t += ['Q\t' + q['q'] + '\t' + q['hint'] + '\t' + '\t'.join(q['opts']) + f'\t={q["a"] + 1}' for q in ex['part']]
        else:
            m = ex['match']
            t += ['M\t' + m['ko'] + '\t' + m['mm'], 'O\t' + '\t'.join(m['opts'])] + ['P\t' + k2 + '\t' + m2 for k2, m2 in m['pairs']]
    t += ['', f'{T_ANS[0]} · {T_ANS[1]}'] + answers(ex)
    return t


def _e(s):
    return html.escape(s or '')


def html_(L, ex, part=None):
    """PDF 용 — 과 끝(마디가 있으면 마디 끝)에 문제, 그 아래 정답 상자"""
    if not ex:
        return ''
    pm = f' — 마디 {part["n"]}' if part else ''
    h = [f'<div class="ex{" expart" if part else ""}"><h2>✎ {T_EX[0]}{pm} · <span class="my">{T_EX[1]}</span></h2>']
    for n, (k, (ko, my)) in enumerate(secs(ex), 1):
        h.append(f'<div class="exh">[{n}] {ko} · <span class="my">{my}</span></div>' + ('' if k == 'match' else '<ol class="exq">'))  # 빈 목록이 끼면 제목만 앞쪽에 남음
        if k == 'mean':
            for q in ex['mean']:
                h.append(f'<li><b>{_e(q["q"])}</b> <span class="rom">{_e(q["rom"])}</span><div class="opts my">' +
                         ''.join(f'<span>{NUM[i]} {_e(o)}</span>' for i, o in enumerate(q['opts'])) + '</div></li>')
        elif k == 'part':
            for q in ex['part']:
                h.append(f'<li><b>{_e(q["q"])}</b><div class="hint my">{_e(q["mm"])}</div><div class="hint">↳ <span class="my">{_e(q["hint"])}</span></div>'
                         '<div class="opts">' + ''.join(f'<span>{NUM[i]} {_e(o)}</span>' for i, o in enumerate(q['opts'])) + '</div></li>')
        else:
            m = ex['match']
            h.append(f'<div class="exm"><div><b>{_e(m["ko"])}</b></div><div class="my">{_e(m["mm"])}</div><table class="exmt"><tr><td><ol>' +
                     ''.join(f'<li>{_e(a)} ( &nbsp;&nbsp; )</li>' for a, _ in m['pairs']) + '</ol></td><td class="my">' +
                     ''.join(f'<div>{LET[i]} {_e(o)}</div>' for i, o in enumerate(m['opts'])) + '</td></tr></table></div>')
        if k != 'match':
            h.append('</ol>')
    h.append(f'<div class="exa"><b>{T_ANS[0]} · <span class="my">{T_ANS[1]}</span></b><br>' + '<br>'.join(_e(a) for a in answers(ex)) + '</div></div>')
    return ''.join(h)


def docx_(doc, L, ex, W, part=None):
    """Word 판 — PDF 와 같은 차례(문제 → 정답 상자)"""
    if not ex:
        return
    from docx.shared import Mm, RGBColor
    from kmbook_docx import add, shade, spacing, heading, BROWN, GREY
    heading(doc, f'✎ {T_EX[0]}{" — 마디 " + str(part["n"]) if part else ""} · {T_EX[1]}', 2)
    for n, (k, (ko, my)) in enumerate(secs(ex), 1):
        p = doc.add_paragraph(); spacing(p, 4, 1); p.paragraph_format.keep_with_next = True
        add(p, f'[{n}] {ko} · {my}', size=9.5, bold=True, color=BROWN)
        if k in ('mean', 'part'):
            for i, q in enumerate(ex[k], 1):
                p = doc.add_paragraph(); spacing(p, 2, 0); p.paragraph_format.left_indent = Mm(3); p.paragraph_format.keep_with_next = True
                add(p, f'{i}. ', size=9.5, bold=True); add(p, q['q'], size=10, bold=True)
                if k == 'mean':
                    add(p, '  ' + q['rom'], size=8, color=GREY)
                else:
                    p = doc.add_paragraph(); spacing(p, 0, 0); p.paragraph_format.left_indent = Mm(6); p.paragraph_format.keep_with_next = True
                    add(p, q['mm'], size=8.3, color=GREY); p.add_run().add_break(); add(p, '↳ ' + q['hint'], size=8.3, color=GREY)
                p = doc.add_paragraph(); spacing(p, 0, 1); p.paragraph_format.left_indent = Mm(6)
                add(p, '     '.join(f'{NUM[j]} {o}' for j, o in enumerate(q['opts'])), size=9)
        else:
            m = ex['match']
            p = doc.add_paragraph(); spacing(p, 2, 0); p.paragraph_format.left_indent = Mm(3); p.paragraph_format.keep_with_next = True
            add(p, m['ko'], size=10, bold=True); p.add_run().add_break(); add(p, m['mm'], size=8.5, color=GREY)
            t = doc.add_table(rows=max(len(m['pairs']), len(m['opts'])), cols=2); t.autofit = False
            for r, row in enumerate(t.rows):
                a, b = row.cells; a.width = Mm(W / 2); b.width = Mm(W / 2)
                if r < len(m['pairs']):
                    pa = a.paragraphs[0]; spacing(pa, 0, 0); add(pa, f'{r + 1}. {m["pairs"][r][0]}  (    )', size=9.5)
                if r < len(m['opts']):
                    pb = b.paragraphs[0]; spacing(pb, 0, 0); add(pb, f'{LET[r]} {m["opts"][r]}', size=9)
    t = doc.add_table(rows=1, cols=1); c = t.rows[0].cells[0]; c.width = Mm(W); shade(c, 'F4EDE3')
    p = c.paragraphs[0]; spacing(p, 1, 1); add(p, f'{T_ANS[0]} · {T_ANS[1]}', size=9, bold=True)
    for a in answers(ex):
        p = c.add_paragraph(); spacing(p, 0, 0); add(p, a, size=8.5)
    doc.add_paragraph()
