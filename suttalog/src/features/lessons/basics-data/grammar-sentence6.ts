// 기초 다지기 '문장 구조' 추가 과 6 — 강조하는 작은 낱말 eva·pi·kho·hi (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: Dhp 5, SN 56.11, Khp 1, MN 1
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE6: Record<string, GrammarLessonData> = {
  emphasis: {
    title: '강조하는 작은 낱말 (eva, pi, kho, hi)',
    source: 'Dhammapada 5 (Dhp 5) · SN 56.11 · Khp 1 · MN 1',
    verse: 'Na hi verena verāni, sammantīdha kudācanaṃ; Averena ca sammanti, esa dhammo sanantano.',
    verseKo: '참으로 이 세상에서 원한은 원한으로 결코 그치지 않는다. 원한 없음으로 그친다. 이것은 오래된 법이다.',
    explanation: [
      { title: 'hi — 참으로, 왜냐하면', content: 'hi는 혼자 문장 첫머리에 오지 못하고 첫 낱말 뒤에 놓입니다.\n\nNa hi verena verāni = 참으로 원한은 원한으로 (그치지) 않는다\nna = ~않다 · hi = 참으로\n\n앞 문장의 까닭을 댈 때는 ‘왜냐하면’으로 옮겨요.\n\nsammantīdha = sammanti + idha (그친다 + 이 세상에서)' },
      { title: 'eva — 바로, 오직 (붙으면 모양이 바뀜)', content: 'eva는 앞 낱말에 붙으며 소리가 바뀌곤 합니다.\n\nAyameva ariyo aṭṭhaṅgiko maggo (SN 56.11)\nayameva = ayaṃ + eva: 바로 이것 (ṃ이 모음 앞에서 m)\n\n모음 뒤에서는 e가 떨어져 va만 남기도 해요.\n짧은 va(바로·처럼)와 긴 vā(또는)를 헷갈리지 마세요.' },
      { title: 'pi (api) — ~도, ~조차', content: 'pi도 앞 낱말에 붙습니다. 앞이 ṃ이면 m으로 바뀌어요.\n\nDutiyampi buddhaṃ saraṇaṃ gacchāmi (Khp 1)\ndutiyampi = dutiyaṃ + pi: 두 번째로도\n\njātipi dukkhā (SN 56.11)\njātipi = jāti + pi: 태어남도 괴로움이다' },
      { title: 'kho · pana — 문장 둘째 자리', content: 'kho(참으로)와 pana(그런데)는 문장 두 번째 자리에 와서 말의 흐름을 잡아 줍니다.\n우리말로는 옮기지 않는 일이 많아요.\n\nTatra kho bhagavā bhikkhū āmantesi (MN 1)\n= 거기서 세존께서 비구들을 부르셨다\n\nIdaṃ kho pana, bhikkhave, dukkhaṃ ariyasaccaṃ (SN 56.11)\n= 비구들이여, 이것이 괴로움의 성스러운 진리이다' },
    ],
    table: {
      headers: ['꼴', '나누어 보기', '뜻'],
      rows: [
        ['na hi', 'na + hi', '참으로 ~않다 (Dhp 5)'],
        ['ayameva', 'ayaṃ + eva', '바로 이것 (SN 56.11)'],
        ['dutiyampi', 'dutiyaṃ + pi', '두 번째로도 (Khp 1)'],
        ['jātipi', 'jāti + pi', '태어남도 (SN 56.11)'],
        ['tatra kho', 'tatra + kho', '거기서 (참으로) (MN 1)'],
        ['sammantīdha', 'sammanti + idha', '이 세상에서 그친다 (Dhp 5)'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'ayameva 를 나누면?', options: ['ayaṃ + eva', 'aya + meva', 'ayam + va'], answer: 0,
        explain: 'ṃ이 모음 e 앞에서 m으로 바뀌어 붙었어요: 바로 이것.' },
      { q: 'dutiyampi 의 pi 가 더하는 뜻은?', options: ['~도', '~처럼', '~하지 마라'], answer: 0,
        explain: 'pi(api)는 ‘~도, ~조차’. dutiyampi = 두 번째로도.' },
      { q: 'Na hi verena verāni 에서 hi 의 자리는?', options: ['문장 맨 앞', '첫 낱말 바로 뒤', '문장 맨 끝'], answer: 1,
        explain: 'hi·kho·pana 같은 낱말은 문장 첫머리에 오지 못하고 첫 낱말 뒤에 놓여요.' },
    ],
  },
}
