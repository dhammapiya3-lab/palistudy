# 문장마다 풀이를 Word(.docx) 판에 넣기 — kmbook_docx.py 가 부름 (운영자 요청 2026-12-20, 자료는 kmbook_sent.py)
# 넣는 차례와 줄이는 규칙은 PDF(kmbook_sent_html.py)와 같다: 같은 문장·같은 구절·앞에서 설명한 문법은 다시 풀지 않고 앞 자리를 가리킴.
# Word 는 쪽 번호를 미리 알 수 없어서 '○쪽' 대신 누르면(Ctrl+클릭) 그 자리로 가는 링크 '↗'를 둔다(책갈피 + 안쪽 링크).
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor
from kmbook_docx import add, add_roman, shade, spacing, BROWN, GREY, RED
from kmbook_sent import ns, POS_MY, base_rom, words, REP_MY
from kmbook_sent_html import Ctx, verse_status, verse_anchor, short, _gname

INK = RGBColor(0x4b, 0x43, 0x3c)
LINK_NOTE = ('Word 판에서는 쪽 번호 대신 ‘↗’를 누르면(Ctrl+클릭) 앞에서 풀이한 곳으로 갑니다. · '
             'Word ဖိုင်တွင် စာမျက်နှာ နံပါတ်အစား «↗» ကို နှိပ်လျှင် (Ctrl+click) ရှေ့တွင် ရှင်းပြထားသော နေရာသို့ ရောက်ပါမည်။')
_bm = [0]


def bm_name(a):
    return 'km_' + a.replace('-', '_')   # Word 책갈피 이름: 글자로 시작, 줄표 안 됨


def bookmark(p, a):
    """문단 p 앞에 책갈피를 둠"""
    _bm[0] += 1
    s, e = OxmlElement('w:bookmarkStart'), OxmlElement('w:bookmarkEnd')
    s.set(qn('w:id'), str(_bm[0])); s.set(qn('w:name'), bm_name(a)); e.set(qn('w:id'), str(_bm[0]))
    p._p.insert(1 if p._p.pPr is not None else 0, s)
    s.addnext(e)


def link(p, a, text, size=8.5):
    """누르면 책갈피 a 로 가는 글"""
    n = len(p._p)
    add(p, text, size=size, color=BROWN)
    h = OxmlElement('w:hyperlink'); h.set(qn('w:anchor'), bm_name(a)); h.set(qn('w:history'), '1')
    for r in list(p._p)[n:]:
        r.find(qn('w:rPr')).append(_u())
        h.append(r)
    p._p.append(h)


def _u():
    u = OxmlElement('w:u'); u.set(qn('w:val'), 'single'); return u


def para(doc, before=0, after=1, indent=0, keep=False):
    p = doc.add_paragraph(); spacing(p, before, after)
    if indent: p.paragraph_format.left_indent = Mm(indent)
    if keep: p.paragraph_format.keep_with_next = True
    return p


def grid(doc, widths, rows, fill=None):
    """칸 너비를 정한 표 (rows: 칸마다 p 를 받는 함수)"""
    t = doc.add_table(rows=0, cols=len(widths)); t.style = 'Table Grid'; t.autofit = False
    for col, w in zip(t.columns, widths): col.width = Mm(w)
    for r in rows:
        cells = t.add_row().cells
        for c, fn, w in zip(cells, r, widths):
            c.width = Mm(w); p = c.paragraphs[0]; spacing(p, 0, 0); fn(p, c)
            if fill: shade(c, fill)
    tb = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        x = OxmlElement(f'w:{side}'); x.set(qn('w:val'), 'single'); x.set(qn('w:sz'), '4'); x.set(qn('w:color'), 'E2D8CC'); tb.append(x)
    pr = t._element.tblPr
    nxt = next((x for x in pr if x.tag in {qn('w:shd'), qn('w:tblLayout'), qn('w:tblCellMar'), qn('w:tblLook')}), None)
    nxt.addprevious(tb) if nxt is not None else pr.append(tb)
    para(doc, 0, 1)
    return t


def ctx_of(L, i, sent):
    return Ctx(i, sent[0].get(L['id'], {}), sent[1], sent[2], sent[0]['*'])


