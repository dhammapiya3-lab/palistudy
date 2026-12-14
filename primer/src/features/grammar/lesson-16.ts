// 17과: 과거형 (Aorist) — a어간 + e어간 과거 활용
// 어두첨자 a- 과거표시
import type { StepWithoutId } from './types'

const V_AORI = 'Bhagavā evaṃ avoca.'
const V_AORI_K = '세존께서 이와 같이 말씀하셨다.'

export const LESSON_16: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '17과: 과거형 (Aorist)', subtitle: 'Ajjatanī (Aorist / Past Tense)', description: '과거형: 이미 일어난 사건\n\n• -a어간: apaci / paci (요리했다)\n• -e어간: coresi / corayi (훔쳤다)\n• 어두첨자 a-: 과거 표시 (선택적)\n\n예문: "Bhagavā evaṃ avoca\n(세존께서 이와 같이 말씀하셨다)"', icon: '⏳' },

  // === 경전 구절 ===
  { type: 'verse', pali: V_AORI, pronKo: '바가와- 에-왕 아오-짜', translation: V_AORI_K, highlight: ['avoca'], note: 'avoca = √vac(말하다)의 과거형. 같은 뜻의 현재형으로는 보통 √vad의 vadati를 씁니다(√vac의 현재형 vatti·vacati는 드묾).\na(과거접두) + voca(어근 vac의 변형)\n(역사적으로는 중복 aorist a-va-uc-a로 설명됨)\n※ 교재 작문 예문 (경전 구절 아님)\n경전 말미의 실제 정형구는 "Idamavoca bhagavā" (세존께서는 이것을 말씀하셨다)' },

  // === -a어간 과거형 ===
  { type: 'teach-grammar', icon: '⏪', title: '과거형 — -a어간 (pacati) 전체 활용', example: '3인칭: apaci, paci / apaciṃsu, paciṃsu\n2인칭: apaco, paco / apacittha, pacittha\n1인칭: apaciṃ, paciṃ / apacimhā, pacimhā', exampleKo: '단수 / 복수\n(a- 접두사는 선택적)', explanation: '-a어간 과거형 어미:\n\n인칭 | 단수 | 복수\n3인칭 | -i | -iṃsu\n2인칭 | -o | -ittha\n1인칭 | -iṃ | -imhā\n\n어두첨자 a-:\n• apaci = a + paci (과거 강조)\n• paci = 같은 의미 (a- 생략 가능)\n\na-는 선택적이며 의미 차이는 없습니다.\n짧은 어근 과거형(akāsi, avoca, agamāsi 등)에는 보통 붙고,\n다음절 어간(desesi, pucchi 등)에서는 흔히 생략됩니다.', detail: '과거형(-i, aorist)의 여러 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다.\n\n■ 문법서가 정한 쓰임\n• 『깟짜야나 문법』 419 "Samīpe’jjatanī": 오늘부터 (거슬러) 가까운 지난 일에, 직접 보았든 보지 않았든 과거형(ajjatanī)을 쓴다. 예 So maggaṃ agamī, te maggaṃ agamuṃ 그는(그들은) 길을 갔다 (M 219쪽)\n• 『목갈라나 문법』 6.4 "Bhūte …": 다 끝난 일(parisamatta)에 쓴다. 오늘이 아닌 먼 과거에도 두루 쓴다: ‘suvo ahosi ānando’ 아난다는 (그때) 앵무새였다 (M 211쪽)\n• 『빠다루빠싯디』 469~470: 앞에 a-를 붙이기도 하고 붙이지 않기도 한다(akārāgamābhāve bhavi). 예 apaci, paci · apaciṃsu, paciṃsu (M 278~279쪽)\n• 『깟짜야나 문법』 420 "Māyoge sabbakāle ca": mā와 함께 쓰면 때와 상관없이 과거형 꼴을 쓴다. 예 mā gamā, mā vacā, mā gamī, mā vacī (M 219쪽)\n\n① 다 끝난 일 — ~했다\n• ‘‘Bhadante’’ti te bhikkhū bhagavato paccassosuṃ. Bhagavā etadavoca (MN 141 등)\n  그 비구들은 ‘존자시여’라고 세존께 대답했다. 세존께서 이렇게 말씀하셨다\n• Attamanā te bhikkhū bhagavato bhāsitaṃ abhinandunti (DN 1 등 경의 끝)\n  그 비구들은 마음이 흡족하여 세존의 말씀을 기뻐했다\n\n② mā + 과거형 꼴 = 금지 — ~하지 마라\n• Mā, bhikkhave, puññānaṃ bhāyittha (AN 7.62) 비구들이여, 공덕을 두려워하지 마라\n• Mā bhāyi, mahārāja (DN 2) 대왕이여, 두려워하지 마십시오\n• 『목갈라나 문법』 6.13 예문: mā su punapi evarūpamakāsi 다시는 이런 일을 하지 마라 (M 215쪽)\n  꼴은 과거형이지만 지난 일이 아니라 금지입니다.\n\n③ 다른 과거 꼴 둘 — 경전에서는 거의 같은 ‘~했다’로 옮김\n• 『깟짜야나 문법』 418 "Hiyyopabhuti paccakkhe hiyyattanī": 어제부터 (거슬러) 지난 일. 예 So agamā maggaṃ 그는 길을 갔다 (M 219쪽)\n• 『깟짜야나 문법』 417 "Apaccakkhe parokkhātīte": 직접 보지 못한 지난 일(parokkhā). 예 evaṃ kila porāṇāhu 옛사람들이 이렇게 말했다고 한다 (M 219쪽)\n• 경전에 자주 나오는 āha·āhu(말했다)가 이 parokkhā 꼴입니다: 『목갈라나 문법』 6.16 "Aādīsvāho brūssa … Āha, āhu" (M 217쪽)\n\n※ 문법서는 과거를 이렇게 세 가지로 나누지만, 경전에서는 ajjatanī(이 과의 과거형)가 가장 많이 쓰이고 오늘·어제·먼 과거를 가리지 않습니다(목갈라나 6.4의 suvo ahosi). 앞의 a-는 있어도 없어도 같은 과거입니다.\n\n■ 보충 근거\n• ‘오늘(ajjatana)’의 범위: 『목갈라나 문법』 6.5는 알맞은 때 일어나서 알맞은 때 잠자리에 들 때까지, 또는 낮과 그 앞뒤의 반밤을 ‘오늘’로 정합니다(Esajjatano kālo, aharubhataḍḍharattaṃ vā) (M 212쪽).\n• mā + 과거형 꼴은 바람에도 씁니다: evaṃ me rūpaṃ hotu, evaṃ me rūpaṃ mā ahosi (SN 22.59 무아상경) 나의 물질은 이렇게 되기를, 나의 물질은 이렇게 되지 말기를 — 명령형 hotu와 짝을 이룹니다.\n• 지금·앞으로의 일을 과거형으로: Pahāsi saṅkhaṃ na vimānamajjhagā … pariyesamānā nājjhagamuṃ (SN 1.20 사밋디 경). 『상윳따 니까야 주석서』는 na vimānamajjhagā(모태에 들지 않았다)를 ‘미래의 뜻으로 쓴 과거형(anāgatatthe atītavacanaṃ)’, nājjhagamuṃ(찾지 못했다)을 ‘현재의 뜻으로 쓴 과거형(vattamānatthe atītavacanaṃ)’, 곧 na adhigacchanti(찾지 못한다)로 풉니다 (1권 45쪽).\n• 『맛지마 니까야 복주석서』: pahāsi(버렸다)는 ‘때를 바꿔 말한 것(kālavipallāsena)’으로 pajahati(버린다)의 뜻이다. 버림이 이미 이루어진 것이나 같음을 보이려고 과거형으로 말했다(Pahānaṃ panassa siddhameva … dassetuṃ ‘‘pahāsī’’ti vuttaṃ) (2권 69쪽, MN 19 두 갈래 사유 경).\n• 『위마띠위노다니(율장 복주석서)』: 반드시 이루어질 일에는 미래의 뜻으로 과거형을 쓰는 것을 문법학자들이 인정한다(Īdise anāgatatthe atītavacanaṃ saddavidū icchanti) (2권 255쪽).' },

  // === -e어간 과거형 ===
  { type: 'teach-grammar', icon: '⏪', title: '과거형 — -e어간 (coreti)', example: '3인칭: coresi, corayi / coresuṃ, corayiṃsu\n2인칭: coresi, corayo / coresittha\n1인칭: coresiṃ, corayiṃ / coresimhā', exampleKo: '단수 / 복수\n(-esi/-ayi 두 형태)', explanation: '-e어간 과거형은 두 패턴이 있습니다:\n\n패턴 A (-esi): coresi, coresuṃ\n패턴 B (-ayi): corayi, corayiṃsu\n\n인칭 | 단수A/B | 복수A/B\n3인칭 | -esi/-ayi | -esuṃ/-ayiṃsu\n2인칭 | -esi/-ayo | -esittha/-ayittha\n1인칭 | -esiṃ/-ayiṃ | -esimhā/-ayimhā\n\n다른 예:\n• deseti → desesi/desayi (설했다)\n• pūjeti → pūjesi/pūjayi (공양했다)' },

  // === 어두첨자 설명 ===
  { type: 'teach-grammar', icon: '➕', title: '어두첨자 a- (Augment)', example: 'paci → apaci (요리했다)\ngami → agami (갔다)\nvoca → avoca (말했다)', exampleKo: 'a- = 과거를 나타내는 접두사', explanation: '어두첨자 a-는 과거를 표시합니다.\n\n규칙:\n• 자음 시작: a- 붙임 → a + paci = apaci\n• 모음 시작: 사용 안 함\n\n특징:\n• 선택적 — 있어도 없어도 과거\n• 짧은 어근 과거형에는 보통 붙음\n  (akāsi, avoca, agamāsi, aṭṭhāsi, adāsi)\n• 다음절 어간에서는 흔히 생략\n  (desesi, pucchi, vandi)\n• 산스크리트의 augment에 해당\n\n예: avoca = a + voca (말했다)' },

  // === 단어 학습 ===
  { type: 'teach', word: 'apaci / paci', pronKo: '아빠찌 / 빠찌', meaning: '요리했다', icon: '🍳', grammar: '과거형 3인칭 단수', baseForm: 'pacati', formNote: '현재: pacati\n과거: paci / apaci\n복수: paciṃsu / apaciṃsu' },
  { type: 'teach', word: 'agami / gami', pronKo: '아가미 / 가미', meaning: '갔다', icon: '🚶', grammar: '과거형 3인칭 단수', baseForm: 'gacchati', formNote: '현재: gacchati\n과거: gami / agami\n복수: gamiṃsu\n※ 경전에서는 agamāsi / agamā / agacchi가 더 흔하고,\n복수는 agamaṃsu / agamiṃsu가 일반적' },
  { type: 'teach', word: 'adadi / adaṃsu', pronKo: '아다디 / 아당수', meaning: '주었다', icon: '🎁', grammar: '과거형 3인칭', baseForm: 'dadāti', formNote: '현재: dadāti\n과거 단수: adāsi (드물게 adadi)\n과거 복수: adaṃsu / dadaṃsu' },
  { type: 'teach', word: 'avoca', pronKo: '아오-짜', meaning: '말했다', icon: '🗣️', grammar: '과거형 3인칭 단수', baseForm: 'vacati', formNote: '현재: vadati(√vad, 보통 이 형태) / vatti·vacati(√vac, 드묾)\n과거: avoca\n복수: avocuṃ\n경전 정형구에 빈출' },
  { type: 'teach', word: 'desesi / desayi', pronKo: '데-세-시 / 데-사이', meaning: '설했다', icon: '📖', grammar: '과거형 3인칭 단수', baseForm: 'deseti', formNote: '현재: deseti\n과거: desesi / desayi\n복수: desesuṃ / desayiṃsu', buddhism: 'Buddho dhammaṃ desesi = 붓다께서 법을 설하셨다' },
  { type: 'teach', word: 'pūjesi / pūjayi', pronKo: '뿌-제-시 / 뿌-자이', meaning: '공양했다', icon: '🙏', grammar: '과거형 3인칭 단수', baseForm: 'pūjeti', formNote: '현재: pūjeti\n과거: pūjesi / pūjayi\n복수: pūjesuṃ' },
  { type: 'teach', word: 'akāsi / akariṃsu', pronKo: '아까-시 / 아까링수', meaning: '했다 / 했다', icon: '⚒️', grammar: '과거형 3인칭 (단수 / 복수)', baseForm: 'karoti', formNote: '현재: karoti\n과거 단수: akāsi\n과거 복수: akariṃsu / akaṃsu' },
  { type: 'teach', word: 'aṭṭhāsi', pronKo: '앗타-시', meaning: '섰다', icon: '🧍', grammar: '과거형 3인칭 단수', baseForm: 'tiṭṭhati', formNote: '현재: tiṭṭhati\n과거: aṭṭhāsi\n복수: aṭṭhaṃsu' },

  // === 예문 ===
  { type: 'verse', pali: 'Buddho Sāvatthiyaṃ dhammaṃ desesi.\nBhikkhū dhammaṃ suṇiṃsu.', pronKo: '붓도- 사-왓티양 담망 데-세-시\n빅쿠- 담망 수닝수', translation: '붓다께서 사왓티에서 법을 설하셨다.\n비구들은 법을 들었다.', highlight: ['desesi', 'suṇiṃsu'], note: 'desesi = deseti의 과거형 3인칭 단수\nsuṇiṃsu = suṇāti의 과거형 3인칭 복수' },
  { type: 'verse', pali: 'Upāsako vihāraṃ agami.\nUpāsakā vihāraṃ agamiṃsu.', pronKo: '우빠-사꼬- 위하-랑 아가미\n우빠-사까- 위하-랑 아가밍수', translation: '우바새는 정사에 갔다.\n우바새들은 정사에 갔다.', highlight: ['agami', 'agamiṃsu'], note: '과거형: agami(단수) / agamiṃsu(복수)\n어두첨자 a- + gam + i' },
  { type: 'verse', pali: 'Ahaṃ dānaṃ adaṃ.\nMayaṃ dānaṃ adamhā.', pronKo: '아항 다-낭 아당\n마양 다-낭 아담하-', translation: '나는 보시를 주었다.\n우리는 보시를 주었다.', highlight: ['adaṃ', 'adamhā'], note: '1인칭 과거: adaṃ(단수) / adamhā(복수)\ndadāti의 불규칙 과거형' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Bhagavā evaṃ avoca.', options: ['세존께서 이와 같이 말씀하셨다', '세존께서 이와 같이 말씀하신다', '세존께서 이와 같이 말씀하실 것이다', '세존들께서 이와 같이 말씀하셨다'], answer: 0, hint: 'avoca = √vac(말하다)의 과거형, evaṃ = 이와 같이' },
  { type: 'quiz', question: '2. Kassako khettaṃ kasi.', options: ['농부는 밭을 갈았다', '농부는 밭을 간다', '농부는 밭을 갈 것이다', '농부들은 밭을 갈았다'], answer: 0, hint: 'kasi = kasati(갈다)의 과거형 3인칭 단수' },
  { type: 'quiz', question: '3. Upāsakā Buddhaṃ pūjesuṃ.', options: ['우바새들은 붓다를 공양했다', '우바새는 붓다를 공양했다', '우바새들은 붓다를 공양한다', '우바새들은 붓다를 공양할 것이다'], answer: 0, hint: 'pūjesuṃ = pūjeti의 과거형 3인칭 복수 (-e어간)' },
  { type: 'quiz', question: '4. Ahaṃ vihāraṃ agamiṃ.', options: ['나는 정사에 갔다', '나는 정사에 간다', '우리는 정사에 갔다', '나는 정사에 갈 것이다'], answer: 0, hint: 'agamiṃ = 1인칭 단수 과거형 (-iṃ)' },
  { type: 'quiz', question: '5. Samaṇo dhammaṃ desesi.', options: ['사문은 법을 설했다', '사문은 법을 설한다', '사문들은 법을 설했다', '사문은 법을 설할 것이다'], answer: 0, hint: 'desesi = deseti의 과거형 3인칭 단수' },
  { type: 'quiz', question: '6. Corā bhaṇḍāni coresuṃ.', options: ['도둑들은 물건들을 훔쳤다', '도둑은 물건을 훔쳤다', '도둑들은 물건들을 훔친다', '도둑들은 물건들을 훔칠 것이다'], answer: 0, hint: 'coresuṃ = coreti의 과거형 3인칭 복수' },
  { type: 'quiz', question: '7. Manussā nagaramhi aṭṭhaṃsu.', options: ['사람들은 도시에 섰다', '사람은 도시에 섰다', '사람들은 도시에 서 있다', '사람들은 도시에 설 것이다'], answer: 0, hint: 'aṭṭhaṃsu = tiṭṭhati의 과거형 3인칭 복수' },
  { type: 'quiz', question: '8. Tumhe odanaṃ apacittha.', options: ['너희는 밥을 요리했다', '너는 밥을 요리했다', '너희는 밥을 요리한다', '너희는 밥을 요리할 것이다'], answer: 0, hint: 'apacittha = 2인칭 복수 과거형 (-ittha)' },
  { type: 'quiz', question: '9. Bhikkhū Buddhaṃ vandiṃsu.', options: ['비구들은 붓다께 예배했다', '비구는 붓다께 예배했다', '비구들은 붓다께 예배한다', '비구들은 붓다께 예배할 것이다'], answer: 0, hint: 'vandiṃsu = vandati의 과거형 3인칭 복수' },
  { type: 'quiz', question: '10. Mayaṃ dhammaṃ suṇimhā.', options: ['우리는 법을 들었다', '나는 법을 들었다', '우리는 법을 듣는다', '우리는 법을 들을 것이다'], answer: 0, hint: 'suṇimhā = 1인칭 복수 과거형 (-imhā)' },

  // === 마무리 ===
  { type: 'speak', pali: 'Bhagavā evaṃ avoca', pronKo: '바가와- 에-왕 아오-짜', translation: '세존께서 이와 같이 말씀하셨다.' },
]
