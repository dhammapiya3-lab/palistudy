"""ti·pi·ca·eva만 붙은 단순 꼴 카드에 '풀어 쓰면 / 낱말 하나씩 / 연성' 설명을 넣는다.
쓰기: python3 simple_forms.py <suttalog 경로> <과 id> ...
스펙은 SPECS[과 id][낱말]. 같은 낱말 카드가 여러 장이면 모두 같은 설명을 받는다.
"""
import json, re, sys

K = "『깟짜야나 문법』"
R = {
 # ṃ + 자음
 'm31p': f"끝소리 ṃ이 p 앞에서 같은 자리 비음 m으로 바뀌어요 ({K} 31 'Vaggantaṃ vā vagge' — 같은 무리의 자음 앞에서 ṃ은 그 무리의 비음이 되기도 한다, 예문 dhammañcare)",
 'n31c': f"끝소리 ṃ이 c 앞에서 같은 자리 비음 ñ으로 바뀌어요 ({K} 31 'Vaggantaṃ vā vagge' — 같은 무리의 자음 앞에서 ṃ은 그 무리의 비음이 되기도 한다, 예문 dhammañcare)",
 # ṃ + iti
 'nti': f"ṃ 뒤에서 iti의 첫 모음 i가 떨어지고 ({K} 40 'Paro vā saro' — ṃ 뒤의 모음은 탈락하기도 한다, 예문 abhinandunti), 남은 ṃ이 t 앞에서 n으로 바뀌어요 ({K} 31 'Vaggantaṃ vā vagge')",
 'm34': f"끝소리 ṃ이 모음 i 앞에서 m으로 바뀌고, iti는 그대로 남아요 ({K} 34 'Madā sare' — ṃ은 모음 앞에서 m·d로 바뀌기도 한다, 예문 taṃ ahaṃ → tamahaṃ)",
 # 모음 + 자음
 'v23': f"모음 뒤 자음 앞이라 꼴이 바뀌지 않아요 ({K} 23 'Sarā pakati byañjane' — 자음 앞의 모음은 본래 꼴 그대로다)",
 # 모음 + iti
 'o13': lambda v: f"모음 {v} 뒤에서 iti의 첫 모음 i가 떨어져요 ({K} 13 'Vā paro asarūpā' — 다른 모음 뒤의 모음은 탈락하기도 한다, 예문 cattāro’me = cattāro + ime)",
 'a16': lambda v, V: f"모음 {v} 뒤에서 iti의 첫 모음 i가 떨어지고 ({K} 13 'Vā paro asarūpā' — 다른 모음 뒤의 모음은 탈락하기도 한다), 앞 모음 {v}가 길어져 {V}가 돼요 ({K} 16 'Pubbo ca' — 뒤 모음이 빠지면 앞 모음이 길어지기도 한다, 예문 sādhu + iti → sādhūti)",
 'i15': f"앞 낱말 끝 i가 빠지고 뒤의 i가 길어져 ī가 돼요 ({K} 12 'Sarā sare lopaṃ' — 모음은 뒤 모음 앞에서 빠진다, 15 'Dīghaṃ' — 앞 모음이 빠지면 뒤 모음이 길어지기도 한다)",
 # 모음 + eva
 'e12': lambda w, v: f"{w}의 끝 모음 {v}가 뒤 모음 e 앞에서 빠져요 ({K} 12 'Sarā sare lopaṃ' — 모음은 뒤 모음 앞에서 빠진다)",
 'y35': f"두 모음 사이에 y가 덧들어요 ({K} 35 'Ya va ma da na ta ra lā cāgamā' — 모음 앞에 y·v·m·d·n·t·r·l이 덧들기도 한다, 예문 nayimassa = na + imassa)",
}

ITI = "iti: 인용 불변화사 '~라고' — 따옴표 안의 말을 맺어요"
PI = "pi: 불변화사 '~도'"
CA = "ca: 접속 불변화사 '그리고'"
EVA = "eva: 강조 불변화사 '바로'"
B_ITI, B_PI, B_CA, B_EVA = "iti (~라고)", "api (~도)", "ca (그리고)", "eva (바로)"


def S(left, right, rule, line, base, grammar=None, keep=None, split=None, extra=None):
    return dict(left=left, right=right, rule=rule, line=line, base=base,
                grammar=grammar, keep=keep, split=split, extra=extra or [])


NIB = "nibbindati(염오한다)의 대상(자리)을 나타내요"

