# 문장마다 풀이를 책(PDF HTML·TXT)에 넣기 — 자료는 kmbook_sent.py
# 한 과 안에서: 처음 나온 문장만 자세히(다시 나오면 '○쪽과 같음'), 낱말은 처음 나온 곳만, 문법은 처음에 설명·다음부터 '→ ○쪽'.
# 구절 전체가 앞 구절과 같으면(대념처경 후렴 등) 구절을 줄여 보이고 '○쪽과 같음' (운영자 요청 2026-12-20).
import html
from kmbook_sent import ns, split_ko, POS_MY, base_rom
from kpron import roman_html, roman_plain

e = lambda s: html.escape(s or '')
REF = lambda a: f'<a class="pref" href="#{a}"></a>'   # CSS 가 쪽 번호를 그림(target-counter)


class Ctx:
    """한 과를 그리는 동안 기억할 것"""
    def __init__(self, li, data, vocab, grammar, pool=None):
        self.li, self.data, self.vocab, self.grammar, self.pool = li, data, vocab, grammar, pool or {}
        self.sent, self.verse, self.words, self.gram, self.stars, self.n = {}, {}, set(), {}, [], 0

    def get(self, k):
        return self.data.get(k) or self.pool.get(k)

    def on(self):
        return bool(self.data or self.pool)


def _gname(g):
    return (g, None) if isinstance(g, str) else (g[0], g[1])


def verse_status(ctx, ko):
    """('same', 앞 구절 앵커) | ('sents', [문장…]) | None"""
    if not ctx.on():
        return None
    k = ns(ko)
    if k in ctx.verse:
        return 'same', ctx.verse[k]
    ctx.n += 1
    ctx.verse[k] = f'v{ctx.li}-{ctx.n}'
    return 'sents', split_ko(ko)


def verse_anchor(ctx, ko):
    return ctx.verse.get(ns(ko), '')


def short(s, a=60, b=40):
    return s if len(s) <= a + b + 5 else s[:a].rstrip() + ' … ' + s[-b:].lstrip()


def same_html(pali, ko, anchor):
    return (f'<div class="verse vsame"><div class="pali"><span class="k">ပါဠိ</span>{e(short(pali))}</div><div><span class="k">한국어</span>{e(short(ko))}</div></div>'
            f'<div class="same">↪ 이 구절은 앞 {REF(anchor)}과 같습니다. 대역·발음·낱말·문법은 그 쪽을 보세요.'
            f'<div class="my">ဤစာပိုဒ်သည် ရှေ့ {REF(anchor)} ပါ စာပိုဒ်နှင့် အတူတူ ဖြစ်သည်။ နိဿယ၊ အသံထွက်၊ ဝေါဟာရ၊ သဒ္ဒါတို့ကို ထိုစာမျက်နှာတွင် ကြည့်ပါ။</div></div>')


def sents_html(ctx, sents):
    h, tot = [], len(sents)
    for i, s in enumerate(sents, 1):
        k = ns(s)
        if k in ctx.sent:
            h.append(f'<div class="sref"><b>{i}.</b> {e(s)} <span class="to">— 앞 {REF(ctx.sent[k])}과 같음 · <span class="my">ရှေ့နှင့် အတူတူ</span></span></div>')
            continue
        d = ctx.get(k)
        if not d:
            continue
        ctx.n += 1
        a = ctx.sent[k] = f's{ctx.li}-{ctx.n}'
        star = '<span class="star">☆ 외울 문장 · <span class="my">အလွတ်ကျက်ရန်</span></span>' if d.get('star') else ''
        if d.get('star'):
            ctx.stars.append(d)
        h.append(f'<div class="sent" id="{a}"><div class="sh">문장 {i} <span class="of">/ {tot}</span>{star}</div>')
        if d.get('pali'):
            h.append(f'<div class="pl">{e(d["pali"])}</div>')
        h.append(f'<div class="ko">{e(d["ko"])}</div><div class="rom"><span class="k my">အသံထွက်</span>{roman_html(d["ko"])}</div><div class="my mm">{e(d.get("mm"))}</div>')
        h.append('<div class="sub">① 대역 · <span class="my">နိဿယ</span></div><div class="nis">' + ''.join(
            f'<span class="ch"><span class="a">{e(x)}</span><span class="b my">{e(m)}</span></span>' for x, m in d['nis']) + '</div>')
        vs = [v for v in d.get('v', []) if v[0] not in ctx.words]
        if vs:
            h.append(f'<div class="sub">② 처음 나온 낱말 ({len(vs)}) · <span class="my">ဝေါဟာရ</span></div><table class="vc"><tbody>')
            for v in vs:
                ctx.words.add(v[0])
                pos, mean, expl = ctx.vocab[v[0]]
                expl = v[2] if len(v) > 2 and v[2] else expl
                h.append(f'<tr><td class="w"><b>{e(v[0])}</b><div class="rom">{roman_html(base_rom(v[0]))}</div><div class="pos">{e(pos)} · <span class="my">{POS_MY[pos]}</span></div></td>'
                         f'<td><div class="mean my">{e(mean)}</div><div class="form">{e(v[1])}</div><div class="ex my">{e(expl)}</div></td></tr>')
            h.append('</tbody></table>')
        if d.get('g'):
            h.append('<div class="sub">③ 문법 · <span class="my">သဒ္ဒါ</span></div>')
            for g in d['g']:
                n, ex = _gname(g)
                if n in ctx.gram:
                    h.append(f'<div class="gref">{e(n)} <span class="to">→ {REF(ctx.gram[n])}</span></div>')
                    continue
                ctx.n += 1
                ga = ctx.gram[n] = f'g{ctx.li}-{ctx.n}'
                my, ex0 = ctx.grammar[n]
                h.append(f'<div class="gram" id="{ga}"><div class="h">{e(n)}</div><div class="my">{e(my)}</div><div class="ex">{e(ex or ex0)}</div></div>')
        if d.get('note'):
            h.append(f'<div class="nt my"><b>မှတ်ချက်</b> · {e(d["note"])}</div>')
        h.append('</div>')
    if not h:
        return ''
    return '<div class="sents"><div class="sub0">문장마다 · <span class="my">ဝါကျ တစ်ကြောင်းချင်း</span></div>' + ''.join(h) + '</div>'


