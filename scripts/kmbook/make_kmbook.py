# 「경전으로 배우는 한국어」(빠알리어를 아는 미얀마인용) PDF + TXT 만들기 — 배포할 때 자동 실행(.github/workflows/deploy.yml)
# 사용: python3 make_kmbook.py <textbook-suttalog.json> <출력 폴더> [--only=chant]
#       python3 make_kmbook.py <textbook-suttalog.json> <출력 폴더> --variant=easy|pitaka  (번역 하나만 실은 판 4개·과마다 PDF·Word·TXT — variant-*.json)
#       python3 make_kmbook.py --merge <출력 폴더>  (variant-*.json 을 index.json 의 variants 로 합침)
# 만드는 것(판마다 PDF와 TXT 한 쌍 — PDF에서 글을 뽑으면 미얀마 글자가 깨지므로 미얀마어가 바른 TXT를 함께 둠, 운영자 결정 2026-12-17):
#   korean-myanmar-full.pdf/.txt/.docx(13과, docx 는 2026-12-19부터), -chant(독송문 8과), -read(경전 읽기 5과), -read-no-mn10(경전 읽기에서 대념처경 뺀 4과, 2026-12-20), index.json, check.txt(앱이 바뀌어 미얀마어 확인이 필요한 곳)
import datetime, html, json, os, sys
from kmbook_data import build_all, front, HERE
from kpron import roman_html, roman_plain
from kmbook_sent import load as load_sent
from kmbook_sent_html import Ctx, verse_status, verse_anchor, same_html, sents_html, stars_html, lesson_txt
import kmbook_ex as EX
sys.path.append(os.path.join(HERE, '..', 'textbook'))
from pagerefs import render   # 적힌 쪽수가 실제 쪽과 꼭 맞게 그림 (한국어 교재와 같은 도구)

SENT = load_sent()  # 문장마다 풀이 자료 (sent/, 운영자 요청 2026-12-20)

EDITIONS = [  # (파일 이름, 판 이름(한국어), 판 이름(미얀마어), 넣을 과 번호)
    ('korean-myanmar-full', '전체', 'အားလုံး', range(1, 14)),
    ('korean-myanmar-chant', '독송문', 'ဘုရားဝတ်ပြုစာ', range(1, 9)),
    ('korean-myanmar-read', '경전 읽기', 'သုတ်ဖတ်ခြင်း', range(9, 14)),
    # 경전 읽기에서 대념처경(과 id mn10 — 아주 길어서)을 뺀 판 (운영자 요청 2026-12-20). 다섯째 칸 = 뺄 과 id
    ('korean-myanmar-read-no-mn10', '경전 읽기 (대념처경 제외)', 'သုတ်ဖတ်ခြင်း (မဟာသတိပဋ္ဌာနသုတ် မပါ)', range(9, 14), ('mn10',)),
]
T_MM, T_KO = 'ပါဠိတော်ဖြင့် ကိုရီးယားဘာသာလေ့လာခြင်း', '경전으로 배우는 한국어'
LIC_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/'
CREDIT = ('빠알리 원문 · 한국어 번역: 「경전으로 배우기」 (palistudy.dhammadana.kr)<br>ပိဋကတ်တော် မြန်မာပြန် — သာသနာရေးဝန်ကြီးဌာန<br>만든 이: 혜통, 담마삐야'
          f'<br>이용 조건 · အသုံးပြုခွင့်: CC BY-NC-SA 4.0 ({LIC_URL})')