SPECS = {
'trisarana': {
 'Dutiyampi': S('dutiyaṃ', 'pi', 'm31p',
   "dutiyaṃ: 서수 dutiya(두 번째)의 중성 단수 목적격이 부사로 쓰인 꼴 '두 번째로' — 동사 gacchāmi(갑니다)를 꾸며요",
   "dutiya (두 번째) + api (~도)",
   grammar='dutiyaṃ(서수, 중성 단수 목적격 — 부사로 쓰임) + pi(불변화사 "~도")',
   split="dutiyaṃ pi (두 번째로 + ~도) → '두 번째로도'",
   extra=["pi: 불변화사 '~도' — 첫 번째에 이어 다시 한다는 뜻을 더해요"]),
 'Tatiyampi': S('tatiyaṃ', 'pi', 'm31p',
   "tatiyaṃ: 서수 tatiya(세 번째)의 중성 단수 목적격이 부사로 쓰인 꼴 '세 번째로' — 동사 gacchāmi(갑니다)를 꾸며요",
   "tatiya (세 번째) + api (~도)",
   grammar='tatiyaṃ(서수, 중성 단수 목적격 — 부사로 쓰임) + pi(불변화사 "~도")',
   split="tatiyaṃ pi (세 번째로 + ~도) → '세 번째로도'",
   extra=["pi: 불변화사 '~도' — 두 번째에 이어 다시 한다는 뜻을 더해요"]),
},
'tisarana-guna': {
 'Bhagavāti': S('bhagavā', 'iti', ('o13', 'ā'),
   "bhagavā: 남성명사 bhagavant(세존)의 단수 주격 — 'Itipi so bhagavā …'(그분 세존은 이러하시다)로 늘어놓은 아홉 덕의 마지막이에요",
   "bhagavant (세존) + iti (~라고)",
   extra=["iti: 인용 불변화사 '~라고' — 아홉 덕을 늘어놓은 말 전체를 맺어요"]),
 'viññūhīti': S('viññūhi', 'iti', 'i15',
   "viññūhi: 형용사 viññū(지혜로운)의 남성 복수 도구격 '지혜로운 이들에 의해' — 명사처럼 쓰여 veditabbo(알려져야 할)의 행위자를 나타내요",
   "viññū (지혜로운) + iti (~라고)",
   extra=["iti: 인용 불변화사 '~라고' — 법의 여섯 덕을 늘어놓은 말 전체를 맺어요"]),
 'lokassāti': S('lokassa', 'iti', ('a16', 'a', 'ā'),
   "lokassa: 남성명사 loka(세상)의 단수 소유격 '세상의' — 앞의 puññakkhettaṃ(복전)과 이어져 '세상의 복전'이 돼요",
   "loka (세상) + iti (~라고)",
   extra=["iti: 인용 불변화사 '~라고' — 승가의 아홉 덕을 늘어놓은 말 전체를 맺어요"]),
},
'sn45-8': {
 'bhikkhavoti': S('bhikkhavo', 'iti', ('o13', 'o'),
   "bhikkhavo: 남성명사 bhikkhu(비구)의 복수 호격 '비구들이여' — bhikkhave와 같은 뜻의 다른 꼴로, 세존께서 비구들을 부르는 말이에요",
   "bhikkhu (비구) + iti (~라고)", keep=''),
 'Bhadanteti': S('bhadante', 'iti', ('o13', 'e'),
   "bhadante: 남성명사 bhadanta(존자, 대덕)의 단수 호격 '존자시여' — 비구들이 세존의 부르심에 대답하는 말이에요",
   "bhadanta (존자, 대덕) + iti (~라고)", keep=''),
 'bhāsissāmīti': S('bhāsissāmi', 'iti', 'i15',
   "bhāsissāmi: 동사 bhāsati(말하다)의 미래 1인칭 단수 '나는 말하겠다' — 주어는 세존 자신이에요",
   "bhāsati (말하다) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 세존의 말씀(따옴표 안)을 맺어요"]),
 'bhanteti': S('bhante', 'iti', ('o13', 'e'),
   "bhante: 남성명사 bhadanta(존자, 대덕)의 호격이 줄어든 꼴 '존자시여' — 비구들이 세존께 대답하는 말이에요",
   "bhadanta (존자, 대덕) + iti (~라고)", keep=''),
 'vivicceva': S('vivicca', 'eva', ('e12', 'vivicca', 'a'),
   "vivicca: 동사 viviccati(떨어지다, vi + √vic)의 절대분사 '떨어지고서, 떨쳐 버리고서' — 뒤의 kāmehi(감각적 욕망들로부터)와 이어져요",
   "viviccati (떨어지다) + eva (바로)", keep='',
   extra=["eva: 강조 불변화사 '바로, 오직' — '감각적 욕망들로부터 바로(완전히) 떨어지고서'"]),
 'sukhañca': S('sukhaṃ', 'ca', 'n31c',
   "sukhaṃ: 중성명사 sukha(행복)의 단수 목적격 '행복을' — 동사 paṭisaṃvedeti(느낀다)의 목적어예요",
   "sukha (행복) + ca (그리고)"),
 'sukhavihārīti': S('sukhavihārī', 'iti', 'i15',
   "sukhavihārī: 형용사 sukhavihārin(행복하게 머무는)의 남성 단수 주격 '행복하게 머무는 자' — 성자들이 제3선을 갖춘 이를 일컫는 이름이에요",
   "sukhavihārin (행복하게 머무는) + iti (~라고)",
   split="sukhavihārī iti",
   extra=["iti: 인용 불변화사 '~라고' — 성자들이 일컫는 말(‘upekkhako satimā sukhavihārī’)을 맺어요"]),
 'pubbeva': S('pubbe', 'eva', ('e12', 'pubbe', 'e'),
   "pubbe: 부사 '이전에, 앞서' (pubba의 처소격이 굳은 꼴, 꼴이 바뀌지 않아요) — 뒤의 atthaṅgamā(사라짐으로부터)와 이어져 '이미 앞서 사라졌으므로'가 돼요",
   "pubbe (이전에) + eva (바로, 이미)", keep='',
   extra=["eva: 강조 불변화사 '바로, 이미'"]),
},
'mangala': {
 'maṅgalamuttamanti': S('maṅgalamuttamaṃ', 'iti', 'nti',
   "maṅgalamuttamaṃ: maṅgalaṃ uttamaṃ(최상의 축복)이 연성으로 붙은 꼴, 중성 단수 주격 — 주어 taṃ(그것이)이 무엇인지 말하는 서술어예요",
   "maṅgala (축복) + uttama (으뜸인) + iti (~라고)",
   extra=["iti: 인용 불변화사 '~라고' — 축복경 전체(천신의 물음에 대한 세존의 대답)를 맺어요"]),
},
'metta': {
 'yeva': S('ye', 'va', None,
   "ye: 관계대명사 ya의 남성 복수 주격 '~인 것들이' — 뒤의 mahantā(큰 것들이)와 짝을 이뤄요",
   "ya (~인 것) + vā (또는)",
   split="ye vā (~인 것들이 + 또는)",
   extra=["va: 불변화사 vā(또는)가 짧아진 꼴 — 'dīghā vā … mahantā'(길거나 … 크거나)처럼 하나씩 늘어놓아요"],
   keep='📌'),
 'Evampi': S('evaṃ', 'pi', 'm31p',
   "evaṃ: 부사 '이와 같이' (꼴이 바뀌지 않아요) — 앞 게송의 yathā(~듯이)와 짝을 이뤄 '어머니가 ~하듯이, 그와 같이'가 돼요",
   "evaṃ (이와 같이) + api (~도)",
   grammar='evaṃ(부사) + pi(불변화사 "~도")', keep=''),
 'Mettañca': S('mettaṃ', 'ca', 'n31c',
   "mettaṃ: 형용사 metta(자애로운)의 중성 단수 목적격 — 뒤의 mānasaṃ(마음을)을 꾸며 '자애로운 마음을'이 돼요. 여성명사 mettā(자애)와는 다른 낱말이에요",
   "metta (자애로운) + ca (그리고)", keep='📌'),
},
'sn22-59': {
 'bhikkhavoti': 'sn45-8',
 'Bhadanteti': 'sn45-8',
 'etadavoca': 'sn45-8',
 'Rūpañca': S('rūpaṃ', 'ca', 'n31c',
   "rūpaṃ: 중성명사 rūpa(물질)의 단수 주격 — 'Rūpañca hidaṃ … attā abhavissa'(만약 이 물질이 자아라면)에서 abhavissa의 주어예요",
   "rūpa (물질) + ca (그리고)",
   extra=["ca: 불변화사 — 여기서는 '만약 ~라면'(가정)을 이끄는 뜻으로 쓰여요"]),
 'Viññāṇañca': S('viññāṇaṃ', 'ca', 'n31c',
   "viññāṇaṃ: 중성명사 viññāṇa(의식)의 단수 주격 — 'Viññāṇañca hidaṃ … attā abhavissa'(만약 이 의식이 자아라면)에서 abhavissa의 주어예요",
   "viññāṇa (의식) + ca (그리고)",
   extra=["ca: 불변화사 — 여기서는 '만약 ~라면'(가정)을 이끄는 뜻으로 쓰여요"]),
 'ahosīti': S('ahosi', 'iti', 'i15',
   "ahosi: 동사 hoti(되다, 있다)의 과거형 3인칭 단수 — 앞의 mā와 함께 '~되지 말기를'(금지·바람)이 돼요",
   "hoti (되다, 있다) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — ‘evaṃ me … mā ahosi’(나의 ~이 이렇게 되지 말기를)라는 바람을 맺어요"]),
 'ahesunti': S('ahesuṃ', 'iti', 'nti',
   "ahesuṃ: 동사 hoti(되다, 있다)의 과거형 3인칭 복수 — 앞의 mā와 함께 '~되지 말기를'(금지·바람)이 돼요. 주어 saṅkhārā(형성들이)가 복수라 복수 꼴이에요",
   "hoti (되다, 있다) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — ‘evaṃ me saṅkhārā mā ahesuṃ’(나의 형성들이 이렇게 되지 말기를)이라는 바람을 맺어요"]),
 'attāti': S('attā', 'iti', ('o13', 'ā'),
   "attā: 남성명사 atta(자아, attan -an 어간)의 단수 주격 '자아' — 'eso me attā'(이것은 나의 자아다)의 서술어예요",
   "atta (자아) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — ‘etaṃ mama, esohamasmi, eso me attā’라는 생각을 맺어요"]),
 'rūpasmimpi': S('rūpasmiṃ', 'pi', 'm31p',
   f"rūpasmiṃ: 중성명사 rūpa(물질)의 단수 처소격 '물질에 대해' — 뒤의 {NIB}",
   "rūpa (물질) + api (~도)", keep=''),
 'vedanāyapi': S('vedanāya', 'pi', 'v23',
   f"vedanāya: 여성명사 vedanā(느낌)의 단수 처소격 '느낌에 대해' — 뒤의 {NIB}",
   "vedanā (느낌) + api (~도)"),
 'saññāyapi': S('saññāya', 'pi', 'v23',
   f"saññāya: 여성명사 saññā(인식)의 단수 처소격 '인식에 대해' — 뒤의 {NIB}",
   "saññā (인식) + api (~도)"),
 'saṅkhāresupi': S('saṅkhāresu', 'pi', 'v23',
   f"saṅkhāresu: 남성명사 saṅkhāra(형성)의 복수 처소격 '형성들에 대해' — 뒤의 {NIB}",
   "saṅkhāra (형성) + api (~도)", keep=''),
 'viññāṇasmimpi': S('viññāṇasmiṃ', 'pi', 'm31p',
   f"viññāṇasmiṃ: 중성명사 viññāṇa(의식)의 단수 처소격 '의식에 대해' — 뒤의 {NIB}",
   "viññāṇa (의식) + api (~도)", keep=''),
 'itthattāyāti': S('itthattāya', 'iti', ('a16', 'a', 'ā'),
   "itthattāya: 중성명사 itthatta(이러한 상태)의 단수 여격 '이러한 상태를 위해' — 앞의 na aparaṃ(더 이상 다른 것이 없다)과 이어져요",
   "itthatta (이러한 상태) + iti (~라고)",
   extra=["iti: 인용 불변화사 '~라고' — ‘Khīṇā jāti … nāparaṃ itthattāya’라는 앎의 내용을 맺어요"]),
 'pajānātīti': S('pajānāti', 'iti', 'i15',
   "pajānāti: 동사 pajānāti(분명히 알다, pa + √ñā)의 현재 3인칭 단수 '분명히 안다' — 주어는 해탈한 성스러운 제자예요",
   "pajānāti (분명히 알다) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 세존의 말씀 전체(따옴표 안)를 맺어요"]),
},
'ratana': {
 'Sabbeva': S('sabbe', 'eva', ('e12', 'sabbe', 'e'),
   "sabbe: 대명형용사 sabba(모든)의 남성 복수 주격 '모든 (존재들이)' — 뒤의 bhūtā(존재들이)를 꾸며요",
   "sabba (모든) + eva (바로)",
   extra=["eva: 강조 불변화사 '바로, 빠짐없이'"]),
 'athopi': S('atho', 'pi', 'v23',
   "atho: 불변화사 '그리고, 또한' (atha의 다른 꼴, 꼴이 바뀌지 않아요)",
   "atho (그리고, 또한) + api (~도)",
   grammar='atho(불변화사) + pi(불변화사 "~도")', keep='',
   extra=["pi: 불변화사 '~도' — 앞의 sumanā bhavantu(기뻐하기를)에 이어 suṇantu(듣기를)를 더해요"]),
 'idampi': S('idaṃ', 'pi', 'm31p',
   "idaṃ: 지시대명사 ima(이것)의 중성 단수 주격 '이것이' — 'idampi … ratanaṃ paṇītaṃ'(이것도 뛰어난 보배이다)의 주어예요",
   "ima (이것) + api (~도)",
   grammar='지시대명사 (idaṃ, 중성 단수 주격) + pi(불변화사 "~도")', keep='📌'),
 'Idampi': S('idaṃ', 'pi', 'm31p',
   "idaṃ: 지시대명사 ima(이것)의 중성 단수 주격 '이것이' — 'Idampi … ratanaṃ paṇītaṃ'(이것도 뛰어난 보배이다)의 주어예요",
   "ima (이것) + api (~도)",
   grammar='지시대명사 (idaṃ, 중성 단수 주격) + pi(불변화사 "~도")'),
 'vicikicchitañca': S('vicikicchitaṃ', 'ca', 'n31c',
   "vicikicchitaṃ: 중성명사 vicikicchita(의심)의 단수 주격 — 앞의 tayassu dhammā(세 가지 법)의 하나로 jahitā bhavanti(버려진다)의 주어예요",
   "vicikicchita (의심) + ca (그리고)"),
 'vāpi': S('vā', 'pi', 'v23',
   "vā: 불변화사 '또는' (꼴이 바뀌지 않아요) — sakkāyadiṭṭhī·vicikicchitaṃ에 이어 sīlabbataṃ(계금취)을 늘어놓아요",
   "vā (또는) + api (~도)",
   grammar='vā(불변화사 "또는") + pi(불변화사 "~도")', keep=''),
 'hotūti': S('hotu', 'iti', ('a16', 'u', 'ū'),
   "hotu: 동사 hoti(있다, 되다)의 명령형 3인칭 단수 '있기를' — 주어는 앞의 suvatthi(안녕이)예요",
   "hoti (있다, 되다) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 보배경 전체를 맺어요"]),
},
'sn35-28': {
 'Kiñca': S('kiṃ', 'ca', 'n31c',
   "kiṃ: 의문대명사 ka(무엇)의 중성 단수 주격 '무엇이' — 뒤의 sabbaṃ(모든 것)과 같은 자리에서 ādittaṃ(불타오른)의 주어를 물어요",
   "ka (무엇) + ca (그리고)",
   extra=["ca: 불변화사 — 물음을 여는 말로 '그러면'의 뜻을 더해요"], keep='📌'),
 'tampi': 'sn56-11',
 'āditta’nti': S('ādittaṃ', 'iti', 'nti',
   "ādittaṃ: 과거분사 āditta(불타오른)의 중성 단수 주격 — 앞에서 말한 것들(눈·형색·의식·접촉·느낌)이 '불타오르고 있다'는 서술어예요",
   "āditta (불타오른) + iti (~라고)",
   extra=["iti: 인용 불변화사 '~라고' — vadāmi(나는 말한다)의 내용을 맺어요"], keep='· 과거분사는'),
 'vimuttamiti': S('vimuttaṃ', 'iti', 'm34',
   "vimuttaṃ: 과거분사 vimutta(해탈한)의 중성 단수 주격 '해탈했다' — 해탈했다는 앎(ñāṇaṃ)의 내용이에요",
   "vimutta (해탈한) + iti (~라고)", keep='· 자동사',
   split="vimuttaṃ iti",
   extra=["iti: 인용 불변화사 '~라고' — 뒤의 ñāṇaṃ hoti(앎이 생긴다)의 내용을 맺어요"]),
 'itthattāyā’ti': 'sn22-59:itthattāyāti',
 'pajānātī’’ti': 'sn22-59:pajānātīti',
 'Idamavoca': 'sn22-59',
 'Imasmiñca': 'sn56-11',
 'vimucciṃsūti': S('vimucciṃsu', 'iti', ('a16', 'u', 'ū'),
   "vimucciṃsu: 동사 vimuccati(해탈하다)의 과거형 3인칭 복수 '해탈하였다' — 주어는 cittāni(마음들이)예요",
   "vimuccati (해탈하다) + iti (~라고)", keep='',
   extra=["iti: 이야기 한 대목을 맺는 불변화사 — 경 전체를 맺어요"]),
},
}

