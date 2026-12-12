// 기초 다지기 '경전 독해' 추가 과 7 — 법구경 3–4게 ‘Akkocchi maṃ avadhi maṃ’ (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: Dhammapadapāḷi, Yamakavagga 3–4게 (M 0.0013)
// 낱말 풀이는 VRI Dhammapada-aṭṭhakathā (Tissattheravatthu, M 1.0029)에 따름
import type { ReadingLessonData } from './reading'

export const READING_DATA8: Record<string, ReadingLessonData> = {
  dhp3: {
    title: 'Dhp 3–4 원한을 품는 이, 품지 않는 이',
    source: 'Dhammapada 3–4 (쌍의 품 Yamakavagga)',
    segments: [
      {
        pali: 'Akkocchi maṃ avadhi maṃ, ajini maṃ ahāsi me;',
        wordByWord: [
          { word: 'Akkocchi', meaning: '(그가) 욕했다 (akkosati의 과거형 3인칭 단수 — 주석서: akkosi)' },
          { word: 'maṃ', meaning: '나를 (ahaṃ, 단수 목적격)' },
          { word: 'avadhi', meaning: '(그가) 때렸다 (vadhati의 과거형 3인칭 단수 — 주석서: pahari)' },
          { word: 'ajini', meaning: '(그가) 이겼다 (jināti의 과거형 3인칭 단수 — 주석서: ajesi)' },
          { word: 'ahāsi', meaning: '(그가) 빼앗았다 (harati의 과거형 3인칭 단수 — 주석서: avahari)' },
          { word: 'me', meaning: '나의 (것을) (ahaṃ, 단수 소유격 단축형)' },
        ],
        translation: '“그가 나를 욕했다, 나를 때렸다, 나를 이겼다, 내 것을 빼앗았다.”',
      },
      {
        pali: 'Ye ca taṃ upanayhanti, veraṃ tesaṃ na sammati.',
        wordByWord: [
          { word: 'Ye', meaning: '~하는 이들 (관계대명사 ya, 남성 복수 주격)' },
          { word: 'ca', meaning: '그리고' },
          { word: 'taṃ', meaning: '그것을 (ta, 중성 단수 목적격 — 주석서: 그런 일로 생긴 분노)' },
          { word: 'upanayhanti', meaning: '품는다, 거듭 동여매 둔다 (upa + nayhati, 3인칭 복수 현재)' },
          { word: 'veraṃ', meaning: '원한이 (vera, 중성 단수 주격)' },
          { word: 'tesaṃ', meaning: '그들에게, 그들의 (ta, 남성 복수 소유격)' },
          { word: 'na', meaning: '~않다' },
          { word: 'sammati', meaning: '가라앉는다 (3인칭 단수 현재)' },
        ],
        translation: '(Dhp 3) 그것을 품는 이들에게 원한은 가라앉지 않는다.',
      },
      {
        pali: 'Akkocchi maṃ avadhi maṃ, ajini maṃ ahāsi me;',
        wordByWord: [
          { word: 'Akkocchi', meaning: '(그가) 욕했다' },
          { word: 'maṃ', meaning: '나를' },
          { word: 'avadhi', meaning: '(그가) 때렸다' },
          { word: 'ajini', meaning: '(그가) 이겼다' },
          { word: 'ahāsi', meaning: '(그가) 빼앗았다' },
          { word: 'me', meaning: '나의 (것을)' },
        ],
        translation: '(Dhp 4 — 첫 줄은 3게와 같음) “그가 나를 욕했다, 나를 때렸다, 나를 이겼다, 내 것을 빼앗았다.”',
      },
      {
        pali: 'Ye ca taṃ nupanayhanti, veraṃ tesūpasammati.',
        wordByWord: [
          { word: 'Ye', meaning: '~하는 이들 (남성 복수 주격)' },
          { word: 'ca', meaning: '그리고' },
          { word: 'taṃ', meaning: '그것을 (중성 단수 목적격)' },
          { word: 'nupanayhanti', meaning: '품지 않는다 (na + upanayhanti 연성)' },
          { word: 'na', meaning: '~않다' },
          { word: 'upanayhanti', meaning: '품는다 (3인칭 복수 현재)' },
          { word: 'veraṃ', meaning: '원한이 (중성 단수 주격)' },
          { word: 'tesūpasammati', meaning: '그들에게서 가라앉는다 (tesu + upasammati 연성)' },
          { word: 'tesu', meaning: '그들에게서 (ta, 남성 복수 처소격)' },
          { word: 'upasammati', meaning: '가라앉는다, 그친다 (upa + sammati, 3인칭 단수 현재)' },
        ],
        translation: '(Dhp 4) 그것을 품지 않는 이들에게서 원한은 가라앉는다.',
      },
    ],
  },
}
