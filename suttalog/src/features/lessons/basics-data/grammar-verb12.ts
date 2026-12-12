// 기초 다지기 '동사 활용' 추가 과 12 — 동사의 일곱 갈래 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인: MN 1 (M 1.0001, 단락 1), Dhp 354 (M 0.0063), SN 35.28 (M 2.0251)
// 갈래 나누기는 VRI 문법서 Padarūpasiddhi 동사편(Ākhyātakaṇḍa, M 0.0304~0.0324)을 따름:
//   Bhūvādī ca rudhādī ca, divādī svādayo gaṇā; Kiyādī ca tanādī ca, curādī cidha sattadhā. (M 0.0324)
//   gaha(gaṇhāti)는 kiyādi 갈래 안에서 따로 다룸 (517. Gahāditoppaṇhā)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB12: Record<string, GrammarLessonData> = {
  'verb-class': {
    title: '동사의 일곱 갈래 (bhavati, suṇāti, jānāti, karoti …)',
    source: 'Majjhima Nikāya 1 근본 법문 경 (MN 1) · Padarūpasiddhi 동사편',
    verse: 'Taṃ suṇātha, sādhukaṃ manasi karotha, bhāsissāmī',
    verseKo: '그것을 들어라. 잘 마음에 새겨라. 내가 말하리라.',
    explanation: [
      { title: '동사는 왜 꼴이 제각각일까', content: '‘현재시제 활용’ 과에서 gacchati, passati, karoti를 배웠어요.\n끝(-ti, -nti, -mi …)은 같은데, 뿌리(어근)와 끝 사이에 끼는 부분이 동사마다 달라요.\n\nbhū → bhav-a-ti\nsu → su-ṇā-ti\nkar → kar-o-ti\n\n이 사이에 끼는 부분을 보고 동사를 일곱 갈래로 나눠요.\n갈래를 알면 처음 보는 동사도 뿌리를 찾기 쉬워져요.' },
      { title: '한 문장에 세 갈래', content: 'Taṃ suṇātha, sādhukaṃ manasi karotha, bhāsissāmī (MN 1)\n그것을 들어라, 잘 마음에 새겨라, 내가 말하리라\n\nsuṇātha = √su + ṇā + tha (들어라) → svādi 갈래\nkarotha = √kar + o + tha (새겨라, 하라) → tanādi 갈래\nbhāsissāmi = √bhās + a 갈래(bhūvādi)의 미래형 (말하리라)\n\n부처님이 법문을 시작하실 때 자주 하시는 말씀이에요.' },
      { title: '1. bhūvādi — a가 끼는 갈래 (가장 많음)', content: 'bhū(되다) → bhavati 된다, 있다\ngam → gacchati 간다, bhās → bhāsati 말한다\n\n뿌리 뒤에 a가 붙어요. 경전 동사의 대부분이 이 갈래예요.' },
      { title: '2. rudhādi — 뿌리 안에 ṃ이 들어가는 갈래', content: 'rudh(막다) → rundhati 막는다\nbhuj(먹다) → bhuñjati 먹는다\nchid(자르다) → chindati 자른다\n\n뿌리 가운데에 콧소리(ṃ → n, ñ)가 들어가요.\nMāse māse kusaggena, bālo bhuñjeyya bhojanaṃ (Dhp 70)\n= 달마다 풀잎 끝으로 어리석은 이가 음식을 먹는다 해도' },
      { title: '3. divādi — ya가 끼는 갈래', content: 'div(놀다) → dibbati\npad(가다) → uppajjati 일어난다 (d + y → jj)\nbudh(깨닫다) → bujjhati 깨닫는다 (dh + y → jjh)\nman(생각하다) → maññati 생각한다 (n + y → ññ)\n\n앞 자음과 y가 녹아 겹자음이 돼요.\nYampidaṃ … uppajjati vedayitaṃ (SN 35.28) 일어나는 느낌' },
      { title: '4. svādi — ṇā·ṇu·uṇā가 끼는 갈래', content: 'su(듣다) → suṇāti, suṇoti 듣는다\nāp(이르다) → pāpuṇāti 이른다\n\nsuṇātha 들어라 (MN 1)' },
      { title: '5. kiyādi — nā가 끼는 갈래', content: 'kī(사다) → kiṇāti 산다\nji(이기다) → jināti 이긴다\nñā(알다) → jānāti 안다\ngah(잡다) → gaṇhāti 잡는다 (nā 대신 ṇhā)\n\nSabbadānaṃ dhammadānaṃ jināti (Dhp 354)\n= 법의 보시는 모든 보시를 이긴다' },
      { title: '6. tanādi — o가 끼는 갈래', content: 'tan(펴다) → tanoti 편다\nkar(하다) → karoti 한다\nsak(할 수 있다) → sakkoti 할 수 있다\n\nkarotha 하라 (MN 1)\nkayirā(해야 하리)도 이 갈래의 다른 꼴이에요.' },
      { title: '7. curādi — e·aya가 끼는 갈래', content: 'cur(훔치다) → coreti, corayati 훔친다\ncint(생각하다) → cinteti 생각한다\npāl(지키다) → pāleti 지킨다\n\n-eti와 -ayati 두 꼴이 같이 쓰여요.\n사역형(bhāveti 닦다)과 꼴이 비슷하니 헷갈리지 않게 조심해요.' },
      { title: '문법서의 게송', content: 'Bhūvādī ca rudhādī ca, divādī svādayo gaṇā;\nKiyādī ca tanādī ca, curādī cidha sattadhā.\n= bhūvādi, rudhādi, divādi, svādi 갈래, kiyādi, tanādi, curādi — 여기서는 일곱 가지이다. (Padarūpasiddhi)\n\n갈래 이름은 그 갈래의 첫 동사 뿌리 + ādi(~ 등)예요.\nbhū + ādi = bhūvādi (bhū 등)' },
    ],
    table: {
      headers: ['갈래', '끼는 부분', '예'],
      rows: [
        ['bhūvādi', 'a', 'bhavati, gacchati, bhāsati'],
        ['rudhādi', 'ṃ + a', 'rundhati, bhuñjati, chindati'],
        ['divādi', 'ya', 'dibbati, uppajjati, bujjhati'],
        ['svādi', 'ṇā · ṇu · uṇā', 'suṇāti, suṇoti, pāpuṇāti'],
        ['kiyādi', 'nā', 'kiṇāti, jināti, jānāti, gaṇhāti'],
        ['tanādi', 'o', 'tanoti, karoti, sakkoti'],
        ['curādi', 'e · aya', 'coreti, corayati, cinteti'],
      ],
      paliCols: [0, 1, 2],
    },
    check: [
      { q: 'suṇātha 는 어느 갈래일까?', options: ['bhūvādi (a)', 'svādi (ṇā)', 'curādi (e)'], answer: 1,
        explain: '√su 뒤에 ṇā가 끼었어요: su-ṇā-tha 들어라 (MN 1).' },
      { q: 'karoti 의 뿌리 kar 뒤에 낀 것은?', options: ['o', 'ya', 'nā'], answer: 0,
        explain: 'kar-o-ti — o가 끼는 tanādi 갈래예요.' },
      { q: 'uppajjati 의 jj 는 어떻게 생겼을까?', options: ['뿌리에 원래 jj가 있음', 'pad의 d와 ya가 합쳐짐', 'ṃ이 들어감'], answer: 1,
        explain: 'ud + √pad + ya + ti → d와 y가 녹아 jj가 돼요 (divādi 갈래).' },
      { q: 'jināti (이긴다) 는 어느 갈래일까?', options: ['kiyādi (nā)', 'rudhādi (ṃ)', 'tanādi (o)'], answer: 0,
        explain: '√ji 뒤에 nā: ji-nā-ti (Dhp 354 dhammadānaṃ jināti).' },
    ],
  },
}