def stars_html(ctx):
    if not ctx.stars:
        return ''
    return ('<div class="stars"><div class="sh2">☆ 이 과의 외울 문장 · <span class="my">အလွတ်ကျက်ရန် ဝါကျများ</span></div>' + ''.join(
        f'<div class="st"><div class="ko">{e(d["ko"])}</div><div class="rom">{roman_html(d["ko"])}</div><div class="my">{e(d.get("mm"))}</div></div>' for d in ctx.stars) + '</div>')


def lesson_txt(L, data, vocab, grammar, pool=None):
    """TXT: 과마다 '문장마다 풀이' 덩어리 (사이트 /my/learn/ 읽개는 '제N과'로 시작하지 않는 덩어리를 건너뜀)"""
    if not data and not pool:
        return []
    t, seen, words, gram, stars = ['', '=' * 40, f'문장마다 풀이 — 제{L["no"]}과 {L["title_ko"]} · ဝါကျ တစ်ကြောင်းချင်း'], set(), set(), set(), []
    for b in L['blocks']:
        if 'verse' not in b:
            continue
        for s in split_ko(b['verse']['ko']):
            k = ns(s)
            d = data.get(k) or (pool or {}).get(k)
            if not d or k in seen:
                continue
            seen.add(k)
            t += ['', '-' * 30, ('☆ ' if d.get('star') else '') + d['ko'], 'ပါဠိ\t' + d.get('pali', ''), 'အသံထွက်\t' + roman_plain(d['ko']), 'မြန်မာ\t' + d.get('mm', ''), '① 대역 · နိဿယ']
            t += [f'{x}\t{m}' for x, m in d['nis']]
            vs = [v for v in d.get('v', []) if v[0] not in words]
            if vs:
                t.append('② 처음 나온 낱말 · ဝေါဟာရ')
            for v in vs:
                words.add(v[0]); pos, mean, expl = vocab[v[0]]
                t += [f'{v[0]} [{roman_plain(base_rom(v[0]))}] ({pos} · {POS_MY[pos]})\t{mean}', f'  {v[1]}', '  ' + (v[2] if len(v) > 2 and v[2] else expl)]
            if d.get('g'):
                t.append('③ 문법 · သဒ္ဒါ')
            for g in d.get('g', []):
                n, ex = _gname(g)
                if n in gram:
                    t.append(f'■ {n} (앞에서 설명)'); continue
                gram.add(n); my, ex0 = grammar[n]
                t += [f'■ {n}', '  ' + my, '  ' + (ex or ex0)]
            if d.get('note'):
                t.append('မှတ်ချက်\t' + d['note'])
            if d.get('star'):
                stars.append(d)
    if stars:
        t += ['', '☆ 이 과의 외울 문장 · အလွတ်ကျက်ရန် ဝါကျများ'] + [f'{d["ko"]}\t{roman_plain(d["ko"])}\t{d.get("mm", "")}' for d in stars]
    return t
