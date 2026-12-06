// 기초 다지기 '문장 구조' 추가 과 3 — 처소격 절대구(evaṃ vutte) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE3: Record<string, GrammarLessonData> = {
  'loc-absolute': {
    title: '처소격 절대구 (evaṃ vutte)',
    source: 'Majjhima Nikāya 5 (MN 5)',
    verse: 'Evaṃ vutte, āyasmā mahāmoggallāno āyasmantaṃ sāriputtaṃ etadavoca',
    verseKo: '이렇게 말하자, 마하목갈라나 존자가 사리뿟따 존자에게 이렇게 말했다',
    explanation: [
      { title: '처소격 절대구란', content: '명사(주어)와 분사를 둘 다 처소격으로 두어\n‘~할 때, ~하자, ~하고 나서’라는 때·형편을 나타냅니다.\n뒤의 큰 문장과는 따로 떨어져 있어서 ‘절대구’라고 불러요.\n\n모양: [명사-처소격] + [분사-처소격], 큰 문장' },
      { title: 'Evaṃ vutte', content: 'Evaṃ = 이와 같이\nvutte = 말해졌을 때 (vutta ‘말해진’의 처소격 단수 — vatti/vadati의 과거분사)\n\n주어(tasmiṃ ‘그것이’)는 빠져 있어요.\n→ ‘이와 같이 말해졌을 때’ = ‘이렇게 말하자’\n\n경전에서 대화가 이어질 때 아주 자주 나옵니다.' },
      { title: '주어가 있는 예', content: 'Parinibbute bhagavati … mahābhūmicālo ahosi (DN 16)\nparinibbute = 완전한 열반에 드신 (parinibbuta의 처소격)\nbhagavati = 세존께서 (bhagavant의 처소격)\n→ 세존께서 완전한 열반에 드시자, 큰 지진이 일어났다\n\n과거분사는 ‘~하고 나서’, 현재분사는 ‘~하는 동안’의 뜻이 돼요.' },
    ],
    table: {
      headers: ['절대구', '나누어 보기', '뜻'],
      rows: [
        ['evaṃ vutte', 'evaṃ + vutte(처소격)', '이렇게 말하자'],
        ['parinibbute bhagavati', 'parinibbute + bhagavati(둘 다 처소격)', '세존께서 완전한 열반에 드시자'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'vutte 의 격은?', options: ['주격', '처소격', '도구격'], answer: 1,
        explain: '-e는 -a 어간 처소격 단수. 분사 vutta(말해진)의 처소격이에요.' },
      { q: '처소격 절대구의 뜻으로 알맞은 것은?', options: ['~에서 (장소)', '~할 때, ~하자', '~을 위해'], answer: 1,
        explain: '명사와 분사가 함께 처소격이면 때·형편을 나타내요.' },
      { q: 'Parinibbute bhagavati 에서 처소격인 낱말은?', options: ['parinibbute만', 'bhagavati만', '둘 다'], answer: 2,
        explain: '주어(bhagavati)와 분사(parinibbute)가 함께 처소격이에요.' },
    ],
  },
}
