// 기초 다지기 '경전 독해' 추가 과 8 — 경을 끝맺는 정형구 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: SN 22.59 Anattalakkhaṇasutta (M 2.0056, 단락 59), MN 1 Mūlapariyāyasutta (M 1.0008, 단락 13)
import type { ReadingLessonData } from './reading'

export const READING_DATA9: Record<string, ReadingLessonData> = {
  closing: {
    title: '경을 끝맺는 정형구 ‘Idamavoca bhagavā’',
    source: 'SN 22.59 무아의 특징경 끝 · MN 1 근본법문경 끝',
    segments: [
      {
        pali: 'Idamavoca bhagavā.',
        wordByWord: [
          { word: 'Idamavoca', meaning: '이것을 말씀하셨다 (idaṃ + avoca 연성)' },
          { word: 'idaṃ', meaning: '이것을 (지시대명사, 중성 단수 목적격)' },
          { word: 'avoca', meaning: '말했다 (vatti의 과거형 3인칭 단수 — etadavoca의 avoca와 같음)' },
          { word: 'bhagavā', meaning: '세존께서 (남성 단수 주격)' },
        ],
        translation: '세존께서는 이것을 말씀하셨다.',
      },
      {
        pali: 'Attamanā pañcavaggiyā bhikkhū bhagavato bhāsitaṃ abhinanduṃ.',
        wordByWord: [
          { word: 'Attamanā', meaning: '마음이 흡족한 (형용사, 남성 복수 주격 — bhikkhū를 꾸밈)' },
          { word: 'pañcavaggiyā', meaning: '다섯 무리의 (pañca + vaggiya, 남성 복수 주격)' },
          { word: 'bhikkhū', meaning: '비구들은 (bhikkhu, 남성 복수 주격)' },
          { word: 'bhagavato', meaning: '세존의 (bhagavant, 남성 단수 소유격)' },
          { word: 'bhāsitaṃ', meaning: '말씀을 (bhāsati의 과거분사가 명사로, 중성 단수 목적격)' },
          { word: 'abhinanduṃ', meaning: '크게 기뻐하였다 (abhinandati의 과거형 3인칭 복수)' },
        ],
        translation: '다섯 비구들은 마음이 흡족하여 세존의 말씀을 크게 기뻐하였다.',
      },
      {
        pali: 'Imasmiñca pana veyyākaraṇasmiṃ bhaññamāne pañcavaggiyānaṃ bhikkhūnaṃ anupādāya āsavehi cittāni vimucciṃsūti.',
        wordByWord: [
          { word: 'Imasmiñca', meaning: '그리고 이 (imasmiṃ + ca, 중성 단수 처소격)' },
          { word: 'pana', meaning: '그런데, 또한' },
          { word: 'veyyākaraṇasmiṃ', meaning: '상세한 설명이, 게송 없는 산문 설법이 [설해질 때] (veyyākaraṇa, 중성 단수 처소격)' },
          { word: 'bhaññamāne', meaning: '설해지고 있을 때 (bhaññati의 현재분사, 중성 단수 처소격 — 처소격 절대구)' },
          { word: 'pañcavaggiyānaṃ', meaning: '다섯 무리의 (남성 복수 소유격)' },
          { word: 'bhikkhūnaṃ', meaning: '비구들의 (남성 복수 소유격)' },
          { word: 'anupādāya', meaning: '취착 없이, 집착 없이 (an + upādāya, 절대분사 -ya 꼴)' },
          { word: 'āsavehi', meaning: '번뇌들로부터 (āsava, 남성 복수 도구격·탈격)' },
          { word: 'cittāni', meaning: '마음들이 (citta, 중성 복수 주격)' },
          { word: 'vimucciṃsūti', meaning: '해탈하였다 (vimucciṃsu + iti, 과거형 3인칭 복수)' },
        ],
        translation: '그리고 이 (게송 없는) 상세한 설명이 설해지고 있을 때, 다섯 비구들의 마음은 집착 없이 번뇌들로부터 해탈하였다.',
      },
      {
        pali: 'Idamavoca bhagavā. Na te bhikkhū bhagavato bhāsitaṃ abhinandunti.',
        wordByWord: [
          { word: 'Idamavoca', meaning: '이것을 말씀하셨다' },
          { word: 'bhagavā', meaning: '세존께서' },
          { word: 'Na', meaning: '~않다' },
          { word: 'te', meaning: '그 (ta, 남성 복수 주격 — bhikkhū를 가리킴)' },
          { word: 'bhikkhū', meaning: '비구들은' },
          { word: 'bhagavato', meaning: '세존의' },
          { word: 'bhāsitaṃ', meaning: '말씀을' },
          { word: 'abhinandunti', meaning: '크게 기뻐하였다 (abhinanduṃ + iti 연성)' },
        ],
        translation: '(MN 1의 끝) 세존께서는 이것을 말씀하셨다. 그 비구들은 세존의 말씀을 기뻐하지 않았다. — 대부분의 경은 ‘Attamanā … abhinandu’로 끝나지만, 근본법문경은 이렇게 드물게 끝나요.',
      },
    ],
  },
}
