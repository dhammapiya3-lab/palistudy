# 경전으로 배우기 '기초 다지기' 교재 HTML — 경전 과 교재(SuttaBook)를 바탕으로 기초 다지기에만 다른 것을 고침
# · 묶음(알파벳·발음, 기초 단어, 경전 독해, 문장 구조, 격변화, 동사 활용)이 바뀔 때 묶음 쪽을 한 장
# · 문법 과는 예문을 과 첫머리 구절 상자에 한 번만 (설명마다 되풀이하지 않음)
# · 낱말 과의 어근, 알파벳 과의 보기 낱말은 '원형' 칸에 이름만 바꿔 넣음(baseLabel)
# · 독해 구절의 '뜻 깊이 이해하기'(주석서 해설)는 구절 상자 바로 아래
# 자료: suttalog/scripts/export-basics-textbook-data.mts · 따로 한 권으로 냄(운영자 결정 2026-12-13)
from book import esc, fmt
from sutta_book import SuttaBook


class BasicsBook(SuttaBook):
    def __init__(self, data, mode):
        super().__init__(data, mode)
        self.group = None

    def lesson(self, idx, l):
        head = ''
        if l.get('group') != self.group and not getattr(self, 'solo', False):
            self.group = l.get('group')
            head = f'<section class="part"><div class="ptl">기초 다지기</div><h1 class="pt">{esc(self.group)}</h1></section>'
        return head + super().lesson(idx, l)

    def teach(self, s):
        h = super().teach(s)
        if s.get('baseLabel'):  # '원형' 칸 이름 바꾸기 — 낱말 과는 어근, 알파벳 과는 보기
            h = h.replace('<span class="nl">원형</span>', f'<span class="nl">{esc(s["baseLabel"])}</span>', 1)
        return h

    def grammar(self, s):
        return (f'<div class="gram"><h3>{esc(s["title"])}</h3>'
                f'<div class="gexp">{fmt(s["explanation"])}</div></div>')

    def verse(self, s):
        return super().verse(s) + self.cmt_html(s.get('cmt'))
