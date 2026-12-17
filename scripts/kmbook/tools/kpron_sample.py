# 발음 칸(한국어 발음을 미얀마 글자로) 검토용 견본 PDF + TXT 만들기 — 미얀마 분께 보내 검토받는 용도
# 사용: python3 tools/kpron_sample.py <출력 폴더> [--roman]   (--roman: 미얀마 글자 대신 로마자로 적은 견본 — 두 방식 견주기용)
# 내용: 읽는 법 → 대응표(자음·모음·받침·소리 바뀜) → 1과 나모땃사 → 9과 첫 문장 → 검토 질문 5개(답 쓰는 칸)
import html, json, os, sys
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
import kpron
from kpron import hangul_sound
ROMAN = '--roman' in sys.argv
pron_html = kpron.roman_html if ROMAN else kpron.pron_html
pron_plain = kpron.roman_plain if ROMAN else kpron.pron_plain

e = html.escape
TITLE_MM = 'ကိုရီးယား အသံထွက်ကို မြန်မာအက္ခရာဖြင့် ရေးခြင်း — နမူနာ (စစ်ဆေးပေးရန်)'
TITLE_KO = '한국어 발음을 미얀마 글자로 적기 — 견본 (검토 부탁)'
INTRO = [
    ('ဤစာရွက်တွင် ကိုရီးယားစကား၏ အသံထွက်ကို ရိုမန်အက္ခရာ (အင်္ဂလိပ်စာလုံး) အစား မြန်မာအက္ခရာဖြင့် ရေးပြထားပါသည်။ '
     'အင်္ဂလိပ်စာ မကျွမ်းကျင်သူများလည်း ဖတ်နိုင်စေရန် ဖြစ်ပါသည်။ ဤရေးနည်းမှာ မူကြမ်းသာ ဖြစ်သဖြင့် ဖတ်ကြည့်ပြီး '
     'နောက်ဆုံးစာမျက်နှာရှိ မေးခွန်း ၅ ခုကို ဖြေပေးစေလိုပါသည်။',
     '한국어 발음을 로마자 대신 미얀마 글자로 적어 보았습니다. 아직 초안이니 읽어 보시고 마지막 쪽의 질문 5개에 답해 주십시오.'),
]
HOW = [
    ('ကိုရီးယားစကားကို စာလုံးပေါင်းအတိုင်း မဟုတ်ဘဲ ပြောသည့်အသံအတိုင်း ရေးထားပါသည်။', '글자대로가 아니라 소리 나는 대로 적었습니다.'),
    ('အသံတစ်လုံးချင်းကို “-” ဖြင့် ခွဲထားပါသည်။ စကားလုံးချင်းကြားတွင် ကွက်လပ်ချန်ထားပါသည်။', '음절마다 ‘-’로 나누고, 낱말 사이는 띄었습니다.'),
    ('အနီရောင် အသတ် (က် တ် ပ် န် မ် င် လ်) သည် ကိုရီးယား ဗျည်းအဆုံးသတ် (받침) ဖြစ်ပါသည်။ '
     'မြန်မာစကားကဲ့သို့ ရှေ့သရကို မပြောင်းဘဲ ပါဠိဖတ်သကဲ့သို့ ဖတ်ပါ။ ဥပမာ ဟာ<span class="coda">မ်</span> ကို “ham”၊ '
     'ဗူ<span class="coda">တ်</span> ကို “but” ဟု ဖတ်ပါ။',
     '빨간 글자는 받침입니다. 미얀마어처럼 앞 모음을 바꾸지 말고 빠알리어 읽듯 읽습니다(ဟာမ် = 함, ဗူတ် = 붇).'),
]
CONS = [('ㄱ', '귀의'), ('ㄲ', '께'), ('ㅋ', '크다'), ('ㄴ', '나'), ('ㄷ', '도'), ('ㄸ', '때'), ('ㅌ', '타다'), ('ㄹ', '라'),
        ('ㅁ', '마음'), ('ㅂ', '붓다'), ('ㅃ', '삔'), ('ㅍ', '팔정도'), ('ㅅ', '세존'), ('ㅆ', '쓰다'), ('ㅇ', '아'),
        ('ㅈ', '저'), ('ㅉ', '짜다'), ('ㅊ', '축복'), ('ㅎ', '하다')]
