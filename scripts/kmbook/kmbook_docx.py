# 「경전으로 배우는 한국어」 Word(.docx) 판 — make_kmbook.py 가 PDF·TXT 와 함께 부름 (운영자 결정 2026-12-19)
# 미얀마어는 글꼴을 docx 안에 넣는다(embed_myanmar_font) — 운영자 컴퓨터에서 Pyidaungsu 이름만 정했을 때 미얀마 글자가 깨짐(2026-12-19).
#   미얀마어 Noto Sans Myanmar(fonts/, OFL — 넣어 퍼뜨려도 됨), 한국어 맑은 고딕, 빠알리·로마자 Times New Roman(이름만)
# 모양은 PDF(kmbook.css)와 비슷하게: B5 쪽, 구절은 회색 바탕 표, 받침 밑줄, 종교성 번역 작은 회색 글씨
import os, re, sys, uuid, zipfile, shutil
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor
from kpron import roman
import kmbook_ex as EX

F_MM, F_KO, F_LAT = 'Noto Sans Myanmar', 'Malgun Gothic', 'Times New Roman'
BROWN, GREY, RED, DARK = RGBColor(0x7a, 0x4a, 0x2a), RGBColor(0x5f, 0x56, 0x4e), RGBColor(0xc0, 0x39, 0x2b), RGBColor(0x2b, 0x26, 0x22)
WC = 'https://getartcraft.com/apps/wordcraft'
DOCX_NOTE_MM = f'ဤဖိုင်ကို 한워드 (Hancom Office) ဖြင့် ဖွင့်ပါက မြန်မာစာလုံးများ ပျက်ပါသည်။ MS Word သို့မဟုတ် WordCraft ({WC}) ကို အသုံးပြုပါ။'
DOCX_NOTE_KO = f'한워드(한컴오피스)는 미얀마어 글자가 깨집니다. MS 워드나 워드크래프트(WordCraft — {WC})를 이용해 주세요.'
SEG = re.compile(r'([\u1000-\u109F\uA9E0-\uA9FF\uAA60-\uAA7F]+(?:[\s\u200b]+[\u1000-\u109F\uA9E0-\uA9FF\uAA60-\uAA7F]+)*)')


def _fonts(run, name, ea=None):
    run.font.name = name
    rpr = run._element.get_or_add_rPr()
    rf = rpr.find(qn('w:rFonts'))
    if rf is None:
        rf = OxmlElement('w:rFonts'); rpr.insert(0, rf)
    for a in ('w:ascii', 'w:hAnsi', 'w:cs'):
        rf.set(qn(a), name)
    rf.set(qn('w:eastAsia'), ea or name)


def add(p, text, size=None, bold=False, color=None, italic=False, underline=False):
    """글을 글자 종류(미얀마어 / 그 밖)로 나눠 run 마다 맞는 글꼴을 줌"""
    for i, part in enumerate(SEG.split(text or '')):
        if not part:
            continue
        r = p.add_run(part)
        _fonts(r, F_MM) if i % 2 else _fonts(r, F_LAT, F_KO)
        if size: r.font.size = Pt(size)
        if bold: r.bold = True
        if italic: r.italic = True
        if underline: r.underline = True
        if color is not None: r.font.color.rgb = color
    return p


def add_lines(p, text, **kw):
    for j, line in enumerate((text or '').split('\n')):
        if j:
            p.add_run().add_break()
        add(p, line, **kw)


def add_roman(p, text, size=9):
    for j, line in enumerate((text or '').split('\n')):
        if j:
            p.add_run().add_break()
        for k, w in enumerate(roman(line)):
            if k:
                add(p, ' ', size=size)
            for n, (syl, coda) in enumerate(w):
                add(p, ('-' if n else '') + syl, size=size, color=BROWN)
                if coda:
                    add(p, coda, size=size, color=BROWN, underline=True)


def shade(cell, fill):
    tcpr = cell._element.get_or_add_tcPr()
    sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), fill)
    tcpr.append(sh)


def spacing(p, before=0, after=2, line=None):
    pf = p.paragraph_format
    pf.space_before, pf.space_after = Pt(before), Pt(after)
    if line: pf.line_spacing = line


