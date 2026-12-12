// 기초 다지기 '격변화' 추가 과 4 — 지시대명사(ayaṃ·eso), -as 어간(mano), -in 어간(sukhin) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL4: Record<string, GrammarLessonData> = {
  demonstrative: {
    title: '지시대명사 (ayaṃ, idaṃ, eso)',
    source: 'Saṃyutta Nikāya 56.11 (SN 56.11)',
    verse: 'Idaṃ kho pana, bhikkhave, dukkhaṃ ariyasaccaṃ',
    verseKo: '비구들이여, 이것이 괴로움의 성스러운 진리이다',
    explanation: [
      { title: '‘이것’을 가리키는 두 낱말', content: 'ayaṃ (이 — 바로 눈앞의 것)\n남성 ayaṃ, 여성 ayaṃ, 중성 idaṃ\n\neso (이, 그 — 말하고 있는 것)\n남성 eso(esa), 여성 esā, 중성 etaṃ\n\n둘 다 뒤에 오는 명사와 성·수·격을 맞춥니다.' },
      { title: 'Idaṃ … dukkhaṃ ariyasaccaṃ', content: 'Idaṃ = 이것은 (중성 단수 주격)\nkho pana = 참으로, 그런데 (강조)\nbhikkhave = 비구들이여 (복수 호격)\ndukkhaṃ ariyasaccaṃ = 괴로움의 성스러운 진리 (중성 단수 주격)\n\nariyasacca가 중성이라서 ayaṃ이 아니라 중성 idaṃ을 썼어요.' },
      { title: '경전에서 자주 보는 꼴', content: 'ayaṃ vuccati … (이것을 ~라고 한다) — DN 22\nAnubuddhā ime dhammā (이 법들을 깨달으셨다) — DN 16\nesa dhammo sanantano (이것은 오래된 법칙) — Dhp 5\nEtāni, bhikkhave, rukkhamūlāni (비구들이여, 이것들은 나무 아래이다) — MN 19\n\neso의 꼴은 so·sā·taṃ 앞에 e-를 붙인 것과 같아요: eso, esā, etaṃ / ete, etā, etāni' },
    ],
    table: {
      headers: ['격', '남성', '여성', '중성'],
      rows: [
        ['단수 주격', 'ayaṃ', 'ayaṃ', 'idaṃ, imaṃ'],
        ['단수 목적격', 'imaṃ', 'imaṃ', 'idaṃ, imaṃ'],
        ['단수 도구격', 'iminā, anena', 'imāya', 'iminā, anena'],
        ['단수 여격·소유격', 'imassa, assa', 'imissā, assā, imāya', 'imassa, assa'],
        ['단수 처소격', 'imasmiṃ, asmiṃ', 'imissaṃ, assaṃ', 'imasmiṃ, asmiṃ'],
        ['복수 주격', 'ime', 'imā, imāyo', 'imāni'],
        ['복수 소유격', 'imesaṃ, esaṃ', 'imāsaṃ', 'imesaṃ, esaṃ'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'Idaṃ … ariyasaccaṃ 에서 idaṃ 이 중성인 까닭은?', options: ['문장 맨 앞이라서', 'ariyasacca가 중성이라서', '복수라서'], answer: 1,
        explain: '지시대명사는 가리키는 명사와 성·수·격을 맞춰요. sacca(진리)는 중성.' },
      { q: 'Anubuddhā ime dhammā 의 ime 는?', options: ['남성 복수 주격 ‘이것들’', '여성 단수 목적격', '단수 도구격'], answer: 0,
        explain: 'ime는 ayaṃ의 남성 복수 주격. dhammā(남성 복수)와 맞춰요.' },
      { q: '‘이것은’(중성 단수 주격, eso 계열)은?', options: ['esā', 'etaṃ', 'ete'], answer: 1,
        explain: 'eso(남성) · esā(여성) · etaṃ(중성). ete는 남성 복수예요.' },
    ],
  },
  'declension-as': {
    title: '-as 어간 (mano, manasā)',
    source: 'Dhammapada 1',
    verse: 'Manasā ce paduṭṭhena, bhāsati vā karoti vā',
    verseKo: '만약 더럽혀진 마음으로 말하거나 행동하면',
    explanation: [
      { title: '-as 어간이란', content: 'mano(마음)의 원래 어간은 manas입니다.\n주격은 -o로 끝나 남성 -a 어간처럼 보이지만, 몇몇 격에 -as- 가 드러나요.\n\n같은 무리: ceto(마음, cetas), vaco(말, vacas), tapo(고행, tapas), yaso(명성, yasas), tejo(불, 위력, tejas), siro(머리, siras)' },
      { title: 'Manasā ce paduṭṭhena', content: 'Manasā = 마음으로 (manas 단수 도구격 -asā)\nce = 만약 ~이면\npaduṭṭhena = 더럽혀진 (paduṭṭha 단수 도구격 — manasā를 꾸밈)\nbhāsati vā karoti vā = 말하거나 행동하거나\n\n※ 형용사 paduṭṭhena는 -a 어간 꼴(-ena)이지만 같은 도구격이라 manasā와 짝이 돼요.' },
      { title: '-as 꼴이 드러나는 곳', content: '도구격 -asā: manasā, cetasā, vacasā, sirasā, tejasā\n여격·소유격 -aso: manaso, cetaso\n처소격 -asi: manasi (manasi karoti → 마음에 잡도리하다, 주의를 기울이다)\n\n그 밖의 격과 복수는 대개 -a 어간처럼 변해요(manena, mane, manā …).' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'mano, manaṃ', 'manā'],
        ['목적격', 'mano, manaṃ', 'mane'],
        ['도구격', 'manasā, manena', 'manehi'],
        ['여격·소유격', 'manaso, manassa', 'manānaṃ'],
        ['탈격', 'manasā, manamhā', 'manehi'],
        ['처소격', 'manasi, mane', 'manesu'],
        ['호격', 'mano!, mana!', 'manā!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'Manasā 의 격은?', options: ['주격', '도구격 (마음으로)', '처소격'], answer: 1,
        explain: '-asā는 -as 어간의 단수 도구격. ‘마음으로’.' },
      { q: 'mano 의 사전 어간은?', options: ['mana', 'manas', 'mano'], answer: 1,
        explain: 'mano는 -as 어간 manas의 주격 단수예요.' },
      { q: '‘마음에’(단수 처소격)는?', options: ['manasi', 'manaso', 'manasā'], answer: 0,
        explain: 'manasi(처소격). manaso는 여격·소유격, manasā는 도구격·탈격.' },
    ],
  },
  'declension-in': {
    title: '-in 어간 (sukhī, sukhino)',
    source: 'Khuddakapāṭha 9 자애경 (Khp 9)',
    verse: 'Sukhinova khemino hontu, sabbasattā bhavantu sukhitattā.',
    verseKo: '행복하거나 안온하기를, 모든 중생이 행복한 마음이기를',
    explanation: [
      { title: '-in 어간이란', content: '‘~을 지닌 (이)’를 뜻하는 낱말이 많습니다.\nsukhin(행복한), medhāvin(지혜로운), hatthin(코끼리 — 손(코)을 지닌), pāṇin(생명 있는 것), vippaṭisārin(후회하는)\n주격 단수는 -ī: sukhī, medhāvī, hatthī, pāṇī' },
      { title: 'Sukhinova khemino hontu', content: 'Sukhinova = sukhino + va\nsukhino = 행복한 (이들이) — sukhin 복수 주격 -ino\nva = 또는 (vā의 짧은 꼴)\nkhemino = 안온한 (이들이) — khemin 복수 주격\nhontu = ~이기를 (hoti 명령형 3인칭 복수)\n\n-ino는 소유격 단수와 꼴이 같아서 헷갈리기 쉬워요. 여기서는 동사 hontu의 주어라서 주격 복수로 읽어요.' },
      { title: '꼴이 같은 자리', content: '-ino는 세 자리에 나옵니다.\n· 단수 여격·소유격: sukhino (행복한 이의)\n· 복수 주격: sukhino (행복한 이들이)\n· 복수 목적격: sukhino (행복한 이들을)\n\n-ī도 단수 주격(sukhī)와 복수 주격·목적격(sukhī)에 함께 쓰여요.' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'sukhī', 'sukhino, sukhī'],
        ['목적격', 'sukhinaṃ, sukhiṃ', 'sukhino, sukhī'],
        ['도구격', 'sukhinā', 'sukhīhi'],
        ['여격', 'sukhino, sukhissa', 'sukhīnaṃ'],
        ['탈격', 'sukhinā, sukhismā', 'sukhīhi'],
        ['소유격', 'sukhino, sukhissa', 'sukhīnaṃ'],
        ['처소격', 'sukhini, sukhismiṃ', 'sukhīsu'],
        ['호격', 'sukhi!', 'sukhino!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'Sukhinova khemino hontu 의 sukhino 는?', options: ['단수 소유격 ‘행복한 이의’', '복수 주격 ‘행복한 이들이’', '단수 처소격'], answer: 1,
        explain: '동사 hontu(3인칭 복수)의 주어라서 주격 복수예요.' },
      { q: 'hatthī(코끼리)의 사전 어간은?', options: ['hatthi', 'hatthin', 'hattha'], answer: 1,
        explain: 'hatthī는 -in 어간 hatthin의 주격 단수예요.' },
      { q: '-in 어간 단수 주격 어미는?', options: ['-ī', '-o', '-aṃ'], answer: 0,
        explain: 'sukhī, medhāvī, hatthī 처럼 -ī로 끝나요.' },
    ],
  },
}
