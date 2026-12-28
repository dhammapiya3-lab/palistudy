// 14과: 미래형 (Future Tense) — -(i/e)ssa + 현재어미
// 어간별 미래형 활용 + 불규칙 미래형
import type { StepWithoutId } from './types'

const V_FUTURE = 'Sekho pathaviṃ vicessati.'
const V_FUTURE_K = '유학(有學)이 땅을 간파할 것이다.'

export const LESSON_13: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '14과: 미래형', subtitle: 'Anāgatakāla (Future Tense)', description: '동사 미래형: 어간 + -(i)ssa + 현재어미\n\n• -a어간: pac + issa + ti = pacissati\n• -e어간: cor + essa + ti = coressati\n• -nā어간: kiṇ + issa + ti = kiṇissati\n\n불규칙: gacchati→gamissati 등', icon: '🔮' },

  // === 경전 구절 ===
  { type: 'verse', pali: V_FUTURE, pronKo: '세-코- 빠타윙 위쩻사띠', translation: V_FUTURE_K, highlight: ['vicessati'], note: '법구경 45게 (Dhp 45)\nvicessati = vi + ci(살피다, 간택하다) + ssa + ti\n= vicinissati (vicinati의 미래형)\n"간파할 것이다, 가려낼 것이다"\nsekho = 유학(有學), pathaviṃ = 땅을' },

  // === 미래형 문법: -a어간 ===
  { type: 'teach-grammar', icon: '🔮', title: '미래형 활용 — -a어간 (pacati)', example: '3인칭: pacissati / pacissanti\n2인칭: pacissasi / pacissatha\n1인칭: pacissāmi / pacissāma', exampleKo: '단수 / 복수', explanation: '미래형 공식: 어근 + issa + 현재어미\n\npac(요리하다) + issa:\n• pacissati = 그는 요리할 것이다\n• pacissanti = 그들은 요리할 것이다\n• pacissasi = 너는 요리할 것이다\n• pacissatha = 너희는 요리할 것이다\n• pacissāmi = 나는 요리할 것이다\n• pacissāma = 우리는 요리할 것이다\n\n"-ssa-"가 미래의 표지입니다.', detail: '미래형(-ssati)의 여러 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다.\n\n■ 문법서가 정한 쓰임\n• 『깟짜야나 문법』 421 "Anāgate bhavissantī": 아직 오지 않은 때(anāgata)에 미래형을 쓴다. 예 So gacchissati, karissati 그는 갈 것이다, 할 것이다 (M 220쪽)\n• 『목갈라나 문법』 6.2는 미래를 ‘아직 시작되지 않은 일(anāraddha)’이라고 풉니다 (M 211쪽).\n• 『빠다루빠싯디』 473 풀이: "Atītepi bhavissantī, taṃkālavacanicchayā; ‘Anekajātisaṃsāraṃ, sandhāvissa’ntiādisu" 그때를 (앞으로의 일처럼) 말하고 싶으면 과거에도 미래형을 쓴다 (M 281쪽)\n• 『목갈라나 문법』 6.3 "Nāme garahāvimhayesu": nāma와 함께 꾸짖거나 놀라는 말에 미래형을 쓴다 (M 211쪽).\n• 『목갈라나 문법』 6.12 "Sambhāvane vā": 그러리라 짐작할 때 원망형이나 미래형을 쓴다. 예 bhuñjissati bhavaṃ 존자께서 드시겠지요 (M 215쪽)\n\n① 앞으로 일어날 일 — ~할 것이다\n• Sekho pathaviṃ vicessati (Dhp 45) 유학은 이 땅을 가려낼 것이다 (이 과 예문)\n• Bhavissanti, bhikkhave, bhikkhū anāgatamaddhānaṃ abhāvitakāyā … (AN 5.79) 비구들이여, 미래에 몸을 닦지 않은 … 비구들이 있을 것이다\n• Gahakāraka diṭṭhosi, puna gehaṃ na kāhasi (Dhp 154) 집 짓는 자여, 너는 보였다. 다시는 집을 짓지 못할 것이다\n  kāhasi는 karissasi(할 것이다)의 옛 꼴입니다. 자따까 주석서도 "Kiṃ me tuvaṃ kāhasīti … kiṃ karissasi"로 풉니다 (3권 162쪽).\n\n② 1인칭의 뜻·다짐 — ~하겠다\n• na tāvāhaṃ, pāpima, parinibbāyissāmi, yāva me bhikkhū na sāvakā bhavissanti … (DN 16)\n  빠삐만이여, 나의 비구들이 … 제자가 되지 않는 한 나는 반열반에 들지 않겠다\n\n③ 지난 일을 미래형으로\n• Anekajātisaṃsāraṃ, sandhāvissaṃ anibbisaṃ (Dhp 153) 여러 생의 윤회를 (집 짓는 자를) 찾지 못한 채 헤매었다\n  법구경 주석서는 미래형 sandhāvissaṃ을 과거형으로 바꿔 "sandhāvissaṃ saṃsariṃ"(헤매었다)이라고 풉니다 (2권 80쪽). 빠다루빠싯디 473이 바로 이 게송을 예로 듭니다.\n  왜 미래형일까? 주석서는 이 헤맴을 ‘디빵까라 부처님 발아래에서 서원을 세운 때부터(dīpaṅkarapādamūle katābhinīhāro) 이만큼의 세월 동안’이라고 풉니다. 서원을 세우던 그때를 기준으로 보면 긴 윤회는 아직 앞에 놓인 일이라 미래형으로 말하고, 깨달은 지금에서 보면 지난 일이라 주석서가 과거형 saṃsariṃ으로 바꿔 풉니다. 빠다루빠싯디 473의 ‘taṃkālavacanicchayā’(그때를 기준으로 말하고 싶을 때)가 이 뜻입니다.\n  『목갈라나 문법』 6.1도 이 구절을 들어, 동사 꼴이 제 때가 아닌 다른 때에도 쓰인다(kālabyattaya, bāhulaka)고 설명합니다 (M 210쪽).\n\n④ 꾸짖음·놀람 — 어찌 ~한단 말인가\n• 목갈라나 6.3 예문(율장): kathaṃ hi nāma so bhikkhave moghapuriso sabbamattikāmayaṃ kuṭikaṃ karissati? 비구들이여, 어찌 그 어리석은 자가 온통 진흙으로 된 오두막을 짓는단 말인가?\n\n⑤ 조건문의 결과·짐작 — ~할 것이다, ~하겠지\n• 목갈라나 6.8 예문: dakkhiṇena ce gamissati, na sakaṭaṃ pariyābhavissati 남쪽으로 간다면 수레가 부서지지 않을 것이다 (M 213쪽, 15과 원망형 카드에도 있음)\n• 목갈라나 6.12 예문: bhuñjissati bhavaṃ 존자께서 드시겠지요\n\n※ 같은 -ssati 꼴도 문맥에 따라 ‘앞으로 / 다짐 / 그때 / 꾸짖음 / 짐작’으로 읽습니다. 문법 칸에는 꼴대로 ‘미래’라고 적습니다.\n\n■ 보충 근거\n• 1인칭 미래형은 하겠다고 밝히는 말: sabbadhammamūlapariyāyaṃ vo, bhikkhave, desessāmi (MN 1 뿌리에 대한 법문 경) 비구들이여, 모든 법의 뿌리에 대한 법문을 그대들에게 설하겠다. 『맛지마 니까야 주석서』: Desessāmīti desanāpaṭijānanaṃ — desessāmi는 설하겠다고 밝혀 약속하는 말이다 (1권 19쪽).\n• ④의 꾸짖는 미래형은 뜻이 과거입니다: 『율장 주석서』는 그 kuṭikaṃ karissati를 ‘과거의 뜻으로 쓴 미래형(atītatthe anāgatavacanaṃ)’이라 하고 akāsi(지었다)의 뜻이라고 풉니다 (1권 249쪽). 이미 지은 일을 두고 ‘어찌 ~한단 말인가’ 하고 나무라는 말투입니다.\n• 놀람의 예(『목갈라나 문법』 6.3): acchariyaṃ andho nāma pabbatamārohissati 놀랍구나, 눈이 보이지 않는 이가 산에 오르다니 (M 211쪽)\n• yatra(~하다니)와 함께 쓴 미래형도 뜻은 과거: 『디가 니까야 주석서』 "Anussarissatīti idaṃ yatrāti nipātavasena anāgatavacanaṃ, attho panettha atītavasena veditabbo" anussarissati(기억할 것이다)는 yatra 때문에 미래형이지만 뜻은 과거로 알아야 한다. 세존께서는 그 부처님들을 이미 기억하셨다 (2권 18쪽, DN 14 대전기경).' },

  // === 미래형 문법: -e어간 ===
  { type: 'teach-grammar', icon: '🔮', title: '미래형 활용 — -e어간 (coreti)', example: '3인칭: coressati / coressanti\n2인칭: coressasi / coressatha\n1인칭: coressāmi / coressāma', exampleKo: '단수 / 복수', explanation: '-e어간 동사의 미래형:\n어근 + essa + 현재어미\n\ncor(훔치다) → coreti(현재)\ncor + essa + ti = coressati(미래)\n\n다른 예:\n• deseti(설하다) → desessati\n• pūjeti(공양하다) → pūjessati\n• katheti(말하다) → kathessati' },

  // === 미래형 문법: -nā어간 ===
  { type: 'teach-grammar', icon: '🔮', title: '미래형 활용 — -nā어간 (kiṇāti)', example: '3인칭: kiṇissati / kiṇissanti\n2인칭: kiṇissasi / kiṇissatha\n1인칭: kiṇissāmi / kiṇissāma', exampleKo: '단수 / 복수', explanation: '-nā어간 동사의 미래형:\n어간의 장모음 -ā를 떼고 + issa + 어미\n\nkiṇāti(사다): kiṇā- → kiṇ-issati\njānāti(알다): jānā- → jān-issati\nsuṇāti(듣다): suṇā- → suṇ-issati (sossati는 √su에서 직접)' },

  // === 불규칙 미래형 ===
  { type: 'teach-grammar', icon: '⚠️', title: '불규칙 미래형 — 주의!', example: 'gacchati → gamissati\ndadāti → dassati\ntiṭṭhati → ṭhassati\nkaroti → karissati/kāhiti', exampleKo: '가다 → 갈 것이다\n주다 → 줄 것이다\n서다 → 설 것이다\n하다 → 할 것이다', explanation: '불규칙 미래형은 어근이 변합니다:\n\n• gacchati(가다): gam + issa = gamissati\n  — 주로 어근 gam-을 써서 gamissati\n    (현재어간형 gacchissati도 드물게 나옴)\n• dadāti(주다): dā → dassati\n  — 어근 축약\n• tiṭṭhati(서다): ṭhā → ṭhassati\n  — 어근 ṭhā 사용\n• karoti(하다): kar + issa = karissati\n  또는 kāhiti (고형)\n\n이 4개는 반드시 암기!' },

  // === 단어 학습 ===
  { type: 'teach', word: 'pacissati', pronKo: '빠찟사띠', meaning: '요리할 것이다', icon: '🍳', grammar: '미래형 3인칭 단수', baseForm: 'pacati', formNote: '현재: pacati\n미래: pacissati\npac + issa + ti' },
  { type: 'teach', word: 'gamissati', pronKo: '가밋사띠', meaning: '갈 것이다', icon: '🚶', grammar: '미래형 3인칭 단수 (불규칙)', baseForm: 'gacchati', formNote: '현재: gacchati\n미래: gamissati\n어근 gam + issa + ti' },
  { type: 'teach', word: 'dassati', pronKo: '닷사띠', meaning: '줄 것이다', icon: '🎁', grammar: '미래형 3인칭 단수 (불규칙)', baseForm: 'dadāti', formNote: '현재: dadāti / deti\n미래: dassati\n어근 dā → dass + ti' },
  { type: 'teach', word: 'ṭhassati', pronKo: '탓사띠', meaning: '설 것이다', icon: '🧍', grammar: '미래형 3인칭 단수 (불규칙)', baseForm: 'tiṭṭhati', formNote: '현재: tiṭṭhati\n미래: ṭhassati\n어근 ṭhā → ṭhass + ti' },
  { type: 'teach', word: 'karissati', pronKo: '까릿사띠', meaning: '할 것이다', icon: '⚒️', grammar: '미래형 3인칭 단수 (불규칙)', baseForm: 'karoti', formNote: '현재: karoti\n미래: karissati / kāhiti\nkar + issa + ti' },
  { type: 'teach', word: 'coressati', pronKo: '쪼-렛사띠', meaning: '훔칠 것이다', icon: '🦹', grammar: '미래형 3인칭 단수', baseForm: 'coreti', formNote: '현재: coreti\n미래: coressati\ncor + essa + ti' },
  { type: 'teach', word: 'kiṇissati', pronKo: '끼닛사띠', meaning: '살 것이다 (구매)', icon: '🛒', grammar: '미래형 3인칭 단수', baseForm: 'kiṇāti', formNote: '현재: kiṇāti\n미래: kiṇissati\nkiṇ + issa + ti' },
  { type: 'teach', word: 'desessati', pronKo: '데-셋사띠', meaning: '설할 것이다', icon: '📖', grammar: '미래형 3인칭 단수', baseForm: 'deseti', formNote: '현재: deseti\n미래: desessati\ndes + essa + ti', buddhism: 'dhammaṃ desessati = 법을 설할 것이다' },

  // === 예문 ===
  { type: 'verse', pali: 'Buddho dhammaṃ desessati.\nBuddhā dhammaṃ desessanti.', pronKo: '붓도- 담망 데-셋사띠\n붓다- 담망 데-셋산띠', translation: '붓다께서 법을 설할 것이다.\n붓다들께서 법을 설할 것이다.', highlight: ['desessati', 'desessanti'], note: '미래형: -essati(단수) / -essanti(복수)\n-e어간 동사의 미래형 패턴' },
  { type: 'verse', pali: 'Ahaṃ gāmaṃ gamissāmi.\nMayaṃ gāmaṃ gamissāma.', pronKo: '아항 가-망 가밋사-미\n마양 가-망 가밋사-마', translation: '나는 마을에 갈 것이다.\n우리는 마을에 갈 것이다.', highlight: ['gamissāmi', 'gamissāma'], note: '1인칭 미래형: -issāmi(단수) / -issāma(복수)\nahaṃ=나, mayaṃ=우리' },
  { type: 'verse', pali: 'Tvaṃ dānaṃ dassasi.\nTumhe dānaṃ dassatha.', pronKo: '뜨왕 다-낭 닷사시\n뚬헤- 다-낭 닷사타', translation: '너는 보시를 줄 것이다.\n너희는 보시를 줄 것이다.', highlight: ['dassasi', 'dassatha'], note: '2인칭 미래형: dassasi(단수) / dassatha(복수)\ndadāti의 불규칙 미래형' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Samaṇo gāmaṃ gamissati.', options: ['사문은 마을에 갈 것이다', '사문은 마을에 간다', '사문은 마을에서 산다', '사문들은 마을에 갈 것이다'], answer: 0, hint: 'gamissati = gacchati의 미래형 (갈 것이다)' },
  { type: 'quiz', question: '2. Kassako khettamhi ṭhassati.', options: ['농부는 들에 설 것이다', '농부는 들에 서 있다', '농부는 들에서 일한다', '농부들은 들에 설 것이다'], answer: 0, hint: 'ṭhassati = tiṭṭhati의 미래형 (설 것이다)' },
  { type: 'quiz', question: '3. Upāsakā dānaṃ dassanti.', options: ['우바새들은 보시를 줄 것이다', '우바새는 보시를 줄 것이다', '우바새들은 보시를 준다', '우바새들은 보시를 받을 것이다'], answer: 0, hint: 'dassanti = dadāti의 미래형 복수 (줄 것이다)' },
  { type: 'quiz', question: '4. Ahaṃ odanaṃ pacissāmi.', options: ['나는 밥을 요리할 것이다', '나는 밥을 요리한다', '너는 밥을 요리할 것이다', '나는 밥을 먹을 것이다'], answer: 0, hint: 'pacissāmi = pacati의 1인칭 단수 미래형' },
  { type: 'quiz', question: '5. Coro bhaṇḍaṃ coressati.', options: ['도둑은 물건을 훔칠 것이다', '도둑은 물건을 훔친다', '도둑들은 물건을 훔칠 것이다', '도둑은 물건을 버릴 것이다'], answer: 0, hint: 'coressati = coreti의 미래형 (-e어간)' },
  { type: 'quiz', question: '6. Tumhe nagaraṃ gamissatha.', options: ['너희는 도시에 갈 것이다', '너는 도시에 갈 것이다', '너희는 도시에 간다', '우리는 도시에 갈 것이다'], answer: 0, hint: 'gamissatha = 2인칭 복수 미래형, tumhe = 너희' },
  { type: 'quiz', question: '7. Bhūpālo sīlaṃ rakkhissati.', options: ['왕은 계를 지킬 것이다', '왕은 계를 지킨다', '왕들은 계를 지킬 것이다', '왕은 법을 지킬 것이다'], answer: 0, hint: 'rakkhissati = rakkhati의 미래형 (지킬 것이다)' },
  { type: 'quiz', question: '8. Mayaṃ vihāre viharissāma.', options: ['우리는 정사에서 머물 것이다', '나는 정사에서 머물 것이다', '우리는 정사에서 머문다', '우리는 마을에서 머물 것이다'], answer: 0, hint: 'viharissāma = viharati의 1인칭 복수 미래형' },
  { type: 'quiz', question: '9. Manusso bhaṇḍāni kiṇissati.', options: ['사람은 물건들을 살 것이다', '사람은 물건을 판다', '사람들은 물건들을 살 것이다', '사람은 물건들을 산다'], answer: 0, hint: 'kiṇissati = kiṇāti의 미래형 (살 것이다)' },
  { type: 'quiz', question: '10. Satthā dhammaṃ desessati.', options: ['스승은 법을 설할 것이다', '스승은 법을 설한다', '스승들은 법을 설할 것이다', '스승은 법을 들을 것이다'], answer: 0, hint: 'desessati = deseti의 미래형 (-e어간)' },

  // === 마무리 ===
  { type: 'speak', pali: 'Buddho dhammaṃ desessati', pronKo: '붓도- 담망 데-셋사띠', translation: '붓다께서 법을 설하실 것이다.' },
]
