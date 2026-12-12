// 기초 다지기 '경전 독해' 추가 과 — Dhp 5, Dhp 277 (reading.ts의 READING_DATA에 합쳐짐)
import type { ReadingLessonData } from './reading'

export const READING_DATA2: Record<string, ReadingLessonData> = {
  dhp5: {
    title: 'Dhp 5 원한은 원한으로 그치지 않는다',
    source: 'Dhammapada 5',
    segments: [
      {
        pali: 'Na hi verena verāni,',
        wordByWord: [
          { word: 'Na', meaning: '않다 (부정)' },
          { word: 'hi', meaning: '참으로 (강조 불변화사)' },
          { word: 'verena', meaning: '원한으로 (vera, 중성 단수 도구격)' },
          { word: 'verāni', meaning: '원한들은 (vera, 중성 복수 주격 -āni)' },
        ],
        translation: '참으로 원한은 원한으로',
      },
      {
        pali: 'sammantīdha kudācanaṃ;',
        wordByWord: [
          { word: 'sammantīdha', meaning: '= sammanti + idha (연성)' },
          { word: 'sammanti', meaning: '가라앉는다, 그친다 (sammati, 3인칭 복수)' },
          { word: 'idha', meaning: '여기에서, 이 세상에서' },
          { word: 'kudācanaṃ', meaning: '언제든지 (na와 함께: 결코 ~않다)' },
        ],
        translation: '이 세상에서 결코 그치지 않는다.',
      },
      {
        pali: 'Averena ca sammanti,',
        wordByWord: [
          { word: 'Averena', meaning: '원한 없음으로 (a + vera, 중성 단수 도구격)' },
          { word: 'ca', meaning: '그리고, 그러나' },
          { word: 'sammanti', meaning: '그친다 (3인칭 복수)' },
        ],
        translation: '원한 없음으로 그친다.',
      },
      {
        pali: 'esa dhammo sanantano.',
        wordByWord: [
          { word: 'esa', meaning: '이것은 (eso의 짧은 꼴, 지시대명사 남성 단수 주격)' },
          { word: 'dhammo', meaning: '법, 법칙 (남성 단수 주격)' },
          { word: 'sanantano', meaning: '오래된, 영원한 (형용사 남성 단수 주격)' },
        ],
        translation: '이것은 오래된 법칙이다.',
      },
    ],
  },
  dhp277: {
    title: 'Dhp 277 모든 형성된 것은 무상하다',
    source: 'Dhammapada 277',
    segments: [
      {
        pali: '‘Sabbe saṅkhārā aniccā’ti,',
        wordByWord: [
          { word: 'Sabbe', meaning: '모든 (sabba, 남성 복수 주격)' },
          { word: 'saṅkhārā', meaning: '형성된 것들은 (saṅkhāra, 남성 복수 주격)' },
          { word: 'aniccā', meaning: '무상하다 (a + nicca, 형용사 남성 복수 주격 — 동사 없는 ‘~이다’ 문장)' },
          { word: 'ti', meaning: '~라고 (iti, 인용 표시)' },
        ],
        translation: '‘모든 형성된 것은 무상하다’라고',
      },
      {
        pali: 'yadā paññāya passati;',
        wordByWord: [
          { word: 'yadā', meaning: '~할 때 (관계 부사, 뒤의 atha와 짝)' },
          { word: 'paññāya', meaning: '통찰지로 (paññā, 여성 단수 도구격 -āya)' },
          { word: 'passati', meaning: '본다 (3인칭 단수 현재)' },
        ],
        translation: '통찰지로 볼 때',
      },
      {
        pali: 'Atha nibbindati dukkhe,',
        wordByWord: [
          { word: 'Atha', meaning: '그때, 그러면 (yadā와 짝)' },
          { word: 'nibbindati', meaning: '염오한다 (3인칭 단수 현재)' },
          { word: 'dukkhe', meaning: '괴로움에 대해 (dukkha, 중성 단수 처소격)' },
        ],
        translation: '그때 괴로움에 대해 염오한다.',
      },
      {
        pali: 'esa maggo visuddhiyā.',
        wordByWord: [
          { word: 'esa', meaning: '이것이 (지시대명사 남성 단수 주격)' },
          { word: 'maggo', meaning: '길 (남성 단수 주격)' },
          { word: 'visuddhiyā', meaning: '청정을 위한 (visuddhi, 여성 단수 여격 -iyā)' },
        ],
        translation: '이것이 청정에 이르는 길이다.',
      },
    ],
  },
}