def table(doc, widths_mm, header=None, rows=(), head_fill='EFE6DA'):
    t = doc.add_table(rows=0, cols=len(widths_mm))
    t.style = 'Table Grid'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    for col, w in zip(t.columns, widths_mm):
        col.width = Mm(w)
    def row(vals, head=False):
        cells = t.add_row().cells
        for c, v, w in zip(cells, vals, widths_mm):
            c.width = Mm(w)
            p = c.paragraphs[0]; spacing(p, 0, 0)
            if callable(v):
                v(p)
            else:
                add(p, v, size=8.5, bold=head)
            if head: shade(c, head_fill)
    if header: row(header, True)
    for r in rows: row(r)
    # 표 테두리를 옅게
    tblpr = t._element.tblPr
    b = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        e = OxmlElement(f'w:{side}'); e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), '4'); e.set(qn('w:color'), 'B0A08E'); b.append(e)
    nxt = next((e for e in tblpr if e.tag in {qn('w:shd'), qn('w:tblLayout'), qn('w:tblCellMar'), qn('w:tblLook')}), None)
    nxt.addprevious(b) if nxt is not None else tblpr.append(b)   # 스키마 순서: tblBorders 는 tblLook 등보다 앞
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return t


def heading(doc, text, level):
    p = doc.add_heading(level=level)
    add(p, text, size={0: 24, 1: 15, 2: 11.5}[level], bold=True, color=BROWN if level < 2 else RGBColor(0x5b, 0x3a, 0x22))
    p.paragraph_format.keep_with_next = True
    return p


