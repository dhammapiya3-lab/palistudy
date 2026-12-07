// 기초 다지기 '동사 활용' 추가 과 10 — 원망형 1·2인칭 더 보기, -vant·-āvī 꼴 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: DN 2 (M 1.0056), DN 8 (M 1.0165), DN 14 (M 2.0035), MN 21 (M 1.0181),
// SN 22.12 (M 2.0018), MN 1 (M 1.0001·1.0005)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB10: Record<string, GrammarLessonData> = {
  'optative-more': {
    title: '원망형 1·2인칭 더 보기 (labheyyaṃ, labheyyāma, kareyyātha)',
    source: 'Dīgha Nikāya 14 대전기경 (DN 14) · DN 2 · DN 8 · MN 21',
    verse: 'Labheyyāma mayaṃ, bhante, bhagavato santike pabbajjaṃ, labheyyāma upasampada’nti.',
    verseKo: '존자시여, 저희가 세존 곁에서 출가를 얻을 수 있기를, 구족계를 얻을 수 있기를 (바랍니다).',
    explanation: [
      { title: '원망형 돌아보기', content: '‘원망형·조건 표현’ 과에서 3인칭(bhāvaye, upavadeyyuṃ)과 2인칭 단수(anussareyyāsi)를 봤어요.\n이번에는 남은 1인칭과 2인칭 복수를 경전 문장으로 봐요.\n\n원망형은 ‘~하기를, ~해야 한다, ~하면 좋겠다’를 나타내요.\n명령형보다 부드러운 바람·권유에 많이 써요.' },
      { title: '1인칭 단수 -eyyaṃ (내가 ~하기를, ~해야겠다)', content: 'Labheyyāhaṃ, bhante, bhagavato santike pabbajjaṃ, labheyyaṃ upasampada’’nti (DN 8)\n= 존자시여, 제가 세존 곁에서 출가를 얻을 수 있기를, 구족계를 얻을 수 있기를\nlabheyyāhaṃ = labheyyaṃ + ahaṃ (제가 얻기를)\nupasampada’’nti = upasampadaṃ + iti\n\nYaṃnūnāhaṃ … agārasmā anagāriyaṃ pabbajeyya’nti (DN 2)\n= 자, 나는 … 집에서 나와 집 없는 곳으로 출가해야겠다\nyaṃnūnāhaṃ = yaṃnūna + ahaṃ (자, 나는 ~하는 것이 어떨까)\npabbajeyya’nti = pabbajeyyaṃ + iti' },
      { title: '1인칭 복수 -eyyāma (우리가 ~하기를)', content: 'Ete mayaṃ, bhante, bhagavantaṃ saraṇaṃ gacchāma dhammañca. Labheyyāma mayaṃ, bhante, bhagavato santike pabbajjaṃ (DN 14)\n= 존자시여, 저희는 세존께 귀의합니다, 법에도. 저희가 세존 곁에서 출가를 얻을 수 있기를\n\n‘1·2인칭 동사 더 보기’ 과의 gacchāma(현재형)와 바로 이어지는 문장이에요.\ngacchāma 우리가 간다 → labheyyāma 우리가 얻기를' },
      { title: '2인칭 복수 -eyyātha (너희가 ~해야 한다)', content: 'Imañca tumhe, bhikkhave, kakacūpamaṃ ovādaṃ abhikkhaṇaṃ manasi kareyyātha (MN 21)\n= 비구들이여, 그대들은 이 톱의 비유 가르침을 거듭거듭 마음에 새겨야 한다\nmanasi kareyyātha = manasi karoti(마음에 새기다)의 원망형 2인칭 복수\n\nyaṃ tumhe nādhivāseyyāthā (MN 21)\n= 그대들이 견디지 못할 (말)\nnādhivāseyyātha = na + adhivāseyyātha (견디다 adhivāseti)' },
    ],
    table: {
      headers: ['사람', '단수', '복수'],
      rows: [
        ['3인칭', '-eyya · -e (bhāvaye)', '-eyyuṃ (upavadeyyuṃ)'],
        ['2인칭', '-eyyāsi (anussareyyāsi)', '-eyyātha (kareyyātha)'],
        ['1인칭', '-eyyaṃ (labheyyaṃ)', '-eyyāma (labheyyāma)'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'labheyyāma 의 뜻은?', options: ['우리가 얻기를', '그들이 얻었다', '너희가 얻는다'], answer: 0,
        explain: 'labhati(얻다)의 원망형 1인칭 복수 -eyyāma: 저희가 출가를 얻을 수 있기를 (DN 14).' },
      { q: 'labheyyāhaṃ 을 나누면?', options: ['labhe + yyāhaṃ', 'labheyyaṃ + ahaṃ', 'labheyya + aṃ'], answer: 1,
        explain: '-eyyaṃ의 ṃ과 ahaṃ이 만나 labheyyāhaṃ이 돼요 (DN 8).' },
      { q: 'manasi kareyyātha 는 누구에게 하는 말?', options: ['나 자신', '그 사람 하나', '너희(그대들)'], answer: 2,
        explain: '-eyyātha는 2인칭 복수: 비구들이여, 그대들은 마음에 새겨야 한다 (MN 21).' },
    ],
  },
  'vant-participle': {
    title: '-vant·-āvī 꼴 (sutavā, assutavā, vusitavā)',
    source: 'Saṃyutta Nikāya 22.12 무상경 (SN 22.12) · MN 1 근본법문경',
    verse: 'Evaṃ passaṃ, bhikkhave, sutavā ariyasāvako rūpasmimpi nibbindati',
    verseKo: '비구들이여, 이와 같이 보는 잘 배운 성스러운 제자는 물질에 대해서도 염오한다.',
    explanation: [
      { title: '-vant: ~을 갖춘, ~한 (사람)', content: '이름씨나 과거분사 뒤에 -vant를 붙이면 ‘~을 갖춘, ~한 (사람)’이 돼요.\n남성 주격 단수는 -vā로 끝나요.\n\nsuta(들은, 배운) + -vant → sutavant → sutavā\n= 들은 것을 갖춘 이, 잘 배운 이\n\nsutavā ariyasāvako (SN 22.12) = 잘 배운 성스러운 제자\npassaṃ = 보는 (passati의 현재분사 짧은 주격, passanto와 같음)' },
      { title: '반대말 assutavā', content: '부정 접두사 a-를 붙이면 반대말이 돼요.\n\nIdha, bhikkhave, assutavā puthujjano ariyānaṃ adassāvī (MN 1)\n= 비구들이여, 여기 배우지 못한 범부는 성자들을 보지 못하고\nassutavā = a + suta + vant (배우지 못한)\n\n경에서 assutavā puthujjano(배우지 못한 범부)와 sutavā ariyasāvako(잘 배운 성스러운 제자)는 짝을 이뤄 자주 나와요.' },
      { title: '아라한을 그리는 말 vusitavā', content: 'bhikkhu arahaṃ khīṇāsavo vusitavā katakaraṇīyo (MN 1)\n= 번뇌가 다하고, (청정범행을) 다 살아 마치고, 할 일을 다 한 아라한 비구\nvusitavā = vusita(vasati 살다의 과거분사) + vant\n\n격변화는 -ant 어간(bhagavā, bhagavato)과 같아요.\nbhagavā도 -vant로 끝나는 낱말이에요.' },
      { title: '-āvī: ~하는 (사람)', content: 'adassāvī = a + dassāvī (보지 못하는)\n-āvī는 -in 어간처럼 격이 바뀌어요 (‘-in 어간’ 과의 sukhī, sukhino).\n\nariyānaṃ adassāvī (MN 1) = 성자들을 보지 못하는 (이)\nariyānaṃ = ariya의 소유격 복수 (성자들의)' },
    ],
    table: {
      headers: ['낱말', '나누기', '뜻'],
      rows: [
        ['sutavā', 'suta + vant', '잘 배운 (이)'],
        ['assutavā', 'a + suta + vant', '배우지 못한 (이)'],
        ['vusitavā', 'vusita + vant', '(청정범행을) 다 살아 마친 (이)'],
        ['adassāvī', 'a + dassāvin', '보지 못하는 (이)'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'sutavā ariyasāvako 의 sutavā 는?', options: ['들었다 (과거형)', '잘 배운 (이)', '듣고서 (절대분사)'], answer: 1,
        explain: 'suta(들은) + -vant: 들은 것을 갖춘 이, 잘 배운 성스러운 제자 (SN 22.12).' },
      { q: 'assutavā puthujjano 의 뜻은?', options: ['배우지 못한 범부', '잘 배운 성스러운 제자', '할 일을 다 한 아라한'], answer: 0,
        explain: '부정 a- + sutavā: 배우지 못한 범부 (MN 1).' },
      { q: '-vant 낱말의 남성 주격 단수 끝은?', options: ['-vo', '-vā', '-vaṃ'], answer: 1,
        explain: 'sutavā, vusitavā, bhagavā처럼 -vā로 끝나요.' },
    ],
  },
}
