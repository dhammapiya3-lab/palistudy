# 경전으로 배우기 교재 HTML — 프라이머 Book 을 바탕으로 경전 앱에만 있는 것을 더함
# · 뜻 깊이 이해하기(cmt, 주석서 해설)  · 이루는 낱말(label)  · 소단원(두 번째 이후 intro)
# · 같은 과에서 앞에 나온 낱말 카드(반복 카드)는 한 줄로 줄임 — 문법·뜻 해설은 처음 나온 카드에만 (운영자 결정 2026-12-13)
#   그 줄에 처음 나온 쪽 '앞에서 배움 (N쪽)' (운영자 결정 2026-12-19)
#   다만 그 자리에만 있는 새 뜻 해설(같은 과 앞에 안 나온 글)은 그 줄 아래에 붙임 (운영자 결정 2027-01-02)
# · 이루는 낱말 카드의 뜻 해설(뜻 깊이 이해하기) 중 바로 앞 복합어 카드에 같은 글이 있으면 뺌 (운영자 결정 2026-12-17)
# · 같은 과에서 앞 카드에 이미 나온 뜻 해설은 '→ 앞 ○○ 해설 참고 (N쪽)' 한 줄로 — 쪽수는 그릴 때 자동 (운영자 결정 2026-12-19)
# · 낱말마다 붙은 경전 구절(verseLine)은 구절이 바뀔 때 한 번만 '이 구절의 낱말' 머리줄로
# · 과 첫머리의 경 제목(제목 카드 + 이루는 낱말 + isTitle 구절)은 '경 제목' 소단원으로
import html, re
from book import Book, esc, fmt

UI_NOTE = re.compile(r'[^.!?]*(탭해서|눌러서|복습하세요)[^.!?]*[.!?]?')
# '〔이 낱말이 들어 있는 '…'에 대한 해설〕' 머리말 — 같은 해설인지 볼 때는 떼고 견줌 (머리말만 다른 같은 글이 되풀이되지 않게)
IN_WORD = re.compile(r'^〔이 낱말이 들어 있는 .*?에 대한 해설〕\s*')


def ckey(c):
    return IN_WORD.sub('', c['text'])