def book_docx(path, lessons, ed, edition, fr, notes, t_mm, t_ko, credit, sent=None):
    import kmbook_sent_docx as SD   # 문장마다 풀이(운영자 요청 2026-12-20) — 여기서 불러야 서로 부르기가 꼬이지 않음
    from kmbook_sent import load as load_sent
    sent = sent or load_sent()
    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Mm(182), Mm(257)
    sec.top_margin, sec.bottom_margin, sec.left_margin, sec.right_margin = Mm(20), Mm(18), Mm(16), Mm(16)
    st = doc.styles['Normal']
    st.font.size = Pt(9.5); st.font.color.rgb = DARK
    _fonts(type('R', (), {'font': st.font, '_element': st.element})(), F_LAT, F_KO)
    for name in ('Heading 1', 'Heading 2', 'Title'):
        doc.styles[name].font.color.rgb = BROWN
    W = 150  # 본문 너비(mm)

    # 표지
    for _ in range(6): doc.add_paragraph()
    for txt, size, col in ((t_mm, 17, BROWN), (t_ko, 24, DARK), (f'{ed[1]} · {ed[2]}', 14, BROWN)):
        p = doc.add_paragraph(); p.alignment = 1; spacing(p, 4, 4); add(p, txt, size=size, bold=size == 24, color=col)
    for _ in range(6): doc.add_paragraph()
    p = doc.add_paragraph(); p.alignment = 1
    add_lines(p, f'{edition} 판\n' + credit.replace('<br>', '\n'), size=9, color=GREY)
    p.add_run().add_break(WD_BREAK.PAGE)

    # 여는 프로그램 안내 — 한워드는 미얀마 글자를 깨뜨림(운영자 요청 2026-12-19, 도서관 /my/learn/ 받기 칸에도 같은 글)
    t = doc.add_table(rows=1, cols=1); c = t.rows[0].cells[0]; c.width = Mm(W); shade(c, 'FDF3E3')
    p = c.paragraphs[0]; spacing(p, 2, 2)
    add(p, DOCX_NOTE_MM, size=9.5, bold=True, color=RGBColor(0x8a, 0x4b, 0x0f)); p.add_run().add_break()
    add(p, DOCX_NOTE_KO, size=9.5, bold=True, color=RGBColor(0x8a, 0x4b, 0x0f))
    doc.add_paragraph().paragraph_format.space_after = Pt(2)

    # 일러두기
    heading(doc, '일러두기 · ဖတ်ရှုရန်', 2)
    add(doc.add_paragraph(), fr['intro_mm'])
    table(doc, [50, 60, 40], ['ပါဠိ ဝိဘတ်', 'မြန်မာ (နိဿယ)', '한국어 조사'], fr['case_table'])
    for x in notes + [SD.LINK_NOTE]:
        p = doc.add_paragraph(); spacing(p, 0, 2); add(p, '· ' + x, size=8.5, color=RGBColor(0x4b, 0x43, 0x3c))
    heading(doc, '차례 · မာတိကာ', 2)
    for L in lessons:
        p = doc.add_paragraph(); spacing(p, 0, 1); add(p, f'제{L["no"]}과 {L["title_ko"]} · {L["title_mm"]}')
        for pt in L.get('parts', []):   # 마디 (운영자 결정 2026-12-20)
            p = doc.add_paragraph(); spacing(p, 0, 0); p.paragraph_format.left_indent = Mm(6)
            add(p, EX.part_label(pt)[0], size=8.5, color=BROWN)

    for li, L in enumerate(lessons):
        ctx = SD.ctx_of(L, li, sent)
        doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
        heading(doc, f'제{L["no"]}과 {L["title_ko"]} · {L["title_mm"]}', 1)
        p = doc.add_paragraph(); add(p, L['source_line'], size=8.5, color=GREY)
        heading(doc, '1. 경전 구절과 낱말 · ပါဠိတော်နှင့် စကားလုံး', 2)
        exs = EX.make_parts(L, sent[0].get(L['id'], {}), sent[1], sent[0]['*'])
        exd, cur = {pt['n']: x for pt, x in exs if pt}, None
        for b in L['blocks']:
            if 'part' in b:   # 마디: 앞 마디 연습 문제 → 마디 제목 띠
                if cur:
                    EX.docx_(doc, L, exd.get(cur['n']), W, cur)
                cur = b['part']
                ko, my = EX.part_label(cur)
                t = doc.add_table(rows=1, cols=1); c = t.rows[0].cells[0]; c.width = Mm(W); shade(c, '7A4A2A')
                p = c.paragraphs[0]; spacing(p, 2, 0); p.paragraph_format.keep_with_next = True
                add(p, f'{ko}   ({cur["n"]} / {cur["of"]})', size=12, bold=True, color=RGBColor(0xff, 0xff, 0xff))
                p = c.add_paragraph(); spacing(p, 0, 2); add(p, my, size=9.5, color=RGBColor(0xf4, 0xe6, 0xd6))
                doc.add_paragraph().paragraph_format.space_after = Pt(1)
                continue
            if 'label' in b:
                p = doc.add_paragraph(); spacing(p, 6, 1); p.paragraph_format.keep_with_next = True
                add(p, b['label'], size=10, bold=True, color=BROWN); continue
            v = b['verse']
            st = SD.verse_status(ctx, v['ko'])
            if st and st[0] == 'same' and not b['words']:   # 앞 구절과 같은 구절(후렴 등) → 줄여 보임
                SD.same_verse(doc, v, st[1], W); continue
            rows = [('ပါဠိ', lambda p, v=v: add_lines(p, v['pali'], bold=True)),
                    ('한국어', lambda p, v=v: add_lines(p, v['ko'])),
                    ('မြန်မာ', (lambda p, v=v: add_lines(p, v['mm'])) if v['mm'] else (lambda p: add(p, '(미얀마어 번역 없음 · 확인 필요)', color=RED))),
                    ('ပိဋကတ်', lambda p, v=v: add(p, v['tr'], size=8, color=GREY))]
            var = getattr(sys.modules.get('make_kmbook') or sys.modules.get('__main__'), 'VAR', None)  # 번역 하나 판 (운영자 요청 2026-12-21)
            rows = [r for r in rows if not (var == 'easy' and r[0] == 'ပိဋကတ်' or var == 'pitaka' and r[0] == 'မြန်မာ')]
            t = doc.add_table(rows=0, cols=2); t.autofit = False
            t.columns[0].width, t.columns[1].width = Mm(22), Mm(W - 22)
            for j, (k, fn) in enumerate(rows):
                c = t.add_row().cells
                c[0].width, c[1].width = Mm(22), Mm(W - 22)
                for x in c: shade(x, 'FAF6F0')
                p0 = c[0].paragraphs[0]; spacing(p0, 0, 0); add(p0, k, size=7.5, color=GREY)
                p1 = c[1].paragraphs[0]; spacing(p1, 0, 0); fn(p1)
                if j == 0 and st: SD.verse_bookmark(p1, ctx, v['ko'])
            doc.add_paragraph().paragraph_format.space_after = Pt(1)
            if b['words']:
                table(doc, [50, 45, 55], ['ပါဠိ', '한국어', 'မြန်မာ'],
                      [(lambda p, w=w: add(p, w['pali'], size=8.5, bold=True), w['ko'],
                        (lambda p, w=w: (add(p, w['mm'] or '—', size=8.5), w['flag'] and add(p, ' (확인 필요)', size=7, color=RED))))
                       for w in b['words']])
            if st and st[0] == 'sents':
                SD.sents(doc, ctx, st[1], W)
        if cur:
            EX.docx_(doc, L, exd.get(cur['n']), W, cur)
        heading(doc, '2. 이 과의 한국어 낱말 · ဤသင်ခန်းစာ၏ ကိုရီးယား စကားလုံး', 2)
        table(doc, [32, 38, 45, 35], ['한국어', 'အသံထွက်', 'မြန်မာ', 'ပါဠိ'],
              [(r['ko'], (lambda p, r=r: add_roman(p, r['ko'], 8.5)), r['mm'], (lambda p, r=r: add(p, r['pali'], size=8.5, bold=True))) for r in L['vocab']])
        n = 3
        if L.get('word_order'):
            wo = L['word_order']
            heading(doc, f'{n}. 어순 비교 · စကားလုံး အစီအစဉ်', 2)
            cols = max(len(c) for _, c in wo['rows']) + 1
            table(doc, [W / cols] * cols, None, [[k] + list(c) + [''] * (cols - 1 - len(c)) for k, c in wo['rows']])
            add(doc.add_paragraph(), wo['note'], size=8.5)
            n += 1
        heading(doc, f'{n}. 한국어 문법 · ကိုရီးယား သဒ္ဒါ', 2)
        for g in L['grammar']:
            p = doc.add_paragraph(); spacing(p, 5, 1); p.paragraph_format.keep_with_next = True
            add(p, f'{g["no"]} {g["title"]} — {g["mm"]}', bold=True)
            p = doc.add_paragraph(); spacing(p, 0, 1); p.paragraph_format.keep_with_next = True; add(p, g['body'])
            t = doc.add_table(rows=1, cols=1); c = t.rows[0].cells[0]; c.width = Mm(W); shade(c, 'FAF6F0')
            p = c.paragraphs[0]; spacing(p, 0, 0); add(p, f'예 · ဥပမာ — {g["example"]}', size=8.5)
            doc.add_paragraph().paragraph_format.space_after = Pt(1)
        SD.stars(doc, ctx, W)
        if not L.get('parts'):
            EX.docx_(doc, L, exs[0][1], W)
    doc.core_properties.title = f'{t_ko} · {ed[1]}'
    doc.core_properties.author = '혜통, 담마삐야'
    doc.save(path)
    embed_myanmar_font(path)