# 육처 대목 pi 카드
for sense, ko, gen in [('cakkhu','눈','중성'),('sota','귀','중성'),('ghāna','코','중성'),('kāya','몸','남성'),('mana','마노','중성')]:
    pass

def _six(lid):
    d = SPECS[lid]
    rows = [
     ('cakkhusmimpi','cakkhusmiṃ',"중성명사 cakkhu(눈)의 단수 처소격 '눈에 대해'","cakkhu (눈)"),
     ('sotasmimpi','sotasmiṃ',"중성명사 sota(귀)의 단수 처소격 '귀에 대해'","sota (귀)"),
     ('ghānasmimpi','ghānasmiṃ',"중성명사 ghāna(코)의 단수 처소격 '코에 대해'","ghāna (코)"),
     ('kāyasmimpi','kāyasmiṃ',"남성명사 kāya(몸)의 단수 처소격 '몸에 대해'","kāya (몸)"),
     ('manasmimpi','manasmiṃ',"남성명사 mana(마노, manas -as 어간)의 단수 처소격 '마노에 대해'","mana (마노)"),
     ('tasmimpi','tasmiṃ',"지시대명사 ta(그것)의 중성 단수 처소격 '그것에 대해' — 앞의 yaṃ … vedayitaṃ(일어나는 느낌)을 다시 받아요","ta (그것)"),
    ]
    for w, l, g, b in rows:
        d[w] = S(l, 'pi', 'm31p', f"{l}: {g}" + ("" if '받아요' in g else f" — 뒤의 {NIB}") + ("" if '받아요' not in g else f". 뒤의 {NIB}"), f"{b} + api (~도)", keep='' if w != 'tasmimpi' else '')
    for w, l, g, b in [
     ('rūpesupi','rūpesu',"중성명사 rūpa(형색)의 복수 처소격 '형색들에 대해'","rūpa (형색)"),
     ('saddesupi','saddesu',"남성명사 sadda(소리)의 복수 처소격 '소리들에 대해'","sadda (소리)"),
     ('gandhesupi','gandhesu',"남성명사 gandha(냄새)의 복수 처소격 '냄새들에 대해'","gandha (냄새)"),
     ('rasesupi','rasesu',"남성명사 rasa(맛)의 복수 처소격 '맛들에 대해'","rasa (맛)"),
     ('phoṭṭhabbesupi','phoṭṭhabbesu',"중성명사 phoṭṭhabba(감촉)의 복수 처소격 '감촉들에 대해'","phoṭṭhabba (감촉)"),
     ('dhammesupi','dhammesu',"남성명사 dhamma(법)의 복수 처소격 '법들에 대해'","dhamma (법)"),
     ('jivhāyapi','jivhāya',"여성명사 jivhā(혀)의 단수 처소격 '혀에 대해'","jivhā (혀)"),
    ]:
        d[w] = S(l, 'pi', 'v23', f"{l}: {g} — 뒤의 {NIB}", f"{b} + api (~도)", keep=None if w=='jivhāyapi' else '')
    for pre, ko in [('cakkhu','눈'),('sota','귀'),('ghāna','코'),('jivhā','혀'),('kāya','몸'),('mano','마노')]:
        d[pre+'viññāṇepi'] = S(pre+'viññāṇe', 'pi', 'v23',
            f"{pre}viññāṇe: 복합어 {pre}viññāṇa({ko}의 의식)의 중성 단수 처소격 '{ko}의 의식에 대해' — 뒤의 {NIB}",
            f"{pre}viññāṇa ({ko}의 의식) + api (~도)")
        d[pre+'samphassepi'] = S(pre+'samphasse', 'pi', 'v23',
            f"{pre}samphasse: 복합어 {pre}samphassa({ko}의 접촉)의 남성 단수 처소격 '{ko}의 접촉에 대해' — 뒤의 {NIB}",
            f"{pre}samphassa ({ko}의 접촉) + api (~도)")
