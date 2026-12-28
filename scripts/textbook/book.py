# 교재 HTML 만들기 — 앱 과 내용(단계 목록)을 책 모양 HTML로 바꿈 (make_textbook.py 가 PDF로 만듦)
import html, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
CIRCLED = '①②③④⑤⑥⑦⑧'
EMOJI = re.compile('[\U0001F000-\U0001FAFF️‍☀-⛿✀-➿⬀-⯿]')


def esc(s):
    return html.escape(EMOJI.sub('', s or '').strip())


def fmt(text):
    """앱 설명 글 → HTML (줄바꿈, • 목록, ' | ' 표)"""
    lines = EMOJI.sub('', text or '').strip('\n').split('\n')
    out, i = [], 0
    while i < len(lines):
        ln = lines[i].rstrip()
        if ' | ' in ln or (ln.count('|') >= 1 and i + 1 < len(lines) and '|' in lines[i + 1]):
            rows = []
            while i < len(lines) and '|' in lines[i]:
                rows.append([c.strip() for c in lines[i].split('|')])
                i += 1
            n = max(len(r) for r in rows)
            t = ['<table class="tb">']
            for k, r in enumerate(rows):
                tag = 'th' if k == 0 else 'td'
                t.append('<tr>' + ''.join(f'<{tag}>{html.escape(c)}</{tag}>' for c in r + [''] * (n - len(r))) + '</tr>')
            t.append('</table>')
            out.append(''.join(t))
            continue
        if ln.lstrip().startswith('•'):
            items = []
            while i < len(lines) and lines[i].lstrip().startswith('•'):
                items.append('<li>' + html.escape(lines[i].lstrip()[1:].strip()) + '</li>')
                i += 1
            out.append('<ul>' + ''.join(items) + '</ul>')
            continue
        if not ln.strip():
            out.append('<div class="gap"></div>')
        else:
            out.append('<div class="ln">' + html.escape(ln) + '</div>')
        i += 1
    return ''.join(out)


