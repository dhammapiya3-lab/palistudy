// 기초 다지기 '격변화' 추가 과 — 중성 -a, 여성 -ā, 인칭대명사 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL: Record<string, GrammarLessonData> = {
  'declension-neuter-a': {
    title: '중성 -a 어간 (citta)',
    source: 'Dhammapada 35',
    verse: 'Cittaṃ dantaṃ sukhāvahaṃ',
    verseKo: '길들인 마음은 행복을 가져온다',
    explanation: [
      { title: '중성 -a 어간이란?', content: 'citta(마음), rūpa(물질), dāna(보시), sīla(계)처럼 -a로 끝나는 중성명사입니다.\n남성 -a 어간(buddha)과 거의 같고, 주격·목적격·호격만 다릅니다.' },
      { title: '주격과 목적격이 같아요', content: 'cittaṃ은 "마음이"도 되고 "마음을"도 됩니다.\nDhp 35 Cittaṃ dantaṃ sukhāvahaṃ에서 cittaṃ은 주어(마음이)예요. 문장 속 역할로 판단합니다.\n\n복수는 -āni: cittāni (마음들이 / 마음들을)' },
      { title: '나머지는 남성과 같아요', content: '도구격 cittena, 여격·소유격 cittassa, 처소격 cittasmiṃ / citte …\nbuddha의 표와 견주어 보세요.' },
    ],
    table: {
      headers: ['격', '명칭', '기능', '단수', '복수'],
      rows: [
        ['1격', '주격', '~이/가', 'cittaṃ', 'cittāni'],
        ['2격', '목적격', '~을/를', 'cittaṃ', 'cittāni'],
        ['3격', '도구격', '~에 의해', 'cittena', 'cittehi'],
        ['4격', '여격', '~에게', 'cittassa', 'cittānaṃ'],
        ['5격', '탈격', '~로부터', 'cittasmā (cittamhā, cittā)', 'cittehi'],
        ['6격', '소유격', '~의', 'cittassa', 'cittānaṃ'],
        ['7격', '처소격', '~에서', 'cittasmiṃ (citte)', 'cittesu'],
        ['8격', '호격', '~이여!', 'citta!', 'cittāni!'],
      ],
      paliCols: [3, 4],
    },
    check: [
      { q: 'cittāni 가 될 수 있는 격은?', options: ['주격 단수', '주격·목적격 복수', '소유격 복수'], answer: 1,
        explain: '중성 -a 어간의 주격·목적격 복수 어미는 -āni입니다.' },
      { q: '중성 -a 어간에서 주격과 모양이 같은 격은?', options: ['도구격', '처소격', '목적격'], answer: 2,
        explain: '중성명사는 주격과 목적격이 같은 모양(cittaṃ / cittāni)이에요.' },
      { q: 'Cittassa damatho sādhu(Dhp 35)에서 cittassa의 뜻은?', options: ['마음의', '마음을', '마음에서'], answer: 0,
        explain: '-assa는 소유격 단수 — ‘마음의 길들임(damatho)이 좋다’.' },
    ],
  },
  'declension-fem-aa': {
    title: '여성 -ā 어간 (vedanā)',
    source: 'Dīgha Nikāya 22 대념처경',
    verse: 'Vedanāsu vedanānupassī viharati',
    verseKo: '느낌들에서 느낌을 관찰하며 머문다',
    explanation: [
      { title: '여성 -ā 어간이란?', content: 'vedanā(느낌), saññā(인식), paññā(통찰지), mettā(자애)처럼 -ā로 끝나는 여성명사입니다.' },
      { title: '-āya 하나가 다섯 격', content: '단수에서 도구격·여격·탈격·소유격·처소격이 모두 vedanāya로 같습니다.\n(처소격은 vedanāyaṃ도 씀)\n뜻은 문장 속 역할로 판단합니다.' },
      { title: '대념처경의 vedanāsu', content: 'vedanāsu = 처소격 복수 -āsu "느낌들에서"\nvedanānupassī = vedanā + anupassī "느낌을 관찰하는 이" (복합어)' },
    ],
    table: {
      headers: ['격', '명칭', '기능', '단수', '복수'],
      rows: [
        ['1격', '주격', '~이/가', 'vedanā', 'vedanā (vedanāyo)'],
        ['2격', '목적격', '~을/를', 'vedanaṃ', 'vedanā (vedanāyo)'],
        ['3격', '도구격', '~에 의해', 'vedanāya', 'vedanāhi'],
        ['4격', '여격', '~에게', 'vedanāya', 'vedanānaṃ'],
        ['5격', '탈격', '~로부터', 'vedanāya', 'vedanāhi'],
        ['6격', '소유격', '~의', 'vedanāya', 'vedanānaṃ'],
        ['7격', '처소격', '~에서', 'vedanāya (vedanāyaṃ)', 'vedanāsu'],
        ['8격', '호격', '~이여!', 'vedane!', 'vedanā!'],
      ],
      paliCols: [3, 4],
    },
    check: [
      { q: 'vedanāsu 의 뜻은?', options: ['느낌을', '느낌들에서', '느낌의'], answer: 1,
        explain: '-āsu는 여성 -ā 어간의 처소격 복수 어미입니다.' },
      { q: 'paññā(통찰지)의 목적격 단수는?', options: ['paññāya', 'paññāsu', 'paññaṃ'], answer: 2,
        explain: '여성 -ā 어간 목적격 단수는 -aṃ: vedanaṃ, paññaṃ.' },
      { q: 'vedanāya 가 될 수 없는 격은?', options: ['주격', '도구격', '소유격'], answer: 0,
        explain: 'vedanāya는 도구격·여격·탈격·소유격·처소격 단수. 주격은 vedanā예요.' },
    ],
  },
  pronouns: {
    title: '인칭대명사 (ahaṃ, tvaṃ, so)',
    source: '경 첫머리 (MN 1 등)',
    verse: 'Evaṃ me sutaṃ',
    verseKo: '이와 같이 나는 들었다 (나에 의해 이와 같이 들렸다)',
    explanation: [
      { title: '나(ahaṃ)와 너(tvaṃ)', content: '1인칭·2인칭 대명사는 남성·여성 구별이 없습니다.\n아래 표에서 괄호 안은 다른 꼴입니다.' },
      { title: '짧은 꼴 me · te · no · vo', content: 'me = 나에 의해 / 나에게 / 나의\nte = 너에 의해 / 너에게 / 너의\nno = 우리, vo = 너희\n\nEvaṃ me sutaṃ의 me는 도구격 "나에 의해".\n짧은 꼴은 문장 맨 앞에 오지 않습니다.' },
      { title: '3인칭 so · sā · taṃ', content: '그(남성) so, 그녀 sā, 그것 taṃ\n복수: te(그들), tā(그녀들), tāni(그것들)\n\n※ te는 "너의(짧은 꼴)"도 되고 "그들이"도 됩니다.\n※ Dhp 1 Tato naṃ dukkhamanveti의 naṃ은 taṃ 대신 쓰는 목적격 "그를".' },
    ],
    table: {
      headers: ['격', '나', '우리', '너', '너희'],
      rows: [
        ['주격', 'ahaṃ', 'mayaṃ (amhe)', 'tvaṃ (tuvaṃ)', 'tumhe'],
        ['목적격', 'maṃ (mamaṃ)', 'amhe (no)', 'taṃ (tavaṃ)', 'tumhe (vo)'],
        ['도구격', 'mayā (me)', 'amhehi (no)', 'tayā (te)', 'tumhehi (vo)'],
        ['여격·소유격', 'mama (mayhaṃ, me)', 'amhākaṃ (no)', 'tava (tuyhaṃ, te)', 'tumhākaṃ (vo)'],
        ['탈격', 'mayā', 'amhehi', 'tayā', 'tumhehi'],
        ['처소격', 'mayi', 'amhesu', 'tayi', 'tumhesu'],
      ],
      paliCols: [1, 2, 3, 4],
    },
    check: [
      { q: 'Evaṃ me sutaṃ 의 me 는?', options: ['나를 (목적격)', '나에 의해 (도구격)', '우리가 (주격)'], answer: 1,
        explain: '‘이와 같이 나에 의해 들렸다’ — 우리말로는 ‘나는 들었다’로 옮깁니다.' },
      { q: 'mama 의 뜻은?', options: ['너의', '우리를', '나의, 나에게'], answer: 2,
        explain: 'mama는 ahaṃ의 여격·소유격 단수입니다.' },
      { q: '‘너희가’(주격 복수)는?', options: ['tumhe', 'tvaṃ', 'mayaṃ'], answer: 0,
        explain: 'tvaṃ = 너(단수), mayaṃ = 우리, tumhe = 너희.' },
    ],
  },
}