# 이용 조건 (운영자 요청 2026-12-20 — 교재 자료는 CC BY-NC-SA 4.0, PDF·DOCX·TXT 안과 도서관 /my/learn/ 에 밝힘)
LICENSE_MM = (f'အသုံးပြုခွင့် — ဤစာအုပ်ကို Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0, {LIC_URL}) '
              f'လိုင်စင်ဖြင့် မျှဝေပါသည်။ ရင်းမြစ် («{T_MM}»၊ dhammadana.kr/my/learn) ကို ဖော်ပြလျှင် စီးပွားဖြစ် မဟုတ်သော ရည်ရွယ်ချက်ဖြင့် '
              'လွတ်လပ်စွာ ကူးယူ၊ ဖြန့်ဝေ၊ ပြင်ဆင် အသုံးပြုနိုင်ပြီး ပြင်ဆင်ထားသော အရာကိုလည်း တူညီသော လိုင်စင်ဖြင့်သာ မျှဝေရပါမည်။ '
              'ပူးတွဲဖော်ပြထားသော သာသနာရေးဝန်ကြီးဌာန၏ ပိဋကတ်တော် မြန်မာပြန်သည် ၎င်း၏ မူပိုင်ခွင့်အတိုင်း ဖြစ်ပါသည်။')
LICENSE_KO = (f'이용 조건 — 이 교재는 크리에이티브 커먼즈 저작자표시-비영리-동일조건변경허락 4.0 국제 라이선스(CC BY-NC-SA 4.0, {LIC_URL}deed.ko)로 나눕니다. '
              f'출처(「{T_KO}」, dhammadana.kr/my/learn)를 밝히면 영리 목적이 아닌 곳에 자유롭게 복사·배포하고 고쳐 쓸 수 있으며, 고친 자료도 같은 라이선스로 나누어야 합니다. '
              '함께 실은 종교성 미얀마어 번역(ပိဋကတ်တော် မြန်မာပြန်)은 그 번역의 저작권을 따릅니다.')
NOTES = ['빠알리 원문과 한국어 번역, 낱말의 한국어 뜻은 「경전으로 배우기」 앱과 같습니다(앱을 고치면 교재도 저절로 바뀝니다).',
         '쉬운 미얀마어 번역, 낱말의 미얀마어 뜻, 한국어 문법 설명은 AI가 옮긴 것으로 아직 사람의 검토를 거치지 않았습니다.',
         '종교성 번역(ပိဋကတ်တော် မြန်မာပြန်)은 sayadawtejinda/tipitaka 판을 바탕으로 오자를 바로잡은 판(tr46)에서 가져왔습니다.',
         '낱말 표에는 그 과에서 처음 나오는 낱말만 싣고, 같은 과에서 다시 나오면 생략했습니다.',
         '한국어 발음은 로마자로 소리 나는 대로 적었습니다(국어의 로마자 표기법 글자). 음절은 \'-\'로 나누고 받침은 밑줄을 그어 보였습니다. kk·tt·pp·ss·jj는 된소리입니다.',
         'ကိုရီးယား အသံထွက်ကို ရောမအက္ခရာဖြင့် ကြားရသည့်အတိုင်း ရေးထားသည်။ ‘-’ ဖြင့် အက္ခရာ (syllable) တစ်လုံးစီ ခွဲထားပြီး အောက်မျဉ်းဖြင့် ပြထားသော စာလုံးသည် အသတ် (받침) ဖြစ်သည်။ kk·tt·pp·ss·jj သည် အသံမာ (된소리) ဖြစ်သည်။',
         # 받침 읽는 법 (운영자 요청 2026-12-30)
         '받침은 앞 모음의 소리를 바꾸지 말고, 끝소리 k·t·p와 n·m·ng를 서로 구별하여 읽습니다. l도 빠뜨리지 않습니다.',
         'အသတ် (받침) ကို ဖတ်ရာတွင် ရှေ့သရသံကို မပြောင်းပါနှင့်။ အဆုံးသံ k·t·p တို့ကို တစ်ခုနှင့်တစ်ခု ကွဲပြားအောင် ဖတ်ပါ။ n·m·ng တို့ကိုလည်း ကွဲပြားအောင် ဖတ်ပါ။ l သံကိုလည်း မချန်ထားပါနှင့်။',
         '이 PDF에서 글을 복사하면 미얀마 글자가 깨질 수 있습니다. 같은 내용의 TXT 파일을 함께 받아 쓰십시오.',
         LICENSE_MM, LICENSE_KO]