_six('sn35-28')


def rule_text(spec, word):
    r = spec['rule']
    if r is None:
        return None
    if isinstance(r, tuple):
        t = R[r[0]](*r[1:])
    else:
        t = R[r]
    return f"· 연성: {spec['left']} + {spec['right'] if spec['right']!='pi' else 'pi'} → {word.replace('’','').replace(chr(8221),'')} — {t}"


def build(spec, word, old_fn):
    right = spec['right']
    split = spec['split'] or f"{spec['left']} {right}"
    lines = [f"· 풀어 쓰면: {split}", "· 낱말 하나씩:", f"  - {spec['line']}"]
    if spec['extra']:
        lines += [f"  - {x}" for x in spec['extra']]
    else:
        lines.append("  - " + {'iti': ITI, 'pi': PI, 'ca': CA, 'eva': EVA}[right])
    rt = rule_text(spec, word)
    if rt:
        lines.append(rt)
    if spec['left'] == 'sato':
        lines.append(f"· 연성: sato + eva → satova — 모음 o 뒤에서 eva의 첫 모음 e가 떨어져요 ({K} 13 'Vā paro asarūpā' — 다른 모음 뒤의 모음은 탈락하기도 한다, 예문 cattāro’me = cattāro + ime)")
    if spec['left'] == 'evaṃ' and right == 'eva':
        lines.append(f"· 연성: evaṃ + eva → evameva — " + R['m34e'])
    if spec['left'] == 'yāva':
        lines.append(f"· 연성: yāva + eva → yāvadeva — 두 모음 사이에 d가 덧들어요 ({K} 35 'Ya va ma da na ta ra lā cāgamā' — 모음 앞에 y·v·m·d·n·t·r·l이 덧들기도 한다, 예문 sammadaññā = sammā + aññā)")
        lines.append("· 주석서 풀이: 'Yāvadevāti payojanaparicchedavavatthāpanametaṃ' — yāvadeva는 목적의 한계를 정해 두는 말이라고 풀어요: 그 마음챙김은 다른 것을 위해서가 아니라 오직 앎을 위해, 오직 마음챙김을 위해 확립된다 (디가 니까야 주석서 2권 356쪽)")
    if spec['left'] == 'ye':
        lines.append(f"· 연성: vā → va — 자음 앞에서 모음이 짧아졌어요 ({K} 26 'Rassaṃ' — 모음은 자음 앞에서 때때로 짧아진다, 예문 bhovādi). 6차 결집본은 ye va를 붙여 yeva로 적어요")
    head = "\n".join(lines)
    keep = spec['keep']
    tail = ''
    if keep is None:          # 📌 덩이부터 남김
        i = old_fn.find('📌')
        tail = old_fn[i:] if i >= 0 else ''
    elif keep:
        i = old_fn.find(keep)
        tail = old_fn[i:] if i >= 0 else ''
        if i < 0:
            raise SystemExit(f'keep 못 찾음: {word} {keep}')
    return head + ("\n\n" + tail if tail else "")


