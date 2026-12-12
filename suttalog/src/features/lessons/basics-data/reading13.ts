// 기초 다지기 '경전 독해' 추가 과 13 — SN 35.28 불타오름 경 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: SN 35.28 Ādittasutta (M 2.0251, 단락 28) — 눈 부분과 끝맺음
// 낱말 뜻은 VRI 주석서(SA Ādittasuttavaṇṇanā, M 3.0009)를 따름: ādittaṃ = padittaṃ sampajjalitaṃ
import type { ReadingLessonData } from './reading'

export const READING_DATA13: Record<string, ReadingLessonData> = {
  aditta: {
    title: 'SN 35.28 불타오름 경 첫 부분',
    source: 'SN 35.28 불타오름 경 — 가야시사에서 천 명의 비구에게',
    segments: [
      {
        pali: 'Ekaṃ samayaṃ bhagavā gayāyaṃ viharati gayāsīse saddhiṃ bhikkhusahassena.',
        wordByWord: [
          { word: 'Ekaṃ samayaṃ', meaning: '한때 (때를 나타내는 목적격)' },
          { word: 'bhagavā', meaning: '세존께서 (남성 단수 주격)' },
          { word: 'gayāyaṃ', meaning: '가야에 (gayā, 여성 단수 처소격)' },
          { word: 'viharati', meaning: '머무신다 (=> 머무셨다) (현재 3인칭 단수 — 과거의 뜻으로 쓴 현재형, atītatthe vattamānavacanaṃ. 산스끄리뜨는 sma를 붙여 viharati sma)' },
          { word: 'gayāsīse', meaning: '가야시사(가야의 머리 산)에 (gayāsīsa, 중성 단수 처소격)' },
          { word: 'saddhiṃ', meaning: '~와 함께 (도구격과 함께 씀)' },
          { word: 'bhikkhusahassena', meaning: '천 명의 비구와 (bhikkhu + sahassa 천, 중성 단수 도구격 — 주석서: 불을 섬기던 결발 수행자 천 명이 출가한 이들)' },
        ],
        translation: '한때 세존께서는 가야의 가야시사에서 천 명의 비구와 함께 머무셨다.',
      },
      {
        pali: '‘‘sabbaṃ, bhikkhave, ādittaṃ. Kiñca, bhikkhave, sabbaṃ ādittaṃ?',
        wordByWord: [
          { word: 'sabbaṃ', meaning: '모든 것이 (sabba, 중성 단수 주격)' },
          { word: 'ādittaṃ', meaning: '불타오르고 있다 (ādippati의 과거분사, 중성 단수 주격 — 주석서: padittaṃ sampajjalitaṃ 활활 타오르는 · 자동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'Kiñca', meaning: '무엇이 (kiṃ + ca)' },
        ],
        translation: '“비구들이여, 모든 것이 불타오르고 있다. 비구들이여, 무엇이 모두 불타오르고 있는가?',
      },
      {
        pali: 'Cakkhu, bhikkhave, ādittaṃ, rūpā ādittā, cakkhuviññāṇaṃ ādittaṃ, cakkhusamphasso āditto.',
        wordByWord: [
          { word: 'Cakkhu', meaning: '눈이 (중성 단수 주격)' },
          { word: 'rūpā ādittā', meaning: '형색들이 불타오르고 있다 (복수라 āditta도 -ā)' },
          { word: 'cakkhuviññāṇaṃ', meaning: '눈의 의식이 (cakkhu + viññāṇa, 중성 단수 주격)' },
          { word: 'cakkhusamphasso', meaning: '눈의 접촉이 (cakkhu + samphassa, 남성 단수 주격)' },
          { word: 'āditto', meaning: '불타오르고 있다 (남성 단수 주격 — 주어의 성에 맞춰 꼴이 바뀜)' },
        ],
        translation: '비구들이여, 눈이 불타오르고, 형색들이 불타오르고, 눈의 의식이 불타오르고, 눈의 접촉이 불타오르고 있다.',
      },
      {
        pali: 'Yampidaṃ cakkhusamphassapaccayā uppajjati vedayitaṃ sukhaṃ vā dukkhaṃ vā adukkhamasukhaṃ vā tampi ādittaṃ.',
        wordByWord: [
          { word: 'Yampidaṃ', meaning: '~하는 이것도 (yaṃ + api + idaṃ — 관계대명사, 중성 단수 주격)' },
          { word: 'cakkhusamphassapaccayā', meaning: '눈의 접촉을 조건으로 (paccaya의 남성 단수 탈격 — 조건으로부터)' },
          { word: 'uppajjati', meaning: '일어난다 (현재 3인칭 단수)' },
          { word: 'vedayitaṃ', meaning: '느껴진 것이 (vedayati의 과거분사, 중성 단수 주격)' },
          { word: 'sukhaṃ vā dukkhaṃ vā adukkhamasukhaṃ vā', meaning: '즐겁거나 괴롭거나 괴롭지도 즐겁지도 않거나 (모두 중성 단수 주격 — vedayitaṃ을 꾸밈)' },
          { word: 'tampi', meaning: '그것도 (taṃ + api)' },
        ],
        translation: '눈의 접촉을 조건으로 일어나는 즐겁거나 괴롭거나 괴롭지도 즐겁지도 않은 느낌, 그것도 불타오르고 있다.',
      },
      {
        pali: 'Kena ādittaṃ? ‘Rāgagginā, dosagginā, mohagginā ādittaṃ, jātiyā jarāya maraṇena sokehi paridevehi dukkhehi domanassehi upāyāsehi āditta’nti vadāmi.',
        wordByWord: [
          { word: 'Kena', meaning: '무엇으로 (ka, 중성 단수 도구격)' },
          { word: 'Rāgagginā', meaning: '탐욕의 불로 (rāga + aggi, -i 어간 남성 단수 도구격)' },
          { word: 'dosagginā', meaning: '성냄의 불로 (dosa + aggi, 남성 단수 도구격)' },
          { word: 'mohagginā', meaning: '어리석음의 불로 (moha + aggi, 남성 단수 도구격)' },
          { word: 'jātiyā jarāya maraṇena', meaning: '태어남으로, 늙음으로, 죽음으로 (모두 단수 도구격)' },
          { word: 'sokehi paridevehi dukkhehi domanassehi upāyāsehi', meaning: '슬픔들로, 비탄들로, 괴로움들로, 근심들로, 절망들로 (모두 복수 도구격)' },
          { word: 'āditta’nti', meaning: '불타오르고 있다고 (ādittaṃ + iti)' },
          { word: 'vadāmi', meaning: '나는 말한다 (현재 1인칭 단수)' },
        ],
        translation: '무엇으로 불타오르고 있는가? ‘탐욕의 불로, 성냄의 불로, 어리석음의 불로 불타오르고, 태어남과 늙음과 죽음으로, 슬픔·비탄·괴로움·근심·절망으로 불타오르고 있다’고 나는 말한다.',
      },
      {
        pali: 'Evaṃ passaṃ, bhikkhave, sutavā ariyasāvako cakkhusmimpi nibbindati, rūpesupi nibbindati, cakkhuviññāṇepi nibbindati, cakkhusamphassepi nibbindati,',
        wordByWord: [
          { word: 'Evaṃ passaṃ', meaning: '이와 같이 보면서 (passati의 현재분사, 남성 단수 주격)' },
          { word: 'sutavā ariyasāvako', meaning: '배운 성스러운 제자는 (단수 주격)' },
          { word: 'cakkhusmimpi', meaning: '눈에 대해서도 (cakkhu, 중성 단수 처소격 -smiṃ + api)' },
          { word: 'nibbindati', meaning: '염오한다 (현재 3인칭 단수)' },
          { word: 'rūpesupi', meaning: '형색들에 대해서도 (중성 복수 처소격 -esu + api)' },
          { word: 'cakkhuviññāṇepi', meaning: '눈의 의식에 대해서도 (중성 단수 처소격 + api)' },
          { word: 'cakkhusamphassepi', meaning: '눈의 접촉에 대해서도 (남성 단수 처소격 + api)' },
        ],
        translation: '비구들이여, 이와 같이 보는 배운 성스러운 제자는 눈에 대해서도 염오하고, 형색들에 대해서도 염오하고, 눈의 의식에 대해서도 염오하고, 눈의 접촉에 대해서도 염오한다.',
      },
      {
        pali: 'Nibbindaṃ virajjati; virāgā vimuccati; vimuttasmiṃ vimuttamiti ñāṇaṃ hoti.',
        wordByWord: [
          { word: 'Nibbindaṃ', meaning: '염오하면서 (nibbindati의 현재분사, 남성 단수 주격)' },
          { word: 'virajjati', meaning: '탐욕이 빛바랜다 (현재 3인칭 단수)' },
          { word: 'virāgā', meaning: '빛바램으로부터 (virāga, 남성 단수 탈격)' },
          { word: 'vimuccati', meaning: '해탈한다 (현재 3인칭 단수)' },
          { word: 'vimuttasmiṃ', meaning: '해탈했을 때 (vimutta, 중성 단수 처소격 — 때를 나타냄)' },
          { word: 'vimuttamiti', meaning: '‘해탈했다’라는 (vimuttaṃ + iti, 연성으로 m이 이어짐)' },
          { word: 'ñāṇaṃ hoti', meaning: '앎이 있다 (ñāṇa 단수 주격 + hoti)' },
        ],
        translation: '염오하면서 탐욕이 빛바래고, 빛바램으로부터 해탈한다. 해탈했을 때 ‘해탈했다’는 앎이 있다.',
      },
    ],
  },
}