def same_verse(doc, v, a, W):
    """앞 구절과 같은 구절(대념처경 후렴 등) — 줄여 보이고 앞 구절을 가리킴"""
    t = doc.add_table(rows=1, cols=1); c = t.rows[0].cells[0]; c.width = Mm(W); shade(c, 'FAF6F0')
    p = c.paragraphs[0]; spacing(p, 0, 0); add(p, short(v['pali']), size=8.5, color=GREY); p.add_run().add_break(); add(p, short(v['ko']), size=9, color=GREY)
    p = para(doc, 2, 4)
    add(p, '↪ 이 구절은 앞 구절과 같습니다(', size=9, bold=True, color=BROWN); link(p, a, '↗', 9); add(p, '). 대역·발음·낱말·문법은 그곳을 보세요.', size=9, bold=True, color=BROWN)
    p.add_run().add_break()
    add(p, 'ဤစာပိုဒ်သည် ရှေ့ စာပိုဒ်နှင့် အတူတူ ဖြစ်သည်။ နိဿယ၊ အသံထွက်၊ ဝေါဟာရ၊ သဒ္ဒါတို့ကို ထိုနေရာတွင် ကြည့်ပါ။', size=8.5, color=BROWN)


AFTER_PBDR = {qn('w:' + x) for x in ('shd tabs suppressAutoHyphens kinsoku wordWrap overflowPunct topLinePunct autoSpaceDE autoSpaceDN bidi '
                                     'adjustRightInd snapToGrid spacing ind contextualSpacing mirrorIndents suppressOverlap jc textDirection '
                                     'textAlignment textboxTightWrap outlineLvl divId cnfStyle rPr sectPr pPrChange').split()}


def top_line(p):
    """문단 위 갈색 줄(문장마다 첫 줄) — pPr 안 자리 순서를 지켜 넣음"""
    pr = p._p.get_or_add_pPr(); bd = OxmlElement('w:pBdr'); top = OxmlElement('w:top')
    for x, y in (('w:val', 'single'), ('w:sz', '8'), ('w:space', '2'), ('w:color', 'C9A27E')): top.set(qn(x), y)
    bd.append(top)
    nxt = next((x for x in pr if x.tag in AFTER_PBDR), None)
    nxt.addprevious(bd) if nxt is not None else pr.append(bd)


def sub(doc, ko, my):
    p = para(doc, 3, 1, 3, keep=True); add(p, f'{ko} · {my}', size=8.5, bold=True, color=BROWN)


