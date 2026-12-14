// 6과: 소유격 (Genitive) - 교재 6과 완전 수록
// 경전: Namo tassa bhagavato arahato sammāsambuddhassa
import type { StepWithoutId } from './types'

const V_NAMO = 'Suppaṭipanno bhagavato sāvakasaṅgho, ujuppaṭipanno bhagavato sāvakasaṅgho.'
const V_NAMO_K = '세존의 제자 승가는 잘 수행하는 이들이며, 세존의 제자 승가는 올곧게 수행하는 이들입니다.'

export const LESSON_06: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '6과: 남성명사 소유격', subtitle: 'Chaṭṭhī vibhatti (Genitive)', description: '소유격은 소유·관계를 나타냅니다.\n~의 (소유·관계)\n\n단수: -ssa / 복수: -ānaṃ\n\n경전: "bhagavato sāvakasaṅgho\n(세존의 제자 승가)"', icon: '👑' },

  // === 경전 구절 ===
  { type: 'verse', pali: V_NAMO, pronKo: '숩빠띠빤노- 바가와또- 사-와까상고- 우줍빠띠빤노- 바가와또- 사-와까상고-', translation: V_NAMO_K, highlight: ['bhagavato', 'sāvakasaṅgho', 'Suppaṭipanno', 'ujuppaṭipanno'], note: 'bhagavato = bhagavant(세존)의 소유격\nsāvakasaṅgho = sāvaka(제자) + saṅgha(승가)\nsuppaṭipanno = su(잘) + paṭipanna(수행하는)\nujuppaṭipanno = uju(곧은) + paṭipanna(수행하는)\n※ 승가 수념(Saṅghānussati) 정형구의 첫머리' },

  // === 소유격 문법 ===
  { type: 'teach-grammar', icon: '🔑', title: '소유격 (Genitive) — ~의', example: 'nara + ssa = narassa (사람의)\nnara + ānaṃ = narānaṃ (사람들의)', exampleKo: '단수: -a → -assa / 복수: -a → -ānaṃ', explanation: '소유격의 의미:\n• 소유: narassa putto (사람의 아들)\n• 관계: Buddhassa sāvako (붓다의 제자)\n\n-a 남성명사:\n• 단수: -assa (narassa, kassakassa)\n• 복수: -ānaṃ (narānaṃ, kassakānaṃ)\n\n-ssa·-ānaṃ은 여격과 형태 동일!', detail: '소유격의 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다. 주석서는 소유격을 sāmi(vacana)라고 부릅니다.\n\n■ 문법서 (『목갈라나 문법』)\n• 2.39 "Chaṭṭhī sambandhe": 관계에 소유격 (M 81~82쪽)\n• 2.36 "Yato niddhāraṇaṃ": 무리 가운데 하나를 골라낼 때 (처소격도 됨) (M 80쪽)\n• 2.35 "Chaṭṭhī cānādare": \'~가 보는데도\'처럼 아랑곳하지 않음을 나타낼 때 (처소격도 됨) (M 80쪽)\n• 2.22 "Chaṭṭhī hetvatthehi": hetu·kāraṇā(~ 때문에)와 함께 (M 73쪽)\n\n① 소유·관계 (~의)\n• 목갈라나 2.39 예문: rañño puriso 왕의 사람\n• Buddhassa sāvako 붓다의 제자\n\n② 분사의 행위자 (~에 의해, ~에게)\n• 목갈라나 2.39 예문: sādhu sammato bahujanassa 많은 사람들에게 훌륭하다고 여겨지는 · suppaṭividdhā buddhānaṃ dhammadhātu 붓다들에 의해 잘 꿰뚫어진 법의 요소\n  분사와 함께 쓰일 때 행위자와 대상에 소유격을 자주 쓴다(kitakappayoge kattukammesu bahulaṃ … chaṭṭhī)고 밝힙니다 (M 82쪽).\n\n③ 행위의 대상 (~을)\n• Asevanā ca bālānaṃ (Khp 5 축복경) 어리석은 자들의 (=> 어리석은 자들을) 가까이하지 않음\n• 목갈라나 2.39 예문: avisaṃvādako lokassa 세상을 속이지 않는 · sarati rajjassa 나라를 기억한다\n\n④ 무리 가운데 (~ 중에서)\n• Maggānaṭṭhaṅgiko seṭṭho (Dhp 273) 길들 가운데 여덟 요소를 갖춘 길이 최고이다\n  법구경 주석서: 그 모든 길들 가운데(tesaṃ sabbesampi maggānaṃ) 여덟 요소를 갖춘 길이 최고라는 뜻 (제2권 253쪽)\n• 목갈라나 2.36: 처소격으로도 씀 — kaṇhā gāvīnaṃ / gāvīsu sampannakhīratamā 소들 가운데 검은 소가 젖이 가장 많다\n\n⑤ 아랑곳하지 않음 (~가 보는데도)\n• 목갈라나 2.35 예문: sivirājassa pekkhato 시위 왕이 보는데도 · pekkhamāne mahājane 많은 사람이 보는데도(처소격)\n\n⑥ hetu·kāraṇā와 함께\n• 목갈라나 2.22 예문: udarassa hetu 배 때문에\n\n⑦ 생겨남·있음을 겪는 이 (\'~에게\'로 옮김)\n• …nti me … cakkhuṃ udapādi 나의 (=> 나에게) 눈이 생겼다 → 이 단원 뒤 \'‘~에게’로 옮겨도 소유격인 경우\' 카드' },

  // === 소유격 vs 여격 비교 ===
  { type: 'teach-grammar', icon: '⚖️', title: '소유격 vs 여격 — 구별법', example: '소유격: narassa putto (사람의 아들)\n여격: narāya deti (사람에게 준다)', exampleKo: '소유격=소유·관계 / 여격=방향·수여', explanation: '복수형은 둘 다 -ānaṃ으로 동일!\n\n• 소유격: ~의 (수식어 역할)\n  narānaṃ puttā = 사람들의 아들들\n• 여격: ~에게 (동사의 간접목적어)\n  narānaṃ deti = 사람들에게 준다\n\n단수:\n• 단수 여격 -āya (narāya)는 여격 전용\n• -ssa (narassa)는 소유격·여격 공통\n복수 -ānaṃ도 두 격 공통입니다.\n따라서 -ssa/-ānaṃ은 문맥으로 구별합니다.' },

  // === ‘~에게’로 옮겨도 소유격 ===
  { type: 'teach-grammar', icon: '🔑', title: '‘~에게’로 옮겨도 소유격인 경우', example: 'Evaṃ me sutaṃ\n…nti me … cakkhuṃ udapādi', exampleKo: '이와 같이 나는 들었다 (me = 나에 의해 / 나의)\n나의 눈이 생겼다 → 나에게 눈이 생겼다', explanation: '우리말로 ‘~에게’라고 옮겨진다고 해서 빠알리어에서 여격인 것은 아니에요. -āya 꼴을 빼면 여격과 소유격은 꼴이 같아서, 빠알리어에서는 소유격으로 보는 경우가 많아요.\n\n여격은 주로 이럴 때:\n• 주는 대상: saṅghassa dadāti (승가에게 준다)\n• 위함·목적: atthāya hitāya (이익을 위해)\n• namo와 함께: Namo tassa bhagavato (그 세존께 예경)\n\n그 밖에는 보통 소유격:\n• 생겨남·있음: cakkhuṃ udapādi … me (SN 56.11)\n  나의 눈이 생겼다 → 나에게 눈이 생겼다\n• 있음: tassa evaṃ hoti\n  그의 이런 (생각이) 있다 → 그에게 이런 생각이 든다\n• 행위의 대상: asevanā ca bālānaṃ (축복경)\n  어리석은 자들의 가까이하지 않음 → 어리석은 자들을 가까이하지 않음', detail: '• 꼴이 같다는 근거: 『빠다루빠싯디』 92 ‘Ṭhapetvā āyādesaṃ sabbattha catutthīchaṭṭhīnaṃ samānaṃ rūpaṃ’ — -āya 꼴을 빼면 여격과 소유격은 꼴이 모두 같다 (50쪽)\n\n• Evaṃ me sutaṃ: 디가 니까야 주석서는 me를 세 가지로 풀어요 — mayā(나에 의해), mayhaṃ(나를 위해), mama(나의). 그리고 여기서는 ‘mayā sutaṃ’(나에 의해 들려진)과 ‘mama sutaṃ’(나의 들은 것) 두 가지로 맞는다고 해요 (1권 28쪽). 우리말로 ‘나에게 이와 같이 들렸다’로 옮겨도 여격(mayhaṃ, 나를 위해)으로는 보지 않아요.\n\n• Dhammadāyādā me, bhikkhave, bhavatha (비구들이여, 나의 법의 상속자가 되어라): 같은 주석서가 이 me를 ‘mamāti attho’(나의 라는 뜻)로 풀어요.\n\n• 과거분사의 행위자와 행위명사의 대상도 소유격으로 써요: suppaṭividdhā buddhānaṃ dhammadhātu (붓다들께서 잘 꿰뚫으신 법의 요소), asevanā ca bālānaṃ. 『목갈라나 문법』 2.39 ‘Kitakappayoge kattukammesu bahulaṃ … chaṭṭhī’ (82쪽)\n\n• 문법서끼리 갈리는 자리도 있어요. ruccati(마음에 들다), khamati(받아들여지다), paṭissuṇāti(응답하다)와 함께 쓴 꼴은 『깟짜야나 문법』 277은 여격, 『목갈라나 문법』 2.25는 소유격으로 봐요. 이 앱은 이 셋을 여격으로 적어요: taṃ me na ruccati (그것이 나에게 마음에 들지 않는다), bhagavato paccassosuṃ (세존께 응답하였다).' },

  // === 교재 예문 3쌍 ===
  { type: 'verse', pali: 'Narassa putto bhattaṃ yācati.\nNarānaṃ puttā bhattaṃ yācanti.', pronKo: '나랏사 뿟또- 밧땅 야-짜띠\n나라-낭 뿟따- 밧땅 야-짠띠', translation: '사람의 아들은 밥을 구한다.\n사람들의 아들들은 밥을 구한다.', highlight: ['Narassa', 'Narānaṃ'] },
  { type: 'verse', pali: 'Mātulassa sahāyako rathaṃ āharati.\nMātulānaṃ sahāyakā rathe āharanti.', pronKo: '마-뚤랏사 사하-야꼬- 라탕 아-하라띠\n마-뚤라-낭 사하-야까- 라테- 아-하란띠', translation: '삼촌의 친구는 마차를 가져온다.\n삼촌들의 친구들은 마차들을 가져온다.', highlight: ['Mātulassa', 'Mātulānaṃ'] },
  { type: 'verse', pali: 'Kassakassa sūkaro dīpaṃ dhāvati.\nKassakānaṃ sūkarā dīpe dhāvanti.', pronKo: '깟사깟사 수-까로- 디-빵 다-와띠\n깟사까-낭 수-까라- 디-뻬- 다-완띠', translation: '농부의 돼지는 섬으로 달린다.\n농부들의 돼지들은 섬들로 달린다.', highlight: ['Kassakassa', 'Kassakānaṃ'] },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Kassakassa putto vejjassa sahāyena saddhiṃ āgacchati.', options: ['농부의 아들은 의사의 친구와 함께 온다', '농부의 아들은 의사와 함께 온다', '농부들의 아들은 의사의 친구와 함께 간다', '농부의 아들들은 의사의 친구와 함께 온다'], answer: 0, hint: 'kassakassa=농부의, vejjassa sahāyena=의사의 친구와(도구격)' },
  { type: 'quiz', question: '2. Brāhmaṇassa kuddālo hatthamhā patati.', options: ['바라문의 괭이가 손에서 떨어진다', '바라문은 괭이를 손으로 던진다', '바라문의 괭이가 나무에서 떨어진다', '바라문들의 괭이가 손에서 떨어진다'], answer: 0, hint: 'brāhmaṇassa=바라문의, kuddālo=괭이가, hatthamhā=손으로부터(탈격)' },
  { type: 'quiz', question: '3. Migā āvāṭehi nikkhamanti.', options: ['사슴들은 구덩이들에서 나온다', '사슴은 구덩이에서 나온다', '사슴들은 마을들에서 나온다', '사슴들은 구덩이들로 달린다'], answer: 0, hint: 'āvāṭehi=구덩이들로부터(탈격), nikkhamanti=나오다(복수)' },
  { type: 'quiz', question: '4. Vāṇijānaṃ assā kassakassa gāmaṃ dhāvanti.', options: ['상인들의 말들은 농부의 마을로 달린다', '상인의 말은 농부의 마을로 달린다', '상인들의 말들은 농부들의 마을로 간다', '상인들의 말들은 농부의 마을에서 달린다'], answer: 0, hint: 'vāṇijānaṃ=상인들의, kassakassa=농부의' },
  { type: 'quiz', question: '5. Mātulassa mitto Tathāgatassa sāvake vandati.', options: ['삼촌의 친구는 여래의 제자들에게 경배한다', '삼촌의 친구는 여래와 제자들을 때린다', '삼촌들의 친구는 여래의 제자를 본다', '삼촌의 친구들은 여래의 제자들에게 경배한다'], answer: 0, hint: 'mātulassa mitto=삼촌의 친구는, Tathāgatassa sāvake=여래의 제자들에게' },
  { type: 'quiz', question: '6. Amacco bhūpālassa khaggena sappaṃ paharati.', options: ['대신은 왕의 칼로 뱀을 때린다', '대신은 왕에게 칼로 뱀을 때린다', '대신들은 왕의 칼로 뱀을 때린다', '대신은 왕의 칼로 사슴을 때린다'], answer: 0, hint: 'bhūpālassa khaggena=왕의 칼로, sappaṃ=뱀을' },
  { type: 'quiz', question: '7. Vāṇijā gāme manussānaṃ piṭakehi macche āharanti.', options: ['상인들은 마을에서 사람들로부터 바구니들로 물고기들을 가져온다', '상인들은 마을에서 사람들의 바구니들로 사슴들을 가져온다', '상인은 마을에서 사람들의 바구니로 물고기를 가져온다', '상인들은 마을에서 사람들의 바구니들로 물고기들을 가져온다'], answer: 3, hint: 'manussānaṃ piṭakehi=사람들의 바구니들로(복수 도구격)' },
  { type: 'quiz', question: '8. Coro vejjassa sakaṭena mittena saha gāmamhā nikkhamati.', options: ['도둑은 의사의 짐수레로 친구와 함께 마을에서 나온다', '도둑은 의사와 짐수레로 친구와 함께 마을로 간다', '도둑들은 의사의 짐수레로 친구와 함께 마을에서 나온다', '도둑은 의사의 짐수레와 친구와 함께 마을에서 나온다'], answer: 0, hint: 'vejjassa sakaṭena=의사의 짐수레로, gāmamhā=마을로부터(탈격)' },
  { type: 'quiz', question: '9. Upāsakassa puttā samaṇehi saha vihāraṃ gacchanti.', options: ['우바새의 아들들은 사문들과 함께 정사로 간다', '우바새들의 아들들은 사문들과 함께 정사로 간다', '우바새의 아들은 사문과 함께 정사로 간다', '우바새의 아들들은 사문들과 함께 마을로 간다'], answer: 0, hint: 'upāsakassa puttā=우바새의 아들들은, samaṇehi saha=사문들과 함께' },
  { type: 'quiz', question: '10. Yācako amaccassa sāṭakaṃ icchati.', options: ['거지는 대신의 옷을 원한다', '거지들은 대신의 옷을 원한다', '거지는 대신에게 옷을 원한다', '거지는 대신의 밥을 원한다'], answer: 0, hint: 'amaccassa=대신의(소유격), sāṭakaṃ=옷을' },

  // === 마무리 ===
  { type: 'speak', pali: V_NAMO, pronKo: '숩빠띠빤노- 바가와또- 사-와까상고- 우줍빠띠빤노- 바가와또- 사-와까상고-', translation: '세존의 제자 승가는 잘 수행하는 이들이며, 세존의 제자 승가는 올곧게 수행하는 이들입니다.' },
]
