// 기초 다지기 '격변화' 추가 과 2 — 남성 -i·-u, 여성 -i (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL2: Record<string, GrammarLessonData> = {
  'declension-i-u': {
    title: '남성 -i · -u 어간 (aggi, bhikkhu)',
    source: 'Dhammapada 202',
    verse: 'Natthi rāgasamo aggi',
    verseKo: '탐욕만 한 불은 없다',
    explanation: [
      { title: '-i 어간과 -u 어간', content: 'aggi(불), muni(성자), samādhi(삼매) — 남성 -i 어간\nbhikkhu(비구), setu(다리), hetu(원인) — 남성 -u 어간\n두 어간은 모음만 다르고 어미가 거의 같습니다.' },
      { title: '알아 두면 좋은 꼴', content: '여격·소유격 단수: -no (aggino, bhikkhuno)\n주격 복수: 긴 모음 (aggī, bhikkhū) 또는 -ayo / -avo (aggayo, bhikkhavo)\n호격 복수 bhikkhave — 경전에서 "비구들이여!"로 늘 나오는 꼴' },
    ],
    table: {
      headers: ['격', 'aggi 단수', 'aggi 복수', 'bhikkhu 단수', 'bhikkhu 복수'],
      rows: [
        ['주격', 'aggi', 'aggī, aggayo', 'bhikkhu', 'bhikkhū, bhikkhavo'],
        ['목적격', 'aggiṃ', 'aggī, aggayo', 'bhikkhuṃ', 'bhikkhū, bhikkhavo'],
        ['도구격', 'agginā', 'aggīhi', 'bhikkhunā', 'bhikkhūhi'],
        ['여격', 'aggino, aggissa', 'aggīnaṃ', 'bhikkhuno, bhikkhussa', 'bhikkhūnaṃ'],
        ['탈격', 'agginā, aggismā', 'aggīhi', 'bhikkhunā, bhikkhusmā', 'bhikkhūhi'],
        ['소유격', 'aggino, aggissa', 'aggīnaṃ', 'bhikkhuno, bhikkhussa', 'bhikkhūnaṃ'],
        ['처소격', 'aggimhi, aggismiṃ', 'aggīsu', 'bhikkhumhi, bhikkhusmiṃ', 'bhikkhūsu'],
        ['호격', 'aggi!', 'aggī!, aggayo!', 'bhikkhu!', 'bhikkhave!, bhikkhavo!'],
      ],
      paliCols: [1, 2, 3, 4],
    },
    check: [
      { q: 'bhikkhū āmantesi 에서 bhikkhū 는?', options: ['주격 단수', '여격 단수', '목적격 복수'], answer: 2,
        explain: '세존께서 ‘비구들을’ 부르셨다 — 목적격 복수(주격 복수와 모양이 같음).' },
      { q: 'bhikkhuno 가 될 수 있는 격은?', options: ['여격·소유격 단수', '주격 복수', '처소격 단수'], answer: 0,
        explain: '-no는 -i·-u 어간의 여격·소유격 단수 어미입니다.' },
      { q: '‘비구들이여!’로 경전에 늘 나오는 꼴은?', options: ['bhikkhuṃ', 'bhikkhave', 'bhikkhūsu'], answer: 1,
        explain: 'bhikkhave는 호격 복수입니다.' },
    ],
  },
  'declension-fem-i': {
    title: '여성 -i · -ī 어간 (jāti)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경',
    verse: 'jātipi dukkhā, jarāpi dukkhā',
    verseKo: '태어남도 괴로움이고, 늙음도 괴로움이다',
    explanation: [
      { title: '여성 -i · -ī 어간', content: 'jāti(태어남), sati(마음챙김), vimutti(해탈) — 여성 -i 어간\nnadī(강), bhikkhunī(비구니) — 여성 -ī 어간\njātipi = jāti + pi(~도), jarāpi = jarā(여성 -ā) + pi' },
      { title: '-iyā 하나가 다섯 격', content: '여성 -ā 어간의 -āya처럼, 단수 도구격·여격·탈격·소유격·처소격이 모두 jātiyā입니다.\n(처소격은 jātiyaṃ도 씀)\nnadī도 같은 방식: nadiyā, nadiyaṃ' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'jāti', 'jātī, jātiyo'],
        ['목적격', 'jātiṃ', 'jātī, jātiyo'],
        ['도구격', 'jātiyā', 'jātīhi'],
        ['여격', 'jātiyā', 'jātīnaṃ'],
        ['탈격', 'jātiyā', 'jātīhi'],
        ['소유격', 'jātiyā', 'jātīnaṃ'],
        ['처소격', 'jātiyā, jātiyaṃ', 'jātīsu'],
        ['호격', 'jāti!', 'jātī!, jātiyo!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'jātipi 를 나누면?', options: ['jāti + pi (태어남도)', 'jāti + api + i', 'jātiṃ + pi'], answer: 0,
        explain: 'pi(~도)가 붙은 꼴. 뒤의 jarāpi도 jarā + pi.' },
      { q: 'jātiyā 가 될 수 없는 격은?', options: ['도구격', '소유격', '목적격'], answer: 2,
        explain: '목적격 단수는 jātiṃ. jātiyā는 도구격·여격·탈격·소유격·처소격.' },
      { q: 'sati(마음챙김)의 처소격 복수는?', options: ['satiyā', 'satīsu', 'satiṃ'], answer: 1,
        explain: '여성 -i 어간 처소격 복수 -īsu.' },
    ],
  },
}
