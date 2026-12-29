# 한국어 발음을 미얀마 글자로 적기 (「경전으로 배우는 한국어」 발음 칸) — 초안 규칙, 미얀마 분 검토 전
# 사용: from kpron import pron, pron_plain;  pron('저는 붓다께 귀의합니다.') → [(음절 글자, 받침 글자), …] 낱말 사이 ' '
#   pron_plain(...) → 'ဂျော-နုန် ...' (받침도 그냥 이어 붙인 글)
# 규칙(2026-12-17 초안, 프로젝트 문서 「경전으로 배우는 한국어 (미얀마인용 교재)」 '발음 표기 칸'):
#   소리 나는 대로(연음·비음화·경음화·격음화·구개음화·유음화), 음절마다 '-', 받침 7개(က် တ် ပ် န် မ် င် လ်)는 따로(교재에서 밑줄 — 2026-12-30, 예전에는 빨간 글자)
L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
T = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']

# 겹받침: (남는 받침, 뒤 음절로 넘어가는 받침)
SPLIT = {'ㄳ': ('ㄱ', 'ㅅ'), 'ㄵ': ('ㄴ', 'ㅈ'), 'ㄶ': ('ㄴ', 'ㅎ'), 'ㄺ': ('ㄹ', 'ㄱ'), 'ㄻ': ('ㄹ', 'ㅁ'), 'ㄼ': ('ㄹ', 'ㅂ'),
         'ㄽ': ('ㄹ', 'ㅅ'), 'ㄾ': ('ㄹ', 'ㅌ'), 'ㄿ': ('ㄹ', 'ㅍ'), 'ㅀ': ('ㄹ', 'ㅎ'), 'ㅄ': ('ㅂ', 'ㅅ')}
# 받침 대표음(뒤에 자음이 오거나 끝일 때)
NEUT = {'ㄱ': 'ㄱ', 'ㄲ': 'ㄱ', 'ㅋ': 'ㄱ', 'ㄳ': 'ㄱ', 'ㄺ': 'ㄱ', 'ㄴ': 'ㄴ', 'ㄵ': 'ㄴ', 'ㄶ': 'ㄴ', 'ㄷ': 'ㄷ', 'ㅅ': 'ㄷ', 'ㅆ': 'ㄷ',
        'ㅈ': 'ㄷ', 'ㅊ': 'ㄷ', 'ㅌ': 'ㄷ', 'ㅎ': 'ㄷ', 'ㄹ': 'ㄹ', 'ㄼ': 'ㄹ', 'ㄽ': 'ㄹ', 'ㄾ': 'ㄹ', 'ㅀ': 'ㄹ', 'ㅁ': 'ㅁ', 'ㄻ': 'ㅁ',
        'ㅂ': 'ㅂ', 'ㅍ': 'ㅂ', 'ㄿ': 'ㅂ', 'ㅄ': 'ㅂ', 'ㅇ': 'ㅇ', '': ''}
ASP = {'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ', 'ㅈ': 'ㅊ'}
TENSE = {'ㄱ': 'ㄲ', 'ㄷ': 'ㄸ', 'ㅂ': 'ㅃ', 'ㅅ': 'ㅆ', 'ㅈ': 'ㅉ'}

# 미얀마 글자
ONSET = {'ㄱ': 'ဂ', 'ㄲ': 'က', 'ㅋ': 'ခ', 'ㄴ': 'န', 'ㄷ': 'ဒ', 'ㄸ': 'တ', 'ㅌ': 'ထ', 'ㄹ': 'လ', 'ㅁ': 'မ', 'ㅂ': 'ဗ', 'ㅃ': 'ပ',
         'ㅍ': 'ဖ', 'ㅅ': 'ဆ', 'ㅆ': 'စ', 'ㅇ': 'အ', 'ㅈ': 'ဂျ', 'ㅉ': 'ကျ', 'ㅊ': 'ချ', 'ㅎ': 'ဟ'}
CODA = {'ㄱ': 'က်', 'ㄷ': 'တ်', 'ㅂ': 'ပ်', 'ㄴ': 'န်', 'ㅁ': 'မ်', 'ㅇ': 'င်', 'ㄹ': 'လ်', '': ''}
# 모음 → (반모음 y/w, 바탕 모음)
VOW = {'ㅏ': ('', 'a'), 'ㅐ': ('', 'ae'), 'ㅑ': ('y', 'a'), 'ㅒ': ('y', 'ae'), 'ㅓ': ('', 'eo'), 'ㅔ': ('', 'e'), 'ㅕ': ('y', 'eo'),
       'ㅖ': ('y', 'e'), 'ㅗ': ('', 'o'), 'ㅘ': ('w', 'a'), 'ㅙ': ('w', 'e'), 'ㅚ': ('w', 'e'), 'ㅛ': ('y', 'o'), 'ㅜ': ('', 'u'),
       'ㅝ': ('w', 'eo'), 'ㅞ': ('w', 'e'), 'ㅟ': ('w', 'i'), 'ㅠ': ('y', 'u'), 'ㅡ': ('', 'eu'), 'ㅢ': ('', 'i'), 'ㅣ': ('', 'i')}
