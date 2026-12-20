# 「경전으로 배우는 한국어」 번역 하나만 실은 판 (운영자 요청 2026-12-20)
# make_kmbook.py --variant=easy|pitaka / --merge 가 부름. 판 이름·일러두기 고치기는 make_kmbook.py VARIANTS·var_front
import json, os
import make_kmbook as M


def variant_pdfs(lessons, out, edition, v):
    """번역 하나만 실은 판 — 판 4개의 PDF(<판>-easy.pdf·<판>-pitaka.pdf)와 과마다 PDF(korean-myanmar-lesson-NN-easy.pdf …,
    운영자 요청 2026-12-20). Word·TXT 도 번역별로(운영자 요청 2026-12-21). 목록은 variant-<v>.json"""
    from weasyprint import HTML
    from pypdf import PdfReader
    M.VAR, res = v, []
    for ed in M.EDITIONS:
        ls = [L for L in lessons if L['no'] in ed[3] and L['id'] not in (ed[4] if len(ed) > 4 else ())]
        name = f'{ed[0]}-{v}.pdf'
        HTML(string=M.book_html(ls, ed, edition), base_url=M.HERE + '/').write_pdf(os.path.join(out, name))
        res.append({'key': ed[0], 'pdf': name, 'pages': len(PdfReader(os.path.join(out, name)).pages), 'bytes': os.path.getsize(os.path.join(out, name))})
        res[-1].update(word_txt(ls, ed, edition, out, f'{ed[0]}-{v}', v))
        print(f'{M.T_KO} · {ed[1]} · {M.VARIANTS[v][0]}: {res[-1]["pages"]}쪽')
    from kmbook_solo import solo_pdfs
    ls = []
    for i, base, n, size in solo_pdfs(lessons, out, edition, '-' + v):
        L = lessons[i]
        ls.append({'no': L['no'], 'pdf': f'{base}-{v}.pdf', 'pages': n, 'bytes': size,
                   **word_txt([L], (base, f'제{L["no"]}과', f'သင်ခန်းစာ {L["no"]}', [L['no']]), edition, out, f'{base}-{v}', v)})
    print(f'{M.T_KO} · 과마다 · {M.VARIANTS[v][0]}: {len(ls)}과')
    with open(os.path.join(out, f'variant-{v}.json'), 'w', encoding='utf-8') as f:
        json.dump({'edition': edition, 'books': res, 'lessons': ls}, f, ensure_ascii=False)


def word_txt(ls, ed, edition, out, base, v):
    """번역 하나 판의 TXT·Word (운영자 요청 2026-12-21 — 예전엔 PDF 만). 표지 판 이름 뒤에 번역 이름을 붙임"""
    ed2 = (ed[0], f'{ed[1]} · {M.VARIANTS[v][0]}', f'{ed[2]} · {M.VARIANTS[v][1]}') + tuple(ed[3:])
    r = {'txt': base + '.txt'}
    with open(os.path.join(out, base + '.txt'), 'w', encoding='utf-8') as f:
        f.write(M.book_txt(ls, ed, edition))
    try:
        from kmbook_docx import book_docx
        book_docx(os.path.join(out, base + '.docx'), ls, ed2, edition, *M.docx_front(), M.T_MM, M.T_KO, M.var_front(M.front())[2], M.SENT)
        r['docx'] = base + '.docx'
    except Exception as ex:
        print('번역 하나 판 docx 실패:', base, ex)
    return r


def merge_variants(out):
    """따로 만든 번역 하나 판 목록(variant-*.json)을 index.json 의 판마다 variants 로 넣음 — 판 날짜가 다르면 넣지 않음"""
    ip = os.path.join(out, 'index.json')
    idx = json.load(open(ip, encoding='utf-8'))
    for v in M.VARIANTS:
        vp = os.path.join(out, f'variant-{v}.json')
        if not os.path.exists(vp):
            print('번역 하나 판 없음:', v); continue
        vj = json.load(open(vp, encoding='utf-8'))
        if vj['edition'] != idx['edition']:
            print('판 날짜가 달라 넣지 않음:', v); os.remove(vp); continue
        got = {b['key']: b for b in vj['books']}
        for b in idx['books']:
            if b['key'] in got:
                b.setdefault('variants', {})[v] = {k: got[b['key']][k] for k in ('pdf', 'pages', 'bytes', 'txt', 'docx') if k in got[b['key']]}
        gl = {x['no']: x for x in vj.get('lessons', [])}  # 과마다 PDF
        for x in idx.get('lessons', []):
            if x['no'] in gl:
                x.setdefault('variants', {})[v] = {k: gl[x['no']][k] for k in ('pdf', 'pages', 'bytes', 'txt', 'docx') if k in gl[x['no']]}
        os.remove(vp)
    with open(ip, 'w', encoding='utf-8') as f:
        json.dump(idx, f, ensure_ascii=False)
    print('번역 하나 판 목록을 index.json 에 넣음')