class Book:
    def __init__(self, data, mode):
        self.data, self.mode = data, mode  # mode: 'inline' | 'footnote'
        self.answers = []  # (과 제목, [(번호, 정답, 풀이)])

    def note(self, label_html_pairs):
        """해설 묶음: 본문판은 낱말 아래 상자, 각주판은 각주"""
        parts = [(lab, body) for lab, body in label_html_pairs if body]
        if not parts:
            return ''
        if self.mode == 'footnote':
            inner = ' '.join(f'<span class="fl">{lab}</span> {body}' for lab, body in parts)
            return f'<span class="fn">{inner}</span>'
        return '<div class="wnote">' + ''.join(f'<div class="nr"><span class="nl">{lab}</span><div class="nb">{body}</div></div>' for lab, body in parts) + '</div>'

    def inl(self, text):  # 각주 안에서는 줄바꿈만 살림
        return '<br>'.join(html.escape(x) for x in EMOJI.sub('', text).strip().split('\n') if x.strip())

    def body(self, text):
        return self.inl(text) if self.mode == 'footnote' else fmt(text)

    def teach(self, s):
        notes = self.note([
            ('문법', esc(s.get('grammar'))),
            ('원형', esc(s.get('baseForm'))),
            ('꼴', self.body(s['formNote']) if s.get('formNote') else ''),
            ('뜻풀이', self.body(s['buddhism']) if s.get('buddhism') else ''),
        ])
        fn = notes if self.mode == 'footnote' else ''
        h = f'<div class="word"><div class="wl"><span class="pali wb">{esc(s["word"])}</span><span class="pron">{esc(s["pronKo"])}</span><span class="mean">{esc(s["meaning"])}{fn}</span></div>'
        if self.mode == 'inline':
            h += notes
        if s.get('verseLine'):
            h += f'<div class="ex"><span class="pali">{esc(s["verseLine"])}</span><br><span class="exk">{esc(s.get("verseLineKo")).replace(chr(10), "<br>")}</span></div>'
        return h + '</div>'

    def verse(self, s):
        pali = esc(s['pali'])
        for w in sorted(s.get('highlight') or [], key=len, reverse=True):
            w = esc(w)
            if w:
                pali = re.sub(r'(?<![\w>])' + re.escape(w) + r'(?![\w<])', f'<b>{w}</b>', pali, count=1)
        note = ''
        if s.get('note'):
            note = (f'<span class="fn">{self.inl(s["note"])}</span>' if self.mode == 'footnote'
                    else f'<div class="vnote">{fmt(s["note"])}</div>')
        fn_call = note if self.mode == 'footnote' else ''
        return (f'<div class="verse"><div class="vp pali">{pali.replace(chr(10), "<br>")}</div>'
                f'<div class="vpr">{esc(s["pronKo"]).replace(chr(10), "<br>")}</div>'
                f'<div class="vk">{esc(s["translation"]).replace(chr(10), "<br>")}{fn_call}</div>'
                + (note if self.mode == 'inline' else '') + '</div>')

    def grammar(self, s):
        detail = ''
        if s.get('detail') and not getattr(self, 'brief', False):  # 간략판은 '자세히 알아보기'를 뺌
            detail = (f'<span class="fn">{self.inl(s["detail"])}</span>' if self.mode == 'footnote'
                      else f'<div class="gdetail"><div class="gdl">자세히 알아보기</div>{fmt(s["detail"])}</div>')
        title = esc(s['title'])
        if self.mode == 'footnote':
            title += detail
        return (f'<div class="gram"><h3>{title}</h3>'
                f'<div class="gex pali">{esc(s["example"]).replace(chr(10), "<br>")}</div>'
                f'<div class="gexk">{esc(s["exampleKo"]).replace(chr(10), "<br>")}</div>'
                f'<div class="gexp">{fmt(s["explanation"])}</div>'
                + (detail if self.mode == 'inline' else '') + '</div>')

    def speak(self, s):
        return (f'<div class="speak"><div class="sl">소리 내어 읽기</div><div class="pali vp">{esc(s["pali"])}</div>'
                f'<div class="vpr">{esc(s["pronKo"])}</div><div class="vk">{esc(s.get("translation"))}</div></div>')

    def exercise(self, s, n):
        t = s['type']
        if t == 'quiz':
            q, opts, ans = esc(re.sub(r'^\s*\d+[.)]\s*', '', s['question'])).replace('\n', '<br>'), s['options'], s['answer']
            exp = s.get('explain') or s.get('hint') or ''
        elif t == 'match-listen':
            q, opts, ans = f'다음 낱말의 뜻은? <span class="pali">{esc(s["word"])}</span> ({esc(s["pronKo"])})', s['options'], s['answer']
            exp = ''
        elif t == 'match-reverse':
            q, opts, ans = f'뜻이 ‘{esc(s["meaning"])}’인 낱말은?', s['options'], s['answer']
            exp = ''
        elif t == 'writing':
            q = f'빠알리어로 써 보세요: {esc(s["meaning"])} ({esc(s["pronKo"])})<div class="blank"></div>'
            self.cur_ans.append((n, f'<span class="pali">{esc(s["answer"])}</span>', esc(s.get('hint'))))
            return f'<li value="{n}"><div class="q">{q}</div></li>'
        else:
            return self.other_exercise(s, n)
        ol = ''.join(f'<span class="opt">{CIRCLED[k]} {esc(o)}</span>' for k, o in enumerate(opts))
        self.cur_ans.append((n, f'{CIRCLED[ans]} {esc(opts[ans])}', self.inl(exp) if exp else ''))
        return f'<li value="{n}"><div class="q">{q}</div><div class="opts">{ol}</div></li>'

    def section(self, s):  # 과 안 두 번째 이후 intro — 프라이머는 쓰지 않음
        return ''

    def other_exercise(self, s, n):  # 다른 문제 종류 — 하위 클래스가 더함
        return ''

    def lesson(self, idx, l):
        steps = l['steps']
        intro = next((s for s in steps if s['type'] == 'intro'), None)
        h = [f'<section class="lesson" id="L{idx}"><h1 class="lt">{esc(l["title"])}</h1>'
             f'<div class="lsub">{esc(intro["subtitle"] if intro else l["subtitle"])}</div>']
        if intro and intro.get('description'):
            h.append(f'<div class="intro">{fmt(intro["description"])}</div>')
        exercises, cur_more, prev = [], None, None
        for s in steps:
            t = s['type']
            if t == 'intro':
                if s is not intro:
                    h.append(self.section(s))  # 긴 경전의 소단원 (경전으로 배우기)
                continue
            if t in ('quiz', 'match-listen', 'match-reverse', 'writing', 'arrange'):
                exercises.append(s)
                continue
            more = s.get('more')
            if more != cur_more:
                if cur_more:
                    h.append('</div>')
                if more:
                    h.append(f'<div class="more"><div class="morel">더 알아보기 · {esc(more)}</div>')
                cur_more = more
            if t == 'teach' and prev != 'teach':
                h.append('<h2 class="sec">낱말</h2>')
            if t == 'verse' and prev != 'verse':
                h.append('<h2 class="sec">경전 구절</h2>')
            if t == 'teach-grammar' and prev != 'teach-grammar':
                h.append('<h2 class="sec">문법</h2>')
            h.append({'teach': self.teach, 'verse': self.verse, 'teach-grammar': self.grammar,
                      'speak': self.speak}.get(t, lambda s: '')(s))
            prev = t
        if cur_more:
            h.append('</div>')
        if exercises:
            self.cur_ans = []
            h.append('<h2 class="sec ex-h">확인 문제</h2><ol class="exs">')
            h += [self.exercise(s, k + 1) for k, s in enumerate(exercises)]
            h.append('</ol>')
            self.answers.append((idx, l['title'], self.cur_ans))
        h.append('</section>')
        return ''.join(h)

    def answer_part(self, aid='ANS'):
        h = [f'<section class="answers" id="{aid}"><h1 class="lt">정답과 풀이</h1>']
        for idx, title, rows in self.answers:
            h.append(f'<h2 class="ah">{esc(title)}</h2><table class="atb">')
            for n, a, e in rows:
                h.append(f'<tr><td class="an">{n}</td><td class="aa">{a}</td><td class="ae">{e}</td></tr>')
            h.append('</table>')
        return ''.join(h) + '</section>'