# 번역 하나만 실은 판 (운영자 요청 2026-12-20 PDF, 2026-12-21 Word·TXT 도 — 판 4개와 과마다)
# easy = 쉬운 미얀마어 번역(한국어 대조 번역)만, pitaka = 종교성 번역만. 문장마다 풀이(대역·낱말·문법)는 두 판 모두 그대로(운영자 결정)
VARIANTS = {
    'easy': ('쉬운 미얀마어 번역만', 'လွယ်ကူသော မြန်မာပြန်သာ',
             '이 판에는 종교성 번역(ပိဋကတ် မြန်မာပြန်)을 싣지 않았습니다. 두 번역을 함께 실은 판은 dhammadana.kr/my/learn 에서 받을 수 있습니다.',
             'ဤမူတွင် ပိဋကတ် မြန်မာပြန် (သာသနာရေးဝန်ကြီးဌာန) ကို မထည့်ထားပါ။ ဘာသာပြန် နှစ်မျိုးလုံး ပါသော မူကို dhammadana.kr/my/learn တွင် ရယူနိုင်ပါသည်။'),
    'pitaka': ('종교성 번역만', 'ပိဋကတ် မြန်မာပြန်သာ',
               '이 판에는 구절마다의 쉬운 미얀마어 번역을 싣지 않았습니다(문장마다 풀이 안의 미얀마어는 그대로). 두 번역을 함께 실은 판은 dhammadana.kr/my/learn 에서 받을 수 있습니다.',
               'ဤမူတွင် အပိုဒ်တိုင်း၏ လွယ်ကူသော မြန်မာ ဘာသာပြန်ကို မထည့်ထားပါ (ဝါကျ တစ်ကြောင်းချင်း ရှင်းလင်းချက်ထဲရှိ မြန်မာစာများမှာမူ ပါဝင်ပါသည်)။ ဘာသာပြန် နှစ်မျိုးလုံး ပါသော မူကို dhammadana.kr/my/learn တွင် ရယူနိုင်ပါသည်။'),
}
VAR = None  # 지금 만드는 판 (None = 두 번역 함께)
_EASY_ITEM = 'မြန်မာ (ကိုရီးယား ဘာသာပြန်နှင့်ကိုက်ညီအောင် ရေးထားသော လွယ်ကူသော မြန်မာ ဘာသာပြန်)၊ '
_TR_ITEM = '၊ ပိဋကတ် မြန်မာပြန် (သာသနာရေးဝန်ကြီးဌာန၏ ပိဋကတ်တော် မြန်မာပြန်) တို့'
_TR_PA = 'ပိဋကတ် မြန်မာပြန်တွင် “ပ” ဖြင့် အကျဉ်းချုံးထားသော နေရာများကို ထိုအတိုင်း ဖော်ပြထားသည်။ '
_LIC_TR = (' ပူးတွဲဖော်ပြထားသော သာသနာရေးဝန်ကြီးဌာန၏ ပိဋကတ်တော် မြန်မာပြန်သည် ၎င်း၏ မူပိုင်ခွင့်အတိုင်း ဖြစ်ပါသည်။',
           ' 함께 실은 종교성 미얀마어 번역(ပိဋကတ်တော် မြန်မာပြန်)은 그 번역의 저작권을 따릅니다.')


def cut(s, part, rep=''):
    """일러두기 글에서 한 판에 맞지 않는 말을 뺌 — 글이 바뀌어 못 찾으면 멈춤(틀린 일러두기가 나가지 않게)"""
    assert part in s, f'일러두기에서 못 찾음: {part[:30]}'
    return s.replace(part, rep)


def var_front(fr):
    """판에 맞춘 일러두기 첫 글·안내 줄·만든 이 줄"""
    intro, notes, credit = fr['intro_mm'], list(NOTES), CREDIT
    if VAR == 'easy':
        intro = cut(cut(intro, _TR_ITEM, ' တို့'), _TR_PA)
        notes = [cut(n, _LIC_TR[0]) if n == LICENSE_MM else cut(n, _LIC_TR[1]) if n == LICENSE_KO else n
                 for n in notes if not n.startswith('종교성 번역(')]
        credit = cut(credit, '<br>ပိဋကတ်တော် မြန်မာပြန် — သာသနာရေးဝန်ကြီးဌာန')
    elif VAR == 'pitaka':
        intro = cut(intro, _EASY_ITEM)
    if VAR:
        notes = [VARIANTS[VAR][2], VARIANTS[VAR][3]] + notes
    return intro, notes, credit


