// 기초 다지기 '경전 독해' 추가 과 2 — Dhp 21, Dhp 354 (reading.ts의 READING_DATA에 합쳐짐)
import type { ReadingLessonData } from './reading'

export const READING_DATA3: Record<string, ReadingLessonData> = {
  dhp21: {
    title: 'Dhp 21 불방일은 불사의 길',
    source: 'Dhammapada 21',
    segments: [
      {
        pali: 'Appamādo amatapadaṃ,',
        wordByWord: [
          { word: 'Appamādo', meaning: '불방일은, 방일하지 않음은 (a + pamāda, 남성 단수 주격)' },
          { word: 'amatapadaṃ', meaning: '불사의 길, 불사의 경지 (amata + pada, 중성 단수 주격)' },
        ],
        translation: '불방일은 불사의 길이고,',
      },
      {
        pali: 'pamādo maccuno padaṃ;',
        wordByWord: [
          { word: 'pamādo', meaning: '방일은 (남성 단수 주격)' },
          { word: 'maccuno', meaning: '죽음의 (maccu, -u 어간 남성 단수 소유격)' },
          { word: 'padaṃ', meaning: '길, 자리 (중성 단수 주격)' },
        ],
        translation: '방일은 죽음의 길이다.',
      },
      {
        pali: 'Appamattā na mīyanti,',
        wordByWord: [
          { word: 'Appamattā', meaning: '방일하지 않는 이들은 (appamatta, 형용사 남성 복수 주격)' },
          { word: 'na', meaning: '않다 (부정)' },
          { word: 'mīyanti', meaning: '죽는다 (mīyati, 3인칭 복수 현재)' },
        ],
        translation: '방일하지 않는 이들은 죽지 않고,',
      },
      {
        pali: 'ye pamattā yathā matā.',
        wordByWord: [
          { word: 'ye', meaning: '~하는 이들은 (관계대명사 ya, 남성 복수 주격)' },
          { word: 'pamattā', meaning: '방일한 (pamatta, 남성 복수 주격)' },
          { word: 'yathā', meaning: '~처럼, ~와 같이' },
          { word: 'matā', meaning: '죽은 이들 (mata, 과거분사 남성 복수 주격 · 자동사라 능동 (목갈라나 문법 5.59))' },
        ],
        translation: '방일한 이들은 죽은 이와 같다.',
      },
    ],
  },
  dhp354: {
    title: 'Dhp 354 법의 보시는 모든 보시를 이긴다',
    source: 'Dhammapada 354',
    segments: [
      {
        pali: 'Sabbadānaṃ dhammadānaṃ jināti,',
        wordByWord: [
          { word: 'Sabbadānaṃ', meaning: '모든 보시를 (sabba + dāna, 중성 단수 목적격)' },
          { word: 'dhammadānaṃ', meaning: '법의 보시가 (dhamma + dāna, 중성 단수 주격 — 중성은 주격과 목적격 꼴이 같음)' },
          { word: 'jināti', meaning: '이긴다 (3인칭 단수 현재)' },
        ],
        translation: '법의 보시는 모든 보시를 이기고,',
      },
      {
        pali: 'sabbarasaṃ dhammaraso jināti;',
        wordByWord: [
          { word: 'sabbarasaṃ', meaning: '모든 맛을 (sabba + rasa, 남성 단수 목적격)' },
          { word: 'dhammaraso', meaning: '법의 맛이 (dhamma + rasa, 남성 단수 주격)' },
          { word: 'jināti', meaning: '이긴다' },
        ],
        translation: '법의 맛은 모든 맛을 이긴다.',
      },
      {
        pali: 'Sabbaratiṃ dhammarati jināti,',
        wordByWord: [
          { word: 'Sabbaratiṃ', meaning: '모든 즐거움을 (sabba + rati, 여성 단수 목적격 -iṃ)' },
          { word: 'dhammarati', meaning: '법의 즐거움이 (dhamma + rati, 여성 단수 주격)' },
          { word: 'jināti', meaning: '이긴다' },
        ],
        translation: '법의 즐거움은 모든 즐거움을 이기고,',
      },
      {
        pali: 'taṇhakkhayo sabbadukkhaṃ jināti.',
        wordByWord: [
          { word: 'taṇhakkhayo', meaning: '갈애의 소멸이 (taṇhā + khaya, 남성 단수 주격)' },
          { word: 'sabbadukkhaṃ', meaning: '모든 괴로움을 (sabba + dukkha, 중성 단수 목적격)' },
          { word: 'jināti', meaning: '이긴다' },
        ],
        translation: '갈애의 소멸은 모든 괴로움을 이긴다.',
      },
    ],
  },
}