def sents(doc, ctx, ss, W):
    """구절 아래 문장마다 풀이"""
    if not any(ns(s) in ctx.sent or ctx.get(ns(s)) for s in ss):
        return
    p = para(doc, 4, 1, keep=True); add(p, '문장마다 · ဝါကျ တစ်ကြောင်းချင်း', size=9, bold=True, color=BROWN)
    tot = len(ss)
    for i, s in enumerate(ss, 1):
        k = ns(s)
        if k in ctx.sent:
            p = para(doc, 1, 1, 3); add(p, f'{i}. ', size=9, bold=True); add(p, s, size=9)
            add(p, ' — 앞과 같음 · ရှေ့နှင့် အတူတူ ', size=8, color=GREY); link(p, ctx.sent[k], '↗', 8)
            continue
        d = ctx.get(k)
        if not d:
            continue
        ctx.n += 1
        a = ctx.sent[k] = f's{ctx.li}-{ctx.n}'
        p = para(doc, 5, 1, keep=True); bookmark(p, a)
        top_line(p)
        add(p, f'문장 {i}', size=9, bold=True, color=BROWN); add(p, f' / {tot}', size=8, color=GREY)
        if d.get('star'):
            ctx.stars.append(d); add(p, '   ☆ 외울 문장 · အလွတ်ကျက်ရန်', size=8.5, bold=True, color=RGBColor(0xb0, 0x7d, 0x10))
        if d.get('pali'):
            p = para(doc, 0, 0, keep=True); add(p, d['pali'], size=8.5, color=GREY, italic=True)
        p = para(doc, 1, 0, keep=True); add(p, d['ko'], size=11.5, bold=True)
        p = para(doc, 0, 0, keep=True); add(p, 'အသံထွက်  ', size=7.5, color=GREY); add_roman(p, d['ko'], 9.5)
        p = para(doc, 0, 1, keep=True); add(p, d.get('mm', ''), size=9.5)
        sub(doc, '① 대역', 'နိဿယ')
        grid(doc, [48, W - 51], [(lambda p, c, x=x: add(p, x, size=9), lambda p, c, m=m: add(p, m, size=9)) for x, m in d['nis']], 'FDFBF7')
        ws = words(d)
        if ws:
            sub(doc, f'② 낱말 ({len(ws)})', 'ဝေါဟာရ')
            rows = []
            for b, form, ex in ws:
                pos, mean, expl = ctx.vocab[b]
                if b in ctx.words:      # 다시 나온 낱말 — 한 줄 + 처음 자리로 가는 ↗
                    def left(p, c, b=b):
                        add(p, b, size=9, bold=True); add(p, '  ', size=8); add_roman(p, base_rom(b), 7.5)
                    def right(p, c, mean=mean, form=form, a=ctx.words[b]):
                        add(p, mean, size=8.5, bold=True, color=RGBColor(0x5b, 0x3a, 0x22)); add(p, ' · ' + form + '  (' + REP_MY + ' ', size=8, color=INK)
                        link(p, a, '↗', 8); add(p, ')', size=8, color=INK)
                    rows.append((left, right)); continue
                ctx.n += 1
                wa = ctx.words[b] = f'w{ctx.li}-{ctx.n}'
                def left(p, c, b=b, pos=pos, wa=wa):
                    bookmark(p, wa)
                    add(p, b, size=9.5, bold=True); p.add_run().add_break(); add_roman(p, base_rom(b), 8)
                    p.add_run().add_break(); add(p, f'{pos} · {POS_MY[pos]}', size=7.5, color=GREY)
                def right(p, c, mean=mean, form=form, expl=ex or expl):
                    add(p, mean, size=9, bold=True, color=RGBColor(0x5b, 0x3a, 0x22)); p.add_run().add_break()
                    add(p, form, size=8.3, color=INK); p.add_run().add_break(); add(p, expl, size=8.3, color=INK)
                rows.append((left, right))
            grid(doc, [38, W - 41], rows)
        if d.get('g'):
            sub(doc, '③ 문법', 'သဒ္ဒါ')
            for g in d['g']:
                n, ex = _gname(g)
                if n in ctx.gram:
                    p = para(doc, 0, 1, 3); add(p, n, size=8.8); add(p, ' → 앞 설명 ', size=8, color=GREY); link(p, ctx.gram[n], '↗', 8)
                    continue
                ctx.n += 1
                ga = ctx.gram[n] = f'g{ctx.li}-{ctx.n}'
                my, ex0 = ctx.grammar[n]
                p = para(doc, 1, 0, 3, keep=True); bookmark(p, ga); add(p, n, size=9.5, bold=True, color=RGBColor(0x5b, 0x3a, 0x22))
                p = para(doc, 0, 0, 3, keep=True); add(p, my, size=8.8)
                p = para(doc, 0, 2, 3); add(p, ex or ex0, size=8.5, color=INK)
        if d.get('note'):
            p = para(doc, 1, 2, 3); add(p, 'မှတ်ချက် · ', size=8.5, bold=True); add(p, d['note'], size=8.5)


def stars(doc, ctx, W):
    """과 끝 ☆ 외울 문장 모음"""
    if not ctx.stars:
        return
    t = doc.add_table(rows=1, cols=1); c = t.rows[0].cells[0]; c.width = Mm(W); shade(c, 'FFFAEA')
    p = c.paragraphs[0]; spacing(p, 1, 2); add(p, '☆ 이 과의 외울 문장 · အလွတ်ကျက်ရန် ဝါကျများ', size=10, bold=True, color=RGBColor(0x8a, 0x4b, 0x0f))
    for d in ctx.stars:
        p = c.add_paragraph(); spacing(p, 2, 0); add(p, d['ko'], size=10, bold=True)
        p = c.add_paragraph(); spacing(p, 0, 0); add_roman(p, d['ko'], 8.5)
        p = c.add_paragraph(); spacing(p, 0, 1); add(p, d.get('mm', ''), size=9)
    para(doc, 0, 2)


def verse_bookmark(p, ctx, ko):
    a = verse_anchor(ctx, ko)
    if a:
        bookmark(p, a)
