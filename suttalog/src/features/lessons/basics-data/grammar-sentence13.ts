// 기초 다지기 '문장 구조' 추가 과 13 — 복합어 여섯 갈래 자세히, 연성의 세 갈래 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인: Dhp 354 (M 0.0064) · Dhp 21 (M 0.0016) · Ud 1.1 (M 0.0077) · AN 1.51–52 (M 1.0009) · AN 8.41 (M 3.0079) · Khp 6 (M 0.0005) · SN 1.1 (M 1.0001)
// 갈래 나누기와 문법서의 예는 Padarūpasiddhi를 따름: 연성편(M 0.0007~0.0040), 복합어편(M 0.0176~0.0209)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE13: Record<string, GrammarLessonData> = {
  'compound-types': {
    title: '복합어 여섯 갈래 자세히 (dvanda … bahubbīhi)',
    source: 'Dhammapada 354 · Padarūpasiddhi 복합어편(Samāsakaṇḍa)',
    verse: 'Sabbadānaṃ dhammadānaṃ jināti, sabbarasaṃ dhammaraso jināti;',
    verseKo: '법의 보시는 모든 보시를 이기고, 법의 맛은 모든 맛을 이긴다.',
    explanation: [
      { title: '앞 과 돌아보기', content: '‘복합어’ 과에서 여섯 갈래의 이름을 한 번 보았어요.\n이번 과에서는 갈래마다 경전 예를 보며 자세히 익혀요.\n\n문법서 Padarūpasiddhi는 이렇게 말해요.\nSo ca saññāvasena chabbidho abyayībhāvo kammadhārayo digu tappuriso bahubbīhi dvando cāti.\n= 그것(복합어)은 이름에 따라 여섯 가지이다: abyayībhāva, kammadhāraya, digu, tappurisa, bahubbīhi, dvanda.' },
      { title: '1. dvanda — A와 B (병렬)', content: 'samaṇo ca brāhmaṇo ca → samaṇabrāhmaṇā 사문들과 바라문들\nmātā ca pitā ca → mātāpitaro 어머니와 아버지\nsāriputto ca moggallāno ca → sāriputtamoggallānā 사리뿟따와 목갈라나\n(모두 문법서 Padarūpasiddhi의 예)\n\n나눌 때 사이에 ca(~와)를 넣어 보세요.\n여럿을 묶으므로 보통 복수 꼴로 써요.' },
      { title: '2. tappurisa — A의 B (의존)', content: 'dhammassa dānaṃ → dhammadānaṃ 법의 보시 (Dhp 354)\ndhammassa raso → dhammaraso 법의 맛 (Dhp 354)\n\n앞 낱말이 소유격(~의)으로 풀리는 것이 가장 많아요.\n다른 격으로 풀리기도 해요.\ndhanena kīto → dhanakkīto 재물로 산 (도구격, 문법서의 예)' },
      { title: '3. kammadhāraya — A인 B (동격)', content: 'sabbaṃ dānaṃ → sabbadānaṃ 모든 보시 (Dhp 354)\nsabbo raso → sabbaraso 모든 맛 (Dhp 354, 목적격 sabbarasaṃ)\nmahanto puriso → mahāpuriso 위대한 사람 (문법서의 예)\n\n앞 낱말이 뒤 낱말을 꾸며요. 두 낱말이 같은 것을 가리켜요.\nmahanta(큰)는 복합어 앞에서 mahā가 돼요.' },
      { title: '4. digu — 수 + 이름 (수 복합어)', content: '문법서는 digu를 kammadhāraya의 한 가지로 봐요.\nSaṅkhyāpubbo kammadhārayasamāso digusañño hoti.\n= 수가 앞에 오는 kammadhāraya를 digu라 한다.\n\n① 묶음 digu — 하나로 묶어 중성 단수로 써요.\nsattāhaṃ = satta + aha 이레(7일) 동안\nbhagavā sattāhaṃ ekapallaṅkena nisinno hoti (Ud 1.1)\n= 세존께서는 이레 동안 한 번 앉은 자세로 앉아 계셨다\n\n② 묶지 않는 digu — 수가 그냥 꾸며요.\nekapallaṅkena = eka + pallaṅka 한 번 앉은 자세로 (Ud 1.1)\nekaputtaṃ = eka + putta 외아들을 (자애경 Khp 9)' },
      { title: '5. bahubbīhi — A를 지닌 (소유)', content: '복합어 전체가 다른 낱말을 꾸며요.\n그래서 꾸미는 낱말의 성·수·격을 따라가요.\n\nsumanā = su(좋은) + mana(마음) → 좋은 마음을 지닌, 기쁜 마음인\nsabbeva bhūtā sumanā bhavantu (보배경 Khp 6) — bhūtā를 꾸밈 (남성 복수 주격)\n\nabhikkantavaṇṇā = abhikkanta(빼어난) + vaṇṇa(모습) → 빼어난 모습을 지닌\nabhikkantavaṇṇā … devatā (SN 1.1) — devatā를 꾸밈 (여성 단수 주격)\n\n끝 낱말이 명사여도 ‘~을 지닌’으로 풀어요.' },
      { title: '6. abyayībhāva — 바뀌지 않는 말 (불변)', content: 'yathā·yāva 같은 불변화사가 앞에 와서 전체가 부사가 돼요.\n-aṃ으로 끝나고 꼴이 바뀌지 않아요.\n\nyathābhūtaṃ = yathā + bhūta 있는 그대로 (AN 1.52)\nyāvajīvaṃ = yāva + jīva 목숨이 다할 때까지 (AN 8.41)\nyathābalaṃ = yathā + bala 힘껏 (문법서: balamanatikkamitvā 힘을 넘지 않고)' },
      { title: '나누는 순서', content: '① 앞 낱말이 수이면 digu, 불변화사이면 abyayībhāva\n② 사이에 ca(~와)를 넣어 말이 되면 dvanda\n③ ‘~의’(또는 다른 격)로 풀리면 tappurisa\n④ ‘~인’으로 풀리면 kammadhāraya\n⑤ 전체가 다른 낱말을 꾸미면 bahubbīhi — ‘~을 지닌’' },
    ],
    table: {
      headers: ['갈래', '예', '나누면', '뜻'],
      rows: [
        ['dvanda', 'samaṇabrāhmaṇā', 'samaṇā ca brāhmaṇā ca', '사문들과 바라문들'],
        ['tappurisa', 'dhammadānaṃ', 'dhammassa dānaṃ', '법의 보시'],
        ['kammadhāraya', 'sabbadānaṃ', 'sabbaṃ dānaṃ', '모든 보시'],
        ['digu', 'sattāhaṃ, ekaputtaṃ', 'satta + aha, eka + putta', '이레 동안, 외아들을'],
        ['bahubbīhi', 'sumanā', 'su + mana', '좋은 마음을 지닌'],
        ['abyayībhāva', 'yathābhūtaṃ, yāvajīvaṃ', 'yathā + bhūta, yāva + jīva', '있는 그대로, 목숨이 다할 때까지'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'dhammadānaṃ (법의 보시) 은 어느 갈래일까?', options: ['tappurisa (A의 B)', 'dvanda (A와 B)', 'digu (수 + 이름)'], answer: 0,
        explain: 'dhammassa dānaṃ — 앞 낱말이 소유격으로 풀리는 tappurisa예요.' },
      { q: 'sattāhaṃ (이레 동안) 은 어느 갈래일까?', options: ['bahubbīhi', 'digu', 'kammadhāraya의 mahā- 꼴'], answer: 1,
        explain: 'satta(7) + aha(날) — 수가 앞에 오는 digu예요. 하나로 묶어 중성 단수로 써요.' },
      { q: 'sumanā 를 풀이하는 방법으로 알맞은 것은?', options: ['마음의 좋음', '좋은 마음을 지닌', '좋음과 마음'], answer: 1,
        explain: '전체가 다른 낱말(bhūtā)을 꾸미는 bahubbīhi라 ‘~을 지닌’으로 풀어요.' },
      { q: 'yathābhūtaṃ 은 문장에서 어떻게 쓰일까?', options: ['꼴이 바뀌지 않는 부사', '주어', '꼴이 바뀌는 형용사'], answer: 0,
        explain: 'yathā + bhūta — 불변화사가 앞에 오는 abyayībhāva라 부사로 쓰여요.' },
    ],
  },
  'sandhi-three': {
    title: '연성의 세 갈래 (모음·자음·ṃ 연성)',
    source: 'Dhammapada 21 · Padarūpasiddhi 연성편(Sandhikaṇḍa)',
    verse: 'Appamādo amatapadaṃ, pamādo maccuno padaṃ;',
    verseKo: '불방일은 불사의 길이고, 방일은 죽음의 길이다.',
    explanation: [
      { title: '연성의 세 갈래', content: '문법서 Padarūpasiddhi는 연성을 셋으로 나눠요.\n\n① sarasandhi — 모음 연성 (모음 + 모음)\n② byañjanasandhi — 자음 연성 (자음이 겹치거나 바뀜)\n③ niggahītasandhi — ṃ 연성 (ṃ이 바뀌거나 빠짐)\n\n‘연성’·‘연성 더 보기’ 과에서는 주로 ①과 ṃ + 모음을 배웠어요.\n이번 과에서는 ②와 ③의 나머지를 봐요.' },
      { title: '① 모음 연성 돌아보기', content: 'cakkaṃ + iva → cakkaṃva (뒤 모음이 빠짐)\nna + etaṃ → netaṃ (앞 모음이 빠짐)\nkho + ahaṃ → khvāhaṃ (o가 v로 바뀌고 뒤 모음이 길어짐)\nAppatiṭṭhaṃ khvāhaṃ, āvuso … (SN 1.1)' },
      { title: '② 자음 연성 — 자음이 겹친다', content: 'a(아님) + pamādo → appamādo 불방일 (Dhp 21)\nna + pajānāti → nappajānāti 꿰뚫어 알지 못한다 (AN 1.51)\nsammā + padhānā → sammappadhānā 바른 노력들 (DN 28 — 앞 ā는 짧아짐)\ndu + labha → dullabha 얻기 어려운 (Dhp 160)\n\n문법서: Saramhā parassa byañjanassa dvebhāvo hoti ṭhāne.\n= 모음 뒤의 자음은 알맞은 곳에서 겹친다.' },
      { title: '② 자음 연성 — 숨소리 자음이 겹칠 때', content: 'kh·jh·bh 같은 숨소리 자음이 겹칠 때는 앞에 숨소리 없는 짝(k·j·b)이 와요.\n\npañca + khandhā → pañcakkhandhā 다섯 무더기 (kh → kkh)\npaṭhama + jhānaṃ → paṭhamajjhānaṃ 첫째 선정 (jh → jjh)\nmahā + bhayaṃ → mahabbhayaṃ 큰 두려움 (bh → bbh, 앞 ā는 짧아짐)\n(모두 문법서 Padarūpasiddhi의 예)' },
      { title: '③ ṃ 연성 — 자음 앞에서', content: 'ṃ 뒤에 자음이 오면 그 자음과 같은 자리의 콧소리로 바뀌기도 해요.\n\nsaṃ + gaho → saṅgaho (g 앞: ṅ)\ntaṃ + ca → tañca 그리고 그것은 (c 앞: ñ) — AN 1.51 Tañca kho\nsaṃ + ṭhito → saṇṭhito (ṭ 앞: ṇ)\nsaṃ + mato → sammato (m 앞: m)\n\nhi·eva 앞에서는 ñ으로: evaṃ + hi → evañhi, taṃ + eva → taññeva\ny 앞에서는 ññ으로: ānantarikaṃ + yaṃ + āhu → ānantarikaññamāhu (보배경 Khp 6)' },
      { title: '③ ṃ 연성 — 모음 앞에서', content: 'ṃ + 모음 → m 또는 d (‘연성 더 보기’ 과)\netaṃ + avoca → etadavoca 이것을 말했다 (SN 1.1)\n\nṃ 뒤의 모음이 빠지기도 해요. 그러면 ṃ은 뒤 자음에 맞춰 바뀌어요.\noghamatariṃ + iti → oghamatarinti (SN 1.1)\nidaṃ + api → idampi 이것도\n\n문법서: Paro vā saro. = (ṃ 뒤의) 모음이 빠지기도 한다.' },
      { title: '나누는 요령', content: '겹자음(pp, kkh, ññ)이 보이면 그 앞에서 끊어 보세요.\n\nappamādo → a + pamādo\nnappajānāti → na + pajānāti\nānantarikaññamāhu → ānantarikaṃ + yaṃ + āhu' },
    ],
    table: {
      headers: ['붙은 꼴', '나눈 꼴', '갈래', '출처'],
      rows: [
        ['khvāhaṃ', 'kho + ahaṃ', '모음 연성', 'SN 1.1'],
        ['appamādo', 'a + pamādo', '자음 연성 (겹침)', 'Dhp 21'],
        ['sammappadhānā', 'sammā + padhānā', '자음 연성 (겹침)', 'DN 28'],
        ['pañcakkhandhā', 'pañca + khandhā', '자음 연성 (kh → kkh)', '문법서'],
        ['tañca', 'taṃ + ca', 'ṃ 연성 (ñ)', 'AN 1.51'],
        ['ānantarikaññamāhu', 'ānantarikaṃ + yaṃ + āhu', 'ṃ 연성 (ññ)', 'Khp 6'],
        ['oghamatarinti', 'oghaṃ + atariṃ + iti', 'ṃ 연성 (모음 빠짐)', 'SN 1.1'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'appamādo 를 나누면?', options: ['a + pamādo', 'app + amādo', 'appa + mādo'], answer: 0,
        explain: 'a(아님) + pamādo — 모음 뒤에서 p가 겹쳤어요 (자음 연성).' },
      { q: 'tañca 의 ñ 은 어디서 왔을까?', options: ['taṃ의 ṃ이 c 앞에서 바뀜', 'ca의 c가 바뀜', '원래 ñ이 있음'], answer: 0,
        explain: 'taṃ + ca → ṃ이 c와 같은 자리의 콧소리 ñ으로 바뀌었어요.' },
      { q: 'pañcakkhandhā 에서 kh 앞에 붙은 k 는?', options: ['숨소리 자음이 겹칠 때 오는 숨소리 없는 짝', 'pañca의 끝소리', '잘못 쓴 글자'], answer: 0,
        explain: 'kh가 겹칠 때는 kkh처럼 숨소리 없는 k가 앞에 와요.' },
      { q: 'khvāhaṃ 은 어느 갈래일까?', options: ['모음 연성', '자음 연성', 'ṃ 연성'], answer: 0,
        explain: 'kho + ahaṃ — 모음 o가 v로 바뀐 모음 연성이에요.' },
    ],
  },
}