def docx_front():
    """Word 판에 줄 (일러두기 자료, 안내 줄) — 본판은 그대로, 번역 하나 판은 var_front 로 고친 것"""
    fr = front()
    if not VAR:
        return fr, NOTES
    return dict(fr, intro_mm=var_front(fr)[0]), var_front(fr)[1]


e = lambda s: html.escape(s or '')
br = lambda s: e(s).replace('\n', '<br>')


def mmcell(w):
    if w['flag'] == '없음':
        return '<td class="my miss">—</td>'
    f = ' <span class="flag">(확인 필요)</span>' if w['flag'] else ''
    return f'<td class="my">{e(w["mm"])}{f}</td>'


def lesson_html(L, i):
    ctx = Ctx(i, SENT[0].get(L['id'], {}), SENT[1], SENT[2], SENT[0]['*'])
    h = [f'<section class="lesson" id="L{i}"><h1>제{L["no"]}과 {e(L["title_ko"])} · <span class="my">{e(L["title_mm"])}</span></h1>',
         f'<div class="src my">{e(L["source_line"])}</div>', '<h2>1. 경전 구절과 낱말 · <span class="my">ပါဠိတော်နှင့် စကားလုံး</span></h2>']
    exs = EX.make_parts(L, SENT[0].get(L['id'], {}), SENT[1], SENT[0]['*'])
    exd = {p['n']: x for p, x in exs if p}
    cur = None
    for b in L['blocks']:
        if 'part' in b:   # 마디 (대념처경 — 운영자 결정 2026-12-20): 앞 마디 연습 문제 → 마디 제목
            if cur:
                h.append(EX.html_(L, exd.get(cur['n']), cur))
            cur = b['part']
            ko, my = EX.part_label(cur)
            h.append(f'<div class="part" id="L{i}-P{cur["n"]}"><span class="of">{cur["n"]} / {cur["of"]}</span>{e(ko)}<br><span class="my">{e(my)}</span></div>')
            continue
        if 'label' in b:
            h.append(f'<div class="label">{e(b["label"])}</div>'); continue
        v = b['verse']
        st = verse_status(ctx, v['ko'])
        if st and st[0] == 'same' and not b['words']:   # 앞 구절과 같은 구절(후렴 등) → 줄여 보임
            h.append(same_html(v['pali'], v['ko'], st[1])); continue
        vid = f' id="{verse_anchor(ctx, v["ko"])}"' if st else ''
        mm = f'<span class="my">{br(v["mm"])}</span>' if v['mm'] else '<span class="miss">(미얀마어 번역 없음 · 확인 필요)</span>'
        mm_row = '' if VAR == 'pitaka' else f'<div><span class="k my">မြန်မာ</span>{mm}</div>'
        tr_row = '' if VAR == 'easy' else f'<div class="tr"><span class="k my">ပိဋကတ်</span><span class="my">{e(v["tr"])}</span></div>'
        h.append(f'<div class="verse{" v-" + VAR if VAR else ""}"{vid}><div class="pali"><span class="k">ပါဠိ</span>{br(v["pali"])}</div>'
                 f'<div><span class="k">한국어</span>{br(v["ko"])}</div>{mm_row}{tr_row}</div>')
        if b['words']:
            h.append('<table class="w"><tr><th>ပါဠိ</th><th>한국어</th><th class="my">မြန်မာ</th></tr>' + ''.join(
                f'<tr><td class="p">{e(w["pali"])}</td><td class="ko">{e(w["ko"])}</td>{mmcell(w)}</tr>' for w in b['words']) + '</table>')
        if st and st[0] == 'sents':
            h.append(sents_html(ctx, st[1]))
    if cur:
        h.append(EX.html_(L, exd.get(cur['n']), cur))
    h.append('<h2>2. 이 과의 한국어 낱말 · <span class="my">ဤသင်ခန်းစာ၏ ကိုရီးယား စကားလုံး</span></h2><table class="v"><tr><th>한국어</th><th class="my">အသံထွက်</th><th class="my">မြန်မာ</th><th>ပါဠိ</th></tr>'
             + ''.join(f'<tr><td class="ko">{e(r["ko"])}</td><td class="rom">{roman_html(r["ko"])}</td><td class="my">{e(r["mm"])}</td><td class="p">{e(r["pali"])}</td></tr>' for r in L['vocab']) + '</table>')
    n = 3
    if L.get('word_order'):
        wo = L['word_order']
        h.append(f'<h2>{n}. 어순 비교 · <span class="my">စကားလုံး အစီအစဉ်</span></h2><table class="order">' + ''.join(
            f'<tr><th class="my">{e(k)}</th>' + ''.join(f'<td class="my">{e(c)}</td>' for c in cells) + '</tr>' for k, cells in wo['rows'])
            + f'</table><p class="note my">{e(wo["note"])}</p>')
        n += 1
    h.append(f'<h2>{n}. 한국어 문법 · <span class="my">ကိုရီးယား သဒ္ဒါ</span></h2>')
    for g in L['grammar']:
        h.append(f'<div class="gram"><div class="h">{e(g["no"])} {e(g["title"])} — <span class="my">{e(g["mm"])}</span></div>'
                 f'<div class="my">{e(g["body"])}</div><div class="ex">예 · <span class="my">ဥပမာ</span> — {e(g["example"])}</div></div>')
    h.append(stars_html(ctx))
    if not L.get('parts'):
        h.append(EX.html_(L, exs[0][1]))
    return '\n'.join(h) + '</section>'