VOWS = [('ㅏ', '아'), ('ㅓ', '어'), ('ㅗ', '오'), ('ㅜ', '우'), ('ㅡ', '으'), ('ㅣ', '이'), ('ㅔ', '에'), ('ㅐ', '애'),
        ('ㅑ', '야'), ('ㅕ', '여'), ('ㅛ', '요'), ('ㅠ', '유'), ('ㅖ', '예'), ('ㅘ', '와'), ('ㅝ', '워'), ('ㅟ', '위'), ('ㅚ', '외')]
FINS = [('ㄱ', '국'), ('ㄷ', '곧'), ('ㅂ', '법'), ('ㄴ', '분'), ('ㅁ', '몸'), ('ㅇ', '경'), ('ㄹ', '말')]
CHANGES = [('연음 · ရှေ့အသတ် နောက်သို့ ကူးခြင်း', '들었다'), ('비음화 · နှာသံ ဖြစ်ခြင်း', '합니다'),
           ('경음화 · အသံ မာခြင်း', '붓다'), ('격음화 · လေသံ ဖြစ်ခြင်း', '축하'),
           ('구개음화 · ㄷ ㅌ → ㅈ ㅊ', '같이'), ('유음화 · ㄴ ㄹ → ㄹ ㄹ', '진리')]
