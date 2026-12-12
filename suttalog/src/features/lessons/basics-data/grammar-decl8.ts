// 기초 다지기 '격변화' 추가 과 8 — 중성 -i·-u 어간과 여성 -u 어간, 주격·호격의 쓰임 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: DN 2 (M 1.0066), DN 16 (M 2.0118·2.0127), DN 22 (M 2.0233–34),
// SN 35.1 (M 2.0236), SN 35.43 (M 2.0257), SN 56.11 (M 3.0369), SN 22.59, Dhp 277, Vin Mahāvagga (M 0.0017·0.0050)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL8: Record<string, GrammarLessonData> = {
  'declension-neuter-iu': {
    title: '중성 -i·-u 어간과 여성 -u 어간 (cakkhu, aṭṭhi, dhātu)',
    source: 'Dīgha Nikāya 2 사문과경 (DN 2) · SN 35.1 · SN 35.43 · SN 56.11 · DN 22',
    verse: 'Idha, mahārāja, bhikkhu cakkhunā rūpaṃ disvā na nimittaggāhī hoti nānubyañjanaggāhī.',
    verseKo: '대왕이여, 여기 비구는 눈으로 형색을 보고서 그 겉모습을 붙잡지 않고 세세한 모습을 붙잡지 않습니다.',
    explanation: [
      { title: '중성 -u 어간: cakkhu (눈)', content: '‘남성 -i·-u 어간’ 과에서 bhikkhu를 배웠어요.\n중성 -u 어간도 거의 같게 바뀌고, 주격·목적격만 달라요.\n\ncakkhunā = 눈으로 (단수 도구격, bhikkhunā와 같은 꼴)\nCakkhuṃ, bhikkhave, aniccaṃ (SN 35.1) = 비구들이여, 눈은 무상하다\nCakkhu, bhikkhave, aniccaṃ (SN 35.43) = 비구들이여, 눈은 무상하다\n→ 주격 단수가 cakkhuṃ으로도, cakkhu로도 나와요. 둘 다 맞는 꼴입니다.' },
      { title: '주격 = 목적격 (중성의 특징)', content: '‘중성 -a 어간’ 과에서 본 것처럼 중성은 주격과 목적격이 같아요.\n\ncakkhuṃ udapādi (SN 56.11) = 눈이 생겨났다 (주격)\ncakkhunā rūpaṃ disvā (DN 2) = 눈으로 형색을 보고서 (rūpaṃ이 목적격)\n\n복수 주격·목적격은 -ūni: cakkhūni (눈들은, 눈들을)' },
      { title: '중성 -i 어간: aṭṭhi (뼈)', content: '-i 어간 중성도 같은 방식으로 바뀌어요.\n\natthi imasmiṃ kāye … taco, maṃsaṃ nhāru aṭṭhi aṭṭhimiñjaṃ … assu … (DN 22)\n= 이 몸에는 … 피부, 살, 힘줄, 뼈, 골수 … 눈물 … 이 있다\n\naṭṭhi = 뼈 (중성 -i, 단수 주격)\nassu = 눈물 (중성 -u, 단수 주격)\n복수 주격·목적격은 -īni: aṭṭhīni (뼈들)' },
      { title: '여성 -u 어간: dhātu (요소)', content: '여성 -u 어간은 ‘여성 -i·-ī 어간’ 과의 jāti처럼 -yā 하나가 여러 격을 맡아요.\n\natthi imasmiṃ kāye pathavīdhātu āpodhātu tejodhātu vāyodhātū (DN 22)\n= 이 몸에는 땅의 요소, 물의 요소, 불의 요소, 바람의 요소가 있다\n(마지막 vāyodhātū의 ū는 뒤의 ti와 이어지며 길어진 것)\n\ndhātuyā = 요소로, 요소에게, 요소에서, 요소의 (도구격·여격·탈격·소유격·처소격)\n복수 주격: dhātuyo, dhātū' },
      { title: '부사가 되는 -so', content: 'dhātuso paccavekkhati (DN 22) = 요소별로 살펴본다\n\n-so는 이름씨에 붙어 ‘~별로, ~에 따라’라는 부사를 만들어요. 격변화하지 않습니다.' },
    ],
    table: {
      headers: ['격', '중성 cakkhu (눈)', '중성 aṭṭhi (뼈)', '여성 dhātu (요소)'],
      rows: [
        ['단수 주격', 'cakkhu, cakkhuṃ', 'aṭṭhi, aṭṭhiṃ', 'dhātu'],
        ['단수 목적격', 'cakkhu, cakkhuṃ', 'aṭṭhi, aṭṭhiṃ', 'dhātuṃ'],
        ['단수 도구격', 'cakkhunā', 'aṭṭhinā', 'dhātuyā'],
        ['단수 여격·소유격', 'cakkhuno, cakkhussa', 'aṭṭhino, aṭṭhissa', 'dhātuyā'],
        ['단수 처소격', 'cakkhumhi, cakkhusmiṃ', 'aṭṭhimhi, aṭṭhismiṃ', 'dhātuyā, dhātuyaṃ'],
        ['복수 주격·목적격', 'cakkhūni, cakkhū', 'aṭṭhīni, aṭṭhī', 'dhātuyo, dhātū'],
        ['복수 도구격·탈격', 'cakkhūhi', 'aṭṭhīhi', 'dhātūhi'],
        ['복수 여격·소유격', 'cakkhūnaṃ', 'aṭṭhīnaṃ', 'dhātūnaṃ'],
        ['복수 처소격', 'cakkhūsu', 'aṭṭhīsu', 'dhātūsu'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'cakkhunā rūpaṃ disvā 의 cakkhunā 는?', options: ['눈은 (주격)', '눈으로 (도구격)', '눈의 (소유격)'], answer: 1,
        explain: '-unā는 -u 어간의 단수 도구격: 눈으로 형색을 보고서 (DN 2).' },
      { q: 'Cakkhuṃ, bhikkhave, aniccaṃ 에서 cakkhuṃ 은 무슨 격?', options: ['목적격', '주격', '처소격'], answer: 1,
        explain: '중성은 주격과 목적격이 같아요. 여기서는 ‘눈은 무상하다’의 주어라서 주격입니다 (SN 35.1).' },
      { q: 'dhātuso paccavekkhati 의 dhātuso 는?', options: ['요소들은 (복수 주격)', '요소별로 (부사)', '요소의 (소유격)'], answer: 1,
        explain: '-so는 ‘~별로’라는 부사를 만들어요: 요소별로 살펴본다 (DN 22).' },
    ],
  },
  'case-nom-voc': {
    title: '주격·호격의 쓰임 (bhikkhave, ānanda, bhante, āvuso)',
    source: 'Dīgha Nikāya 16 대반열반경 (DN 16) · DN 2 · Dhp 277 · SN 22.59 · Vin Mahāvagga',
    verse: 'Handa dāni, bhikkhave, āmantayāmi vo, vayadhammā saṅkhārā appamādena sampādethā',
    verseKo: '자, 이제 비구들이여, 그대들에게 말한다. 형성된 것들은 사라지기 마련이니, 방일하지 말고 (해야 할 일을) 이루어라.',
    explanation: [
      { title: '주격 ① 문장의 주인 (~이, ~가)', content: 'Atha kho bhagavā bhikkhū āmantesi (DN 16)\n= 그때 세존께서 비구들을 부르셨다\nbhagavā = 세존께서 (주격, 부르는 사람)\nbhikkhū = 비구들을 (복수 목적격)' },
      { title: '주격 ② 서술어 (~이다)', content: '빠알리어에서는 ‘~이다’라는 동사 없이 주격 두 개만으로 문장이 돼요.\n\nvayadhammā saṅkhārā (DN 16)\n= 형성된 것들은 사라지는 성질을 가진 것들이다\nSabbe saṅkhārā aniccā (Dhp 277) = 모든 형성된 것들은 무상하다\nAyaṃ tathāgatassa pacchimā vācā (DN 16) = 이것이 여래의 마지막 말씀이다\n\n서술어 형용사도 주어의 성·수·격을 따라가요 (saṅkhārā ↔ aniccā).' },
      { title: '호격: 부르는 말 (~여, ~이시여)', content: '호격은 사람을 부를 때 써요. 문장 안에서 쉼표로 따로 떨어져 있고, 보통 문장 둘째 자리에 와요. 우리말로 옮길 때는 맨 앞으로 빼면 자연스러워요.\n\nbhikkhave = 비구들이여 (bhikkhu의 복수 호격)\nalaṃ, ānanda, mā soci (DN 16) = 아난다여, 그만하라, 슬퍼하지 마라\nKathañca, mahārāja, bhikkhu … (DN 2) = 대왕이여, 어떻게 비구는 …\n\n-a 어간의 호격 단수는 어간 그대로예요: ānanda, mahārāja' },
      { title: '단수 호격 bhikkhu', content: '‘Ehi bhikkhū’ti bhagavā avoca (Vin Mahāvagga)\n= “오라, 비구여”라고 세존께서 말씀하셨다\n\nbhikkhu(비구여, 단수 호격)가 뒤의 ti(iti, ~라고)와 이어지며 ū로 길어졌어요.\n원문은 이어서 ‘Sāva tassa āyasmato upasampadā ahosi’(바로 그것이 그 존자의 구족계였다)라고 전해요.' },
      { title: '굳어진 호칭: bhante, āvuso', content: 'bhante = 존자시여, 세존이시여 (제자가 스승이나 윗사람을 부를 때)\nAniccaṃ, bhante (SN 22.59) = 무상합니다, 세존이시여\n\nāvuso = 벗이여 (동료끼리, 또는 윗사람이 아랫사람을 부를 때)\nKaṃsi tvaṃ, āvuso, uddissa pabbajito (Vin Mahāvagga)\n= 벗이여, 그대는 누구를 의지하여 출가하였습니까?\n\n두 낱말은 격변화하지 않고, 한 사람이든 여러 사람이든 같은 꼴로 써요.' },
    ],
    table: {
      headers: ['어간', '단수 주격', '단수 호격', '복수 호격'],
      rows: [
        ['남성 -a (ānanda, buddha)', 'ānando, buddho', 'ānanda, buddha', 'buddhā'],
        ['남성 -u (bhikkhu)', 'bhikkhu', 'bhikkhu', 'bhikkhave, bhikkhavo'],
        ['남성 -an (rājan 왕)', 'rājā', 'rāja (mahārāja)', 'rājāno'],
        ['굳은 호칭', '—', 'bhante, āvuso', 'bhante, āvuso'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'vayadhammā saṅkhārā 에서 두 낱말의 격은?', options: ['둘 다 주격 (주어와 서술어)', '주격과 목적격', '둘 다 호격'], answer: 0,
        explain: '‘~이다’ 동사 없이 주격 두 개로 된 문장: 형성된 것들은 사라지기 마련이다 (DN 16).' },
      { q: 'alaṃ, ānanda, mā soci 의 ānanda 는?', options: ['아난다가 (주격)', '아난다여 (호격)', '아난다를 (목적격)'], answer: 1,
        explain: '-a 어간의 호격 단수는 어간 그대로: 아난다여, 슬퍼하지 마라 (DN 16).' },
      { q: '사리뿟따가 앗사지 존자를 처음 만나 부른 말 āvuso 의 뜻은?', options: ['세존이시여', '벗이여', '비구들이여'], answer: 1,
        explain: 'āvuso는 ‘벗이여’. 격변화하지 않는 굳은 호칭이에요 (Vin Mahāvagga).' },
    ],
  },
}
