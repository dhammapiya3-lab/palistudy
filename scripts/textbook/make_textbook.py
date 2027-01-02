# 앱 내용(JSON)으로 PDF 교재 만들기 — 배포할 때 자동 실행(.github/workflows/deploy.yml)
# 사용: python3 make_textbook.py <앱.json> <출력폴더> [--app=primer|suttalog|chant|read|readshort|basics] [--footnote] [--only=과id,과id] [--no-solo]
# 만드는 것: 전체 교재(<앱>-full.pdf) + 과마다 한 파일(<과 id>.pdf) + 목록(index.json, 앱의 '교재 PDF' 화면이 읽음)
# 운영자 결정(2026-12): 빠알리 프라이머는 '해설 본문판'(낱말 해설을 낱말 아래에)만 올림. --footnote 는 각주판 시험용
# --only·--no-solo 는 시안 만들 때만 씀
# --orig: 원문 각주판(운영자 결정 2026-12-16) — 해설 본문판에 '뜻 깊이 이해하기' 해설의 빠알리 원문을 각주로 더함.
#   배포 때 경전으로 배우기 모든 판을 <출력>/orig/ 에 같은 파일 이름으로 한 벌 더 만듦(받기 화면 맨 위 '원문 각주판으로 받기')
# --app=primerbrief: 빠알리 프라이머 전체 교재 간략판(운영자 결정 2026-12-19) — 문법 설명의 '자세히 알아보기'(근거 자료)를 뺀 한 권.
#   과별 파일은 만들지 않고 primer 목록(index.json)의 brief 칸에 더함 — primer 다음에 돌림
# --app=basics: 경전으로 배우기 '기초 다지기'를 따로 한 권 + 과별 파일(basics-<과>.pdf)로 — 경전 교재 목록(index.json)의 basics 칸에 더함
import datetime, json, os, sys
from pypdf import PdfReader, PdfWriter
from book import Book, HERE, esc
from pagerefs import render
from sutta_book import SuttaBook
from basics_book import BasicsBook

