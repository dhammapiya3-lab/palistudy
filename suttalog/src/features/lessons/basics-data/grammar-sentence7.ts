// 기초 다지기 '문장 구조' 추가 과 7 — 부정 접두사 a- · an- (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: SN 22.59, Dhp 5, Dhp 21, Dhp 183, Khp 5, SN 56.11
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE7: Record<string, GrammarLessonData> = {
  'negative-prefix': {
    title: '부정 접두사 (a-, an-: anicca, anattā)',
    source: 'Saṃyutta Nikāya 22.59 (SN 22.59) · Dhp 5 · Dhp 21 · Dhp 183 · Khp 5 · SN 56.11',
    verse: 'Rūpaṃ, bhikkhave, anattā.',
    verseKo: '비구들이여, 물질은 자아가 아니다.',
    explanation: [
      { title: 'na와 a-는 어떻게 다를까', content: 'na는 따로 떨어진 낱말로 문장(주로 동사)을 부정해요.\nna sevitabbā = 가까이해서는 안 된다 (SN 56.11)\n\na-·an-은 낱말 앞에 붙어 그 낱말의 뜻을 뒤집어요.\n우리말의 ‘무(無)·불(不)·비(非)’와 비슷해요.\nattā (자아) → anattā (자아가 아님, 무아)' },
      { title: '자음 앞에서는 a-', content: 'nicca (항상한) → anicca (무상한)\nanicca는 a + nicca예요. an- + icca가 아니에요!\n\nkaraṇa (행함) → akaraṇa (행하지 않음)\nSabbapāpassa akaraṇaṃ (Dhp 183) = 모든 악을 행하지 않음\n\nvera (원한) → avera (원한 없음)\nAverena ca sammanti (Dhp 5) = 원한 없음으로 그친다\n\nsevanā (가까이함) → asevanā (가까이하지 않음)\nAsevanā ca bālānaṃ (Khp 5) = 어리석은 이들을 가까이하지 않음' },
      { title: '자음이 겹치기도 해요', content: 'a- 뒤에서 첫 자음이 겹쳐지는 낱말이 있어요.\n\npamāda (방일) → appamāda (불방일)\nAppamādo amatapadaṃ (Dhp 21) = 불방일은 불사의 길\n\npaṭivattiya (되돌릴 수 있는) → appaṭivattiya (되돌릴 수 없는)\nanuttaraṃ dhammacakkaṃ pavattitaṃ appaṭivattiyaṃ (SN 56.11)\n= 위없는 법의 바퀴가 굴려졌으니, 되돌릴 수 없다' },
      { title: '모음 앞에서는 an-', content: '낱말이 모음으로 시작하면 n이 들어가 an-이 돼요.\n\nattā (자아) → an + attā = anattā (무아)\nuttara (더 높은) → an + uttara = anuttara (위없는)\n\n그래서 a- 뒤에 n이 보이면 둘 중 하나예요.\n원래 낱말이 n으로 시작하거나(a-nicca),\n모음 앞에 들어간 n이거나(an-attā)' },
    ],
    table: {
      headers: ['낱말', '나누어 보기', '뜻'],
      rows: [
        ['anattā', 'an + attā', '자아가 아님, 무아 (SN 22.59)'],
        ['anicca', 'a + nicca', '무상한 (SN 22.59)'],
        ['anuttara', 'an + uttara', '위없는 (SN 56.11)'],
        ['akaraṇaṃ', 'a + karaṇa', '행하지 않음 (Dhp 183)'],
        ['averena', 'a + vera', '원한 없음으로 (Dhp 5)'],
        ['asevanā', 'a + sevanā', '가까이하지 않음 (Khp 5)'],
        ['appamādo', 'a + (p)pamāda', '불방일 (Dhp 21)'],
        ['appaṭivattiyaṃ', 'a + (p)paṭivattiya', '되돌릴 수 없는 (SN 56.11)'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'anicca 를 바르게 나눈 것은?', options: ['a + nicca', 'an + icca', 'ani + cca'], answer: 0,
        explain: 'nicca(항상한)가 자음 n으로 시작하므로 a-가 붙어요: anicca 무상한.' },
      { q: 'anuttara 에 n 이 들어간 까닭은?', options: ['uttara가 모음으로 시작해서', '뜻을 강조하려고', '복수라서'], answer: 0,
        explain: '모음 앞에서는 an-: an + uttara = 위없는.' },
      { q: 'appamādo 의 뜻은?', options: ['방일', '불방일', '큰 방일'], answer: 1,
        explain: 'a + pamāda, 자음 p가 겹쳐 appamāda = 방일하지 않음 (Dhp 21).' },
    ],
  },
}
