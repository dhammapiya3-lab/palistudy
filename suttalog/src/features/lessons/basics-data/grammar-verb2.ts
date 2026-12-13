// 기초 다지기 '동사 활용' 추가 과 2 — 미래형, 과거분사, 현재분사, 미래수동분사·부정사 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB2: Record<string, GrammarLessonData> = {
  future: {
    title: '미래형 (-issati: ~할 것이다)',
    source: 'Majjhima Nikāya 1 (MN 1)',
    verse: 'sabbadhammamūlapariyāyaṃ vo, bhikkhave, desessāmi',
    verseKo: '비구들이여, 너희에게 모든 법의 뿌리에 대한 법문을 설하리라',
    explanation: [
      { title: '미래형 만드는 법', content: '어간에 -issa-를 넣고 현재형 어미를 붙입니다.\npacati(요리하다) → pacissati (요리할 것이다)\n-eti 동사는 -essa-: deseti(설하다) → desessati, desessāmi' },
      { title: '경전 속 미래형', content: 'MN 1: desessāmi (내가 설하리라) … bhāsissāmi (내가 말하리라)\n부처님이 법문을 시작하실 때 자주 나오는 꼴입니다.' },
      { title: '모양이 다른 미래형', content: 'karoti(하다) → karissati\ngacchati(가다) → gamissati\nhoti(있다, 되다) → bhavissati, hessati\nsuṇāti(듣다) → sossati\ndadāti(주다) → dassati' },
    ],
    table: {
      headers: ['인칭', '단수', '복수', '뜻'],
      rows: [
        ['3인칭', 'pacissati', 'pacissanti', '(그가 / 그들이) 요리할 것이다'],
        ['2인칭', 'pacissasi', 'pacissatha', '(너는 / 너희는) 요리할 것이다'],
        ['1인칭', 'pacissāmi', 'pacissāma', '(내가 / 우리가) 요리할 것이다'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'desessāmi 의 뜻은?', options: ['(내가) 설한다', '(내가) 설하리라', '(내가) 설했다'], answer: 1,
        explain: 'deseti의 미래형 1인칭 단수(-essāmi). 현재형이라면 desemi예요.' },
      { q: '미래형을 나타내는 표지는?', options: ['-issa-', '-tvā', '-eyya'], answer: 0,
        explain: '-tvā는 절대분사, -eyya는 원망형입니다.' },
      { q: 'gamissanti 의 뜻은?', options: ['(그들이) 갔다', '(그들이) 가기를', '(그들이) 갈 것이다'], answer: 2,
        explain: 'gacchati의 미래형 gamissati의 3인칭 복수입니다.' },
    ],
  },
  'past-participle': {
    title: '과거분사 (-ta: ~된, ~한)',
    source: '삼보공덕 (AN 11.12 등)',
    verse: 'Svākkhāto bhagavatā dhammo',
    verseKo: '법은 세존께서 잘 설하신 것이다 (세존에 의해 잘 설해졌다)',
    explanation: [
      { title: '과거분사란?', content: '"~된, ~한"을 뜻하는 형용사 꼴입니다. 꾸미는 명사에 맞춰 격·성·수가 바뀝니다.\n동사 없이 과거분사만으로 문장을 끝내는 일이 많습니다.' },
      { title: '누가 했는지는 도구격', content: 'Svākkhāto bhagavatā dhammo\n= su(잘) + akkhāto(설해진) / bhagavatā(세존에 의해, 도구격) / dhammo(법은)\nEvaṃ me sutaṃ의 sutaṃ(들린)과 me(나에 의해)도 같은 짜임입니다.' },
      { title: '만드는 법', content: '-ta, -ita, -na를 붙입니다. 어근 모양이 바뀌기도 해서 하나씩 익혀 둡니다.' },
    ],
    table: {
      headers: ['동사', '과거분사', '뜻'],
      rows: [
        ['suṇāti 듣다', 'suta', '들린, 들은'],
        ['karoti 하다', 'kata', '한, 지은'],
        ['gacchati 가다', 'gata', '간'],
        ['bhāsati 말하다', 'bhāsita', '말해진'],
        ['passati 보다', 'diṭṭha', '보여진'],
        ['nisīdati 앉다', 'nisinna', '앉은'],
        ['tiṭṭhati 서다', 'ṭhita', '선'],
      ],
      paliCols: [1],
    },
    check: [
      { q: 'Svākkhāto bhagavatā dhammo 에서 ‘세존에 의해’는?', options: ['dhammo', 'bhagavatā', 'svākkhāto'], answer: 1,
        explain: 'bhagavatā는 bhagavant의 단수 도구격 — 과거분사 문장에서 행한 이를 나타냅니다.' },
      { q: 'kata 의 뜻은?', options: ['한, 지은', '할 것이다', '하고서'], answer: 0,
        explain: 'karoti(하다)의 과거분사. katvā(하고서)와 헷갈리지 마세요.' },
      { q: 'diṭṭha(보여진)는 어느 동사의 과거분사?', options: ['deseti', 'dadāti', 'passati'], answer: 2,
        explain: 'passati(보다) — 절대분사 disvā처럼 모양이 크게 바뀝니다.' },
    ],
  },
  'present-participle': {
    title: '현재분사 (-nta, -māna: ~하면서)',
    source: 'Dīgha Nikāya 22 대념처경',
    verse: 'bhikkhu gacchanto vā ‘gacchāmī’ti pajānāti',
    verseKo: '비구는 걸어가면서 ‘나는 걷는다’라고 꿰뚫어 안다',
    explanation: [
      { title: '현재분사란?', content: '"~하고 있는, ~하면서"를 뜻하는 형용사 꼴입니다.\n주어와 성·수·격을 맞춥니다: bhikkhu(남성 단수 주격) → gacchanto' },
      { title: '-nta 와 -māna', content: 'gacchati → gacchanta (gacchanto 남성 단수 주격)\npassati → passanta (passanto)\nbhāsati → bhāsamāna (bhāsamāno)\n뜻은 같고, 동사에 따라 주로 쓰는 꼴이 다릅니다.' },
      { title: '대념처경에서 견주어 보기', content: 'gacchanto 걸어가면서 (현재분사)\nṭhito 서 있는 / nisinno 앉아 있는 (과거분사)\n‘gacchāmī’ti = gacchāmi + iti (나는 걷는다 라고)' },
    ],
    table: {
      headers: ['동사', '남성 단수 주격', '뜻'],
      rows: [
        ['gacchati 가다', 'gacchanto', '가면서'],
        ['passati 보다', 'passanto', '보면서'],
        ['karoti 하다', 'karonto', '하면서'],
        ['bhāsati 말하다', 'bhāsamāno', '말하면서'],
        ['sayati 눕다', 'sayāno', '누워서'],
      ],
      paliCols: [1],
    },
    check: [
      { q: 'gacchanto 의 뜻은?', options: ['간', '가는, 가면서', '가고서'], answer: 1,
        explain: '현재분사 — 지금 하고 있는 동작을 나타내는 형용사(가는), 부사처럼 ‘가면서’로도 옮겨요. ‘간’은 과거분사 gata, ‘가고서’는 절대분사 gantvā.' },
      { q: '대념처경의 nisinno 는 무엇?', options: ['과거분사 (앉아 있는)', '현재분사', '미래형'], answer: 0,
        explain: 'nisīdati(앉다)의 과거분사 nisinna의 남성 주격 단수입니다.' },
      { q: '현재분사 표지로 알맞은 것 두 가지는?', options: ['-issa- / -eyya', '-tvā / -ya', '-nta / -māna'], answer: 2,
        explain: '-nta·-māna가 현재분사입니다.' },
    ],
  },
  'tabba-tum': {
    title: '미래수동분사(의무분사)·부정사 (-tabba, -tuṃ)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경',
    verse: 'dveme, bhikkhave, antā pabbajitena na sevitabbā',
    verseKo: '비구들이여, 출가자가 따르지 말아야 할 이 두 극단이 있다',
    explanation: [
      { title: '-tabba / -anīya: "~해야 할"', content: '미래수동분사(의무분사)라고 하며, 꾸미는 명사에 맞춰 격·성·수가 바뀝니다.\nsevitabbā = sevati(따르다) + -itabba → 남성 복수 주격 (antā에 맞춤)\n해야 하는 이는 도구격: pabbajitena (출가자에 의해)' },
      { title: '초전법륜경의 네 가지', content: 'pariññeyyaṃ 완전히 알아야 할\npahātabbaṃ 버려야 할\nsacchikātabbaṃ 실현해야 할\nbhāvetabbaṃ 닦아야 할\n자애경의 karaṇīyaṃ(해야 할 일)은 -anīya 꼴입니다.' },
      { title: '부정사 -tuṃ: "~하려고, ~하기"', content: '모양이 바뀌지 않습니다.\nkātuṃ 하려고, gantuṃ 가려고, sotuṃ 들으려고, dātuṃ 주려고\n예: Dhammaṃ sotuṃ, bhante (법을 들으려고요, 존자시여 — Vism)' },
    ],
    table: {
      headers: ['동사', '미래수동분사', '부정사'],
      rows: [
        ['karoti 하다', 'kātabba, karaṇīya', 'kātuṃ'],
        ['gacchati 가다', 'gantabba', 'gantuṃ'],
        ['suṇāti 듣다', 'sotabba', 'sotuṃ'],
        ['bhāveti 닦다', 'bhāvetabba', 'bhāvetuṃ'],
        ['sevati 따르다', 'sevitabba', 'sevituṃ'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'bhāvetabbaṃ 의 뜻은?', options: ['닦여야 할', '닦고서', '닦으려고'], answer: 0,
        explain: '-tabba는 타동사면 ‘~되어야 할’(닦여야 할)이에요. ‘닦고서’는 bhāvetvā, ‘닦으려고’는 bhāvetuṃ.' },
      { q: 'na sevitabbā 에서 따르지 말아야 하는 이는?', options: ['antā', 'bhikkhave', 'pabbajitena'], answer: 2,
        explain: '의무분사 문장에서 해야 하는 이는 도구격 — pabbajitena(출가자에 의해).' },
      { q: 'sotuṃ 의 뜻은?', options: ['들은', '들으려고', '들을 것이다'], answer: 1,
        explain: '-tuṃ은 부정사. ‘들은’은 suta, ‘들을 것이다’는 sossati.' },
    ],
  },
}
