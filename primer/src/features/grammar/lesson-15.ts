// 16과: 명령형 (Imperative) — 명령 + 금지(mā)
// 교재 16과 완전 수록
import type { StepWithoutId } from './types'

const V_IMP = 'Caratha, bhikkhave, cārikaṃ bahujanahitāya.'
const V_IMP_K = '비구들이여, 많은 사람의 이익을 위해 편력하라.'

export const LESSON_15: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '16과: 명령형', subtitle: 'Pañcamī vibhatti (Imperative)', description: '명령형: ~하라, ~하시오\n금지형: mā + 명령형 = ~하지 마라\n\n3인칭: pacatu / pacantu\n2인칭: paca(pacāhi) / pacatha\n1인칭: pacāmi / pacāma\n\n경전: "Caratha, bhikkhave!\n(비구들이여, 편력하라!)"', icon: '📣' },

  // === 경전 구절 ===
  { type: 'verse', pali: V_IMP, pronKo: '짜라타 빅카웨- 짜-리깡 바후자나히따-야', translation: V_IMP_K, highlight: ['Caratha', 'bhikkhave'], note: 'caratha = carati(다니다, 유행하다)의 명령형 2인칭 복수\ncārikaṃ = 편력(遍歷)을\nbahujanahitāya = 많은 사람(bahujana)의 이익(hita)을 위해\n— 최초 전법 선언(Mv 1.11.1)' },

  // === 명령형 문법 ===
  { type: 'teach-grammar', icon: '📢', title: '명령형 활용 — pacati 기준', example: '3인칭: pacatu / pacantu\n2인칭: paca (pacāhi) / pacatha\n1인칭: pacāmi / pacāma', exampleKo: '단수 / 복수', explanation: '명령형 인칭별 어미:\n\n인칭 | 단수 | 복수\n3인칭 | -atu/-etu | -antu/-entu\n2인칭 | -a/-āhi | -atha\n1인칭 | -āmi | -āma\n\n인칭별 의미:\n• 3인칭 명령형 = ~하게 하라 / ~하기를! (기원)\n• 2인칭 단수 두 형태:\n  - paca = 짧은 형 (일상적)\n  - pacāhi = 긴 형 (뜻 차이 없는 이형)\n• 1인칭 명령형 = "~합시다" (청유)', detail: '명령형의 여러 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다.\n\n■ 문법서가 정한 쓰임\n• 『깟짜야나 문법』 415 "Āṇatyāsiṭṭhe’nuttakāle pañcamī": 명령(āṇatti)과 축원(āsiṭṭha)에, 지나가지 않은 때(지금·앞으로)에 명령형을 쓴다. 예 karotu kusalaṃ 선을 행하라 · sukhaṃ te hotu 그대에게 행복이 있기를 (M 218쪽)\n• 『빠다루빠싯디』 451은 축원을 ‘아직 얻지 못한 바라는 일을 바라는 것’이라 풀고, 바람(patthanā)·때가 됨(pattakāla) 등에도 쓴다고 덧붙입니다 (M 268쪽).\n• 『목갈라나 문법』 6.10은 물음·바람·지시·심부름·허락·때가 됨에 쓴다고 하고 예를 듭니다 (M 214쪽).\n  dadāhi me 제게 주십시오 (바람) · uddisatu bhante bhagavā bhikkhūnaṃ pātimokkhaṃ 존자시여, 세존께서 비구들에게 빠띠목카를 외워 주소서 (지시) · gaccha bhaṇe gāmaṃ 여보게, 마을로 가게 (심부름) · evaṃ karohi 이렇게 해도 좋다 (허락) · kālo-yaṃ te mahāvīra, uppajja mātukucchiyaṃ 대영웅이시여, 지금이 그대의 때이니 어머니 태에 드소서 (때가 됨)\n\n① 명령·권고 — ~하라 (2인칭)\n• Handa dāni, bhikkhave, āmantayāmi vo, vayadhammā saṅkhārā appamādena sampādethā (DN 16)\n  자, 비구들이여, 이제 그대들에게 말하노니, 형성된 것들은 사라지기 마련이다. 방일하지 말고 (목표를) 이루어라\n\n② 정중한 청 — ~해 주소서 (윗사람을 3인칭으로)\n• Desetu, bhante, bhagavā dhammaṃ, desetu sugato dhammaṃ (DN 14)\n  존자시여, 세존께서 법을 설해 주소서, 선서께서 법을 설해 주소서\n• Adhivāsetu me bhavaṃ gotamo svātanāya bhattaṃ saddhiṃ bhikkhusaṅghena (DN 5)\n  고따마 존자께서는 비구 승가와 함께 내일 제 공양을 받아 주소서\n• Pabbājetu maṃ bhagavā (MN 82) 세존께서 저를 출가시켜 주소서\n• 듣는 이를 ‘그대’로 부르지 않고 ‘세존께서’처럼 3인칭으로 말해 높이는 표현입니다.\n\n③ 축원·바람 — ~하기를!\n• Sabbasattā bhavantu sukhitattā (Khp 9 자애경) 모든 존재가 행복하기를!\n  깟짜야나 415의 ‘축원(āsiṭṭha)’에 해당합니다.\n\n④ 함께하자는 권유 — ~합시다 (1인칭 복수)\n• Handa mayaṃ, āvuso, dhammañca vinayañca saṅgāyāma (율장 소품 11 첫째 결집)\n  자, 벗들이여, 우리 법과 율을 함께 외웁시다\n\n⑤ 승가에 알리는 말 — 갈마문\n• Suṇātu me, bhante, saṅgho (MN 104 등)\n  존자들이시여, 승가는 제 말을 들어 주십시오\n\n⑥ 금지 — mā와 함께 (다음 카드)\n• 『목갈라나 문법』 6.13은 mā와 함께 과거형(aorist) 등도 쓴다고 밝힙니다. 예 mā su punapi evarūpamakāsi 다시는 이런 일을 하지 말라 (M 215쪽)' },

  // === 금지형 ===
  { type: 'teach-grammar', icon: '🚫', title: '금지형 — mā + 명령형', example: 'mā gaccha = 가지 마라\nmā gacchatha = 가지 마라 (복수)\nmā bhāyatha = 두려워하지 마라', exampleKo: 'mā + 동사 명령형 = ~하지 마라', explanation: '금지형 구성:\nmā + 명령형 (또는 원망형·과거형 aorist)\n\n예문:\n• mā paca = 요리하지 마라\n• mā pacantu = 그들이 요리하지 않게 하라 (3인칭 복수)\n• mā gacchatha = 가지 마라 (너희)\n\n경전 용례:\n• mā bhāyatha = 두려워하지 마라\n• mā pamādamanuyuñjetha (Dhp 27)\n  (= mā pamādaṃ anuyuñjetha) = 방일에 빠지지 마라\n  ※ anuyuñjetha는 명령형이 아니라 원망형(-etha)입니다.\n  mā는 명령형·원망형·과거형(aorist)과 함께 금지를 나타냅니다.\n\nmā는 보통 절 앞쪽에 오며, 동사와 떨어져 있을 수 있습니다(mā pāpaṃ karohi).' },

  // === 단어 학습 ===
  { type: 'teach', word: 'pacatu', pronKo: '빠짜뚜', meaning: '그가 요리하게 하라', icon: '🍳', grammar: '명령형 3인칭 단수', baseForm: 'pacati', formNote: '현재: pacati\n명령: pacatu (3인칭)\n복수: pacantu' },
  { type: 'teach', word: 'gaccha / gacchāhi', pronKo: '갓차 / 갓차-히', meaning: '가라!', icon: '🚶', grammar: '명령형 2인칭 단수', baseForm: 'gacchati', formNote: '현재: gacchati\n명령: gaccha / gacchāhi\n복수: gacchatha' },
  { type: 'teach', word: 'tiṭṭha / tiṭṭhāhi', pronKo: '띳타 / 띳타-히', meaning: '서라! 멈춰라!', icon: '✋', grammar: '명령형 2인칭 단수', baseForm: 'tiṭṭhati', formNote: '현재: tiṭṭhati\n명령: tiṭṭha\n복수: tiṭṭhatha' },
  { type: 'teach', word: 'dehi / detha', pronKo: '데-히 / 데-타', meaning: '주어라!', icon: '🤲', grammar: '명령형 2인칭', baseForm: 'dadāti', formNote: '현재: dadāti/deti\n명령 단수: dehi\n명령 복수: detha' },
  { type: 'teach', word: 'karohi / karotha', pronKo: '까로-히 / 까로-타', meaning: '행하라!', icon: '⚒️', grammar: '명령형 2인칭', baseForm: 'karoti', formNote: '현재: karoti\n명령 단수: karohi\n명령 복수: karotha\n3인칭: karotu/karontu' },
  { type: 'teach', word: 'suṇāhi / suṇātha', pronKo: '수나-히 / 수나-타', meaning: '들어라!', icon: '👂', grammar: '명령형 2인칭', baseForm: 'suṇāti', formNote: '현재: suṇāti\n명령 단수: suṇāhi\n명령 복수: suṇātha' },
  { type: 'teach', word: 'mā', pronKo: '마-', meaning: '~하지 마라 (금지)', icon: '🚫', grammar: '금지 불변화사', baseForm: 'mā', formNote: 'mā + 명령형 = 금지\nmā gaccha = 가지 마라' },
  { type: 'teach', word: 'bhāyati', pronKo: '바-야띠', meaning: '두려워하다', icon: '😨', grammar: '동사 · 현재 3인칭 단수', baseForm: 'bhāyati', formNote: '복수: bhāyanti\n명령: bhāya / bhāyatha\nmā bhāyatha = 두려워하지 마라' },

  // === 예문 (단수+복수+금지) ===
  { type: 'verse', pali: 'Bhikkhu, dhammaṃ suṇāhi!\nBhikkhave, dhammaṃ suṇātha!', pronKo: '빅쿠, 담망 수나-히\n빅카웨-, 담망 수나-타', translation: '비구여, 법을 들어라!\n비구들이여, 법을 들어라!', highlight: ['suṇāhi', 'suṇātha'], note: '2인칭 명령형: suṇāhi(단수) / suṇātha(복수)' },
  { type: 'verse', pali: 'Dānaṃ dadātu so.\nDānaṃ dadantu te.', pronKo: '다-낭 다다-뚜 소-\n다-낭 다단뚜 떼-', translation: '그가 보시를 하기를!\n그들이 보시를 하기를!', highlight: ['dadātu', 'dadantu'], note: '3인칭 명령형 = ~하게 하라 / ~하기를! (기원)\ndadātu(단수) / dadantu(복수)\nso=그, te=그들' },
  { type: 'verse', pali: 'Mā pāpaṃ karohi!\nMā pāpāni karotha!', pronKo: '마- 빠-빵 까로-히\n마- 빠-빠-니 까로-타', translation: '악을 행하지 마라!\n악들을 행하지 마라!', highlight: ['Mā', 'karohi', 'karotha'], note: 'mā + 명령형 = 금지\nkarohi(단수) / karotha(복수)' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Bhikkhu, vihāraṃ gacchāhi!', options: ['비구여, 정사에 가라!', '비구들이여, 정사에 가라!', '비구여, 정사에 간다', '비구여, 정사에 가지 마라!'], answer: 0, hint: 'gacchāhi = 명령형 2인칭 단수 (긴 형)' },
  { type: 'quiz', question: '2. Mā bhāyatha, upāsakā!', options: ['두려워하지 마라, 우바새들이여!', '두려워하라, 우바새들이여!', '두려워하지 마라, 우바새여!', '두려워하지 않는다, 우바새들이여!'], answer: 0, hint: 'mā + bhāyatha(명령 복수) = 두려워하지 마라' },
  { type: 'quiz', question: '3. Dānaṃ dehi, upāsaka!', options: ['보시를 주어라, 우바새여!', '보시를 주어라, 우바새들이여!', '보시를 주지 마라, 우바새여!', '보시를 줬다, 우바새여!'], answer: 0, hint: 'dehi = dadāti의 명령형 2인칭 단수' },
  { type: 'quiz', question: '4. Samaṇā dhammaṃ desentu.', options: ['사문들이 법을 설하게 하라', '사문은 법을 설하게 하라', '사문들은 법을 설한다', '사문들이 법을 설할 것이다'], answer: 0, hint: 'desentu = deseti의 명령형 3인칭 복수' },
  { type: 'quiz', question: '5. Mā pāpaṃ karohi!', options: ['악을 행하지 마라!', '악을 행하라!', '악을 행하지 않는다', '악을 행해야 한다'], answer: 0, hint: 'mā + karohi = 행하지 마라 (금지형)' },
  { type: 'quiz', question: '6. Kumāra, udakaṃ āharāhi!', options: ['소년이여, 물을 가져오라!', '소년들이여, 물을 가져오라!', '소년이여, 물을 마셔라!', '소년이여, 물을 가져오지 마라!'], answer: 0, hint: 'āharāhi = āharati의 명령형 2인칭 단수' },
  { type: 'quiz', question: '7. Gāmaṃ gacchāma.', options: ['마을에 갑시다', '마을에 갔다', '마을에 가라', '마을에 갈 것이다'], answer: 0, hint: 'gacchāma = 1인칭 복수 명령형 (청유: ~합시다)\n※ 현재 1인칭 복수(우리는 간다)와 형태가 같아 문맥으로 구분' },
  { type: 'quiz', question: '8. Bhikkhave, mā pamādaṃ anuyuñjatha!', options: ['비구들이여, 방일에 빠지지 마라!', '비구여, 방일에 빠지지 마라!', '비구들이여, 방일에 빠져라!', '비구들이여, 방일에 빠지지 않는다!'], answer: 0, hint: 'mā + anuyuñjatha = ~에 빠지지 마라(금지 복수)' },
  { type: 'quiz', question: '9. So sīlaṃ rakkhatu.', options: ['그가 계를 지키게 하라', '그는 계를 지킨다', '그가 계를 지킬 것이다', '그들이 계를 지키게 하라'], answer: 0, hint: 'rakkhatu = 명령형 3인칭 단수, so=그' },
  { type: 'quiz', question: '10. Caratha, bhikkhave, cārikaṃ!', options: ['비구들이여, 편력하라!', '비구여, 편력하라!', '비구들이여, 편력하지 마라!', '비구들이여, 편력할 것이다!'], answer: 0, hint: 'caratha = carati의 명령형 2인칭 복수' },

  // === 마무리 ===
  { type: 'speak', pali: 'Caratha, bhikkhave, cārikaṃ bahujanahitāya', pronKo: '짜라타 빅카웨- 짜-리깡 바후자나히따-야', translation: '비구들이여, 많은 사람의 이익을 위해 편력하라.' },
]
