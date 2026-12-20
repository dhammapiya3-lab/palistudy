# 「경전으로 배우는 한국어」 과마다 PDF 만들기 — 본판(두 번역)과 번역 하나 판(easy·pitaka)이 함께 씀
# 모든 과를 한 문서로 한 번 그린 뒤(과마다 1쪽부터 쪽 번호) 과가 시작하는 쪽에서 나눔 — 과마다 따로 그리면 글꼴을 매번 읽느라 오래 걸림
import os
import make_kmbook as M


def solo_pdfs(lessons, out, edition, suffix=''):
    """과마다 PDF — 파일 korean-myanmar-lesson-NN<suffix>.pdf. 돌려주는 것: [(과 순번, 파일 이름 앞부분, 쪽 수, 크기)]"""
    from weasyprint import HTML
    from pypdf import PdfReader, PdfWriter
    css = open(os.path.join(M.HERE, 'kmbook.css'), encoding='utf-8').read() + (
        '.solo-unit { page: solo; page-break-before: always; } .solo-unit .lesson { page-break-before: auto; } .solo-top { font-size: 8pt; color: #8a7f74; margin-bottom: 4mm; }'
        '@page :nth(1 of solo) { counter-reset: page 1; }')
    vn = f' · {M.VARIANTS[M.VAR][0]} · <span class="my">{M.VARIANTS[M.VAR][1]}</span>' if M.VAR else ''  # 번역 하나 판이면 머리에 판 이름
    body = ''.join(f'<div class="solo-unit"><div class="solo-top">{M.T_KO} · <span class="my">{M.T_MM}</span>{vn} · {edition} 판 · dhammadana.kr/my/learn/</div>'
                   f'{M.lesson_html(L, i)}</div>' for i, L in enumerate(lessons))
    doc = HTML(string=f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><style>{css}</style></head><body>{body}</body></html>',
               base_url=M.HERE + '/').render()
    starts = {}
    for n, pg in enumerate(doc.pages):
        for a in pg.anchors:
            if a.startswith('L') and a[1:].isdigit() and int(a[1:]) not in starts:
                starts[int(a[1:])] = n
    tmp = os.path.join(out, f'_solo{suffix}.pdf'); doc.write_pdf(tmp)
    rd, res = PdfReader(tmp), []
    order = sorted(starts.items(), key=lambda x: x[1])
    for j, (i, a) in enumerate(order):
        b = order[j + 1][1] if j + 1 < len(order) else len(rd.pages)
        L = lessons[i]; base = f'korean-myanmar-lesson-{L["no"]:02d}'
        w = PdfWriter()
        for k in range(a, b):
            w.add_page(rd.pages[k])
        w.add_metadata({'/Title': f'{M.T_KO} · 제{L["no"]}과 {L["title_ko"]}', '/Author': '혜통, 담마삐야'})
        p = os.path.join(out, base + suffix + '.pdf')
        with open(p, 'wb') as f:
            w.write(f)
        res.append((i, base, b - a, os.path.getsize(p)))
    os.remove(tmp)
    return res
