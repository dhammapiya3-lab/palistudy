// 23과: 사역형 -e/-aya/-āpe/-āpaya
import type { StepWithoutId } from './types'

export const LESSON_22: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '23과: 사역형', subtitle: 'Kārita (Causative)', description: '~시키다, ~하게 하다\n\n-e/-aya: pāceti, kāreti\n-āpe/-āpaya: corāpeti, dāpeti\n\n예: pacati(요리한다) → pāceti(요리시킨다)', icon: '👨‍💼' },

  // === 사역형 -e/-aya ===
  { type: 'teach-grammar', icon: '👉', title: '사역형 -e/-aya', example: 'pac(요리하다) → pāceti / pācayati\nbhuj(먹다) → bhojeti / bhojayati\nkar(행하다) → kāreti / kārayati\ndis(가리키다, 보여 주다) → deseti / desayati (가르치다, 설하다)\n※ \'보다\'의 √dis(passati, diṭṭha)와는 다른 어근', exampleKo: '어근 모음 강화 + -eti/-ayati', explanation: '-e/-aya:\n• pāceti = 요리시킨다 (pac → pāc + eti)\n• bhojeti = 먹인다 (bhuj → bhoj + eti)\n• kāreti = 행하게 한다 (kar → kār + eti)\n\n어근의 모음이 강화됩니다:\n• a → ā (pac → pāc)\n• u → o (bhuj → bhoj)\n• i → e (dis → des → deseti, 가리키다·설하다)', detail: '사역형(-e/-aya/-āpe/-āpaya)의 여러 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다.\n\n■ 문법서가 정한 쓰임\n• 『깟짜야나 문법』 438 "Dhātūhi ṇe ṇaya ṇāpe ṇāpayā kāritāni hetvatthe": 네 어미는 ‘시킴(hetu)’의 뜻이다. 누가 무엇을 할 때 다른 이가 ‘해라, 해라’ 하고 말하거나 하는 이를 부리면 kāreti·kārayati·kārāpeti·kārāpayati (M 226쪽)\n• 『목갈라나 문법』 5.16 "Payojakabyāpāre ṇāpi ca": 하는 이를 부리는 이의 동작에 -e·-āpe를 붙인다. ā로 끝나는 어근은 주로 -āpe만(dāpeti), u로 끝나는 어근은 -e만, 나머지는 둘 다 쓴다 (M 178쪽)\n• 『목갈라나 문법』 5.15 "Curādito ṇi": cur 류 동사는 시킴의 뜻 없이 제 뜻(sakattha)으로 -e가 붙는다. 예 corayati 훔친다 (M 178쪽)\n\n① 시킴 — ~하게 하다\n• Saññācikāya pana bhikkhunā kuṭiṃ kārayamānena … (율장 승잔죄 6)\n  스스로 구해서 오두막을 짓게 하는 비구는 …\n  『율장 주석서』는 직접 짓는 이(karonto)도, 짓게 하는 이(kārāpento)도 모두 kārayamānena에 든다고 풉니다 (2권 153쪽).\n\n② 자동사가 타동사로\n• pabbajati 출가하다 → pabbājeti 출가시키다\n  Pabbājetu maṃ bhagavā (MN 82) 세존께서 저를 출가시켜 주소서\n• bhavati 있다 → bhāveti 있게 하다 = 닦다\n  『앙굿따라 니까야 주석서』: bhāvetīti uppādeti vaḍḍheti — 닦는다는 것은 일으키고 늘린다는 뜻 (1권 54쪽)\n\n③ 시킴을 받는 이는 목적격·도구격·소유격\n• 『깟짜야나 문법』 282 "Yo kāreti sa hetu"의 풀이 (M 151쪽)\n  so puriso taṃ purisaṃ kammaṃ kāreti (목적격)\n  so puriso tena purisena kammaṃ kāreti (도구격)\n  so puriso tassa purisassa kammaṃ kāreti (소유격)\n  그 사람이 저 사람에게 일을 시킨다 — 세 가지 모두 같은 뜻\n• 『니룻띠디빠니』도 purisaṃ buddhaṃ vandāpeti purisena vā(사람에게 붓다께 절하게 한다)처럼 목적격과 도구격을 함께 듭니다 (M 170쪽).\n\n④ 사역 꼴이지만 시킴의 뜻이 없는 동사\n• 목갈라나 5.15의 corayati(coreti, 훔친다)처럼 처음부터 -e로 쓰는 동사는 ‘~하게 하다’로 옮기지 않습니다.\n• 앱에서 배우는 deseti(설하다)도 ‘설하게 하다’로 옮기지 않습니다.\n\n⑤ -āpe 이중 사역\n• kāreti 시킨다 → kārāpeti 시키게 한다\n• 깟짜야나 438은 kāreti·kārayati·kārāpeti·kārāpayati를 같은 뜻으로 나란히 들어, -āpe가 늘 ‘두 번 시킴’인 것은 아님을 보여 줍니다. 문맥으로 가립니다.' },

  // === 사역형 -āpe/-āpaya ===
  { type: 'teach-grammar', icon: '👉', title: '사역형 -āpe/-āpaya', example: 'cor(훔치다) → corāpeti (훔치게 시킨다)\nkiṇ(사다) → kiṇāpeti (사게 시킨다)\npac → pācāpeti (요리하게 시킨다)\ndā(주다) → dāpeti / dāpayati (주게 한다)', exampleKo: '어근 + -āpeti', explanation: '-āpe/-āpaya:\n• corāpeti = 훔치게 한다\n• kiṇāpeti = 사게 한다\n• pācāpeti = 요리하게 시킨다\n• dāpeti = 주게 한다 (dā + āpe → dāpe)' },

  // === 단어 학습 ===
  { type: 'teach', word: 'pāceti', pronKo: '빠-쩨-띠', meaning: '요리시키다', icon: '👨‍🍳', grammar: '사역형 (pac)', formNote: 'pac → pāc + eti\n복수: pācenti' },
  { type: 'teach', word: 'bhojeti', pronKo: '보-제-띠', meaning: '먹이다', icon: '🍽️', grammar: '사역형 (bhuj)', formNote: 'bhuj → bhoj + eti\n복수: bhojenti' },
  { type: 'teach', word: 'kāreti', pronKo: '까-레-띠', meaning: '행하게 하다', icon: '👉', grammar: '사역형 (kar)', formNote: 'kar → kār + eti\n복수: kārenti' },
  { type: 'teach', word: 'dāpeti', pronKo: '다-뻬-띠', meaning: '주게 하다', icon: '🤲', grammar: '사역형 (dā)', formNote: 'dā + āpe + ti → dāpeti (-āpe형 사역)\n복수: dāpenti' },
  { type: 'teach', word: 'corāpeti', pronKo: '쪼-라-뻬-띠', meaning: '훔치게 시키다', icon: '🦹', grammar: '사역형 (cor)', formNote: 'cor + āpeti\n복수: corāpenti' },
  { type: 'teach', word: 'kiṇāpeti', pronKo: '끼나-뻬-띠', meaning: '사게 시키다', icon: '🛒', grammar: '사역형 (kiṇ)', formNote: 'kiṇ + āpeti\n복수: kiṇāpenti' },

  // === 예문 7개 ===
  { type: 'verse', pali: 'Mātā dāsiṃ odanaṃ pāceti.', pronKo: '마-따- 다-싱 오-다낭 빠-쩨-띠', translation: '어머니는 하녀에게 밥을 요리시킨다.', highlight: ['pāceti'], note: 'pāceti = 요리시키다 (사역)' },
  { type: 'verse', pali: 'Rājā purise kammaṃ kāreti.', pronKo: '라-자- 뿌리세- 깜망 까-레-띠', translation: '왕은 사람들에게 일을 시킨다.', highlight: ['kāreti'], note: 'kāreti = 행하게 하다 (사역형)' },
  { type: 'verse', pali: 'Upāsako bhikkhū bhojeti.', pronKo: '우빠-사꼬- 빅쿠- 보-제-띠', translation: '우바새는 비구들을 먹인다(공양한다).', highlight: ['bhojeti'], note: 'bhojeti = 먹이다 (사역형)' },
  { type: 'verse', pali: 'Ācariyo sissehi potthake likhāpeti.', pronKo: '아-짜리요- 싯세-히 뽓타께- 리카-뻬-띠', translation: '스승은 제자들에게 책을 쓰게 시킨다.', highlight: ['likhāpeti'], note: 'likhāpeti = 쓰게 시키다 (사역형)' },
  { type: 'verse', pali: 'Pitā puttaṃ dānaṃ dāpeti.', pronKo: '삐따- 뿟땅 다-낭 다-뻬-띠', translation: '아버지는 아들에게 보시를 주게 한다.', highlight: ['dāpeti'], note: 'dāpeti = 주게 하다 (사역)' },
  { type: 'verse', pali: 'Coro purisaṃ dhanaṃ corāpeti.', pronKo: '쪼-로- 뿌리상 다낭 쪼-라-뻬-띠', translation: '도둑은 사람에게 재물을 훔치게 시킨다.', highlight: ['corāpeti'], note: 'corāpeti = 훔치게 시키다 (사역형)' },
  { type: 'verse', pali: 'Seṭṭhī dāsaṃ bhaṇḍāni kiṇāpeti.', pronKo: '셋티- 다-상 반다-니 끼나-뻬-띠', translation: '장자는 하인에게 상품들을 사게 시킨다.', highlight: ['kiṇāpeti'], note: 'kiṇāpeti = 사게 시키다 (사역형)' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Mātā dhītaraṃ odanaṃ pāceti.', options: ['어머니는 딸에게 밥을 요리시킨다', '어머니는 딸과 밥을 요리한다', '딸은 어머니에게 밥을 요리한다', '어머니는 딸의 밥을 요리한다'], answer: 0, hint: 'pāceti = 요리시키다 (사역형)' },
  { type: 'quiz', question: '2. "bhojeti"의 의미는?', options: ['먹이다', '먹다', '먹어야 할', '먹은'], answer: 0, hint: 'bhuj → bhoj + eti (사역형)' },
  { type: 'quiz', question: '3. Rājā purise gehaṃ kāreti.', options: ['왕은 사람들에게 집을 짓게 한다', '왕은 사람들의 집을 짓는다', '사람들은 왕의 집을 짓는다', '왕은 사람들과 집을 짓는다'], answer: 0, hint: 'kāreti = 행하게 하다/짓게 하다' },
  { type: 'quiz', question: '4. "dāpeti"는 어떤 동사의 사역형인가?', options: ['dadāti (주다)', 'passati (보다)', 'dahati (태우다)', 'dhāvati (달리다)'], answer: 0, hint: 'dā(주다) → dāpeti(주게 하다)' },
  { type: 'quiz', question: '5. Ācariyo sissehi gītaṃ gāyāpeti.', options: ['스승은 제자들에게 노래를 부르게 시킨다', '스승은 제자들과 노래를 부른다', '제자들은 스승에게 노래를 부른다', '스승은 제자들의 노래를 듣는다'], answer: 0, hint: 'gāyāpeti = 부르게 시키다 (사역형)' },
  { type: 'quiz', question: '6. Upāsikā samaṇe bhojeti.', options: ['여신도는 사문들을 먹인다', '여신도는 사문들과 먹는다', '사문들은 여신도를 먹인다', '여신도는 사문들을 본다'], answer: 0, hint: 'bhojeti = 먹이다/공양하다' },
  { type: 'quiz', question: '7. "corāpeti"의 의미는?', options: ['훔치게 시키다', '훔치다', '훔친', '훔쳐야 할'], answer: 0, hint: 'cor + āpeti = 사역형' },
  { type: 'quiz', question: '8. Seṭṭhī dāse kammaṃ kāreti.', options: ['장자는 하인들에게 일을 시킨다', '하인들은 장자에게 일을 한다', '장자는 하인들의 일을 한다', '장자는 하인들과 일을 한다'], answer: 0, hint: 'kāreti = 일시키다 (사역형)' },

  // === 마무리 ===
  { type: 'speak', pali: 'Rājā purise kammaṃ kāreti', pronKo: '라-자- 뿌리세- 깜망 까-레-띠', translation: '왕은 사람들에게 일을 시킨다.' },
]
