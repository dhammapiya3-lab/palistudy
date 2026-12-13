// 기초 다지기 '동사 활용' 추가 과 4 — 사역형(bhāveti), 금지(mā + 과거형) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB4: Record<string, GrammarLessonData> = {
  causative: {
    title: '사역형 (bhāveti: 닦다)',
    source: 'Saṃyutta Nikāya 45.2 (SN 45.2)',
    verse: 'ariyaṃ aṭṭhaṅgikaṃ maggaṃ bhāveti, ariyaṃ aṭṭhaṅgikaṃ maggaṃ bahulīkaroti',
    verseKo: '성스러운 팔정도를 닦고, 성스러운 팔정도를 많이 행한다',
    explanation: [
      { title: '사역형이란', content: '‘~하게 하다, ~시키다’를 나타내는 동사 꼴입니다.\n어근 모음을 길게 하고 -e-(-aya-)나 -āpe-(-āpaya-)를 붙여요.\n\nbhavati (있다, 되다) → bhāveti (있게 하다 = 닦다, 키우다)\nkaroti (하다) → kāreti, kārāpeti (하게 하다, 시키다)\nuppajjati (생겨나다) → uppādeti (일으키다)' },
      { title: '문장 나누어 보기', content: 'ariyaṃ aṭṭhaṅgikaṃ maggaṃ = 성스러운 여덟 가지로 된 길을 (단수 목적격)\nbhāveti = 닦는다 (bhavati의 사역형, 3인칭 단수 현재)\nbahulīkaroti = 많이 행한다 (bahulī + karoti)\n\n‘수행’은 마음에 좋은 법이 ‘생겨나게 하는’ 일이라서 사역형 bhāveti를 써요.' },
      { title: '사역형에서 나온 낱말', content: 'bhāvanā = 닦음, 수행 (명사)\nbhāvita = 닦아진 (과거분사)\nbhāvetabba = 닦아야 할 (미래수동분사(의무분사))\n\n초전법륜경: ‘… dukkhanirodhagāminī paṭipadā ariyasaccaṃ bhāvetabba’nti\n(괴로움의 소멸로 이끄는 길의 성스러운 진리는 닦아야 한다)' },
    ],
    table: {
      headers: ['기본 동사', '사역형', '뜻'],
      rows: [
        ['bhavati', 'bhāveti', '있게 하다 → 닦다'],
        ['karoti', 'kāreti, kārāpeti', '하게 하다, 시키다'],
        ['uppajjati', 'uppādeti', '생겨나게 하다 → 일으키다'],
        ['gacchati', 'gameti', '가게 하다'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'bhāveti 는 어느 동사의 사역형?', options: ['bhāsati (말하다)', 'bhavati (있다, 되다)', 'bhuñjati (먹다)'], answer: 1,
        explain: 'bhavati의 모음을 길게(bhā-) 하고 -e-를 붙인 꼴이에요.' },
      { q: 'bhāvetabba 의 뜻은?', options: ['닦여야 할', '닦은', '닦으면서'], answer: 0,
        explain: '-tabba는 미래수동분사(의무분사): 타동사면 ‘~되어야 할’(닦여야 할), 자동사면 ‘~해야 할’(gantabba 가야 할)이에요.' },
      { q: '‘시키다’는 뜻의 -āpe- 꼴은?', options: ['karoti', 'kārāpeti', 'kata'], answer: 1,
        explain: 'karoti → kārāpeti (하게 시키다).' },
    ],
  },
  prohibitive: {
    title: '금지 (mā + 과거형: ~하지 마라)',
    source: 'Majjhima Nikāya 19 (MN 19)',
    verse: 'jhāyatha, bhikkhave, mā pamādattha; mā pacchā vippaṭisārino ahuvattha.',
    verseKo: '비구들이여, 선정을 닦아라, 방일하지 마라. 나중에 후회하는 자가 되지 마라.',
    explanation: [
      { title: 'mā — 금지의 낱말', content: '‘~하지 마라’는 na가 아니라 mā로 나타냅니다.\nmā 뒤에는 보통 과거형이 오지만, 뜻은 과거가 아니라 금지예요.\nmā 뒤에 명령형이 올 때도 있어요.' },
      { title: '문장 나누어 보기', content: 'jhāyatha = 선정을 닦아라 (jhāyati 명령형 2인칭 복수)\nbhikkhave = 비구들이여\nmā pamādattha = 방일하지 마라 (pamajjati 과거형 2인칭 복수)\nmā … ahuvattha = ~이 되지 마라 (hoti 과거형 2인칭 복수)\npacchā = 나중에\nvippaṭisārino = 후회하는 자들 (-in 어간 vippaṭisārin 복수 주격)' },
      { title: 'na와 mā', content: 'na pamajjati = 방일하지 않는다 (사실을 말함)\nmā pamādattha = 방일하지 마라 (말리는 말)\n\n부처님께서 수행처를 보여 주신 뒤 늘 하시던 당부예요. MN 8, MN 19 등에 나옵니다.' },
    ],
    table: {
      headers: ['꼴', '나누어 보기', '뜻'],
      rows: [
        ['jhāyatha', 'jhāyati + -tha (명령형 2인칭 복수)', '선정을 닦아라'],
        ['mā pamādattha', 'mā + pamajjati 과거형 2인칭 복수', '방일하지 마라'],
        ['mā ahuvattha', 'mā + hoti 과거형 2인칭 복수', '~이 되지 마라'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'mā pamādattha 의 뜻은?', options: ['방일하지 않았다', '방일하지 마라', '방일할 것이다'], answer: 1,
        explain: 'mā + 과거형은 과거가 아니라 금지(~하지 마라)를 나타내요.' },
      { q: '‘~하지 마라’에 쓰는 부정어는?', options: ['na', 'mā', 'no'], answer: 1,
        explain: 'na는 사실을 부정, mā는 금지를 나타내요.' },
      { q: 'jhāyatha 의 꼴은?', options: ['명령형 2인칭 복수', '과거형 3인칭 단수', '현재분사'], answer: 0,
        explain: '-tha는 명령형 2인칭 복수 어미. ‘(너희는) 선정을 닦아라’.' },
    ],
  },
}