QUESTIONS = [
    ('အသံတစ်လုံးချင်းကို “-” ဖြင့် ခွဲရေးထားခြင်းသည် ဖတ်ရလွယ်ပါသလား။ “-” မပါလျှင် ပိုဖတ်ရလွယ်မည်လား။',
     '음절을 ‘-’로 나눈 것이 읽기 쉬운가요? 없는 편이 나은가요?'),
    ('အနီရောင် အသတ်ကို “ရှေ့သရ မပြောင်းဘဲ ပါဠိကဲ့သို့ ဖတ်ပါ” ဟူသော နည်းသည် နားလည်လွယ်ပါသလား။ ပိုကောင်းသော ပြနည်း ရှိပါသလား။',
     '받침(빨간 글자)을 “앞 모음을 바꾸지 말고 빠알리어처럼” 읽는 방식이 이해되나요? 더 좋은 표시 방법이 있나요?'),
    ('ㅓ ကို ော၊ ㅗ ကို ို၊ ㅡ ကို ု၊ ㅜ ကို ူ ဖြင့် ရေးထားပါသည်။ ဤသို့ ခွဲရေးခြင်းသည် ကိုရီးယားအသံနှင့် နီးစပ်ပါသလား။',
     'ㅓ=ော, ㅗ=ို, ㅡ=ု, ㅜ=ူ 로 나눠 적은 것이 한국어 소리에 가깝나요?'),
    ('경 (gyeong) ကို ဂြောင်၊ 정 (jeong) ကို ဂျောင် ဟု ရေးထားပါသည်။ မြန်မာလို ဖတ်လျှင် နှစ်ခုလုံး အသံတူနေပါသလား။ ပိုကောင်းသော ရေးနည်း ရှိပါသလား။',
     '‘경’을 ဂြောင်, ‘정’을 ဂျောင် 으로 적었습니다. 미얀마 분이 읽으면 둘이 같은 소리가 되나요? 더 좋은 적는 법이 있나요?'),
    ('ㄱ·ㄲ·ㅋ ကို ဂ·က·ခ၊ ㄷ·ㄸ·ㅌ ကို ဒ·တ·ထ၊ ㅅ·ㅆ ကို ဆ·စ၊ ㄹ ကို လ ဖြင့် ရေးထားပါသည်။ ကိုရီးယားအသံနှင့် မကိုက်ညီသော အက္ခရာ ရှိပါသလား။',
     '자음 대응(ㄱㄲㅋ=ဂကခ, ㄷㄸㅌ=ဒတထ, ㅅㅆ=ဆစ, ㄹ=လ) 가운데 한국어 소리와 맞지 않는 것이 있나요?'),
]
R_TITLE_MM = 'ကိုရီးယား အသံထွက်ကို ရိုမန်အက္ခရာဖြင့် ရေးခြင်း — နမူနာ (စစ်ဆေးပေးရန်)'
R_TITLE_KO = '한국어 발음을 로마자로 적기 — 견본 (검토 부탁)'
R_INTRO = [
    ('ဤစာရွက်တွင် ကိုရီးယားစကား၏ အသံထွက်ကို ရိုမန်အက္ခရာ (အင်္ဂလိပ်စာလုံး) ဖြင့် ရေးပြထားပါသည်။ '
     'ကိုရီးယားနိုင်ငံ၏ တရားဝင် ရိုမန်အက္ခရာ ရေးနည်း၏ စာလုံးများကို သုံးထားပြီး ပြောသည့်အသံအတိုင်း ရေးထားပါသည်။ '
     'ဤရေးနည်းမှာ မူကြမ်းသာ ဖြစ်သဖြင့် ဖတ်ကြည့်ပြီး နောက်ဆုံးစာမျက်နှာရှိ မေးခွန်း ၅ ခုကို ဖြေပေးစေလိုပါသည်။',
     '한국어 발음을 로마자로 적어 보았습니다. 국어의 로마자 표기법 글자를 쓰되 소리 나는 대로(된소리도) 적었습니다. 읽어 보시고 마지막 쪽의 질문 5개에 답해 주십시오.'),
]
R_HOW = [
    HOW[0], HOW[1],
    ('အနီရောင် စာလုံး (k t p n m ng l) သည် ကိုရီးယား ဗျည်းအဆုံးသတ် (받침) ဖြစ်ပါသည်။ ဥပမာ ha<span class="coda">m</span>၊ bu<span class="coda">t</span>။',
     '빨간 글자는 받침입니다(ha<span class="coda">m</span> = 함, bu<span class="coda">t</span> = 붇).'),
    ('eo (ㅓ) ကို မြန်မာ “အော” နှင့် ဆင်တူစွာ၊ eu (ㅡ) ကို “အု” နှင့် ဆင်တူစွာ ဖတ်ပါ။ kk·tt·pp·ss·jj သည် အသံမာ၊ k·t·p·ch သည် လေသံ ဖြစ်ပါသည်။',
     'eo는 ‘어’, eu는 ‘으’입니다. kk tt pp ss jj는 된소리, k t p ch는 거센소리입니다.'),
]
R_QUESTIONS = [
    QUESTIONS[0],
    ('eo (ㅓ)၊ eu (ㅡ)၊ ae (ㅐ) ကဲ့သို့ သရ နှစ်လုံးတွဲ ရေးထားသည်များကို ဖတ်ရလွယ်ပါသလား။ မှားဖတ်လွယ်သည်များ ရှိပါသလား။',
     'eo(ㅓ), eu(ㅡ), ae(ㅐ)처럼 두 글자로 적은 모음이 읽기 쉬운가요? 잘못 읽기 쉬운 것이 있나요?'),
    ('g·kk·k၊ d·tt·t၊ b·pp·p၊ j·jj·ch ကဲ့သို့ ဗျည်း သုံးမျိုးကို ခွဲခြားဖတ်နိုင်ပါသလား။',
     'g·kk·k, d·tt·t, b·pp·p, j·jj·ch 세 갈래 자음을 구별해 읽을 수 있나요?'),
    ('ㄹ ကို သရရှေ့တွင် r၊ အဆုံးတွင် l ဟု ရေးထားပါသည်။ (ဥပမာ 아라한 a-ra-han၊ 말 mal) ရှုပ်ထွေးပါသလား။',
     'ㄹ을 모음 앞에서는 r, 받침에서는 l로 적었습니다(아라한 a-ra-han, 말 mal). 헷갈리나요?'),
    ('မြန်မာအက္ခရာဖြင့် ရေးထားသော နမူနာနှင့် နှိုင်းယှဉ်လျှင် မည်သည့်နည်းက ဖတ်ရလွယ်ပြီး ကိုရီးယားအသံနှင့် ပိုနီးစပ်ပါသနည်း။ အကြောင်းရင်းကိုလည်း ရေးပေးပါ။',
     '미얀마 글자로 적은 견본과 견주면 어느 쪽이 읽기 쉽고 한국어 소리에 더 가깝나요? 까닭도 적어 주십시오.'),
]
if ROMAN:
    TITLE_MM, TITLE_KO, INTRO, HOW, QUESTIONS = R_TITLE_MM, R_TITLE_KO, R_INTRO, R_HOW, R_QUESTIONS
