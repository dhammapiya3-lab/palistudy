// 기초 다지기 '동사 활용' 추가 과 3 — 수동태(vuccati), 있다·이다(atthi, hoti) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB3: Record<string, GrammarLessonData> = {
  passive: {
    title: '수동태 (vuccati: ~라고 불린다)',
    source: 'Dīgha Nikāya 22 대념처경',
    verse: 'ayaṃ vuccati, bhikkhave, sammādiṭṭhi',
    verseKo: '비구들이여, 이것을 바른 견해라고 한다',
    explanation: [
      { title: '수동태 만드는 법', content: '어근에 -ya- 또는 -iya-를 넣고 현재형 어미를 붙입니다.\n‘~된다, ~받는다’는 뜻이 됩니다.\nvatti/vadati(말하다) → vuccati (말해진다, 불린다)\npassati(보다, √dis) → dissati (보인다)\nlabhati(얻다) → labbhati (얻어진다)\nkaroti(하다) → karīyati, kayirati (행해진다)' },
      { title: '문장 나누어 보기', content: 'ayaṃ (이것이, 지시대명사 여성 주격 — sammādiṭṭhi에 맞춤)\nvuccati (불린다, 수동태 3인칭 단수)\nbhikkhave (비구들이여, 호격)\nsammādiṭṭhi (바른 견해라고, 여성 주격)\n\n수동태 문장에서는 ‘무엇이라고 불리는지’도 주격으로 씁니다.' },
      { title: '누구에 의해? — 도구격', content: '행한 사람은 도구격으로 나타냅니다.\nSvākkhāto bhagavatā dhammo (세존에 의해 잘 설해진 법)\n과거의 수동은 과거분사(-ta)로 많이 씁니다: sutaṃ, desito, akkhāto' },
    ],
    table: {
      headers: ['능동 (하다)', '수동 (되다)', '뜻'],
      rows: [
        ['vadati', 'vuccati', '말해진다, 불린다'],
        ['passati', 'dissati', '보인다'],
        ['labhati', 'labbhati', '얻어진다'],
        ['karoti', 'karīyati, kayirati', '행해진다'],
        ['jānāti', 'ñāyati', '알려진다'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'vuccati 의 뜻은?', options: ['말한다', '불린다(말해진다)', '말할 것이다'], answer: 1,
        explain: 'vadati(말하다)의 수동태. ‘ayaṃ vuccati …’ = 이것을 …라고 한다.' },
      { q: '수동태 문장에서 ‘~에 의해’를 나타내는 격은?', options: ['도구격', '목적격', '처소격'], answer: 0,
        explain: 'bhagavatā(세존에 의해)처럼 도구격을 씁니다.' },
      { q: 'dissanti 의 뜻은?', options: ['(그들이) 본다', '(그들이) 보인다', '(그들이) 보았다'], answer: 1,
        explain: 'dissati(보인다)의 3인칭 복수. 능동 ‘본다’는 passanti.' },
    ],
  },
  'atthi-hoti': {
    title: '있다·이다 (atthi, hoti)',
    source: 'Udāna 8.3 (열반에 관한 세 번째 경)',
    verse: 'Atthi, bhikkhave, ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ.',
    verseKo: '비구들이여, 태어나지 않고, 생겨나지 않고, 만들어지지 않고, 형성되지 않은 것이 있다.',
    explanation: [
      { title: 'atthi와 hoti', content: 'atthi — 있다, 존재한다 (√as)\nhoti — 있다, 되다, ~이다 (√bhū, bhavati의 짧은 꼴)\nnatthi = na + atthi (없다): Natthi rāgasamo aggi (탐욕만 한 불은 없다)\n동사 없이도 ‘~이다’ 문장이 됩니다: Sabbe saṅkhārā aniccā (모든 형성된 것은 무상하다)' },
      { title: '문장 나누어 보기', content: 'Atthi (있다, 3인칭 단수 현재)\nbhikkhave (비구들이여, 호격)\najātaṃ = a(않은) + jāta(태어난) — 중성 단수 주격\nabhūtaṃ = a + bhūta(생겨난)\nakataṃ = a + kata(만들어진)\nasaṅkhataṃ = a + saṅkhata(형성된)\n→ 넷 모두 ‘~것’(중성)으로 주어 역할을 합니다.' },
      { title: '미래와 과거', content: 'hoti의 미래: bhavissati, hessati (있을 것이다)\nhoti의 과거: ahosi (있었다), ahesuṃ (그들이 있었다)\natthi의 원망형: siyā (있을지도 모른다)\n명령형: hotu, hontu (있기를) — 자애경의 sukhino hontu' },
    ],
    table: {
      headers: ['인칭', 'atthi 단수', 'atthi 복수', 'hoti 단수', 'hoti 복수'],
      rows: [
        ['3인칭', 'atthi', 'santi', 'hoti', 'honti'],
        ['2인칭', 'asi', 'attha', 'hosi', 'hotha'],
        ['1인칭', 'asmi, amhi', 'asma, amha', 'homi', 'homa'],
      ],
      paliCols: [1, 2, 3, 4],
    },
    check: [
      { q: 'natthi 를 나누면?', options: ['na + atthi (없다)', 'nā + tthi', 'n + atthi (있다)'], answer: 0,
        explain: 'na(아니다) + atthi(있다) → natthi(없다).' },
      { q: 'atthi 의 3인칭 복수는?', options: ['atthanti', 'santi', 'honti'], answer: 1,
        explain: 'atthi의 복수는 모양이 크게 달라져 santi가 됩니다. honti는 hoti의 복수.' },
      { q: 'akataṃ 의 뜻은?', options: ['만든다', '만들어진', '만들어지지 않은 (것)'], answer: 2,
        explain: 'a-(부정) + kata(만들어진, karoti의 과거분사).' },
    ],
  },
}