# 앱마다 다른 것: 책 이름·파일 이름·바탕 설명
APPS = {
    'primer': dict(name='빠알리 프라이머', en='Pāḷi Primer', full='primer-full.pdf', cls=Book,
                   order='과 안의 차례(문법·낱말·경전 구절)는 앱과 같습니다.',
                   base='바탕 교재: Lily de Silva, 『Pali Primer』(VRI) · 백도수 편역, 『빠알리 프라이머』(고요한소리, 2024). 앱의 용어·번역은 백도수 교재와 똑같지 않으며, 경전 읽기 문법은 앱에서 새로 더한 것입니다.'),
    'suttalog': dict(name='경전으로 배우기', en='Learning Pāḷi through the Suttas', full='suttalog-full.pdf', cls=SuttaBook,
                     order='과 안의 차례(낱말 → 경전 구절)는 앱과 같습니다. 낱말 앞의 색 띠는 그 낱말이 나오는 구절입니다. 같은 과에서 앞에 나온 낱말은 한 줄로 줄이고 ‘앞에서 배움 (쪽)’으로 처음 나온 쪽을 적었습니다(그 자리에만 있는 새 해설은 바로 아래에 실었습니다). 같은 과 앞 카드에 이미 나온 ‘뜻 깊이 이해하기’ 해설은 되풀이하지 않고 ‘→ 앞 ○○ 해설 참고 (쪽)’으로 적었습니다. ‘뜻 깊이 이해하기’는 6차 결집본(VRI) 주석서·복주석서에 근거한 해설입니다.',
                     base='원문: 6차 결집본(VRI, Chaṭṭha Saṅgāyana) 삼장. 해설: 같은 판의 주석서·복주석서.'),
    'primerbrief': dict(name='빠알리 프라이머', cover='빠알리 프라이머<br><span style="font-size:60%">간략판</span>', en='Pāḷi Primer · Concise Edition',
                        full='primer-brief.pdf', cls=Book, brief=True, merge='brief', solo=False),
    # 경전 교재를 둘로 나눈 판 — 같은 자료(textbook-suttalog.json)에서 학습맵 묶음으로 골라 한 권씩(운영자 결정 2026-12-13)
    'chant': dict(name='경전으로 배우기 · 독송문', cover='경전으로 배우기<br>독송문', en='Learning Pāḷi through the Suttas · Chanting Texts',
                  full='suttalog-chant.pdf', cls=SuttaBook, pick='독송문 먼저', merge='chant', solo=False),
    'read': dict(name='경전으로 배우기 · 경전 읽기', cover='경전으로 배우기<br>경전 읽기', en='Learning Pāḷi through the Suttas · Reading the Suttas',
                 full='suttalog-read.pdf', cls=SuttaBook, pick='경전 읽기', merge='read', solo=False),
    # 경전 읽기에서 대념처경(mn10, 교재의 절반 넘음)만 뺀 판(운영자 결정 2026-12-13)
    'readshort': dict(name='경전으로 배우기 · 경전 읽기 (대념처경 제외)', cover='경전으로 배우기<br>경전 읽기<br><span style="font-size:60%">대념처경 제외</span>',
                      en='Learning Pāḷi through the Suttas · Reading the Suttas (without the Mahāsatipaṭṭhāna Sutta)',
                      full='suttalog-read-short.pdf', cls=SuttaBook, pick='경전 읽기', skip='mn10', merge='readShort', solo=False),
    'basics': dict(name='경전으로 배우기 · 기초 다지기', cover='경전으로 배우기<br>기초 다지기', en='Learning Pāḷi through the Suttas · Foundations', full='suttalog-basics.pdf',
                   cls=BasicsBook, groups=True, merge='basics', prefix='basics-',
                   order='앱 학습맵의 기초 다지기 과를 묶음(알파벳·발음 → 기초 단어 → 경전 독해 → 문장 구조 → 격변화 → 동사 활용) 차례대로 실었습니다. 과마다 경전 구절을 먼저 싣고 그 낱말·문법을 이어 실었습니다. 같은 과에서 앞에 나온 낱말은 한 줄로 줄이고 ‘앞에서 배움 (쪽)’으로 처음 나온 쪽을 적었습니다. 같은 과 앞 카드에 이미 나온 ‘뜻 깊이 이해하기’ 해설은 되풀이하지 않고 ‘→ 앞 ○○ 해설 참고 (쪽)’으로 적었습니다.',
                   base='경전 13과 교재(‘경전으로 배우기’ 전체 교재)와 따로 낸 책입니다. 원문: 6차 결집본(VRI) 삼장. 해설: 같은 판의 주석서·복주석서.'),
}
APPS['primerbrief'] = {**APPS['primer'], **APPS['primerbrief']}
for _k, _what in (('chant', '독송문(예불 때 외우는 글 8과)'), ('read', '경전 읽기(경 5과)'), ('readshort', '경전 읽기 가운데 대념처경을 뺀 경 4과')):  # 나머지(설명·모양)는 경전 교재와 같게
    APPS[_k] = {**APPS['suttalog'], **APPS[_k],
                'base': f"‘경전으로 배우기’ 전체 교재에서 {_what}만 따로 엮은 책입니다. 과 번호는 앱과 같습니다. " + APPS['suttalog']['base']}


def full_doc(book, edition, a):
    """전체 교재: 표지 · 일러두기 · 차례 · 모든 과 · 정답과 풀이"""
    lessons = [book.lesson(i, l) for i, l in enumerate(book.data)]
    toc, group = '', None
    for i, l in enumerate(book.data):
        if a.get('groups') and l.get('group') != group:  # 기초 다지기: 묶음 이름 줄
            group = l.get('group')
            toc += f'<li class="toc-group">{esc(group)}</li>'
        toc += f'<li><a href="#L{i}">{esc(l["title"])}</a></li>'
    toc += '<li class="toc-ans"><a href="#ANS">정답과 풀이</a></li>'
    kind = '해설 본문판' if book.mode == 'inline' else '해설 각주판'
    how = ('낱말마다 문법·원형·꼴·뜻풀이를 낱말 바로 아래 회색 상자에 넣었습니다.' if book.mode == 'inline'
           else '낱말의 문법·원형·꼴·뜻풀이와 경전 구절 해설은 그 쪽 아래 각주로 넣었습니다. 본문만 이어 읽다가 궁금한 곳에서 각주를 보면 됩니다.')
    if getattr(book, 'brief', False):  # 간략판
        kind += ' · 간략판'
        how += ' 이 간략판에는 문법 설명의 ‘자세히 알아보기’(문법서·주석서 근거 자료)를 넣지 않았습니다. 근거까지 보려면 전체 교재나 과마다 받는 파일을 보세요.'
    if getattr(book, 'orig', False):  # 원문 각주판
        kind += ' · 원문 각주'
        how += ' ‘뜻 깊이 이해하기’ 해설의 빠알리 원문은 출처 뒤 번호를 따라 그 쪽 아래 각주로 넣었습니다. 각주 머리에 6차 결집본 쪽수와 VRI 단락 번호를 적었습니다.'
    css = open(os.path.join(HERE, 'textbook.css'), encoding='utf-8').read()
    return f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>{a['name']} ({kind})</title>