def load_done(root, lid, word):
    for line in open(f'{root}/src/features/lessons/lesson-data-{lid}.ts'):
        s = line.strip().rstrip(',')
        if s.startswith('{"type": "teach"') and f'"word": "{word}"' in s and '풀어 쓰면' in s:
            return json.loads(s)
    raise SystemExit(f'완성본 없음: {lid} {word}')


def main(root, lids):
    total = 0
    for lid in lids:
        path = f'{root}/src/features/lessons/lesson-data-{lid}.ts'
        L = open(path).read().split('\n')
        n = 0
        for i, line in enumerate(L):
            s = line.strip()
            if not s.startswith('{"type": "teach"'):
                continue
            tail = ',' if s.endswith(',') else ''
            c = json.loads(s.rstrip(','))
            w = c.get('word')
            if w not in SPECS.get(lid, {}) or c.get('label', '').startswith('이루는'):
                continue
            if '풀어 쓰면' in (c.get('formNote') or ''):
                continue
            assert json.dumps(c, ensure_ascii=False) == s.rstrip(','), (lid, w)
            sp = SPECS[lid][w]
            if isinstance(sp, str):           # 다른 과 완성본을 그대로 옮김
                src, _, sw = sp.partition(':')
                d = load_done(root, src, sw or w)
                for k in ('formNote', 'baseForm', 'grammar'):
                    c[k] = d[k]
            else:
                c['formNote'] = build(sp, w, c.get('formNote') or '')
                c['baseForm'] = sp['base']
                if sp['grammar']:
                    c['grammar'] = sp['grammar']
            L[i] = line[:len(line) - len(line.lstrip())] + json.dumps(c, ensure_ascii=False) + tail
            n += 1
        open(path, 'w').write('\n'.join(L))
        missing = [w for w in SPECS.get(lid, {}) if not any(f'"word": "{w}"' in x for x in L)]
        print(lid, n, '장', ('없는 낱말 ' + str(missing)) if missing else '')
        total += n
    print('합계', total)


