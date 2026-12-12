// 기초 다지기 '경전 독해' 추가 과 16 — SN 1.1 거센 물을 건넘 경 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: SN 1.1 Oghataraṇasutta (M 1.0001, 단락 1 — VRI 파일의 'nibbuyhāmi .' 앞 빈칸은 뺌)
// 낱말 풀이는 VRI 주석서를 따름: SN 1.1 주석서 Oghataraṇasuttavaṇṇanā (M 1.0017~1.0018)
import type { ReadingLessonData } from './reading'

export const READING_DATA16: Record<string, ReadingLessonData> = {
  'sn1-1': {
    title: 'SN 1.1 거센 물을 건넘',
    source: 'Saṃyutta Nikāya 1.1 거센 물을 건넘 경 (Oghataraṇasutta) — 상윳따 니까야의 첫 경',
    segments: [
      {
        pali: 'Evaṃ me sutaṃ – ekaṃ samayaṃ bhagavā sāvatthiyaṃ viharati jetavane anāthapiṇḍikassa ārāme.',
        wordByWord: [
          { word: 'Evaṃ', meaning: '이와 같이 (불변화사)' },
          { word: 'me', meaning: '나에 의해 (ahaṃ의 단축형, 단수 도구격)' },
          { word: 'sutaṃ', meaning: '들었다 (과거분사 suta, 중성 단수 주격 — 직역 ‘들려졌다’)' },
          { word: 'ekaṃ', meaning: '한 (eka, 남성 단수 목적격 — samayaṃ을 꾸밈)' },
          { word: 'samayaṃ', meaning: '때에 (samaya, 남성 단수 목적격 — 때를 나타내는 목적격)' },
          { word: 'bhagavā', meaning: '세존께서 (bhagavant, 남성 단수 주격)' },
          { word: 'sāvatthiyaṃ', meaning: '사왓티에 (sāvatthī, 여성 단수 처소격)' },
          { word: 'viharati', meaning: '머무신다 (=> 머무셨다) (viharati의 현재 3인칭 단수 — 과거의 일을 현재형으로 씀)' },
          { word: 'jetavane', meaning: '제따 숲에 (jetavana, 중성 단수 처소격)' },
          { word: 'anāthapiṇḍikassa', meaning: '아나타삔디까의 (anāthapiṇḍika, 남성 단수 소유격)' },
          { word: 'ārāme', meaning: '승원에 (ārāma, 남성 단수 처소격)' },
        ],
        translation: '이와 같이 나는 들었다. 한때 세존께서는 사왓티의 제따 숲, 아나타삔디까의 승원에 머무셨다.',
      },
      {
        pali: 'Atha kho aññatarā devatā abhikkantāya rattiyā abhikkantavaṇṇā kevalakappaṃ jetavanaṃ obhāsetvā yena bhagavā tenupasaṅkami;',
        wordByWord: [
          { word: 'Atha kho', meaning: '그때 (불변화사)' },
          { word: 'aññatarā', meaning: '어떤 (대명사 aññatara, 여성 단수 주격 — devatā를 꾸밈)' },
          { word: 'devatā', meaning: '천신이 (devatā, 여성 단수 주격)' },
          { word: 'abhikkantāya', meaning: '깊어진 (과거분사 abhikkanta, 여성 단수 처소격 — rattiyā를 꾸밈 · 움직임 동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'rattiyā', meaning: '밤에 (ratti, 여성 단수 처소격 — abhikkantāya rattiyā 밤이 깊었을 때)' },
          { word: 'abhikkantavaṇṇā', meaning: '빼어난 모습을 지닌 (소유 복합어 abhikkanta + vaṇṇa, 여성 단수 주격 — devatā를 꾸밈)' },
          { word: 'kevalakappaṃ', meaning: '온 (kevalakappa, 중성 단수 목적격 — jetavanaṃ을 꾸밈)' },
          { word: 'jetavanaṃ', meaning: '제따 숲을 (jetavana, 중성 단수 목적격)' },
          { word: 'obhāsetvā', meaning: '환히 밝히고서 (obhāseti의 절대분사)' },
          { word: 'yena', meaning: '어디에 (관계대명사, 중성 단수 도구격 — yena … tena 어디에 … 그곳으로)' },
          { word: 'bhagavā', meaning: '세존께서 (남성 단수 주격)' },
          { word: 'tenupasaṅkami', meaning: '그곳으로 다가갔다 (tena + upasaṅkami — upasaṅkamati의 과거형 3인칭 단수)' },
        ],
        translation: '그때 어떤 천신이 밤이 깊었을 때 빼어난 모습으로 온 제따 숲을 환히 밝히며 세존께서 계신 곳으로 다가갔다.',
      },
      {
        pali: 'upasaṅkamitvā bhagavantaṃ abhivādetvā ekamantaṃ aṭṭhāsi.',
        wordByWord: [
          { word: 'upasaṅkamitvā', meaning: '다가가서 (upasaṅkamati의 절대분사)' },
          { word: 'bhagavantaṃ', meaning: '세존께 (bhagavant, 남성 단수 목적격)' },
          { word: 'abhivādetvā', meaning: '절하고서 (abhivādeti의 절대분사)' },
          { word: 'ekamantaṃ', meaning: '한쪽에 (부사)' },
          { word: 'aṭṭhāsi', meaning: '섰다 (tiṭṭhati의 과거형 3인칭 단수)' },
        ],
        translation: '다가가서 세존께 절하고 한쪽에 섰다.',
      },
      {
        pali: 'Ekamantaṃ ṭhitā kho sā devatā bhagavantaṃ etadavoca –',
        wordByWord: [
          { word: 'ṭhitā', meaning: '선 (과거분사 ṭhita, 여성 단수 주격 — devatā를 꾸밈. 자동사라 능동 ‘선’)' },
          { word: 'sā', meaning: '그 (지시대명사, 여성 단수 주격 — devatā를 꾸밈)' },
          { word: 'etadavoca', meaning: '이것을 말했다 (etaṃ + avoca — etaṃ은 중성 단수 목적격, avoca는 과거형 3인칭 단수. ṃ이 모음 앞에서 d로)' },
        ],
        translation: '한쪽에 선 그 천신은 세존께 이렇게 말했다.',
      },
      {
        pali: '‘‘‘kathaṃ nu tvaṃ, mārisa, oghamatarī’ti?',
        wordByWord: [
          { word: 'kathaṃ', meaning: '어떻게 (의문 부사)' },
          { word: 'nu', meaning: '도대체 (의문을 강조하는 불변화사)' },
          { word: 'tvaṃ', meaning: '당신은 (2인칭 대명사, 단수 주격)' },
          { word: 'mārisa', meaning: '존귀한 분이여 (mārisa, 남성 단수 호격)' },
          { word: 'oghamatarī’ti', meaning: '거센 물을 건넜습니까 (oghaṃ + atari + iti — ogha는 남성 단수 목적격, atari는 tarati의 과거형 2인칭 단수)' },
        ],
        translation: '“존귀한 분이여, 당신은 어떻게 거센 물을 건넜습니까?”',
      },
      {
        pali: '‘Appatiṭṭhaṃ khvāhaṃ, āvuso, anāyūhaṃ oghamatari’nti.',
        wordByWord: [
          { word: 'Appatiṭṭhaṃ', meaning: '멈추어 서지 않으면서 (현재분사 appatiṭṭhant, 남성 단수 주격 — 주석서: appatiṭṭhahanto)' },
          { word: 'khvāhaṃ', meaning: '참으로 나는 (kho + ahaṃ — 모음 연성으로 o가 v로)' },
          { word: 'āvuso', meaning: '벗이여 (호격)' },
          { word: 'anāyūhaṃ', meaning: '애쓰지 않으면서 (현재분사 anāyūhant, 남성 단수 주격 — 주석서: avāyamanto 애쓰지 않는)' },
          { word: 'oghamatari’nti', meaning: '거센 물을 건넜다 (oghaṃ + atariṃ + iti — atariṃ은 과거형 1인칭 단수)' },
        ],
        translation: '“벗이여, 나는 멈추어 서지 않고 애쓰지 않으면서 거센 물을 건넜습니다.”',
      },
      {
        pali: '‘Yathā kathaṃ pana tvaṃ, mārisa, appatiṭṭhaṃ anāyūhaṃ oghamatarī’ti?',
        wordByWord: [
          { word: 'Yathā kathaṃ', meaning: '어떤 식으로 (의문 부사)' },
          { word: 'pana', meaning: '그러면 (불변화사)' },
        ],
        translation: '“존귀한 분이여, 그러면 당신은 어떤 식으로 멈추어 서지 않고 애쓰지 않으면서 거센 물을 건넜습니까?”',
      },
      {
        pali: '‘Yadākhvāhaṃ, āvuso, santiṭṭhāmi tadāssu saṃsīdāmi;',
        wordByWord: [
          { word: 'Yadākhvāhaṃ', meaning: '내가 … 할 때 (yadā + kho + ahaṃ — 주석서: yasmiṃ kāle ahaṃ 내가 어느 때에)' },
          { word: 'santiṭṭhāmi', meaning: '멈추어 서면 (santiṭṭhati의 현재 1인칭 단수 — saṃ + √ṭhā)' },
          { word: 'tadāssu', meaning: '그때에는 (tadā + assu — assu는 강조 불변화사)' },
          { word: 'saṃsīdāmi', meaning: '가라앉습니다 (saṃsīdati의 현재 1인칭 단수 — 주석서: 건너지 못하고 그 자리에서 가라앉는다)' },
        ],
        translation: '“벗이여, 내가 멈추어 서면 그때에는 가라앉습니다.',
      },
      {
        pali: 'yadākhvāhaṃ, āvuso, āyūhāmi tadāssu nibbuyhāmi.',
        wordByWord: [
          { word: 'āyūhāmi', meaning: '애쓰면 (āyūhati의 현재 1인칭 단수)' },
          { word: 'nibbuyhāmi', meaning: '휩쓸려 갑니다 (nibbuyhati의 현재 1인칭 단수 — 수동의 뜻. 주석서: 서 있지 못하고 떠내려간다)' },
        ],
        translation: '내가 애쓰면 그때에는 휩쓸려 갑니다.',
      },
      {
        pali: 'Evaṃ khvāhaṃ, āvuso, appatiṭṭhaṃ anāyūhaṃ oghamatari’’’nti.',
        wordByWord: [
          { word: 'Evaṃ', meaning: '이와 같이 (불변화사)' },
        ],
        translation: '벗이여, 이와 같이 나는 멈추어 서지 않고 애쓰지 않으면서 거센 물을 건넜습니다.”',
      },
      {
        pali: '‘‘Cirassaṃ vata passāmi, brāhmaṇaṃ parinibbutaṃ;',
        wordByWord: [
          { word: 'Cirassaṃ', meaning: '오랜만에 (부사)' },
          { word: 'vata', meaning: '참으로 (불변화사)' },
          { word: 'passāmi', meaning: '나는 봅니다 (passati의 현재 1인칭 단수)' },
          { word: 'brāhmaṇaṃ', meaning: '바라문을 (brāhmaṇa, 남성 단수 목적격 — 주석서: 악을 내몬, 번뇌가 다한 바라문)' },
          { word: 'parinibbutaṃ', meaning: '완전히 꺼진 (과거분사 parinibbuta, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈. 주석서: 오염원이 꺼져 고요해진 · 자동사라 능동 (목갈라나 문법 5.59))' },
        ],
        translation: '“참으로 오랜만에 나는 봅니다, 완전히 꺼진 바라문을.',
      },
      {
        pali: 'Appatiṭṭhaṃ anāyūhaṃ, tiṇṇaṃ loke visattika’’nti.',
        wordByWord: [
          { word: 'Appatiṭṭhaṃ', meaning: '멈추어 서지 않으면서 (현재분사 appatiṭṭhant, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈)' },
          { word: 'anāyūhaṃ', meaning: '애쓰지 않으면서 (현재분사 anāyūhant, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈)' },
          { word: 'tiṇṇaṃ', meaning: '건넌 (과거분사 tiṇṇa, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈. tarati(건너다)는 gacchati처럼 움직임을 나타내는 동사라 과거분사도 능동 ‘건넌’으로 씀. 여기서도 visattikaṃ(집착을)을 목적어로 받음)' },
          { word: 'loke', meaning: '세상에서 (loka, 남성 단수 처소격 — 주석서: sattaloke 중생 세상)' },
          { word: 'visattika’’nti', meaning: '집착을 (visattikā, 여성 단수 목적격 + iti — 주석서: 대상에 들러붙는 갈애)' },
        ],
        translation: '멈추어 서지 않고 애쓰지 않으면서 세상의 집착을 건넌 이를.”',
      },
      {
        pali: 'Idamavoca sā devatā. Samanuñño satthā ahosi.',
        wordByWord: [
          { word: 'Idamavoca', meaning: '이것을 말했다 (idaṃ + avoca — ṃ이 모음 앞에서 m으로)' },
          { word: 'Samanuñño', meaning: '인정하신 (형용사 samanuñña, 남성 단수 주격 — 서술어)' },
          { word: 'satthā', meaning: '스승께서 (satthar, 남성 단수 주격)' },
          { word: 'ahosi', meaning: '되셨다 (hoti의 과거형 3인칭 단수)' },
        ],
        translation: '그 천신은 이렇게 말했다. 스승께서는 인정하셨다.',
      },
      {
        pali: 'Atha kho sā devatā – ‘‘samanuñño me satthā’’ti bhagavantaṃ abhivādetvā padakkhiṇaṃ katvā tatthevantaradhāyīti.',
        wordByWord: [
          { word: 'me', meaning: '나를 (ahaṃ의 단축형, 단수 소유격 — ‘스승께서 나를 인정하신다’)' },
          { word: 'padakkhiṇaṃ', meaning: '오른쪽으로 도는 예를 (padakkhiṇa, 중성 단수 목적격)' },
          { word: 'katvā', meaning: '하고서 (karoti의 절대분사)' },
          { word: 'tatthevantaradhāyīti', meaning: '바로 그 자리에서 사라졌다 (tattha + eva + antaradhāyi + iti — antaradhāyati의 과거형 3인칭 단수)' },
        ],
        translation: '그러자 그 천신은 ‘스승께서 나를 인정하신다’ 하고 세존께 절하고 오른쪽으로 돌고서 바로 그 자리에서 사라졌다.',
      },
    ],
  },
}
