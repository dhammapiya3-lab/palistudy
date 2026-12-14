// 9과: 절대분사 (Absolutive) — ~하고서, ~한 뒤에
// -(i)tvā / -ya 형태, 불규칙 동사 절대분사
import type { StepWithoutId } from './types'

export const LESSON_09: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '9과: 절대분사 (Absolutive)', subtitle: 'Tvā-paccaya / Ya-paccaya', description: '절대분사: ~하고서, ~한 뒤에\n-(i)tvā 규칙과 -ya 형태\n불규칙 동사 절대분사\n\n"먼저 하고 → 다음 동작"\n경전에서 매우 자주 등장!', icon: '🔗' },

  // === 경전 구절 ===
  { type: 'verse', pali: 'Atha kho āyasmā mahāmoggallāno Bhagavantaṃ vanditvā padakkhiṇaṃ katvā pakkāmi.', pronKo: '아타 코- 아-야스마- 마하-목갈라-노- 바가완땅 완디뜨와- 빠닥키낭 까뜨와- 빡까-미', translation: '그때 존자 마하목갈라나는 세존께 예배하고서(vanditvā), 오른쪽으로 도는 예를 행하고서(katvā) 떠나갔다.', highlight: ['vanditvā', 'katvā', 'pakkāmi'], note: 'vanditvā = vandati(예배하다)의 절대분사\nkatvā = karoti(하다)의 불규칙 절대분사\npadakkhiṇaṃ katvā = 오른쪽으로 도는 예를 행하다\npakkāmi = pakkamati(떠나다)의 과거형\n※ 두 개의 절대분사가 연속으로 사용됨\n※ 교재 작문 예문. 니까야의 정형구는 "uṭṭhāyāsanā bhagavantaṃ abhivādetvā padakkhiṇaṃ katvā pakkāmi" (abhivādetvā = abhivādeti(예배하다)의 절대분사)' },

  // === -itvā 규칙 ===
  { type: 'teach-grammar', icon: '⏭️', title: '절대분사 -(i)tvā 규칙', example: '-ati → -itvā: pacati → pacitvā (요리하고서)\n-āti(-nā 동사): kiṇāti → kiṇitvā (사고서)\n※ karoti → katvā (하고서; karitvā는 드문 형태)', exampleKo: '어간 + itvā = ~하고서', explanation: '절대분사는 "~하고서, ~한 뒤에"를 뜻합니다.\n주절 동사보다 먼저 일어난 동작을 표현합니다.\n\n기본 규칙:\n• -ati 어미 동사 → 어간 + itvā\n• pacati(요리하다) → pacitvā\n• vasati(살다) → vasitvā\n• rakkhati(지키다) → rakkhitvā\n\n어간이 짧은 동사는 주로 -tvā:\n• gantvā(가고서), hantvā(죽이고서)\n  (hanitvā, gamitvā도 문헌에 나옴)', detail: '절대분사(-tvā/-ya)의 여러 쓰임을 빠알리 문법서와 경전·주석서에서 확인한 근거입니다.\n\n■ 문법서가 정한 쓰임\n• 『깟짜야나 문법』 564 "Pubbakāle’kakattukānaṃ tuna tvāna tvā vā": 행위자가 같은 두 동작 가운데 먼저 일어난 동작에 -tuna·-tvāna·-tvā를 붙인다. 예 kātuna kammaṃ gacchati 일을 하고 간다 · akātuna puññaṃ kilissati 공덕을 짓지 않고서 괴로워한다 · sutvā jānissāma 듣고서 알겠다 (M 266쪽)\n• 『목갈라나 문법』 5.63 "Pubbekakatthukānaṃ"도 같은 규칙입니다. 행위자가 다르면 절대분사 대신 절대 처소격을 쓴다고 예를 듭니다: bhuttasmiṃ devadatte yaññadatto vajati 데와닷따가 먹고 난 뒤 얀냐닷따가 간다. 같은 풀이에서 bhutvā bhutvā gacchati(먹고 또 먹고 간다)처럼 두 번 써서 되풀이를 나타낸다고 밝힙니다 (M 190쪽).\n• 『목갈라나 문법』 5.62: alaṃ·khalu(그만!)와 함께 쓰면 금지의 뜻이다. 예 alaṃ sutvā 들을 것 없다 (M 189쪽)\n\n① 앞선 동작 — ~하고서, ~한 뒤에 (기본)\n• kesamassuṃ ohāretvā kāsāyāni vatthāni acchādetvā agārasmā anagāriyaṃ pabbajeyyaṃ (DN 2 등)\n  머리와 수염을 깎고, 가사를 입고, 집에서 집 없는 곳으로 출가하리라\n\n② 원인 — ~해서, ~하기 때문에\n• 깟짜야나 564의 예: dhammaṃ sutvāna’ssa etadahosi 법을 듣고서 그에게 이런 생각이 들었다\n• 『율장 복주석서(사랏타디빠니)』는 수딘나가 법문을 듣고 출가할 마음을 낸 대목의 sutvā를 ‘원인의 뜻(hetuattho)’으로 보고, ‘들었기 때문에(savanakāraṇā) 이런 생각이 들었다’로 풉니다 (2권 2쪽).\n• 『뿍갈라빤낫띠 아누띠까』: disvā(보고서)의 -tvā는 원인의 뜻이다. 예 sīhaṃ disvā bhayaṃ hoti 사자를 보아서 두려움이 생긴다 (M 47쪽)\n• 『위숫디막가 대복주석서』도 문법학자들이 인정하는 쓰임으로 sīhaṃ disvā bhayaṃ hoti · ghataṃ pivitvā balaṃ jāyate(버터기름을 마셔서 힘이 생긴다)를 듭니다 (2권 232쪽). 이때는 앞뒤 동작의 주어가 달라도 됩니다.\n\n③ 동시 동작 — ~하면서, ~한 채로\n• 『빳타나 아누띠까』는 ‘-tvā는 앞선 동작에만 쓰고 동시 동작에는 쓰지 않는 것 아니냐’는 물음에 ‘반드시 그렇지는 않다. 동시 동작에도 쓴다고 보는 이들이 있다(nāyamekanto samānakālakiriyāyampi kehici icchitattā)’고 답하고 예를 듭니다 (M 269~270쪽).\n  Nihantvā timiraṃ loke, udito sataraṃsami … 세상의 어둠을 없애며 떠오른 해는 … — 어둠을 없애는 것과 떠오르는 것이 같은 때\n• 『위숫디막가 대복주석서』: cakkhuñca paṭicca(눈을 조건으로)의 paṭicca는 동시 동작의 뜻(samānakālakiriyāvasena)으로 읽어야 한다 (1권 13쪽).\n  Cakkhuñca paṭicca rūpe ca uppajjati cakkhuviññāṇaṃ (MN 148 등) 눈과 형색을 조건으로 눈의 알음알이가 생긴다 — 조건과 알음알이가 함께 있음\n• 자세: nisīdati pallaṅkaṃ ābhujitvā (DN 22 대념처경) 가부좌를 틀고 앉는다\n  『디가 니까야 복주석서』는 pallaṅkaṃ ābhujitvā가 ‘앉음이 굳건함(nisajjāya daḷhabhāvo)’을 보여 준다고 풉니다 (1권 257쪽). 가부좌는 앉아 있는 동안 내내 이어지는 모양이라 ‘~한 채로’로 옮깁니다.\n• 『담마상가니 물라띠까』: 원인이 되는 동작은 같은 때여도 앞선 것처럼 말하는 것이 알맞다(samānakālattepi kāraṇakiriyā pubbakālā viya vattuṃ yuttā). 예 cetayitvā kammaṃ karoti 의도하고서 업을 짓는다 (M 76쪽)\n• 그래서 경전의 -tvā는 먼저 ‘~하고서’로 읽고, 앞뒤 동작이 함께 일어나는 문맥이면 ‘~하면서, ~한 채로’로 옮깁니다.\n\n④ 되풀이 — 같은 절대분사를 두 번\n• Bhutvā bhutvā nipajjanti, parāgāresu mucchitā (SN 2 잔뚜 경 등)\n  남의 집에서 (음식에) 빠져 먹고 또 먹고는 드러눕는다\n\n⑤ 전치사처럼 굳은 꼴\n• paṭicca(~을 조건으로), ādāya(~을 가지고), ārabbha(~에 관하여)는 절대분사 꼴이지만 전치사처럼 쓰입니다. 위 MN 148의 paṭicca가 그 예입니다.' },

  // === -etvā 규칙 ===
  { type: 'teach-grammar', icon: '⏭️', title: '-eti 동사 → -etvā', example: '-eti → -etvā: deseti → desetvā (가르치고서)\ncinteti → cintetvā (생각하고서)\npūjeti → pūjetvā (공경하고서)', exampleKo: '-e 어간은 -etvā', explanation: '-eti로 끝나는 동사(Duroiselle·Buddhadatta의 7류 체계에서 제7류,\nKaccāyana의 8류 체계에서는 제8류 curādi)는\n어간의 -e를 유지하고 -tvā를 붙입니다.\n\n• deseti(가르치다) → desetvā\n• cinteti(생각하다) → cintetvā\n• katheti(말하다) → kathetvā\n• pūjeti(공경하다) → pūjetvā' },

  // === -ya 형태 ===
  { type: 'teach-grammar', icon: '⏭️', title: '접두사 동사 → -ya 형태', example: 'āgacchati → āgamma (와서)\nādadāti → ādāya (가지고)\nāruhati → āruyha (오르고서)\noruhati → oruyha (내려와서)', exampleKo: '접두사 + 어근 + ya', explanation: '접두사(ā-, upa-, vi- 등)가 있는 동사는\n-ya 형태의 절대분사를 취하는 경우가 많습니다.\n\n• āgamma (← ā + gam + ya) = 와서\n• ādāya (← ā + dā + ya) = 가지고\n• āruyha (← ā + ruh + ya) = 오르고서\n• oruyha (← o + ruh + ya) = 내려와서\n• paṭicca (← paṭi + i + ya) = 의지하여\n• samādāya (← sam + ā + dā + ya) = 받아들여' },

  // === 불규칙 절대분사 ===
  { type: 'teach-grammar', icon: '⚠️', title: '주의할 불규칙 절대분사', example: 'bhuñjati → bhuñjitvā / bhutvā (먹고서)\nāgacchati → āgantvā / āgamma (와서)\nhanati → hanitvā / hantvā (죽이고서)\ndadāti → daditvā / datvā (주고서)\npassati → passitvā / disvā (보고서)\nuṭṭhahati → uṭṭhahitvā / uṭṭhāya (일어나서)', exampleKo: '두 형태 모두 사용 가능', explanation: '많은 동사가 규칙형과 불규칙형 두 가지를 가집니다.\n경전에서는 짧은 형태가 더 자주 쓰입니다.\n\n특히 자주 나오는 것:\n• disvā (보고서) — passati의 절대분사\n• sutvā (듣고서) — suṇāti의 절대분사\n• ñatvā (알고서) — jānāti의 절대분사\n• gantvā (가고서) — gacchati의 절대분사\n• āgamma (와서) — āgacchati의 절대분사' },

  // === 핵심 단어 ===
  { type: 'teach', word: 'pacitvā', pronKo: '빠찌뜨와-', meaning: '요리하고서', icon: '🍳', grammar: '절대분사', baseForm: 'pacati → pacitvā', formNote: '규칙: -ati → -itvā' },
  { type: 'teach', word: 'khāditvā', pronKo: '카-디뜨와-', meaning: '먹고서, 씹고서', icon: '🦷', grammar: '절대분사', baseForm: 'khādati → khāditvā', formNote: '규칙: -ati → -itvā' },
  { type: 'teach', word: 'gantvā', pronKo: '간뜨와-', meaning: '가고서', icon: '🚶', grammar: '절대분사', baseForm: 'gacchati → gantvā', formNote: '불규칙: gam + tvā\n어간 gam- 사용' },
  { type: 'teach', word: 'disvā', pronKo: '디스와-', meaning: '보고서', icon: '👁️', grammar: '절대분사', baseForm: 'passati → disvā', formNote: '불규칙: √dis + tvā → disvā\npassitvā도 가능하나 disvā가 일반적' },
  { type: 'teach', word: 'sutvā', pronKo: '수뜨와-', meaning: '듣고서', icon: '👂', grammar: '절대분사', baseForm: 'suṇāti → sutvā', formNote: '불규칙: su + tvā\nsuṇitvā도 가능' },
  { type: 'teach', word: 'āgamma', pronKo: '아-감마', meaning: '와서, 도착하고서', icon: '🏃', grammar: '절대분사(-ya형)', baseForm: 'āgacchati → āgamma', formNote: 'ā + gam + ya → āgamma\nāgantvā도 가능' },
  { type: 'teach', word: 'ādāya', pronKo: '아-다-야', meaning: '가지고서, 취하여', icon: '🤲', grammar: '절대분사(-ya형)', baseForm: 'ādadāti → ādāya', formNote: 'ā + dā + ya → ādāya' },
  { type: 'teach', word: 'āruyha', pronKo: '아-루이하', meaning: '오르고서', icon: '⬆️', grammar: '절대분사(-ya형)', baseForm: 'āruhati → āruyha', formNote: 'ā + ruh + ya → āruyha' },
  { type: 'teach', word: 'yācitvā', pronKo: '야-찌뜨와-', meaning: '구걸하고서, 청하고서', icon: '🙏', grammar: '절대분사', baseForm: 'yācati → yācitvā', formNote: '규칙: -ati → -itvā' },
  { type: 'teach', word: 'vandati', pronKo: '완다띠', meaning: '예배하다, 절하다', icon: '🙇', grammar: '동사 · 현재 3인칭 단수', baseForm: 'vandati', formNote: '복수: vandanti\nvandana = 예배, 경배' },

  // === 교재 예문 ===
  { type: 'verse', pali: 'Kassako khettamhā āgantvā bhattaṃ bhuñjati.', pronKo: '깟사꼬- 켓땀하- 아-간뜨와- 밧땅 분자띠', translation: '농부는 밭에서 돌아와서(āgantvā) 밥을 먹는다.', highlight: ['āgantvā', 'khettamhā', 'bhattaṃ'], note: 'āgantvā = 와서 (절대분사)\nkhettamhā = 밭으로부터 (탈격)\nbhattaṃ = 밥을 (목적격)' },
  { type: 'verse', pali: 'Vānarā rukkhaṃ āruyha phalāni khādanti.', pronKo: '와-나라- 룩캉 아-루이하 팔라-니 카-단띠', translation: '원숭이들은 나무에 올라서(āruyha) 과일들을 먹는다.', highlight: ['āruyha', 'rukkhaṃ', 'phalāni'], note: 'āruyha = 올라서 (-ya형 절대분사)\nrukkhaṃ = 나무를 (āruyha의 목적어)' },
  { type: 'verse', pali: 'Dārako bhattaṃ yācitvā rodati.', pronKo: '다-라꼬- 밧땅 야-찌뜨와- 로-다띠', translation: '아이는 밥을 구걸하고서(yācitvā) 운다.', highlight: ['yācitvā', 'bhattaṃ', 'rodati'], note: 'yācitvā = 구걸하고서 (절대분사)\nrodati = 울다' },
  { type: 'verse', pali: 'Samaṇo Buddhaṃ passitvā vandati.', pronKo: '사마노- 붓당 빳시뜨와- 완다띠', translation: '사문은 부처님을 보고서(passitvā) 예배한다.', highlight: ['passitvā', 'Buddhaṃ', 'vandati'], note: 'passitvā = 보고서 (disvā와 동의)\nvandati = 예배하다' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Kassako khettamhā āgantvā bhattaṃ bhuñjati.', options: ['농부는 밭에서 와서 밥을 먹는다', '농부는 밭으로 가서 밥을 먹는다', '농부들은 밭에서 와서 밥을 먹는다', '농부는 밭에서 와서 밥을 짓는다'], answer: 0, hint: 'āgantvā=와서(절대분사), khettamhā=밭으로부터(탈격)' },
  { type: 'quiz', question: '2. Vānarā rukkhaṃ āruyha phalāni khādanti.', options: ['원숭이들은 나무에 올라 과일들을 먹는다', '원숭이는 나무에 올라 과일을 먹는다', '원숭이들은 나무에서 내려와 과일들을 먹는다', '원숭이들은 나무에 올라 나뭇잎들을 먹는다'], answer: 0, hint: 'āruyha=올라서, phalāni=과일들을(복수)' },
  { type: 'quiz', question: '3. Dārako bhattaṃ yācitvā rodati.', options: ['아이는 밥을 구걸하고서 운다', '아이는 밥을 먹고서 운다', '아이들은 밥을 구걸하고서 운다', '아이는 밥을 구걸하고서 웃는다'], answer: 0, hint: 'yācitvā=구걸하고서, rodati=울다' },
  { type: 'quiz', question: '4. Samaṇo Buddhaṃ passitvā vandati.', options: ['사문은 부처님을 보고서 예배한다', '사문은 부처님을 보고서 가르친다', '사문들은 부처님을 보고서 예배한다', '사문은 부처님을 듣고서 예배한다'], answer: 0, hint: 'passitvā=보고서(절대분사), vandati=예배하다' },
  { type: 'quiz', question: '5. Coro gehaṃ pavisitvā bhaṇḍaṃ coreti.', options: ['도둑은 집에 들어가서 물건을 훔친다', '도둑은 집에서 나와서 물건을 훔친다', '도둑들은 집에 들어가서 물건을 훔친다', '도둑은 집에 들어가서 물건을 부순다'], answer: 0, hint: 'pavisitvā=들어가서, coreti=훔치다' },
  { type: 'quiz', question: '6. Kumāro rukkhamhā oruyha gehaṃ dhāvati.', options: ['소년은 나무에서 내려와서 집으로 달린다', '소년은 나무에 올라서 집으로 달린다', '소년들은 나무에서 내려와서 집으로 달린다', '소년은 나무에서 내려와서 숲으로 달린다'], answer: 0, hint: 'oruyha=내려와서(-ya형), gehaṃ=집으로(방향)' },
  { type: 'quiz', question: '7. Upāsako pupphaṃ ādāya vihāraṃ gacchati.', options: ['우바새는 꽃을 가지고 정사에 간다', '우바새는 꽃을 버리고 정사에 간다', '우바새들은 꽃을 가지고 정사에 간다', '우바새는 과일을 가지고 정사에 간다'], answer: 0, hint: 'ādāya=가지고서(-ya형), vihāraṃ=정사로(방향)' },
  { type: 'quiz', question: '8. Brāhmaṇo Buddhaṃ disvā dhammaṃ suṇāti.', options: ['바라문은 부처님을 보고서 법을 듣는다', '바라문은 부처님을 보고서 법을 가르친다', '바라문들은 부처님을 보고서 법을 듣는다', '바라문은 부처님을 듣고서 법을 본다'], answer: 0, hint: 'disvā=보고서(불규칙), suṇāti=듣다' },
  { type: 'quiz', question: '9. Mātā bhattaṃ pacitvā puttānaṃ deti.', options: ['어머니는 밥을 요리하고서 아들들에게 준다', '어머니는 밥을 요리하고서 아들들과 함께 먹는다', '어머니는 밥을 먹고서 아들들에게 준다', '아버지는 밥을 요리하고서 아들들에게 준다'], answer: 0, hint: 'pacitvā=요리하고서, puttānaṃ=아들들에게(여격)' },
  { type: 'quiz', question: '10. Bhikkhū āsanamhā uṭṭhāya Buddhaṃ vandanti.', options: ['비구들은 자리에서 일어나서 부처님께 예배한다', '비구는 자리에서 일어나서 부처님께 예배한다', '비구들은 자리에 앉아서 부처님께 예배한다', '비구들은 자리에서 일어나서 법을 듣는다'], answer: 0, hint: 'uṭṭhāya=일어나서(-ya형), āsanamhā=자리로부터(탈격)' },

  // === 마무리 ===
  { type: 'speak', pali: 'Bhagavantaṃ vanditvā padakkhiṇaṃ katvā pakkāmi', pronKo: '바가완땅 완디뜨와- 빠닥키낭 까뜨와- 빡까-미', translation: '세존께 예배하고 오른쪽으로 도는 예를 행하고서 떠나갔다.' },
]
