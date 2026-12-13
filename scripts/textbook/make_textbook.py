# 빠알리 프라이머 앱 내용(JSON)으로 PDF 교재 만들기 — 배포할 때 자동 실행(.github/workflows/deploy.yml)
# 사용: python3 make_textbook.py <primer.json> <출력폴더> [--footnote]
# 만드는 것: 전체 교재(primer-full.pdf) + 과마다 한 파일(<과 id>.pdf) + 목록(index.json, 앱의 '교재 PDF' 화면이 읽음)
# 운영자 결정(2026-12): 빠알리 프라이머는 '해설 본문판'(낱말 해설을 낱말 아래에)만 올림. --footnote 는 각주판 시험용
import datetime, json, os, sys
from weasyprint import HTML
from pypdf import PdfReader, PdfWriter
from book import Book, HERE, esc


def full_doc(book, edition):
    """전체 교재: 표지 · 일러두기 · 차례 · 모든 과 · 정답과 풀이"""
    lessons = [book.lesson(i, l) for i, l in enumerate(book.data)]
    toc = ''.join(f'<li><a href="#L{i}">{esc(l["title"])}</a></li>' for i, l in enumerate(book.data))
    toc += '<li class="toc-ans"><a href="#ANS">정답과 풀이</a></li>'
    kind = '해설 본문판' if book.mode == 'inline' else '해설 각주판'
    how = ('낱말마다 문법·원형·꼴·뜻풀이를 낱말 바로 아래 회색 상자에 넣었습니다.' if book.mode == 'inline'
           else '낱말의 문법·원형·꼴·뜻풀이와 경전 구절 해설은 그 쪽 아래 각주로 넣었습니다. 본문만 이어 읽다가 궁금한 곳에서 각주를 보면 됩니다.')
    css = open(os.path.join(HERE, 'textbook.css'), encoding='utf-8').read()
    return f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>빠알리 프라이머 ({kind})</title>
<style>{css}</style></head><body class="{book.mode}">
<section class="cover"><div class="ct1">빠알리 프라이머</div><div class="ct2">Pāḷi Primer</div>
<div class="ct3">앱 교재 · {kind}</div><div class="cv">{esc(edition)}</div>
<div class="cby">혜통, 담마삐야 엮음<br>palistudy.dhammadana.kr</div></section>
<section class="front"><h1 class="lt">일러두기</h1>
<div class="ln">이 교재는 ‘빠알리어 공부’ 앱의 <b>빠알리 프라이머</b> 내용을 그대로 옮긴 것입니다. 앱 내용이 바뀌면 교재도 저절로 새로 만들어집니다. 맨 앞쪽의 날짜가 이 교재를 만든 날입니다.</div>
<div class="gap"></div><div class="ln">{how}</div>
<div class="gap"></div><div class="ln">과 안의 차례(문법·낱말·경전 구절)는 앱과 같습니다. 확인 문제의 정답과 풀이는 책 끝에 모았습니다. ‘더 알아보기’ 상자는 앱에서 따로 열어 보는 부분입니다.</div>
<div class="gap"></div><div class="ln">한글 발음 표기에서 ‘-’는 긴소리(장음)입니다. 예: Namo → 나모-</div>
<div class="gap"></div><div class="ln small">바탕 교재: Lily de Silva, 『Pali Primer』(VRI) · 백도수 편역, 『빠알리 프라이머』(고요한소리, 2024). 앱의 용어·번역은 백도수 교재와 똑같지 않으며, 경전 읽기 문법은 앱에서 새로 더한 것입니다.<br>이용 조건: CC BY-NC-SA 4.0 (저작자표시-비영리-동일조건변경허락) · 의견·오류 알리기: dhammapiya3@gmail.com</div>
</section>
<section class="toc"><h1 class="lt">차례</h1><ol>{toc}</ol></section>
{''.join(lessons)}{book.answer_part()}</body></html>'''


def solo_doc(book, edition):
    """과마다 따로 받을 파일 — 모든 과(과 + 그 과의 정답)를 한 문서로 한 번에 그린 뒤 과 경계에서 나눔
    (과마다 따로 그리면 글꼴을 매번 읽느라 10분 넘게 걸림)"""
    parts = []
    for i, l in enumerate(book.data):
        book.answers = []
        body = book.lesson(i, l).replace('class="lesson" id="L', 'class="lesson solo" id="S', 1)
        ans = book.answer_part(f'SA{i}') if book.answers else ''
        parts.append(f'<div class="solo-top">빠알리 프라이머 · 앱 교재 · {esc(edition)} · palistudy.dhammadana.kr</div>{body}{ans}')
    css = open(os.path.join(HERE, 'textbook.css'), encoding='utf-8').read()
    return (f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>빠알리 프라이머</title>'
            f'<style>{css}@page {{ @bottom-center {{ content: none; }} }}</style></head><body class="{book.mode}">'
            + '<div class="solo-break"></div>'.join(parts) + '</body></html>')


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    mode = 'footnote' if '--footnote' in sys.argv else 'inline'
    src, outdir = args[0], args[1]
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    edition = now.strftime('%Y년 %-m월 %-d일 판')
    data = json.load(open(src, encoding='utf-8'))
    os.makedirs(outdir, exist_ok=True)

    full_path = os.path.join(outdir, 'primer-full.pdf')
    full = HTML(string=full_doc(Book(data, mode), edition), base_url=HERE).render()
    full.write_pdf(full_path)
    index = {'edition': edition, 'built': now.isoformat(timespec='seconds'),
             'full': {'file': 'primer-full.pdf', 'pages': len(full.pages), 'bytes': os.path.getsize(full_path)},
             'lessons': []}
    print(f'전체 교재: {len(full.pages)}쪽')

    solo = HTML(string=solo_doc(Book(data, mode), edition), base_url=HERE).render()
    starts = [next(n for n, pg in enumerate(solo.pages) if f'S{i}' in pg.anchors) for i in range(len(data))]
    starts.append(len(solo.pages))
    # 한 파일로 저장한 뒤 쪽 단위로 자름 (PDF를 저장할 때마다 글꼴 처리에 10초쯤 걸려서)
    solo_path = os.path.join(outdir, '_solo.pdf')
    solo.write_pdf(solo_path)
    reader = PdfReader(solo_path)
    for i, l in enumerate(data):
        path = os.path.join(outdir, l['id'] + '.pdf')
        w = PdfWriter()
        for n in range(starts[i], starts[i + 1]):
            w.add_page(reader.pages[n])
        w.add_metadata({'/Title': f'빠알리 프라이머 - {l["title"]}'})
        w.compress_identical_objects(remove_identicals=True, remove_orphans=True)
        with open(path, 'wb') as f:
            w.write(f)
        index['lessons'].append({'id': l['id'], 'title': l['title'], 'file': l['id'] + '.pdf',
                                 'pages': starts[i + 1] - starts[i], 'bytes': os.path.getsize(path)})
    os.remove(solo_path)
    json.dump(index, open(os.path.join(outdir, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'과별 교재: {len(data)}개')


if __name__ == '__main__':
    main()