def book_html(lessons, ed, edition):
    fr = front()
    intro, notes, credit = var_front(fr)
    vlab = f' · {VARIANTS[VAR][0]} · <span class="my">{VARIANTS[VAR][1]}</span>' if VAR else ''
    css = open(os.path.join(HERE, 'kmbook.css'), encoding='utf-8').read()
    toc = ''.join(f'<li><a href="#L{i}">제{L["no"]}과 {e(L["title_ko"])} · <span class="my">{e(L["title_mm"])}</span></a></li>'
                  + (('<ul class="toc toc-p">' + ''.join(f'<li><a href="#L{i}-P{p["n"]}">{e(EX.part_label(p)[0])}</a></li>' for p in L['parts']) + '</ul>') if L.get('parts') else '')
                  for i, L in enumerate(lessons))
    cases = ''.join(f'<tr><td class="p">{e(a)}</td><td class="my">{e(b)}</td><td>{e(c)}</td></tr>' for a, b, c in fr['case_table'])
    body = ''.join(lesson_html(L, i) for i, L in enumerate(lessons))
    return f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>{T_KO} · {ed[1]}{' · ' + VARIANTS[VAR][0] if VAR else ''}</title><style>{css}</style></head><body>
<div class="cover"><div class="t-mm">{T_MM}</div><div class="t-ko">{T_KO}</div><div class="ed">{ed[1]} · <span class="my">{ed[2]}</span></div>
{f'<div class="ed var">{vlab[3:]}</div>' if VAR else ''}<div class="meta">{edition} 판<br>{credit}</div></div>
<div class="front"><h2>일러두기 · <span class="my">ဖတ်ရှုရန်</span></h2><p class="my">{e(intro)}</p>
<table class="c"><tr><th class="my">ပါဠိ ဝိဘတ်</th><th class="my">မြန်မာ (နိဿယ)</th><th>한국어 조사</th></tr>{cases}</table>
<ul class="note">{"".join(f"<li>{e(x)}</li>" for x in notes)}</ul>
<h2>차례 · <span class="my">မာတိကာ</span></h2><ul class="toc">{toc}</ul></div>
{body}</body></html>'''


def book_txt(lessons, ed, edition):
    fr = front()
    intro, notes, credit = var_front(fr)   # 번역 하나 판이면 그 판에 맞춘 일러두기 (운영자 요청 2026-12-21 — Word·TXT 도 번역별로)
    vlab = f' · {VARIANTS[VAR][0]} · {VARIANTS[VAR][1]}' if VAR else ''
    t = [f'{T_MM}\n{T_KO} · {ed[1]} · {ed[2]}{vlab}\n{edition} 판\n' + credit.replace('<br>', '\n'), '',
         '일러두기 · ဖတ်ရှုရန်', intro, 'ပါဠိ ဝိဘတ်\tမြန်မာ (နိဿယ)\t한국어 조사']
    t += ['\t'.join(r) for r in fr['case_table']] + ['· ' + x for x in notes]
    for L in lessons:
        t += ['', '=' * 40, f'제{L["no"]}과 {L["title_ko"]} · {L["title_mm"]}', L['source_line'], '', '1. 경전 구절과 낱말 · ပါဠိတော်နှင့် စကားလုံး']
        for b in L['blocks']:
            if 'part' in b:   # 사이트 kmbook.js 가 '【마디 N/M · …】' 줄을 읽어 마디 제목·마디 연습 문제 자리로 씀
                p = b['part']
                t += ['', f'【마디 {p["n"]}/{p["of"]} · {p["ko"]} · {EX.part_label(p)[1]}】']; continue
            if 'label' in b:
                t += ['', f'[{b["label"]}]']; continue
            v = b['verse']
            t += ['', 'ပါဠိ ' + v['pali'], '한국어 ' + v['ko'].replace('\n', ' ')]   # 사이트 kmbook.js 가 한 줄씩 읽으므로 TXT 에서는 번역 속 줄바꿈을 띄어쓰기로
            if VAR != 'pitaka':
                t.append('မြန်မာ ' + (v['mm'].replace('\n', ' ') if v['mm'] else '(미얀마어 번역 없음 · 확인 필요)'))
            if VAR != 'easy':
                t.append('ပိဋကတ် မြန်မာပြန် ' + v['tr'])
            if b['words']:
                t.append('ပါဠိ\t한국어\tမြန်မာ')
                t += [f'{w["pali"]}\t{w["ko"]}\t{w["mm"] or "—"}' + (' (확인 필요)' if w['flag'] else '') for w in b['words']]
        t += ['', '2. 이 과의 한국어 낱말 · ဤသင်ခန်းစာ၏ ကိုရီးယား စကားလုံး', '한국어\tအသံထွက်\tမြန်မာ\tပါဠိ'] + [f'{r["ko"]}\t{roman_plain(r["ko"])}\t{r["mm"]}\t{r["pali"]}' for r in L['vocab']]
        n = 3
        if L.get('word_order'):
            t += ['', f'{n}. 어순 비교 · စကားလုံး အစီအစဉ်'] + [k + '\t' + '\t'.join(c) for k, c in L['word_order']['rows']] + [L['word_order']['note']]
            n += 1
        t += ['', f'{n}. 한국어 문법 · ကိုရီးယား သဒ္ဒါ']
        for g in L['grammar']:
            t += ['', f'{g["no"]} {g["title"]} — {g["mm"]}', g['body'], f'예 · ဥပမာ — {g["example"]}']
        t += lesson_txt(L, SENT[0].get(L['id'], {}), SENT[1], SENT[2], SENT[0]['*'])
        for part, ex in EX.make_parts(L, SENT[0].get(L['id'], {}), SENT[1], SENT[0]['*']):
            t += EX.txt(L, ex, part)
    return '\n'.join(t) + '\n'


def opt(name):
    return next((a.split('=', 1)[1] for a in sys.argv[3:] if a.startswith(f'--{name}=')), None)


def main():
    from pypdf import PdfReader
    src, out = sys.argv[1], sys.argv[2]
    if src == '--merge':  # make_kmbook.py --merge <출력 폴더>
        from kmbook_variant import merge_variants
        return merge_variants(out)
    only, var = opt('only'), opt('variant')
    os.makedirs(out, exist_ok=True)
    lessons, check = build_all(src)
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    edition = f'{now.year}년 {now.month}월 {now.day}일'
    if var:  # --variant=easy|pitaka — 번역 하나만 실은 PDF·Word·TXT (배포에서 본판과 함께 동시에 돌림)
        from kmbook_variant import variant_pdfs
        return variant_pdfs(lessons, out, edition, var)
    with open(os.path.join(out, 'check.txt'), 'w', encoding='utf-8') as f:
        f.write(f'{edition} 판 · 미얀마어 확인이 필요한 곳 {len(check)}개\n' + '\n'.join(check) + '\n')
    print(f'미얀마어 확인 필요: {len(check)}곳')
    idx = {'edition': edition, 'check': len(check), 'books': []}
    for ed in EDITIONS:
        if only and not ed[0].endswith(only):
            continue
        ls = [L for L in lessons if L['no'] in ed[3] and L['id'] not in (ed[4] if len(ed) > 4 else ())]
        pdf, txt = os.path.join(out, ed[0] + '.pdf'), os.path.join(out, ed[0] + '.txt')
        render(book_html(ls, ed, edition), HERE + '/').write_pdf(pdf)
        with open(txt, 'w', encoding='utf-8') as f:
            f.write(book_txt(ls, ed, edition))
        try:  # Word 판(운영자 결정 2026-12-19) — 실패해도 PDF·TXT 는 그대로
            from kmbook_docx import book_docx
            book_docx(os.path.join(out, ed[0] + '.docx'), ls, ed, edition, *docx_front(), T_MM, T_KO, var_front(front())[2], SENT)
            has_docx = True
        except Exception as ex:
            print('docx 만들기 실패:', ex); has_docx = False
        pages = len(PdfReader(pdf).pages)
        idx['books'].append({'key': ed[0], 'title': ed[1], 'pdf': ed[0] + '.pdf', 'txt': ed[0] + '.txt', 'pages': pages,
                             'bytes': os.path.getsize(pdf), 'lessons': [L['no'] for L in ls]})
        if has_docx:
            idx['books'][-1]['docx'] = ed[0] + '.docx'
        print(f'{T_KO} · {ed[1]}: {pages}쪽')
    if not only:
        idx['lessons'] = solo_files(lessons, out, edition)
    with open(os.path.join(out, 'index.json'), 'w', encoding='utf-8') as f:
        json.dump(idx, f, ensure_ascii=False)


def solo_files(lessons, out, edition):
    """과마다 따로 받을 파일 (운영자 요청 2026-12-20 — '경전으로 배우기' 교재처럼): PDF·TXT·Word. PDF 는 kmbook_solo.solo_pdfs"""
    from kmbook_solo import solo_pdfs
    res = []
    for i, base, pages, size in solo_pdfs(lessons, out, edition):
        L = lessons[i]
        ed = (base, f'제{L["no"]}과', f'သင်ခန်းစာ {L["no"]}', [L['no']])
        with open(os.path.join(out, base + '.txt'), 'w', encoding='utf-8') as f:
            f.write(book_txt([L], ed, edition))
        e = {'no': L['no'], 'id': L['id'], 'title_ko': L['title_ko'], 'title_my': L['title_mm'], 'pdf': base + '.pdf', 'txt': base + '.txt',
             'pages': pages, 'bytes': size}
        try:
            from kmbook_docx import book_docx
            book_docx(os.path.join(out, base + '.docx'), [L], ed, edition, *docx_front(), T_MM, T_KO, var_front(front())[2], SENT)
            e['docx'] = base + '.docx'
        except Exception as ex:
            print('과별 docx 실패:', L['no'], ex)
        res.append(e)
    print(f'과별 파일: {len(res)}과')
    return sorted(res, key=lambda x: x['no'])


if __name__ == '__main__':
    main()
