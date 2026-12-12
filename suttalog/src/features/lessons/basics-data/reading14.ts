// 기초 다지기 '경전 독해' 추가 과 14 — Dhp 160, Dhp 204 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인:
//   Dhp 160 Attavagga (M 0.0037), Dhp 204 Sukhavagga (M 0.0043 — VRI 파일의 'ñāti ,' 앞 빈칸은 뺌)
// 낱말 뜻은 VRI 법구경 주석서(DhpA)를 따름:
//   Dhp 160 Kumārakassapamātutherīvatthu (M 2.0094): nāthoti patiṭṭhā, nāthaṃ = arahattaphala, sudantena = nibbisevanena
//   Dhp 204 Pasenadikosalavatthu (M 2.0173): ārogyaparamā = arogabhāvaparamā, vissāsaparamā ñātī
import type { ReadingLessonData } from './reading'

export const READING_DATA14: Record<string, ReadingLessonData> = {
  dhp160: {
    title: 'Dhp 160 자기 자신이 자신의 의지처',
    source: 'Dhammapada 160 — 꾸마라깟사빠 장로의 어머니 이야기',
    segments: [
      {
        pali: 'Attā hi attano nātho,',
        wordByWord: [
          { word: 'Attā', meaning: '자기 자신이 (atta, 남성 단수 주격 — attan(-an 어간))' },
          { word: 'hi', meaning: '참으로 (불변화사)' },
          { word: 'attano', meaning: '자기 자신의 (남성 단수 소유격)' },
          { word: 'nātho', meaning: '의지처, 보호자 (nātha, 남성 단수 주격 — 주석서: nāthoti patiṭṭhā 의지처)' },
        ],
        translation: '자기 자신이야말로 자신의 의지처이다.',
      },
      {
        pali: 'ko hi nātho paro siyā;',
        wordByWord: [
          { word: 'ko', meaning: '누가 (ka, 의문대명사 남성 단수 주격)' },
          { word: 'nātho', meaning: '의지처가 (남성 단수 주격)' },
          { word: 'paro', meaning: '다른 이가 (para, 남성 단수 주격)' },
          { word: 'siyā', meaning: '될 수 있겠는가 (atthi의 원망형 3인칭 단수)' },
        ],
        translation: '다른 누가 의지처가 될 수 있겠는가?',
      },
      {
        pali: 'Attanā hi sudantena,',
        wordByWord: [
          { word: 'Attanā', meaning: '자기 자신에 의해 (atta, 남성 단수 도구격)' },
          { word: 'sudantena', meaning: '잘 길들여진 (su + danta(√dam 길들이다의 과거분사), 남성 단수 도구격 — attanā를 꾸밈. 주석서: nibbisevanena 거친 버릇이 없어진)' },
        ],
        translation: '잘 길들여진 자기 자신에 의해',
      },
      {
        pali: 'nāthaṃ labhati dullabhaṃ.',
        wordByWord: [
          { word: 'nāthaṃ', meaning: '의지처를 (nātha, 남성 단수 목적격 — 주석서: 여기서는 아라한과를 가리킴)' },
          { word: 'labhati', meaning: '얻는다 (현재 3인칭 단수)' },
          { word: 'dullabhaṃ', meaning: '얻기 어려운 (du + labha, 남성 단수 목적격 — nāthaṃ을 꾸밈)' },
        ],
        translation: '얻기 어려운 의지처를 얻는다.',
      },
    ],
  },
  dhp204: {
    title: 'Dhp 204 건강은 으뜸가는 이익',
    source: 'Dhammapada 204 — 빠세나디 꼬살라 왕 이야기',
    segments: [
      {
        pali: 'Ārogyaparamā lābhā,',
        wordByWord: [
          { word: 'Ārogyaparamā', meaning: '건강을 으뜸으로 하는 (ārogya + parama, 남성 복수 주격 — lābhā를 꾸밈. 주석서: arogabhāvaparamā 병 없음이 으뜸인)' },
          { word: 'lābhā', meaning: '이익들 (lābha, 남성 복수 주격)' },
        ],
        translation: '건강이 으뜸가는 이익이고,',
      },
      {
        pali: 'santuṭṭhiparamaṃ dhanaṃ;',
        wordByWord: [
          { word: 'santuṭṭhiparamaṃ', meaning: '만족을 으뜸으로 하는 (santuṭṭhi + parama, 중성 단수 주격 — dhanaṃ을 꾸밈. 주석서: 자기가 얻은 것으로 기뻐하는 것이 만족)' },
          { word: 'dhanaṃ', meaning: '재산 (dhana, 중성 단수 주격)' },
        ],
        translation: '만족이 으뜸가는 재산이며,',
      },
      {
        pali: 'Vissāsaparamā ñāti,',
        wordByWord: [
          { word: 'Vissāsaparamā', meaning: '신뢰를 으뜸으로 하는 (vissāsa + parama, 남성 복수 주격 — ñāti를 꾸밈)' },
          { word: 'ñāti', meaning: '친척들 (ñāti, 남성명사 -i 어간, 복수 주격 — 주석서는 ñātī로 인용. 주석서: 신뢰가 없으면 부모라도 남과 같고, 신뢰가 있으면 남이라도 으뜸가는 친척)' },
        ],
        translation: '신뢰가 으뜸가는 친척이고,',
      },
      {
        pali: 'nibbānaṃ paramaṃ sukhaṃ.',
        wordByWord: [
          { word: 'nibbānaṃ', meaning: '열반이 (nibbāna, 중성 단수 주격)' },
          { word: 'paramaṃ', meaning: '으뜸가는 (parama, 중성 단수 주격 — sukhaṃ을 꾸밈)' },
          { word: 'sukhaṃ', meaning: '행복 (sukha, 중성 단수 주격 — 주석서: 열반과 같은 행복은 없음)' },
        ],
        translation: '열반이 으뜸가는 행복이다.',
      },
    ],
  },
}