CSS = '''@page { size: 182mm 257mm; margin: 16mm 15mm; @bottom-center { content: counter(page); font-size: 8pt; color: #8a7f74; } }
html { font-family: "Noto Serif CJK KR", "Noto Sans Myanmar", serif; font-size: 10pt; line-height: 1.6; color: #2b2622; }
.my { font-family: "Noto Sans Myanmar", sans-serif; line-height: 2; }
.pr { font-family: "Noto Sans", "Noto Sans Myanmar", sans-serif; font-size: 12pt; line-height: 2; color: #1f3d6b; }
.coda { color: #c0281d; }
h1 { font-size: 14pt; color: #7a4a2a; border-bottom: 1.5pt solid #c9a27e; padding-bottom: 2mm; }
h1 .my { font-size: 12pt; display: block; }
h2 { font-size: 11.5pt; color: #5b3a22; margin: 6mm 0 2mm; page-break-after: avoid; }
.ko { color: #6b625a; font-size: 9pt; }
table { border-collapse: collapse; width: 100%; margin: 1mm 0 3mm; }
th { background: #efe6da; text-align: left; padding: 1mm 2mm; font-size: 9pt; }
td { border-bottom: 0.4pt solid #e2d8cc; padding: 0.6mm 2mm; vertical-align: middle; }
tr { page-break-inside: avoid; }
.grid { display: flex; gap: 4mm; } .grid table { flex: 1; }
.verse { border-left: 3pt solid #c9a27e; background: #faf6f0; padding: 2mm 3mm; margin: 3mm 0; page-break-inside: avoid; }
.verse .k { display: inline-block; width: 18mm; color: #8a7f74; font-size: 8pt; }
.q { margin: 4mm 0; page-break-inside: avoid; }
.ans { border: 0.6pt solid #c9a27e; height: 26mm; margin-top: 1.5mm; }
.newpage { page-break-before: always; }
ol.how li { margin: 1.5mm 0; }'''


def prow(word):
    return f'<td>{e(word)}</td><td class="ko">[{e(hangul_sound(word))}]</td><td class="pr">{pron_html(word)}</td>'


COL = '로마자' if ROMAN else 'မြန်မာ'


def table(rows, head):
    return (f'<table><tr><th>{head}</th><th class="my">{COL}</th><th>보기</th><th>소리</th><th class="my">အသံထွက်</th></tr>'
            + ''.join(f'<tr><td><b>{e(k)}</b></td><td class="pr">{mm}</td>{prow(w)}</tr>' for k, mm, w in rows) + '</table>')