class SuttaBook(Book):
    solo_pages = True  # 과별 파일에도 쪽 번호(과 첫 쪽이 1쪽) — 참고 쪽수를 찾을 수 있게

    def lesson(self, idx, l):
        self.seen, self.cur_line, self.whole_cmt = {}, None, set()  # seen: 낱말 → 처음 카드 자리
        self.lidx, self.cmt_at = idx, {}  # 뜻 해설 글 → (처음 나온 카드 자리, 낱말)
        l = dict(l, steps=[dict(s) for s in l['steps']])
        intro = next((s for s in l['steps'] if s['type'] == 'intro'), None)
        if intro:
            intro['subtitle'] = f'{l["subtitle"]} · {l["source"]}'
        t = next((k for k, s in enumerate(l['steps']) if s.get('isTitle')), None)
        if t is not None:  # 제목 카드 앞에 '경 제목' 머리, 이루는 낱말 위 구절 머리줄은 생략
            first = next(k for k, s in enumerate(l['steps']) if s['type'] == 'teach')
            if first < t:
                self.cur_line = l['steps'][t]['pali']
                l['steps'].insert(first, {'type': 'intro', 'title': '경 제목', 'isTitleHead': True})
        return super().lesson(idx, l)

    def section(self, s):
        if s.get('isTitleHead'):
            return '<h2 class="ssec tsec">경 제목</h2><div class="ssd">제목의 뜻부터 배웁니다.</div>'
        title = esc(s['title']).strip('— ').strip()
        desc = f'<div class="ssd">{fmt(s["description"])}</div>' if s.get('description') else ''
        return f'<h2 class="ssec">{title}</h2>{desc}'

    def split_seen(self, cmts, word):
        """이 과 앞 카드에 이미 나온 뜻 해설은 참고 줄로 — (새 해설, 참고 줄, 이 카드 자리)"""
        new, refs = [], {}
        for c in cmts:
            if ckey(c) in self.cmt_at:
                at, w = self.cmt_at[ckey(c)]
                refs.setdefault(at, [w, 0])[1] += 1
            else:
                new.append(c)
        aid = f'cw{self.lidx}_{len(self.cmt_at)}'
        for c in new:
            self.cmt_at[ckey(c)] = (aid, word)
        lines = [f'→ 앞 <span class="pali">{esc(w)}</span> 해설{f" {n}개" if n > 1 else ""} 참고 '
                 f'(<a class="pref" href="#{at}"></a>쪽)' for at, (w, n) in refs.items()]
        return new, lines, aid if new else ''

    def cmt_html(self, cmts, refs=(), aid=''):
        if not cmts and not refs:
            return ''
        items = [(self.inl(c['text']), esc(c.get('src')), self.orig_fn(c)) for c in cmts]
        if self.mode == 'footnote':
            inner = ' '.join([f'{t} <span class="src">({s})</span>' for t, s, _ in items] + list(refs))
            return f'<span class="fn"><span class="fl" id="{aid}">뜻 깊이</span> {inner}</span>'
        return (f'<div class="cmt" id="{aid}"><div class="cmtl">뜻 깊이 이해하기</div>'
                + ''.join(f'<div class="ci">{t} <span class="src">({s})</span>{o}</div>' for t, s, o in items)
                + ''.join(f'<div class="ci cref">{r}</div>' for r in refs) + '</div>')

    def orig_fn(self, c):
        """원문 각주판(--orig): 해설의 빠알리 원문을 출처 뒤 각주로 — 머리에 한글 출처·VRI 단락 (운영자 결정 2026-12-13)"""
        if not getattr(self, 'orig', False) or not c.get('orig'):
            return ''
        head = esc(c.get('srcKo') or c.get('src')) + (f' · VRI 단락 {esc(c["para"])}' if c.get('para') else '')
        body = '<br>'.join(esc(x) for x in c['orig'].split('\n') if x.strip())
        return f'<span class="fn ofn"><span class="ofh">{head}</span> <span class="pali oft">{body}</span></span>'

    def line_head(self, s):
        """구절이 바뀌면 그 구절을 머리줄로 한 번만 보여 줌"""
        line = s.get('verseLine')
        if not line or line == self.cur_line:
            return ''
        self.cur_line = line
        return f'<div class="vh"><span class="vhl">이 구절의 낱말</span> <span class="pali">{esc(line)}</span></div>'

    def teach(self, s):
        head = self.line_head(s)
        key = (s['word'], s.get('meaning'), s.get('grammar'))
        part = s.get('label', '').startswith('이루는 낱말')
        cls = 'word sw part' if part else 'word sw'
        tag = f'<span class="ptag">{esc(s["label"])}</span>' if part else ''
        line = (f'<span class="pali wb">{esc(s["word"])}</span><span class="pron">{esc(s["pronKo"])}</span>'
                f'<span class="mean">{esc(s["meaning"])}</span>')
        if key in self.seen:  # 반복 카드 — 한 줄, 처음 나온 쪽수 (운영자 결정 2026-12-19) + 앞에 없던 뜻 해설만 (2027-01-02)
            fresh = [c for c in s.get('cmt') or [] if ckey(c) not in self.cmt_at]
            if not part:  # 이루는 낱말에서는 이 복합어 줄에 실제로 보인 해설만 뺌
                self.whole_cmt = {ckey(c) for c in fresh}
            new, _, aid = self.split_seen(fresh, s['word'])
            return (f'{head}<div class="{cls} rep"><div class="wl">{line}<span class="again">앞에서 배움 '
                    f'(<a class="pref" href="#{self.seen[key]}"></a>쪽)</span></div>{self.cmt_html(new, (), aid)}</div>')
        wid = f'w{self.lidx}_{len(self.seen)}'
        self.seen[key] = wid
        cmts = s.get('cmt') or []
        if part:  # 바로 앞 복합어 카드에 이미 나온 뜻 해설은 뺌
            cmts = [c for c in cmts if ckey(c) not in self.whole_cmt]
        else:
            self.whole_cmt = {ckey(c) for c in cmts}
        notes = self.note([
            ('문법', esc(s.get('grammar'))),
            ('원형', esc(s.get('baseForm'))),
            ('꼴', self.body(s['formNote']) if s.get('formNote') else ''),
            ('해설', self.body(s['buddhism']) if s.get('buddhism') else ''),
        ])
        cm = self.cmt_html(*self.split_seen(cmts, s['word']))
        if self.mode == 'footnote':  # 문법 해설과 뜻 깊이 해설을 각주 하나로 (번호가 붙어 '12'처럼 보이지 않게)
            if notes and cm:
                notes, cm = notes[:-len('</span>')] + ' ' + cm[len('<span class="fn">'):], ''
            return f'{head}<div class="{cls}" id="{wid}">{tag}<div class="wl">{line}{notes}{cm}</div></div>'
        return f'{head}<div class="{cls}" id="{wid}">{tag}<div class="wl">{line}</div>{notes}{cm}</div>'

    def verse(self, s):
        self.cur_line = None
        note = UI_NOTE.sub('', s.get('note') or '').strip()
        h = super().verse(dict(s, note=note))
        if s.get('isTitle'):  # 제목 구절은 '제목' 표시가 붙은 상자로
            h = h.replace('<div class="verse">', '<div class="verse vtitle"><div class="vtl">제목</div>', 1)
        return h

    def other_exercise(self, s, n):
        if s['type'] != 'arrange':
            return ''
        blocks = ' / '.join(f'<span class="pali">{esc(b)}</span>' for b in s['blocks'])
        q = f'낱말을 차례대로 놓아 문장을 만들어 보세요: ‘{esc(s["translation"])}’<div class="opts">{blocks}</div>'
        ans = ' '.join(s['blocks'][k] for k in s['correctOrder'])
        self.cur_ans.append((n, f'<span class="pali">{html.escape(ans)}</span>', ''))
        return f'<li value="{n}"><div class="q">{q}</div></li>'