# ───────── 대념처경 (mn10) ─────────
_KNOW = "iti: 인용 불변화사 '~라고' — 비구가 분명히 아는(pajānāti) 내용을 맺어요"
_SIKKH = "iti: 인용 불변화사 '~라고' — 비구가 '~하리라'라고 공부하는(sikkhati) 내용을 맺어요"
M10 = {
 'bhikkhavoti': 'sn45-8', 'etadavoca': 'sn45-8', 'idamavoca': 'sn22-59:Idamavoca',
 'ayameva': 'sn56-11:Ayameva', 'tassāyeva': 'sn56-11', 'jātipi': 'sn56-11', 'jarāpi': 'sn56-11',
 'maraṇampi': 'sn56-11', 'tampi': 'sn56-11', 'vivicceva': 'sn45-8', 'pubbeva': 'sn45-8',
 'sukhañca': 'sn45-8', 'sukhavihārīti': 'sn45-8',
 'bhaddanteti': S('bhaddante', 'iti', ('o13', 'e'),
   "bhaddante: 인사말 bhaddaṃ te('그대에게 길상이')가 붙은 꼴 '존자시여!' — 비구들이 세존의 부르심(bhikkhavo)에 대답하는 말이에요. 짜임은 앞의 bhaddante 카드에 있어요",
   "bhadda (좋은, 길상한) + tvaṃ (그대) + iti (~라고)", keep=''),
 'kathañca': S('kathaṃ', 'ca', 'n31c',
   "kathaṃ: 의문부사 '어떻게' (꼴이 바뀌지 않아요) — 뒤의 pana(그러면)와 함께 'kathañca pana … viharati?'(그러면 어떻게 … 머무는가?)로 설명을 열어요",
   "kathaṃ (어떻게) + ca (그리고)", grammar='kathaṃ(의문부사) + ca(접속 불변화사)', keep=''),
 'satova': S('sato', 'eva', None,
   "sato: 과거분사 sata(마음챙긴, √sar)의 남성 단수 주격 '마음챙긴' — 들이쉬고 내쉬는 비구 자신을 가리켜요. 관례상 능동으로 읽어요",
   "sata (마음챙긴) + eva (바로, 오직)", keep='',
   extra=["eva: 강조 불변화사 '오직, 바로' — '오직 마음챙긴 채로'"]),
 'assasāmīti': S('assasāmi', 'iti', 'i15',
   "assasāmi: 동사 assasati(들이쉬다)의 현재 1인칭 단수 '나는 들이쉰다' — 비구가 스스로 아는 내용이에요",
   "assasati (들이쉬다) + iti (~라고)", keep='', extra=[_KNOW]),
 'passasāmīti': S('passasāmi', 'iti', 'i15',
   "passasāmi: 동사 passasati(내쉬다)의 현재 1인칭 단수 '나는 내쉰다' — 비구가 스스로 아는 내용이에요",
   "passasati (내쉬다) + iti (~라고)", keep='', extra=[_KNOW]),
 'assasissāmīti': S('assasissāmi', 'iti', 'i15',
   "assasissāmi: 동사 assasati(들이쉬다)의 미래 1인칭 단수 '나는 들이쉬리라' — 비구가 다짐하며 공부하는 내용이에요",
   "assasati (들이쉬다) + iti (~라고)", keep='', extra=[_SIKKH]),
 'passasissāmīti': S('passasissāmi', 'iti', 'i15',
   "passasissāmi: 동사 passasati(내쉬다)의 미래 1인칭 단수 '나는 내쉬리라' — 비구가 다짐하며 공부하는 내용이에요",
   "passasati (내쉬다) + iti (~라고)", keep='', extra=[_SIKKH]),
 'seyyathāpi': S('seyyathā', 'pi', 'v23',
   "seyyathā: 불변화사 '이를테면, 마치 ~처럼' (se + yathā, 꼴이 바뀌지 않아요) — 비유를 여는 말이에요",
   "seyyathā (마치 ~처럼) + api (~도)", grammar='seyyathā(불변화사) + pi(불변화사 "~도")', keep='',
   extra=["pi: 불변화사 '~도' — seyyathā와 한 덩어리로 '마치 ~와 같이'라는 비유 정형구가 돼요"]),
 'añchāmīti': S('añchāmi', 'iti', 'i15',
   "añchāmi: 동사 añchati(돌리다, 당기다)의 현재 1인칭 단수 '나는 돌린다' — 선반공이 스스로 아는 내용이에요",
   "añchati (돌리다, 당기다) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 선반공이 분명히 아는(pajānāti) 내용을 맺어요"]),
 'evameva': S('evaṃ', 'eva', None,
   "evaṃ: 부사 '이와 같이' (꼴이 바뀌지 않아요) — 앞의 seyyathāpi(마치 ~처럼)로 든 비유를 받아 '바로 이와 같이'로 가르침에 적용해요",
   "evaṃ (이와 같이) + eva (바로)", grammar='evaṃ(부사) + eva(강조 불변화사)', keep=''),
 'kāyoti': S('kāyo', 'iti', ('o13', 'o'),
   "kāyo: 남성명사 kāya(몸)의 단수 주격 — 인용 속 'atthi kāyo'(몸이 있다)에서 동사 atthi의 주어예요",
   "kāya (몸) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 마음챙김이 확립된 내용('몸이 있다')을 맺어요"]),
 'yāvadeva': S('yāva', 'eva', None,
   "yāva: 불변화사 '~만큼, ~까지' (꼴이 바뀌지 않아요) — 뒤의 ñāṇamattāya paṭissatimattāya(오직 앎을 위해, 오직 마음챙김을 위해)와 이어져 그 범위를 정해요",
   "yāva (~만큼, ~까지) + eva (바로, 오직)", grammar='yāva(불변화사) + d(덧든 소리) + eva(강조 불변화사)', keep='',
   extra=["eva: 강조 불변화사 '오직'"]),
 'evampi': S('evaṃ', 'pi', 'm31p',
   "evaṃ: 부사 '이와 같이' (꼴이 바뀌지 않아요) — 한 대목을 마치며 '이와 같이도 비구는 … 머문다'로 맺어요",
   "evaṃ (이와 같이) + api (~도)", grammar='evaṃ(부사) + pi(불변화사 "~도")', keep='',
   extra=["pi: 불변화사 '~도' — 앞에서 든 방법들에 이 방법을 더해요"]),
 'gacchāmīti': S('gacchāmi', 'iti', 'i15',
   "gacchāmi: 동사 gacchati(가다)의 현재 1인칭 단수 '나는 간다' — 비구가 스스로 아는 내용이에요",
   "gacchati (가다) + iti (~라고)", keep='', extra=[_KNOW]),
 'ṭhitomhīti': S('ṭhitomhi', 'iti', 'i15',
   "ṭhitomhi: ṭhito amhi(나는 서 있다)가 붙은 꼴 — ṭhito는 과거분사 ṭhita(선)의 남성 단수 주격, amhi는 atthi(있다, ~이다)의 현재 1인칭 단수예요",
   "ṭhita (선) + atthi (있다, ~이다) + iti (~라고)", keep='', extra=[_KNOW]),
 'nisinnomhīti': S('nisinnomhi', 'iti', 'i15',
   "nisinnomhi: nisinno amhi(나는 앉아 있다)가 붙은 꼴 — nisinno는 과거분사 nisinna(앉은)의 남성 단수 주격, amhi는 atthi(있다, ~이다)의 현재 1인칭 단수예요",
   "nisinna (앉은) + atthi (있다, ~이다) + iti (~라고)", keep='', extra=[_KNOW]),
 'sayānomhīti': S('sayānomhi', 'iti', 'i15',
   "sayānomhi: sayāno amhi(나는 누워 있다)가 붙은 꼴 — sayāno는 현재분사 sayāna(누워 있는, -māna형)의 남성 단수 주격, amhi는 atthi(있다, ~이다)의 현재 1인칭 단수예요",
   "sayāna (누워 있는) + atthi (있다, ~이다) + iti (~라고)", keep='', extra=[_KNOW]),
 'imameva': S('imaṃ', 'eva', 'm34e',
   "imaṃ: 지시대명사 ima(이것)의 남성 단수 목적격 '이' — 뒤의 kāyaṃ(몸을)을 꾸며요",
   "ima (이것) + eva (바로)", keep=None, extra=["eva: 강조 불변화사 '바로' — '바로 이 몸을'"]),
 'taṇḍulāti': S('taṇḍulā', 'iti', ('o13', 'ā'),
   "taṇḍulā: 남성명사 taṇḍula(쌀)의 복수 주격 — 'ime taṇḍulā'(이것들은 쌀이다)의 서술어예요",
   "taṇḍula (쌀) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 눈 있는 사람이 살펴보며 하는 말을 맺어요"]),
 'muttanti': S('muttaṃ', 'iti', 'nti',
   "muttaṃ: 중성명사 mutta(오줌)의 단수 주격 — 서른두 가지 몸의 부분을 늘어놓은 끝이에요. 앞의 낱말들과 같이 atthi(있다)의 주어예요",
   "mutta (오줌) + iti (~라고)", keep='📌',
   extra=["iti: 인용 불변화사 '~라고' — 'atthi imasmiṃ kāye kesā …'(이 몸에 머리털이 … 있다)로 늘어놓은 말 전체를 맺어요"]),
 'vāyodhātūti': S('vāyodhātu', 'iti', ('a16', 'u', 'ū'),
   "vāyodhātu: 여성명사 vāyodhātu(바람의 요소, -u 어간)의 단수 주격 — 인용 속 'atthi imasmiṃ kāye …'(이 몸에 …이 있다)에서 atthi의 주어예요",
   "vāyodhātu (바람의 요소) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 네 요소를 늘어놓은 말을 맺어요"]),
 'ayampi': S('ayaṃ', 'pi', 'm31p',
   "ayaṃ: 지시대명사 ima(이것)의 남성 단수 주격 '이' — 뒤의 kāyo(몸이)를 꾸며요",
   "ima (이것) + api (~도)", grammar='지시대명사 (ayaṃ, 남성 단수 주격) + pi(불변화사 "~도")', keep='',
   extra=["pi: 불변화사 '~도' — '이 몸도 (저 시체처럼)'"]),
 'evaṃanatītoti': S('evaṃanatīto', 'iti', ('o13', 'o'),
   "evaṃanatīto: 형용사 evaṃanatīta(이러함을 벗어나지 못한)의 남성 단수 주격 — 주어 ayaṃ kāyo(이 몸은)의 서술어예요",
   "evaṃanatīta (이러함을 벗어나지 못한) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 비구가 자기 몸에 견주어 보는(upasaṃharati) 생각을 맺어요"]),
 'vedayāmīti': S('vedayāmi', 'iti', 'i15',
   "vedayāmi: 동사 vedayati(느끼다)의 현재 1인칭 단수 '나는 느낀다' — 앞의 vedanaṃ(느낌을)이 그 목적어예요",
   "vedayati (느끼다) + iti (~라고)", keep='', extra=[_KNOW]),
 'vedanāti': S('vedanā', 'iti', ('o13', 'ā'),
   "vedanā: 여성명사 vedanā(느낌)의 단수 주격 — 인용 속 'atthi vedanā'(느낌이 있다)에서 동사 atthi의 주어예요",
   "vedanā (느낌) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 마음챙김이 확립된 내용('느낌이 있다')을 맺어요"]),
 'citta’nti': S('cittaṃ', 'iti', 'nti',
   "cittaṃ: 중성명사 citta(마음)의 단수 주격 — 인용 속 문장('sarāgaṃ cittaṃ' 탐욕 있는 마음이다, 'atthi cittaṃ' 마음이 있다)의 서술어나 주어예요",
   "citta (마음) + iti (~라고)", keep='📌',
   extra=["iti: 인용 불변화사 '~라고' — 비구가 분명히 아는 내용(또는 마음챙김이 확립된 내용)을 맺어요"]),
 'kāmacchandoti': S('kāmacchando', 'iti', ('o13', 'o'),
   "kāmacchando: 남성명사 kāmacchanda(감각적 욕망)의 단수 주격 — 인용 속 'atthi me ajjhattaṃ kāmacchando'(내 안에 감각적 욕망이 있다, 또는 natthi 없다)에서 주어예요",
   "kāmacchanda (감각적 욕망) + iti (~라고)", keep='', extra=[_KNOW]),
 'tañca': S('taṃ', 'ca', 'n31c',
   "taṃ: 지시대명사 ta(그것)의 중성 단수 목적격 '그것을' — 앞에서 말한 것(yathā … hoti '~하는 그것', 또는 yaṃ … saṃyojanaṃ '생기는 족쇄')을 다시 받아 동사 pajānāti(분명히 안다)의 목적어예요",
   "ta (그것) + ca (그리고)", grammar='지시대명사 (taṃ, 중성 단수 목적격) + ca(접속 불변화사)', keep=None),
 'byāpādoti': S('byāpādo', 'iti', ('o13', 'o'),
   "byāpādo: 남성명사 byāpāda(악의)의 단수 주격 — 인용 속 'atthi me ajjhattaṃ byāpādo'(내 안에 악의가 있다, 또는 natthi 없다)에서 주어예요",
   "byāpāda (악의) + iti (~라고)", keep='', extra=[_KNOW]),
 'thinamiddhanti': S('thinamiddhaṃ', 'iti', 'nti',
   "thinamiddhaṃ: 병렬 복합어 thinamiddha(해태와 혼침)의 중성 단수 주격 — 인용 속 'atthi me ajjhattaṃ thinamiddhaṃ'(내 안에 해태와 혼침이 있다)에서 주어예요",
   "thina (해태) + middha (혼침) + iti (~라고)", keep='· 두 가지', extra=[_KNOW]),
 'uddhaccakukkuccanti': S('uddhaccakukkuccaṃ', 'iti', 'nti',
   "uddhaccakukkuccaṃ: 병렬 복합어 uddhaccakukkucca(들뜸과 후회)의 중성 단수 주격 — 인용 속 'atthi me ajjhattaṃ uddhaccakukkuccaṃ'(내 안에 들뜸과 후회가 있다)에서 주어예요",
   "uddhacca (들뜸) + kukkucca (후회) + iti (~라고)", keep='· 두 가지', extra=[_KNOW]),
 'vicikicchāti': S('vicikicchā', 'iti', ('o13', 'ā'),
   "vicikicchā: 여성명사 vicikicchā(의심)의 단수 주격 — 인용 속 'atthi me ajjhattaṃ vicikicchā'(내 안에 의심이 있다, 또는 natthi 없다)에서 주어예요",
   "vicikicchā (의심) + iti (~라고)", keep='', extra=[_KNOW]),
 'dhammāti': S('dhammā', 'iti', ('o13', 'ā'),
   "dhammā: 남성명사 dhamma(법)의 복수 주격 — 인용 속 'atthi dhammā'(법들이 있다)에서 동사 atthi의 주어예요",
   "dhamma (법) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 마음챙김이 확립된 내용('법들이 있다')을 맺어요"]),
 'atthaṅgamoti': S('atthaṅgamo', 'iti', ('o13', 'o'),
   "atthaṅgamo: 남성명사 atthaṅgama(사라짐)의 단수 주격 — 인용 속 'iti viññāṇassa atthaṅgamo'(이와 같이 의식의 사라짐이 있다)에서 주어예요",
   "atthaṅgama (사라짐) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 다섯 무더기의 일어남과 사라짐을 늘어놓은 말 전체를 맺어요"]),
 'cakkhuñca': S('cakkhuṃ', 'ca', 'n31c',
   "cakkhuṃ: 중성명사 cakkhu(눈)의 단수 목적격 '눈을' — 동사 pajānāti(분명히 안다)의 목적어예요",
   "cakkhu (눈) + ca (그리고)", keep=''),
 'yañca': S('yaṃ', 'ca', 'n31c',
   "yaṃ: 관계대명사 ya의 중성 단수 주격 '~인 것' — 뒤의 saṃyojanaṃ(족쇄)을 가리키고, 동사 uppajjati(생긴다)의 주어예요: 그 둘을 의지해 생기는 족쇄",
   "ya (~인 것) + ca (그리고)", keep=''),
 'sotañca': S('sotaṃ', 'ca', 'n31c',
   "sotaṃ: 중성명사 sota(귀)의 단수 목적격 '귀를' — 동사 pajānāti(분명히 안다)의 목적어예요",
   "sota (귀) + ca (그리고)", keep=''),
 'ghānañca': S('ghānaṃ', 'ca', 'n31c',
   "ghānaṃ: 중성명사 ghāna(코)의 단수 목적격 '코를' — 동사 pajānāti(분명히 안다)의 목적어예요",
   "ghāna (코) + ca (그리고)", keep=''),
 'jivhañca': S('jivhaṃ', 'ca', 'n31c',
   "jivhaṃ: 여성명사 jivhā(혀)의 단수 목적격 '혀를' — 동사 pajānāti(분명히 안다)의 목적어예요",
   "jivhā (혀) + ca (그리고)", keep=''),
 'kāyañca': S('kāyaṃ', 'ca', 'n31c',
   "kāyaṃ: 남성명사 kāya(몸)의 단수 목적격 '몸을' — 동사 pajānāti(분명히 안다)의 목적어예요. 여기서 몸은 감촉을 아는 기관이에요",
   "kāya (몸) + ca (그리고)", keep=''),
 'manañca': S('manaṃ', 'ca', 'n31c',
   "manaṃ: 남성명사 mana(마노, manas -as 어간)의 단수 목적격 '마노를' — 동사 pajānāti(분명히 안다)의 목적어예요",
   "mana (마노) + ca (그리고)", keep=''),
 'dukkha’nti': S('dukkhaṃ', 'iti', 'nti',
   "dukkhaṃ: 중성명사 dukkha(괴로움)의 단수 주격 — 인용 속 'idaṃ dukkhaṃ'(이것이 괴로움이다)의 서술어예요",
   "dukkha (괴로움) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 비구가 있는 그대로 분명히 아는 내용을 맺어요"]),
 'dukkhasamudayoti': S('dukkhasamudayo', 'iti', ('o13', 'o'),
   "dukkhasamudayo: 복합어 dukkhasamudaya(괴로움의 일어남)의 남성 단수 주격 — 인용 속 'ayaṃ dukkhasamudayo'(이것이 괴로움의 일어남이다)의 서술어예요",
   "dukkhasamudaya (괴로움의 일어남) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 비구가 있는 그대로 분명히 아는 내용을 맺어요"]),
 'dukkhanirodhoti': S('dukkhanirodho', 'iti', ('o13', 'o'),
   "dukkhanirodho: 복합어 dukkhanirodha(괴로움의 소멸)의 남성 단수 주격 — 인용 속 'ayaṃ dukkhanirodho'(이것이 괴로움의 소멸이다)의 서술어예요",
   "dukkhanirodha (괴로움의 소멸) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 비구가 있는 그대로 분명히 아는 내용을 맺어요"]),
 'paṭipadāti': S('paṭipadā', 'iti', ('o13', 'ā'),
   "paṭipadā: 여성명사 paṭipadā(길, 실천)의 단수 주격 — 인용 속 'ayaṃ dukkhanirodhagāminī paṭipadā'(이것이 괴로움의 소멸로 이끄는 길이다)의 서술어예요",
   "paṭipadā (길, 실천) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 비구가 있는 그대로 분명히 아는 내용을 맺어요"]),
 'katamañca': S('katamaṃ', 'ca', 'n31c',
   "katamaṃ: 의문대명사 katama(어느 것)의 중성 단수 주격 '무엇이' — 뒤에서 묻는 중성 낱말(dukkhaṃ·maraṇaṃ·domanassaṃ·ariyasaccaṃ 등)을 가리켜 '무엇이 ~인가?'로 정의를 열어요",
   "katama (어느 것) + ca (그리고)", grammar='의문대명사 (katamaṃ, 중성 단수 주격) + ca(접속 불변화사)', keep=''),
 'sokaparidevadukkhadomanassupāyāsāpi': S('sokaparidevadukkhadomanassupāyāsā', 'pi', 'v23',
   "sokaparidevadukkhadomanassupāyāsā: 병렬 복합어(슬픔·비탄·괴로움·근심·절망)의 남성 복수 주격 — 서술어 dukkhā(괴로움이다)의 주어라 dukkhā도 남성 복수 주격으로 맞췄어요. 안에서 domanassa + upāyāsa가 domanassupāyāsa로 이어졌어요 (a가 u 앞에서 빠짐, 『깟짜야나 문법』 12 'Sarā sare lopaṃ')",
   "soka (슬픔) + parideva (비탄) + dukkha (괴로움) + domanassa (근심) + upāyāsa (절망) + api (~도)",
   grammar='병렬 복합어, 남성 복수 주격 + pi(불변화사 "~도")', keep=''),
 'āgaccheyyāti': S('āgaccheyya', 'iti', ('a16', 'a', 'ā'),
   "āgaccheyya: 동사 āgacchati(오다)의 원망형 3인칭 단수 '오기를' — 앞의 vata(아, 정말)와 함께 바람을 나타내고, 주어는 jāti(태어남) 같은 앞의 단수 명사예요",
   "āgacchati (오다) + iti (~라고)", keep='📌',
   extra=["iti: 인용 불변화사 '~라고' — 중생들에게 일어나는 바람(icchā)을 맺어요"]),
 'idampi': S('idaṃ', 'pi', 'm31p',
   "idaṃ: 지시대명사 ima(이것)의 중성 단수 주격 '이것이' — 앞에서 말한 바람을 가리키고, 뒤의 yampicchaṃ na labhati(원하는 것을 얻지 못하는 것)와 같은 것을 말해요",
   "ima (이것) + api (~도)", grammar='지시대명사 (idaṃ, 중성 단수 주격) + pi(불변화사 "~도")', keep=''),
 'āgaccheyyunti': S('āgaccheyyuṃ', 'iti', 'nti',
   "āgaccheyyuṃ: 동사 āgacchati(오다)의 원망형 3인칭 복수 '오기를' — 앞의 vata(아, 정말)와 함께 바람을 나타내요. 주어가 복수라 복수 꼴이에요",
   "āgacchati (오다) + iti (~라고)", keep='📌',
   extra=["iti: 인용 불변화사 '~라고' — 중생들에게 일어나는 바람(icchā)을 맺어요"]),
 'kiñca': S('kiṃ', 'ca', 'n31c',
   "kiṃ: 의문대명사 ka(무엇)의 중성 단수 주격 '무엇이' — 'Kiñca loke piyarūpaṃ sātarūpaṃ?'(세상에서 무엇이 사랑스럽고 즐거운 것인가?)의 주어를 물어요",
   "ka (무엇) + ca (그리고)", grammar='의문대명사 (kiṃ, 중성 단수 주격) + ca(접속 불변화사)', keep=''),
 'anāgāmitāti': S('anāgāmitā', 'iti', ('o13', 'ā'),
   "anāgāmitā: 여성명사 anāgāmitā(불환자의 상태)의 단수 주격 — 앞의 dvinnaṃ phalānaṃ aññataraṃ phalaṃ(두 결과 가운데 하나)이 무엇인지 말해요",
   "anāgāmitā (불환자의 상태) + iti (~라고)", keep='',
   extra=["iti: 한 대목을 맺는 불변화사 — 기대할 수 있는 결과를 말한 대목을 맺어요"]),
 'satipaṭṭhānāti': S('satipaṭṭhānā', 'iti', ('o13', 'ā'),
   "satipaṭṭhānā: 남성명사 satipaṭṭhāna(마음챙김의 확립)의 복수 주격 — 'yadidaṃ cattāro satipaṭṭhānā'(곧 네 가지 마음챙김의 확립)에서 앞의 maggo(길)가 무엇인지 말해요",
   "satipaṭṭhāna (마음챙김의 확립) + iti (~라고)", keep='',
   extra=["iti: 인용 불변화사 '~라고' — 경 첫머리에서 한 말('ekāyano ayaṃ … maggo …')을 다시 인용해 맺어요"]),
 'vutta”nti': S('vuttaṃ', 'iti', 'nti',
   "vuttaṃ: 과거분사 vutta(말해진, √vac)의 중성 단수 주격 — 'idametaṃ paṭicca vuttaṃ'(이것을 두고 그것이 말해졌다)에서 주어 etaṃ의 서술어예요",
   "vutta (말해진) + iti (~라고)", keep='📌',
   extra=["iti: 인용 불변화사 '~라고' — 세존의 말씀 전체(따옴표 안)를 맺어요"]),
 'abhinandunti': S('abhinanduṃ', 'iti', 'nti',
   "abhinanduṃ: 동사 abhinandati(기뻐하다, abhi + √nand)의 과거형 3인칭 복수 '기뻐하였다' — 주어는 te bhikkhū(그 비구들이), 목적어는 bhāsitaṃ(말씀을)이에요",
   "abhinandati (기뻐하다) + iti (~라고)", keep='',
   extra=["iti: 이야기를 맺는 불변화사 — 경 전체를 맺어요"]),
}
for _p, _ko in [('sati','마음챙김'),('dhammavicaya','법 간택'),('vīriya','정진'),('pīti','희열'),('passaddhi','고요함'),('samādhi','삼매'),('upekkhā','평온')]:
    M10[_p+'sambojjhaṅgoti'] = S(_p+'sambojjhaṅgo', 'iti', ('o13', 'o'),
        f"{_p}sambojjhaṅgo: 복합어 {_p}sambojjhaṅga({_ko}의 깨달음 요소)의 남성 단수 주격 — 인용 속 'atthi me ajjhattaṃ …'(내 안에 …이 있다) 또는 'natthi …'(없다)에서 주어예요",
        f"{_p} ({_ko}) + sambojjhaṅga (깨달음의 요소) + iti (~라고)", keep='', extra=[_KNOW])
SPECS['mn10'] = M10

R['m34e'] = f"끝소리 ṃ이 모음 e 앞에서 m으로 바뀌어요 ({K} 34 'Madā sare' — ṃ은 모음 앞에서 m·d로 바뀌기도 한다, 예문 Tamahaṃ brūmi brāhmaṇaṃ)"


SPECS['sn56-11'] = {'abhinandunti': S('abhinanduṃ', 'iti', 'nti',
   "abhinanduṃ: 동사 abhinandati(기뻐하다, abhi + √nand)의 과거형 3인칭 복수 '기뻐하였다' — 주어는 pañcavaggiyā bhikkhū(다섯 비구가), 목적어는 bhāsitaṃ(말씀을)이에요",
   "abhinandati (기뻐하다) + iti (~라고)", keep='',
   extra=["iti: 이야기를 맺는 불변화사 — 세존의 말씀과 비구들이 기뻐한 대목을 맺어요"])}

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2:])