def verse(ko, mm):
    return (f'<div class="verse"><div><span class="k">한국어</span>{e(ko)}</div>'
            f'<div><span class="k">소리</span><span class="ko">[{e(hangul_sound(ko))}]</span></div>'
            f'<div><span class="k my">အသံထွက်</span><span class="pr">{pron_html(ko)}</span></div>'
            f'<div><span class="k my">မြန်မာ</span><span class="my">{e(mm)}</span></div></div>')


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    from kpron import ONSET, SIGN, VOW, CODA
    load = lambda n: json.load(open(os.path.join(HERE, 'mm', n + '.json'), encoding='utf-8'))
    namo, sn = load('namo'), load('sn45-8')
    if ROMAN:
        cons = [(k, kpron.R_ON[k] or '—', w) for k, w in CONS]
        vows = [(k, kpron.R_V[k], w) for k, w in VOWS]
        fins = [(k, kpron.R_CODA[k], w) for k, w in FINS]
    else:
        cons = [(k, ONSET[k], w) for k, w in CONS]
        vows = [(k, pron_plain(w)[1:] if VOW[k][0] == '' else pron_plain(w), w) for k, w in VOWS]
        fins = [(k, CODA[k], w) for k, w in FINS]
    first = '이와 같이 나는 들었다.'
    first_mm = sn['verses'][1]['mm'].split('။')[0] + '။'  # 교재의 쉬운 미얀마어 번역 첫 문장
    h = [f'<h1>{TITLE_KO}<span class="my">{TITLE_MM}</span></h1>']
    h += [f'<p class="my">{a}</p><p class="ko">{b}</p>' for a, b in INTRO]
    h.append('<h2>읽는 법 · <span class="my">ဖတ်နည်း</span></h2><ol class="how">'
             + ''.join(f'<li><span class="my">{a}</span><br><span class="ko">{b}</span></li>' for a, b in HOW) + '</ol>')
    h.append('<h2>1. 자음 · <span class="my">ဗျည်း</span></h2>' + table(cons, '자음'))
    h.append('<h2>2. 모음 · <span class="my">သရ</span></h2>' + table(vows, '모음'))
    h.append('<h2>3. 받침 · <span class="my">အသတ်</span> <span class="coda my">(အနီရောင်)</span></h2>' + table(fins, '받침'))
    h.append('<h2>4. 소리가 바뀌는 곳 · <span class="my">အသံပြောင်းခြင်း</span></h2><table><tr><th>규칙</th><th>보기</th><th>소리</th><th class="my">အသံထွက်</th></tr>'
             + ''.join(f'<tr><td class="my">{e(r)}</td>{prow(w)}</tr>' for r, w in CHANGES) + '</table>')
    h.append(f'<h2>5. 제1과 나모땃사 · <span class="my">{e(namo["title_mm"])}</span></h2>')
    h += [verse(v['ko'], v['mm']) for v in namo['verses']]
    h.append('<h2>이 과의 한국어 낱말 · <span class="my">ဤသင်ခန်းစာ၏ ကိုရီးယား စကားလုံး</span></h2><table><tr><th>한국어</th><th>소리</th><th class="my">အသံထွက်</th><th class="my">မြန်မာ</th></tr>'
             + ''.join(f'<tr>{prow(w["ko"].split(" · ")[0])}<td class="my">{e(w["mm"])}</td></tr>' for w in namo['vocab']) + '</table>')
    h.append(f'<h2>6. 제9과 {e(sn["title_ko"])} 첫 문장 · <span class="my">{e(sn["title_mm"])} — ပထမ ဝါကျ</span></h2>' + verse(first, first_mm))
    h.append('<h2 class="newpage">7. 검토 질문 · <span class="my">စစ်ဆေးရန် မေးခွန်းများ</span></h2>')
    h += [f'<div class="q"><b>{i}.</b> <span class="my">{a}</span><br><span class="ko">{b}</span><div class="ans"></div></div>'
          for i, (a, b) in enumerate(QUESTIONS, 1)]
    h.append('<p class="my">အခြား သတိပြုမိသည်များ ရှိပါက လွတ်လပ်စွာ ရေးပေးပါ။ ကျေးဇူးတင်ပါသည်။</p><p class="ko">그 밖에 눈에 띈 점도 자유롭게 적어 주십시오. 고맙습니다.</p>')
    doc = f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>{TITLE_KO}</title><style>{CSS}</style></head><body>{"".join(h)}</body></html>'
    from weasyprint import HTML
    base = os.path.join(out, '한국어 발음 로마자 표기 견본' if ROMAN else '한국어 발음 미얀마 글자 표기 견본')
    HTML(string=doc).write_pdf(base + '.pdf')
    # TXT 짝(PDF에서 글을 뽑으면 미얀마 글자가 깨지므로)
    strip = lambda s: s.replace('<span class="coda">', '').replace('</span>', '')
    t = [TITLE_KO, TITLE_MM, ''] + [x for a, b in INTRO for x in (a, b)] + ['', '읽는 법 · ဖတ်နည်း']
    t += [f'{i}. {strip(a)}\n   {strip(b)}' for i, (a, b) in enumerate(HOW, 1)]
    for name, rows in (('1. 자음', cons), ('2. 모음', vows), ('3. 받침', fins)):
        t += ['', name] + [f'{k}\t{m}\t{w}\t[{hangul_sound(w)}]\t{pron_plain(w)}' for k, m, w in rows]
    t += ['', '4. 소리가 바뀌는 곳'] + [f'{r}\t{w}\t[{hangul_sound(w)}]\t{pron_plain(w)}' for r, w in CHANGES]
    t += ['', '5. 제1과 나모땃사']
    for v in namo['verses'] + [{'ko': first, 'mm': first_mm}]:
        if v['ko'] == first:
            t += ['', f'6. 제9과 {sn["title_ko"]} 첫 문장']
        t += ['', '한국어 ' + v['ko'], f'소리 [{hangul_sound(v["ko"])}]', 'အသံထွက် ' + pron_plain(v['ko']), 'မြန်မာ ' + v['mm']]
    t += ['', '7. 검토 질문 · စစ်ဆေးရန် မေးခွန်းများ'] + [f'{i}. {a}\n   {b}\n   ဖြေ · 답: ' for i, (a, b) in enumerate(QUESTIONS, 1)]
    open(base + '.txt', 'w', encoding='utf-8').write('\n'.join(t) + '\n')
    print(base + '.pdf')


if __name__ == '__main__':
    main()