FONT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')


def _obfuscate(data, key):
    # ECMA-376 17.8.1: GUID 글자(괄호·줄표 뺀 32자리)를 뒤에서부터 두 자리씩 읽은 16바이트로 앞 32바이트를 XOR
    h = key.strip('{}').replace('-', '')
    k = [int(h[30 - 2 * i:32 - 2 * i], 16) for i in range(16)]
    b = bytearray(data)
    for i in range(32):
        b[i] ^= k[i % 16]
    return bytes(b)


def embed_myanmar_font(path):
    """Noto Sans Myanmar 보통·굵게를 docx 안에 넣음(word/fonts/*.odttf + fontTable + settings embedTrueTypeFonts)"""
    faces = [('embedRegular', 'NotoSansMyanmar-Regular.ttf'), ('embedBold', 'NotoSansMyanmar-Bold.ttf')]
    tmp = path + '.tmp'
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
        names = zin.namelist()
        embeds, rels = '', ''
        for n, (tag, fn) in enumerate(faces, 1):
            key = '{' + str(uuid.uuid4()).upper() + '}'
            with open(os.path.join(FONT_DIR, fn), 'rb') as f:
                zout.writestr(f'word/fonts/font{n}.odttf', _obfuscate(f.read(), key))
            embeds += f'<w:{tag} r:id="rIdF{n}" w:fontKey="{key}"/>'
            rels += (f'<Relationship Id="rIdF{n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" '
                     f'Target="fonts/font{n}.odttf"/>')
        font_el = (f'<w:font w:name="{F_MM}"><w:charset w:val="00"/><w:family w:val="swiss"/><w:pitch w:val="variable"/>{embeds}</w:font>')
        for name in names:
            data = zin.read(name)
            if name == '[Content_Types].xml':
                t = data.decode('utf-8')
                if 'Extension="odttf"' not in t:
                    t = t.replace('<Default ', '<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/><Default ', 1)
                data = t.encode('utf-8')
            elif name == 'word/fontTable.xml':
                t = data.decode('utf-8')
                t = re.sub(r'<w:font w:name="' + re.escape(F_MM) + r'">.*?</w:font>', '', t, flags=re.S)
                if 'xmlns:r=' not in t:
                    t = t.replace('<w:fonts ', '<w:fonts xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ', 1)
                t = t.replace('</w:fonts>', font_el + '</w:fonts>')
                data = t.encode('utf-8')
            elif name == 'word/settings.xml':
                t = data.decode('utf-8')
                t = re.sub(r'<w:zoom(?![^>]*w:percent)', '<w:zoom w:percent="100"', t)   # python-docx 틀에 빠진 필수 속성
                if 'embedTrueTypeFonts' not in t:
                    # 스키마 순서: zoom 뒤, proofState 등 앞
                    t = (re.sub(r'(<w:zoom\b[^>]*/>)', r'\1<w:embedTrueTypeFonts/>', t, count=1) if '<w:zoom' in t
                         else re.sub(r'(<w:settings[^>]*>)', r'\1<w:embedTrueTypeFonts/>', t, count=1))
                data = t.encode('utf-8')
            zout.writestr(name, data)
        zout.writestr('word/_rels/fontTable.xml.rels',
                      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + '</Relationships>')
    shutil.move(tmp, path)