<style>{css}</style></head><body class="{book.mode}">
<section class="cover{' tall' if a.get('cover', '').count('<br>') > 1 else ''}"><div class="ct1">{a.get('cover', a['name'])}</div><div class="ct2">{a['en']}</div>
<div class="ct3">앱 교재 · {kind}</div><div class="cv">{esc(edition)}</div>
<div class="cby">혜통, 담마삐야 엮음<br>palistudy.dhammadana.kr</div></section>
<section class="front"><h1 class="lt">일러두기</h1>
<div class="ln">이 교재는 ‘빠알리어 공부’ 앱의 <b>{a['name']}</b> 내용을 그대로 옮긴 것입니다. 앱 내용이 바뀌면 교재도 저절로 새로 만들어집니다. 맨 앞쪽의 날짜가 이 교재를 만든 날입니다.</div>
<div class="gap"></div><div class="ln">{how}</div>
<div class="gap"></div><div class="ln">{a['order']} 확인 문제의 정답과 풀이는 책 끝에 모았습니다. ‘더 알아보기’ 상자는 앱에서 따로 열어 보는 부분입니다.</div>
<div class="gap"></div><div class="ln">한글 발음 표기에서 ‘-’는 긴소리(장음)입니다. 예: Namo → 나모-</div>
<div class="gap"></div><div class="ln small">{a['base']}<br>이용 조건: CC BY-NC-SA 4.0 (저작자표시-비영리-동일조건변경허락) · 의견·오류 알리기: dhammapiya3@gmail.com</div>
</section>
<section class="toc"><h1 class="lt">차례</h1><ol>{toc}</ol></section>
{''.join(lessons)}{book.answer_part()}</body></html>'''


def solo_doc(book, edition, a):
    """과마다 따로 받을 파일 — 모든 과(과 + 그 과의 정답)를 한 문서로 한 번에 그린 뒤 과 경계에서 나눔
    (과마다 따로 그리면 글꼴을 매번 읽느라 10분 넘게 걸림)"""
    parts, book.solo = [], True  # 기초 다지기 묶음 쪽은 과별 파일에 넣지 않음
    for i, l in enumerate(book.data):
        book.answers = []
        body = book.lesson(i, l).replace('class="lesson" id="L', 'class="lesson solo" id="S', 1)
        ans = book.answer_part(f'SA{i}') if book.answers else ''
        kind = ' · 원문 각주판' if getattr(book, 'orig', False) else ''
        parts.append(f'<div class="solo-top">{a['name']} · 앱 교재{kind} · {esc(edition)} · palistudy.dhammadana.kr</div>{body}{ans}')
    css = open(os.path.join(HERE, 'textbook.css'), encoding='utf-8').read()
    if getattr(book, 'solo_pages', False):  # 경전 교재: 과마다 1쪽부터 쪽 번호 (과마다 이름 붙은 쪽 묶음의 첫 쪽에서 다시 셈)
        css += '@page :first { @bottom-center { content: counter(page); } } @page :nth(1 of solo) { counter-reset: page 1; }'
        body = ''.join(f'<div class="solo-unit">{p}</div>' for p in parts)
    else:  # 프라이머: 과별 파일은 쪽 번호 없음
        css += '@page { @bottom-center { content: none; } }'
        body = '<div class="solo-break"></div>'.join(parts)
    return (f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>{a["name"]}</title>'
            f'<style>{css}</style></head><body class="{book.mode}">{body}</body></html>')


def merge_index(outdir, a, edition, entry):
    """따로 낸 한 권 — 이미 있는 목록(index.json)에 칸 하나(a['merge'])로 더함"""
    ip = os.path.join(outdir, 'index.json')
    idx = json.load(open(ip, encoding='utf-8')) if os.path.exists(ip) else {'edition': edition, 'lessons': []}
    idx[a['merge']] = entry
    json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'{a["name"]}: {entry["count"]}과 → index.json {a["merge"]}')


def make_book(a, data, mode, opt):
    book = a['cls'](data, mode)
    book.brief = bool(a.get('brief'))  # 간략판 — 문법 '자세히 알아보기'를 뺌
    book.orig = 'orig' in opt  # 원문 각주판 — 뜻 깊이 해설의 빠알리 원문을 각주로
    return book


def main():
    args = [x for x in sys.argv[1:] if not x.startswith('--')]
    opt = dict(x[2:].split('=', 1) if '=' in x else (x[2:], '1') for x in sys.argv[1:] if x.startswith('--'))
    a = APPS[opt.get('app', 'primer')]
    mode = 'footnote' if 'footnote' in opt else 'inline'
    src, outdir = args[0], args[1]
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    edition = now.strftime('%Y년 %-m월 %-d일 판')
    data = json.load(open(src, encoding='utf-8'))
    if a.get('pick'):  # 묶음 하나만 (독송문·경전 읽기)
        data = [l for l in data if l.get('group') == a['pick'] and l['id'] not in a.get('skip', '').split(',')]
    if 'only' in opt:
        data = [l for l in data if l['id'] in opt['only'].split(',')]
    os.makedirs(outdir, exist_ok=True)

    full_path = os.path.join(outdir, a['full'])
    full = render(full_doc(make_book(a, data, mode, opt), edition, a), HERE)
    full.write_pdf(full_path)
    index = {'edition': edition, 'built': now.isoformat(timespec='seconds'),
             'full': {'file': a['full'], 'pages': len(full.pages), 'bytes': os.path.getsize(full_path)},
             'lessons': []}
    print(f'전체 교재: {len(full.pages)}쪽')
    del full  # 과별 파일을 그리기 전에 메모리를 비움 (전체판은 2천 쪽 가까이 됨)
    if a.get('solo') is False:  # 한 권만 — 과별 파일은 전체 경전 교재 것을 같이 씀
        merge_index(outdir, a, edition, dict(index['full'], count=len(data)))
        return
    if 'no-solo' in opt:
        return

    solo = render(solo_doc(make_book(a, data, mode, opt), edition, a), HERE, solo=r'S\d+')
    starts = [next(n for n, pg in enumerate(solo.pages) if f'S{i}' in pg.anchors) for i in range(len(data))]
    starts.append(len(solo.pages))
    # 한 파일로 저장한 뒤 쪽 단위로 자름 (PDF를 저장할 때마다 글꼴 처리에 10초쯤 걸려서)
    solo_path = os.path.join(outdir, '_solo.pdf')
    solo.write_pdf(solo_path)
    reader = PdfReader(solo_path)
    for i, l in enumerate(data):
        fname = a.get('prefix', '') + l['id'] + '.pdf'
        path = os.path.join(outdir, fname)
        w = PdfWriter()
        for n in range(starts[i], starts[i + 1]):
            w.add_page(reader.pages[n])
        w.add_metadata({'/Title': f'{a["name"]} - {l["title"]}'})
        w.compress_identical_objects(remove_identicals=True, remove_orphans=True)
        with open(path, 'wb') as f:
            w.write(f)
        index['lessons'].append({'id': l['id'], 'title': l['title'], 'file': fname, 'group': l.get('group', ''),
                                 'pages': starts[i + 1] - starts[i], 'bytes': os.path.getsize(path)})
    os.remove(solo_path)
    if a.get('merge'):  # 따로 낸 한 권(기초 다지기) — 과별 목록까지 함께
        merge_index(outdir, a, edition, dict(index['full'], count=len(data), lessons=index['lessons']))
        return
    json.dump(index, open(os.path.join(outdir, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'과별 교재: {len(data)}개')


if __name__ == '__main__':
    main()
