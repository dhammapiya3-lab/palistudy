// 기초 다지기 '경전 독해' 추가 과 6 — 법구경 1–2게 ‘Manopubbaṅgamā dhammā’ (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: Dhammapadapāḷi, Yamakavagga 1–2게 (M 0.0013)
// dhammā 풀이는 VRI Dhammapada-aṭṭhakathā (Cakkhupālattheravatthu, M 1.0014)에 따름
import type { ReadingLessonData } from './reading'

export const READING_DATA7: Record<string, ReadingLessonData> = {
  dhp1: {
    title: 'Dhp 1–2 마음이 앞서간다',
    source: 'Dhammapada 1–2 (쌍의 품 Yamakavagga)',
    segments: [
      {
        pali: 'Manopubbaṅgamā dhammā, manoseṭṭhā manomayā;',
        wordByWord: [
          { word: 'Manopubbaṅgamā', meaning: '마음을 앞세운, 마음이 앞서가는 (mano + pubbaṅgama, 소유복합어, 남성 복수 주격)' },
          { word: 'dhammā', meaning: '법들은 (dhamma, 남성 복수 주격 — 주석서는 여기서 느낌·인식·형성의 세 무더기로 풂)' },
          { word: 'manoseṭṭhā', meaning: '마음이 으뜸인 (mano + seṭṭha, 소유복합어, 남성 복수 주격)' },
          { word: 'manomayā', meaning: '마음으로 이루어진 (mano + -maya, 남성 복수 주격)' },
        ],
        translation: '법들은 마음이 앞서가고, 마음이 으뜸이며, 마음으로 이루어진다.',
      },
      {
        pali: 'Manasā ce paduṭṭhena, bhāsati vā karoti vā;',
        wordByWord: [
          { word: 'Manasā', meaning: '마음으로 (-as 어간 mano, 남성/중성 단수 도구격)' },
          { word: 'ce', meaning: '만약 ~라면' },
          { word: 'paduṭṭhena', meaning: '타락한, 더럽혀진 (paduṭṭha, pa + dussati의 과거분사, 중성 단수 도구격 — manasā를 꾸밈 · 자동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'bhāsati', meaning: '말한다 (3인칭 단수 현재)' },
          { word: 'vā', meaning: '또는' },
          { word: 'karoti', meaning: '행한다 (3인칭 단수 현재)' },
        ],
        translation: '만약 타락한 마음으로 말하거나 행하면,',
      },
      {
        pali: 'Tato naṃ dukkhamanveti, cakkaṃva vahato padaṃ.',
        wordByWord: [
          { word: 'Tato', meaning: '그로부터, 그 때문에 (부사)' },
          { word: 'naṃ', meaning: '그를 (지시대명사 ta-의 다른 꼴 na-, 남성 단수 목적격)' },
          { word: 'dukkhamanveti', meaning: '괴로움이 따라간다 (dukkhaṃ + anveti 연성)' },
          { word: 'dukkhaṃ', meaning: '괴로움이 (dukkha, 중성 단수 주격)' },
          { word: 'anveti', meaning: '따라간다 (anu + eti, 3인칭 단수 현재)' },
          { word: 'cakkaṃva', meaning: '바퀴처럼 (cakkaṃ + va 연성)' },
          { word: 'cakkaṃ', meaning: '바퀴가 (cakka, 중성 단수 주격)' },
          { word: 'va', meaning: '~처럼 (iva의 줄인 꼴)' },
          { word: 'vahato', meaning: '끄는 자의, (수레를) 끄는 (소의) (vahant, 현재분사 남성 단수 소유격)' },
          { word: 'padaṃ', meaning: '발을, 발자국을 (pada, 중성 단수 목적격)' },
        ],
        translation: '그로부터 괴로움이 그를 따른다, 마치 (수레를) 끄는 (소의) 발을 바퀴가 따르듯이.',
      },
      {
        pali: 'Manasā ce pasannena, bhāsati vā karoti vā;',
        wordByWord: [
          { word: 'Manasā', meaning: '마음으로 (남성/중성 단수 도구격)' },
          { word: 'ce', meaning: '만약 ~라면' },
          { word: 'pasannena', meaning: '깨끗한, 맑은 (pasanna, pa + sīdati의 과거분사, 중성 단수 도구격 — manasā를 꾸밈 · 자동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'bhāsati', meaning: '말한다' },
          { word: 'vā', meaning: '또는' },
          { word: 'karoti', meaning: '행한다' },
        ],
        translation: '(Dhp 2 — 첫 줄은 1게와 같음) 만약 깨끗한 마음으로 말하거나 행하면,',
      },
      {
        pali: 'Tato naṃ sukhamanveti, chāyāva anapāyinī.',
        wordByWord: [
          { word: 'Tato', meaning: '그로부터, 그 때문에' },
          { word: 'naṃ', meaning: '그를 (남성 단수 목적격)' },
          { word: 'sukhamanveti', meaning: '행복이 따라간다 (sukhaṃ + anveti 연성)' },
          { word: 'sukhaṃ', meaning: '행복이 (sukha, 중성 단수 주격)' },
          { word: 'anveti', meaning: '따라간다' },
          { word: 'chāyāva', meaning: '그림자처럼 (chāyā + va)' },
          { word: 'chāyā', meaning: '그림자 (여성 -ā 어간 단수 주격)' },
          { word: 'va', meaning: '~처럼' },
          { word: 'anapāyinī', meaning: '떠나지 않는 (an + apāyin, 여성 단수 주격 — chāyā를 꾸밈)' },
        ],
        translation: '그로부터 행복이 그를 따른다, 떠나지 않는 그림자처럼.',
      },
    ],
  },
}
