// 기초 다지기 '동사 활용' 추가 과 — 명령·원망형, 과거형, 절대분사 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB: Record<string, GrammarLessonData> = {
  imperative: {
    title: '명령형·원망형 (bhavantu, hontu)',
    source: 'Khuddakapāṭha 9 자애경 (Khp 9)',
    verse: 'Sukhinova khemino hontu, sabbasattā bhavantu sukhitattā.',
    verseKo: '행복하고 안온하기를! 모든 존재가 행복한 마음이 되기를!',
    explanation: [
      { title: '명령형: "~하라", "~하기를"', content: '3인칭 명령형은 바람·기원("~이기를")으로 많이 옮깁니다.\nbhavantu = bhavati(있다, 되다)의 3인칭 복수 명령형 → "되기를"\nhontu = 같은 뜻의 다른 꼴 (hoti의 명령형)' },
      { title: '2인칭 명령: 가르침의 말씀', content: 'MN 1: Taṃ suṇātha, sādhukaṃ manasi karotha\n= 그것을 들어라, 잘 마음에 새겨라\nsuṇātha · karotha = 2인칭 복수 명령형 (-tha)' },
      { title: '원망형 -eyya: "~해야 한다, ~한다면"', content: 'bhaveyya (되어야 한다 / 된다면), kareyya (해야 한다)\n자애경의 anurakkhe(보호하듯이)도 원망형의 짧은 꼴입니다.\nMātā yathā niyaṃ puttamāyusā ekaputtamanurakkhe' },
    ],
    table: {
      headers: ['인칭', '단수', '복수', '뜻'],
      rows: [
        ['3인칭', 'bhavatu', 'bhavantu', '(그가 / 그들이) 되기를'],
        ['2인칭', 'bhava', 'bhavatha', '(너는 / 너희는) 되어라'],
        ['1인칭', 'bhavāmi', 'bhavāma', '(내가 / 우리가) 되리라'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'bhavantu 의 인칭·수와 꼴은?', options: ['3인칭 복수 현재', '3인칭 복수 명령형', '1인칭 복수 명령형'], answer: 1,
        explain: '명령형 3인칭 복수 어미 -antu. 현재형이라면 bhavanti예요.' },
      { q: 'Taṃ suṇātha 의 뜻은?', options: ['(그들은) 그것을 듣는다', '(나는) 그것을 들었다', '(너희는) 그것을 들어라'], answer: 2,
        explain: 'suṇātha = 2인칭 복수 명령형. 부처님이 비구들에게 하시는 말씀입니다.' },
      { q: '‘~해야 한다, ~한다면’을 나타내는 꼴은?', options: ['원망형 kareyya', '명령형 karotu', '현재형 karoti'], answer: 0,
        explain: '원망형(-eyya)은 의무·가정·바람을 나타냅니다.' },
    ],
  },
  aorist: {
    title: '과거형 (아오리스트)',
    source: 'MN 1 등 많은 경',
    verse: 'Bhagavā etadavoca',
    verseKo: '세존께서 이렇게 말씀하셨다',
    explanation: [
      { title: '과거형 어미 (pacati 요리하다)', content: '아래 표처럼 인칭과 수에 따라 어미가 바뀝니다.\n3인칭 -i / -iṃsu, 2인칭 -o / -ittha, 1인칭 -iṃ / -imhā' },
      { title: '앞에 붙는 a-', content: 'apaci = a + paci (요리했다)\na-는 과거를 나타내며 붙이지 않아도 됩니다(paci).\n짧은 어근에는 보통 붙음: avoca, akāsi, agamāsi' },
      { title: '경전에 자주 나오는 과거형', content: 'avoca 말했다 — etadavoca = etaṃ(이것을) + avoca\nāmantesi 불렀다 ← āmanteti\npaccassosuṃ 응답했다 (3인칭 복수) ← paccassuṇāti\nupasaṅkami 다가갔다 ← upasaṅkamati\nahosi 있었다 ← hoti\nakāsi 했다 ← karoti' },
    ],
    table: {
      headers: ['인칭', '단수', '복수', '어미'],
      rows: [
        ['3인칭', 'apaci', 'apaciṃsu', '-i / -iṃsu'],
        ['2인칭', 'apaco', 'apacittha', '-o / -ittha'],
        ['1인칭', 'apaciṃ', 'apacimhā', '-iṃ / -imhā'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'etadavoca 를 나누면?', options: ['eta + davoca', 'etaṃ + avoca', 'etad + voca'], answer: 1,
        explain: 'etaṃ(이것을)의 본디 꼴 etad가 모음 앞에서 나와 etad + avoca가 됐어요. 뜻: 이것을 말했다.' },
      { q: 'apaciṃsu 의 뜻은?', options: ['(그가) 요리했다', '(우리가) 요리했다', '(그들이) 요리했다'], answer: 2,
        explain: '-iṃsu는 과거형 3인칭 복수 어미입니다.' },
      { q: 'āmantesi 의 뜻은?', options: ['불렀다', '부른다', '부르기를'], answer: 0,
        explain: 'āmanteti(부르다)의 과거형 3인칭 단수. Tatra kho bhagavā bhikkhū āmantesi.' },
    ],
  },
  absolutive: {
    title: '절대분사 (-tvā: ~하고서)',
    source: 'MN 8 등 많은 경',
    verse: 'upasaṅkamitvā bhagavantaṃ abhivādetvā ekamantaṃ nisīdi',
    verseKo: '다가가서 세존께 절하고 한쪽에 앉았다',
    explanation: [
      { title: '절대분사란?', content: '"~하고서, ~한 뒤에"를 뜻합니다.\n인칭·격이 없어 모양이 바뀌지 않으며, 뒤에 오는 동사보다 먼저 일어난 일을 나타냅니다.\n예문: 다가가서(①) → 절하고(②) → 앉았다(③, 과거형 nisīdi)' },
      { title: '만드는 법', content: '-ati 동사 → -itvā: upasaṅkamati → upasaṅkamitvā\n-eti 동사 → -etvā: abhivādeti → abhivādetvā\n짧은 어근 → -tvā: gacchati → gantvā, karoti → katvā, suṇāti → sutvā' },
      { title: '다른 꼴 -ya, -tvāna', content: '-ya로 끝나기도 합니다: abhisamecca(꿰뚫어 깨닫고서, 자애경)\n게송에서는 -tvāna도 씁니다: katvāna(행하고서, 축복경)' },
    ],
    table: {
      headers: ['현재형', '절대분사', '뜻'],
      rows: [
        ['upasaṅkamati', 'upasaṅkamitvā', '다가가서'],
        ['abhivādeti', 'abhivādetvā', '절하고서'],
        ['nisīdati', 'nisīditvā', '앉아서'],
        ['gacchati', 'gantvā', '가서'],
        ['karoti', 'katvā', '하고서'],
        ['suṇāti', 'sutvā', '듣고서'],
        ['passati', 'disvā', '보고서'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'abhivādetvā 의 뜻은?', options: ['절했다', '절하고서', '절하기를'], answer: 1,
        explain: '-eti 동사 abhivādeti의 절대분사 -etvā.' },
      { q: '예문에서 가장 나중에 일어난 일은?', options: ['upasaṅkamitvā (다가가서)', 'abhivādetvā (절하고서)', 'nisīdi (앉았다)'], answer: 2,
        explain: '절대분사는 앞선 일, 끝의 과거형 nisīdi가 마지막 동작입니다.' },
      { q: 'disvā(보고서)의 현재형은?', options: ['passati', 'dissati', 'deseti'], answer: 0,
        explain: 'passati(보다)의 절대분사는 모양이 크게 다른 disvā예요.' },
    ],
  },
}