SIGN = {'a': 'ာ', 'eo': 'ော', 'o': 'ို', 'u': 'ူ', 'eu': 'ု', 'i': 'ီ', 'e': 'ေ', 'ae': 'ဲ'}
TALL = set('ခဂငဒပဝ')  # 이 글자 바로 뒤에서는 ာ 대신 ါ (미얀마 맞춤법)
Y_ONSET = {'ㅇ': 'ယ', 'ㄴ': 'ည', 'ㅅ': 'ရှ', 'ㄱ': 'ဂြ', 'ㄲ': 'ကြ', 'ㅋ': 'ခြ', 'ㅈ': 'ဂျ', 'ㅉ': 'ကျ', 'ㅊ': 'ချ'}


def split(ch):
    n = ord(ch) - 0xAC00
    return [L[n // 588], V[n % 588 // 28], T[n % 28]]


# '의'로 끝나는 명사(조사 '의'가 아님 → '에'로 바꾸지 않음)
UI_NOUNS = {'귀의', '정의', '회의', '동의', '주의', '논의', '강의', '합의', '예의', '의의', '창의', '결의'}


def phon(word):
    """한 낱말(띄어쓰기 단위)의 음절을 소리 나는 대로 바꿈 → [[초성, 중성, 받침], …]"""
    s = [split(c) for c in word]
    ui = [c == '의' for c in word]                       # 원래 글자가 '의'인 자리(연음으로 초성이 바뀌어도 알 수 있게)
    for i, cur in enumerate(s):
        nxt = s[i + 1] if i + 1 < len(s) else None
        t = cur[2]
        if nxt is None:
            cur[2] = NEUT[t]
            break
        o = nxt[0]
        if t == '':
            continue
        if o == 'ㅇ':                                   # 연음
            if t == 'ㅎ':
                cur[2] = ''
            elif t in ('ㄶ', 'ㅀ'):
                cur[2], nxt[0] = '', SPLIT[t][0]
            elif t in SPLIT:
                cur[2], nxt[0] = SPLIT[t]
            elif t == 'ㅇ':
                pass
            else:
                cur[2], nxt[0] = '', t
            if nxt[0] in ('ㄷ', 'ㅌ') and nxt[1] == 'ㅣ':   # 구개음화: 굳이·같이
                nxt[0] = 'ㅈ' if nxt[0] == 'ㄷ' else 'ㅊ'
            continue
        if t in ('ㅎ', 'ㄶ', 'ㅀ'):                      # 받침 ㅎ
            rest = {'ㅎ': '', 'ㄶ': 'ㄴ', 'ㅀ': 'ㄹ'}[t]
            if o in ASP:
                cur[2], nxt[0] = rest, ASP[o]
            elif o == 'ㅅ':
                cur[2], nxt[0] = rest, 'ㅆ'
            elif o == 'ㄴ':
                cur[2] = rest or 'ㄴ'
            else:
                cur[2] = rest
            continue
        n = NEUT[t]
        if o == 'ㅎ' and n in ('ㄱ', 'ㄷ', 'ㅂ'):            # 격음화: 축하·입학
            keep = SPLIT[t][0] if t in SPLIT and SPLIT[t][0] == 'ㄹ' else ''
            cur[2], nxt[0] = keep, ASP['ㅈ' if t in ('ㅈ', 'ㅊ') else n]
            continue
        cur[2] = n
        if n in ('ㄱ', 'ㄷ', 'ㅂ'):
            if o in ('ㄴ', 'ㅁ'):                          # 비음화: 합니다
                cur[2] = {'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ'}[n]
            elif o == 'ㄹ':                                # 독립 → 동닙
                cur[2], nxt[0] = {'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ'}[n], 'ㄴ'
            elif o in TENSE:                               # 경음화: 붓다 → 붇따
                nxt[0] = TENSE[o]
        elif t in ('ㄼ', 'ㄾ') and o in TENSE:             # 짧게 → 짤께, 넓다 → 널따
            nxt[0] = TENSE[o]
        elif n in ('ㅁ', 'ㅇ') and o == 'ㄹ':              # 심리 → 심니
            nxt[0] = 'ㄴ'
        elif (n, o) in (('ㄴ', 'ㄹ'), ('ㄹ', 'ㄴ')):        # 유음화: 신라 → 실라
            cur[2], nxt[0] = 'ㄹ', 'ㄹ'
    for i, cur in enumerate(s):                           # ㅢ: 첫 음절 '의' 는 이, 낱말 끝 '의'(조사) 는 에, 그 밖 이
        if ui[i] and i > 0 and i == len(s) - 1 and word not in UI_NOUNS:   # 괴로움의 → 괴로우메
            cur[1] = 'ㅔ'
        elif cur[1] == 'ㅢ' and i > 0:                      # 둘째 음절 뒤 '의' → 이 (귀의 → 귀이)
            cur[1] = 'ㅣ'
        if cur[1] == 'ㅖ' and cur[0] not in ('ㅇ', 'ㄹ'):  # 계·폐 → 게·페 (표준 발음 허용)
            cur[1] = 'ㅔ'
    return s


def mm_syl(o, v, t):
    glide, base = VOW[v]
    if glide == 'y':
        head = Y_ONSET.get(o, ONSET[o] + 'ျ')
    elif glide == 'w':
        head = 'ဝ' if o == 'ㅇ' else ONSET[o] + 'ွ'
    elif o == 'ㅅ' and base == 'i':
        head = 'ရှ'                                        # 시 → ရှီ
    else:
        head = ONSET[o]
    sign = SIGN[base]
    if head in TALL and base in ('a', 'eo'):
        sign = sign.replace('ာ', 'ါ')
    return head + sign, CODA[t]


def is_hangul(c):
    return 0xAC00 <= ord(c) <= 0xD7A3


def pron(text):
    """글 → [낱말, …], 낱말 = [(음절, 받침), …]. 한글이 아닌 글자(문장부호 등)는 뺌."""
    out = []
    for w in text.split():
        h = ''.join(c for c in w if is_hangul(c))
        if h:
            out.append([mm_syl(*x) for x in phon(h)])
    return out


def hangul_sound(text):
    """소리 나는 대로 한글로(검토용): '귀의합니다' → '귀이함니다'"""
    def syl(o, v, t):
        return chr(0xAC00 + L.index(o) * 588 + V.index(v) * 28 + T.index(t))
    return ' '.join(''.join(syl(*x) for x in phon(h)) for h in (''.join(c for c in w if is_hangul(c)) for w in text.split()) if h)


def pron_plain(text):
    return ' '.join('-'.join(a + b for a, b in w) for w in pron(text))


def pron_html(text):
    return ' '.join('-'.join(a + (f'<span class="coda">{b}</span>' if b else '') for a, b in w) for w in pron(text))


# 로마자(국어의 로마자 표기법 글자, 소리 나는 대로 — 된소리도 kk·tt·pp·ss·jj로 적음)
R_ON = {'ㄱ': 'g', 'ㄲ': 'kk', 'ㅋ': 'k', 'ㄴ': 'n', 'ㄷ': 'd', 'ㄸ': 'tt', 'ㅌ': 't', 'ㄹ': 'r', 'ㅁ': 'm', 'ㅂ': 'b', 'ㅃ': 'pp',
        'ㅍ': 'p', 'ㅅ': 's', 'ㅆ': 'ss', 'ㅇ': '', 'ㅈ': 'j', 'ㅉ': 'jj', 'ㅊ': 'ch', 'ㅎ': 'h'}
R_V = {'ㅏ': 'a', 'ㅐ': 'ae', 'ㅑ': 'ya', 'ㅒ': 'yae', 'ㅓ': 'eo', 'ㅔ': 'e', 'ㅕ': 'yeo', 'ㅖ': 'ye', 'ㅗ': 'o', 'ㅘ': 'wa', 'ㅙ': 'wae',
       'ㅚ': 'oe', 'ㅛ': 'yo', 'ㅜ': 'u', 'ㅝ': 'wo', 'ㅞ': 'we', 'ㅟ': 'wi', 'ㅠ': 'yu', 'ㅡ': 'eu', 'ㅢ': 'ui', 'ㅣ': 'i'}
R_CODA = {'ㄱ': 'k', 'ㄷ': 't', 'ㅂ': 'p', 'ㄴ': 'n', 'ㅁ': 'm', 'ㅇ': 'ng', 'ㄹ': 'l', '': ''}


def roman(text):
    """글 → [낱말, …], 낱말 = [(음절, 받침), …] (로마자). ㄹㄹ 은 l-l"""
    out = []
    for w in text.split():
        h = ''.join(c for c in w if is_hangul(c))
        if not h:
            continue
        s = phon(h)
        out.append([((('l' if o == 'ㄹ' and i and s[i - 1][2] == 'ㄹ' else R_ON[o]) + R_V[v]), R_CODA[t]) for i, (o, v, t) in enumerate(s)])
    return out


def roman_plain(text):
    return ' '.join('-'.join(a + b for a, b in w) for w in roman(text))


def roman_html(text):
    return ' '.join('-'.join(a + (f'<span class="coda">{b}</span>' if b else '') for a, b in w) for w in roman(text))


if __name__ == '__main__':
    import sys
    for line in (sys.argv[1:] or ['저는 붓다께 귀의합니다.', '저 세존께 경배드립니다.', '같이 좋아요 축하합니다 신라 심리 의사의 시계']):
        print(line, '→', pron_plain(line), '|', roman_plain(line))
