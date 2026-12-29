"""적힌 쪽수(차례·앞에서 배움·해설 참고·앞 N쪽과 같음)가 실제 쪽과 꼭 맞게 PDF를 그림 (2026-12-29)

예전에는 CSS target-counter 로 WeasyPrint 가 스스로 쪽수를 채우게 했는데, 각주가 많은 책(원문 각주판)은
쪽 나누기 계산이 끝까지 맞지 않은 채 끝나 적힌 쪽수가 한두 쪽 어긋났다.
이제는 ① 한 번 그려 자리(id)마다 쪽을 재고 ② 그 숫자를 글자로 적어 다시 그려 ③ 적은 숫자와 실제 쪽이 모두 같을 때까지 되풀이한다.
CSS 는 a 의 data-p 값을 보여 줌: content: attr(data-p)"""
import re
from weasyprint import HTML

REF = re.compile(r'<a ((?:class="pref" )?)href="#([^"]+)"')
PAD = '\u2007'  # 숫자 너비의 빈칸


def render(html, base_url, solo=None):
    """그린 문서를 돌려줌. solo: 과마다 1쪽부터 세는 문서면 과가 시작하는 자리(id)의 정규식"""
    want = set(m.group(2) for m in REF.finditer(html))
    used, width = {}, {}
    for turn in range(1, 13):
        doc = HTML(string=REF.sub(lambda m: f'<a {m.group(1)}data-p="{used.get(m.group(2), "100")}" href="#{m.group(2)}"', html),
                   base_url=base_url).render()
        real, start = {}, 0
        for n, pg in enumerate(doc.pages):
            if solo and any(re.fullmatch(solo, a) for a in pg.anchors if a not in real):
                start = n
            for a in pg.anchors:
                real.setdefault(a, n - start + 1)  # 두 쪽에 걸친 것은 시작하는 쪽
        lost = want - set(real)
        if lost:
            raise SystemExit(f'쪽수가 가리키는 자리가 없음: {sorted(lost)[:5]}')
        now = {a: str(real[a]) for a in want}
        diff = sum(now[a] != used.get(a, '').strip(PAD) for a in want)
        print(f'쪽수 맞추기 {turn}회: 다른 곳 {diff}', flush=True)
        if not diff:
            return doc
        # 99↔100 처럼 자릿수가 오락가락해 끝나지 않는 일을 막음 — 4회부터는 넓어진 자리를 줄이지 않음
        width = {a: max(width.get(a, 0) if turn > 3 else 0, len(now[a])) for a in want}
        used = {a: now[a].rjust(width[a], PAD) for a in want}
        del doc
    raise SystemExit('쪽수가 끝내 맞지 않음')  # 틀린 쪽수로 나가지 않게 멈춤
