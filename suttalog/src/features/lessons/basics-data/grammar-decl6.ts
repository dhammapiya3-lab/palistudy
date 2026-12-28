// 기초 다지기 '격변화' 추가 과 6 — 목적격의 쓰임, sabba(모든)의 격변화, 수사의 격변화 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: Khp 1·5·6, MN 1, SN 22.43·22.59, SN 56.11, Dhp 129·183·277·354, DN 22
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL6: Record<string, GrammarLessonData> = {
  'case-accusative': {
    title: '목적격의 쓰임 (~을, ~로, ~동안)',
    source: 'Khuddakapāṭha 1 (Khp 1) · Khp 5 · MN 1 · SN 22.59 · SN 22.43',
    verse: 'Buddhaṃ saraṇaṃ gacchāmi.',
    verseKo: '부처님께 귀의합니다. (붓다를 귀의처로 갑니다)',
    explanation: [
      { title: '목적격의 모양', content: '남성 -a 어간: 단수 -aṃ, 복수 -e\nbuddhaṃ, maggaṃ / pañcavaggiye\n\n중성 -a 어간: 단수 -aṃ, 복수 -āni\nrūpaṃ, saraṇaṃ / verāni\n\n여성 -ā 어간: 단수 -aṃ, 복수 -ā\nvedanaṃ\n\n-u 어간 남성 복수: -ū\nbhikkhū' },
      { title: '① 하는 일을 받는 것 (~을)', content: 'Tatra kho bhagavā bhikkhū āmantesi (MN 1)\n= 거기서 세존께서 비구들을 부르셨다\nbhikkhū = 비구들을 (bhikkhu의 복수 목적격)\n\nTatra kho bhagavā pañcavaggiye bhikkhū āmantesi (SN 56.11)\n= 거기서 세존께서 다섯 비구들을 부르셨다\npañcavaggiye = 다섯 무리인 (bhikkhū를 꾸밈, 같은 목적격)' },
      { title: '② 가는 곳 (~로)', content: 'gacchati(가다) 같은 움직이는 동사와 함께 가는 곳을 나타내요.\n\nBuddhaṃ saraṇaṃ gacchāmi (Khp 1)\nsaraṇaṃ = 귀의처로 (가는 곳)\nBuddhaṃ = 붓다를 (귀의처가 누구인지 덧붙인 말)\n→ 붓다를 귀의처로 갑니다 = 부처님께 귀의합니다\n\nSabbattha sotthiṃ gacchanti (Khp 5)\nsotthiṃ = 평안으로 (sotthi의 목적격)\n→ 어디서나 평안에 이른다' },
      { title: '③ 때 (~에, ~동안)', content: '때를 나타낼 때도 목적격을 써요.\n\nEkaṃ samayaṃ bhagavā bārāṇasiyaṃ viharati (SN 22.59)\nekaṃ samayaṃ = 한때 (eka + samaya의 목적격)\n→ 한때 세존께서 바라나시에 머무셨다' },
      { title: '④ 어떻게 (부사처럼)', content: '중성 단수 목적격 -aṃ은 동사를 꾸미는 부사로 자주 쓰여요.\n\nsukhaṃ viharati (SN 22.43)\n= 행복하게 머문다 (sukha의 목적격)\n\nDutiyampi buddhaṃ saraṇaṃ gacchāmi (Khp 1)\ndutiyampi = dutiyaṃ + pi: 두 번째로도 (dutiya의 목적격)' },
    ],
    table: {
      headers: ['낱말', '나누어 보기', '쓰임', '뜻'],
      rows: [
        ['bhikkhū', 'bhikkhu + -ū (복수)', '하는 일을 받는 것', '비구들을'],
        ['saraṇaṃ', 'saraṇa + -aṃ', '가는 곳', '귀의처로'],
        ['sotthiṃ', 'sotthi + -ṃ', '가는 곳', '평안으로'],
        ['ekaṃ samayaṃ', 'eka + samaya + -aṃ', '때', '한때'],
        ['sukhaṃ', 'sukha + -aṃ', '부사', '행복하게'],
        ['dutiyaṃ', 'dutiya + -aṃ', '부사', '두 번째로'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'Ekaṃ samayaṃ 의 목적격이 나타내는 것은?', options: ['때 (한때)', '가는 곳', '행위자'], answer: 0,
        explain: 'samaya(때)의 목적격 samayaṃ이 ‘언제’를 나타내요: 한때.' },
      { q: 'Buddhaṃ saraṇaṃ gacchāmi 에서 saraṇaṃ 의 쓰임은?', options: ['가는 곳 (~로)', '수단 (~로써)', '장소 (~에서)'], answer: 0,
        explain: 'gacchāmi(갑니다)와 함께 가는 곳을 나타내요: 귀의처로 갑니다.' },
      { q: 'sukhaṃ viharati 의 sukhaṃ 은?', options: ['행복을 (목적어)', '행복하게 (부사)', '행복한 이에 의해'], answer: 1,
        explain: '중성 단수 목적격 -aṃ은 부사처럼 동사를 꾸며요: 행복하게 머문다.' },
    ],
  },
  sabba: {
    title: 'sabba (모든)의 격변화 — sabbe, sabbaṃ',
    source: 'Dhammapada 277 (Dhp 277) · Dhp 129 · Khp 6 · SN 22.59 · Dhp 183 · Dhp 354',
    verse: '‘‘Sabbe saṅkhārā aniccā’’ti, yadā paññāya passati;',
    verseKo: '‘모든 형성된 것은 무상하다’고 지혜로 볼 때',
    explanation: [
      { title: 'sabba는 대명사처럼 변해요', content: 'sabba(모든)는 형용사지만 격변화는 대명사 so·yo를 따라요.\n그래서 남성 복수 주격이 -ā가 아니라 -e입니다.\n\nbuddha → buddhā (붓다들이)\nsabba → sabbe (모든 것들이)\n\nSabbe saṅkhārā aniccā (Dhp 277)\n= 모든 형성된 것들은 무상하다\nsabbe가 saṅkhārā(남성 복수 주격)를 꾸며요.' },
      { title: '남성 복수 sabbe — ‘모두가’', content: 'sabbe는 혼자서 ‘모두가, 모든 이들이’라는 뜻으로도 쓰여요.\n\nSabbe tasanti daṇḍassa, sabbe bhāyanti maccuno (Dhp 129)\n= 모두가 매를 떨고, 모두가 죽음을 두려워한다\n\nSabbeva bhūtā sumanā bhavantu (Khp 6)\nsabbeva = sabbe + eva: 모든 존재들이 다 기쁜 마음이기를' },
      { title: '중성 단수 sabbaṃ · 여성 sabbā', content: 'sabbaṃ rūpaṃ ‘netaṃ mama …’ (SN 22.59)\n= 모든 물질을 ‘이것은 내 것이 아니다 …’라고\nsabbaṃ은 rūpaṃ(중성)과 같은 꼴이에요.\n\n바로 뒤 여성 낱말 앞에서는 sabbā:\nsabbā vedanā = 모든 느낌 (SN 22.59)' },
      { title: '복합어 앞의 sabba- · 부사 sabbattha', content: '복합어 앞자리에서는 끝을 바꾸지 않고 sabba- 그대로 붙어요.\nSabbapāpassa akaraṇaṃ (Dhp 183) = 모든 악을 행하지 않음\nSabbadānaṃ dhammadānaṃ jināti (Dhp 354) = 법의 보시가 모든 보시를 이긴다\n\n-ttha를 붙이면 ‘곳’을 나타내는 부사가 돼요.\nsabbattha = 어디서나 (Khp 5)' },
    ],
    table: {
      headers: ['', '남성', '중성', '여성'],
      rows: [
        ['단수 주격', 'sabbo', 'sabbaṃ', 'sabbā'],
        ['단수 목적격', 'sabbaṃ', 'sabbaṃ', 'sabbaṃ'],
        ['단수 여격·소유격', 'sabbassa', 'sabbassa', 'sabbassā'],
        ['단수 처소격', 'sabbasmiṃ', 'sabbasmiṃ', 'sabbassaṃ'],
        ['복수 주격', 'sabbe', 'sabbāni', 'sabbā'],
        ['복수 여격·소유격', 'sabbesaṃ', 'sabbesaṃ', 'sabbāsaṃ'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'Sabbe saṅkhārā aniccā 에서 sabbe 의 격·수는?', options: ['남성 복수 주격', '남성 단수 처소격', '중성 단수 주격'], answer: 0,
        explain: 'sabba는 대명사처럼 변해서 남성 복수 주격이 -e: 모든 형성된 것들이.' },
      { q: '‘모든 물질을’(중성 단수 목적격)은?', options: ['sabbe rūpā', 'sabbaṃ rūpaṃ', 'sabbā rūpā'], answer: 1,
        explain: 'rūpa는 중성이므로 sabbaṃ rūpaṃ (SN 22.59).' },
      { q: 'sabbattha 의 뜻은?', options: ['모든 것을', '어디서나', '모두에게'], answer: 1,
        explain: '-ttha는 곳을 나타내요: sabbattha = 어디서나 (Khp 5).' },
    ],
  },
  numerals: {
    title: '수사의 격변화 (dve, cattāro, catūsu)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경 (SN 56.11) · Khp 6 · DN 22',
    verse: 'Dveme, bhikkhave, antā pabbajitena na sevitabbā. Katame dve?',
    verseKo: '비구들이여, 출가자가 가까이하지 말아야 할 이 두 극단이 있다. 무엇이 둘인가?',
    explanation: [
      { title: '하나는 단수, 둘부터는 복수', content: 'eka(하나)는 단수로, dvi(둘)부터는 복수로 변해요.\n수사는 꾸미는 명사와 격을 맞춥니다.\n\nDveme … antā (SN 56.11)\ndveme = dve + ime: 이 두 (극단들이)\nantā = 극단들이 (남성 복수 주격)\nKatame dve? = 무엇이 둘인가?' },
      { title: '셋·넷은 성(性)에 따라 꼴이 달라요', content: 'ti(셋): 남성 tayo · 중성 tīṇi · 여성 tisso\ncatu(넷): 남성 cattāro · 중성 cattāri · 여성 catasso\n\ncattāro satipaṭṭhānā (DN 22)\n= 네 가지 마음챙김의 확립 (남성 복수 주격)\n\n다섯(pañca)부터는 성에 따라 바뀌지 않아요.\npañca → pañcahi (도구격·탈격) · pañcannaṃ (여격·소유격) · pañcasu (처소격)' },
      { title: '다른 격의 꼴', content: 'imesu catūsu ariyasaccesu (SN 56.11)\ncatūsu = 네 가지 (복수 처소격): 이 네 가지 성스러운 진리에 대해\n\nCatūhapāyehi ca vippamutto (Khp 6)\ncatūhapāyehi = catūhi + apāyehi\n= 네 가지 악처로부터 (벗어난) (복수 탈격)' },
      { title: '복합어 앞의 수사', content: '복합어 앞자리에서는 줄기 꼴이 쓰여요.\n\ntiparivaṭṭaṃ dvādasākāraṃ (SN 56.11)\nti + parivaṭṭa = 세 번 굴린\ndvādasa + ākāra = 열두 가지 모습인\n\naṭṭhaṅgiko maggo (SN 56.11)\naṭṭha + aṅga + -ika = 여덟 요소를 갖춘 길\n\npañcavaggiye bhikkhū (SN 56.11) = 다섯 무리인 비구들을' },
    ],
    table: {
      headers: ['', 'dvi (둘)', 'ti (셋) 남·중·여', 'catu (넷) 남·중·여'],
      rows: [
        ['주격·목적격', 'dve', 'tayo · tīṇi · tisso', 'cattāro · cattāri · catasso'],
        ['도구격·탈격', 'dvīhi', 'tīhi', 'catūhi'],
        ['여격·소유격', 'dvinnaṃ', 'tiṇṇaṃ', 'catunnaṃ'],
        ['처소격', 'dvīsu', 'tīsu', 'catūsu'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'dveme 를 나누면?', options: ['dve + ime', 'dvi + me', 'dve + me'], answer: 0,
        explain: 'dve(둘) + ime(이것들): 이 두 (극단들).' },
      { q: 'imesu catūsu ariyasaccesu 의 catūsu 는 무슨 격?', options: ['복수 처소격', '복수 주격', '복수 도구격'], answer: 0,
        explain: '-su는 복수 처소격: 이 네 가지 성스러운 진리에 대해.' },
      { q: '‘네 가지 마음챙김의 확립’(남성 복수 주격)은?', options: ['cattāri satipaṭṭhānā', 'cattāro satipaṭṭhānā', 'catasso satipaṭṭhānā'], answer: 1,
        explain: 'satipaṭṭhāna가 남성 복수(-ā)이므로 수사도 남성 cattāro (DN 22).' },
    ],
  },
}
