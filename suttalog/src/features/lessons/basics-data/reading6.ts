// 기초 다지기 '경전 독해' 추가 과 5 — 앗사지 존자의 게송 ‘Ye dhammā hetuppabhavā’ (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: Vinaya Mahāvagga, Sāriputtamoggallānapabbajjākathā 단락 60 (M 0.0050–51)
import type { ReadingLessonData } from './reading'

export const READING_DATA6: Record<string, ReadingLessonData> = {
  'ye-dhamma': {
    title: '율장 대품 ‘Ye dhammā’ 사리뿟따를 깨우친 게송',
    source: 'Vinaya Mahāvagga 1 대건도, 사리뿟따와 목갈라나의 출가 이야기 (Vin Mahāvagga, 단락 60)',
    segments: [
      {
        pali: '‘Kaṃsi tvaṃ, āvuso, uddissa pabbajito, ko vā te satthā, kassa vā tvaṃ dhammaṃ rocesī’ti?',
        wordByWord: [
          { word: 'Kaṃsi', meaning: '누구를 ~인가 (kaṃ + asi 연성)' },
          { word: 'kaṃ', meaning: '누구를 (의문대명사 ka-, 남성 단수 목적격)' },
          { word: 'asi', meaning: '(그대는) ~이다 (atthi, 2인칭 단수 현재)' },
          { word: 'tvaṃ', meaning: '그대는 (인칭대명사 2인칭 단수 주격)' },
          { word: 'āvuso', meaning: '벗이여 (굳어진 호칭)' },
          { word: 'uddissa', meaning: '~를 의지하여, ~를 향하여 (ud + disati의 절대분사)' },
          { word: 'pabbajito', meaning: '출가한 (pabbajati의 과거분사, 남성 단수 주격 · 자동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'ko', meaning: '누가 (의문대명사 ka-, 남성 단수 주격)' },
          { word: 'vā', meaning: '또는' },
          { word: 'te', meaning: '그대의 (인칭대명사 2인칭 단수 소유격)' },
          { word: 'satthā', meaning: '스승 (-ar 어간 satthar, 남성 단수 주격)' },
          { word: 'kassa', meaning: '누구의 (의문대명사 ka-, 남성 단수 소유격)' },
          { word: 'dhammaṃ', meaning: '가르침을 (dhamma, 남성 단수 목적격)' },
          { word: 'rocesī', meaning: '(그대는) 좋아하는가 (roceti, 2인칭 단수 현재 rocesi — 뒤의 ti와 이어지며 ī로 길어짐)' },
          { word: 'ti', meaning: '~라고 (iti, 인용 끝)' },
        ],
        translation: '“벗이여, 그대는 누구를 의지하여 출가하였습니까? 그대의 스승은 누구입니까? 그대는 누구의 가르침을 좋아합니까?”',
      },
      {
        pali: 'Ye dhammā hetuppabhavā, tesaṃ hetuṃ tathāgato āha;',
        wordByWord: [
          { word: 'Ye', meaning: '~인 것들 (관계대명사 ya-, 남성 복수 주격 — 뒤의 tesaṃ과 짝)' },
          { word: 'dhammā', meaning: '법들은, 현상들은 (dhamma, 남성 복수 주격)' },
          { word: 'hetuppabhavā', meaning: '원인에서 생겨난 (hetu + pabhava, 소유복합어, 남성 복수 주격)' },
          { word: 'tesaṃ', meaning: '그것들의 (지시대명사 ta-, 남성 복수 소유격 — ye를 다시 받음)' },
          { word: 'hetuṃ', meaning: '원인을 (hetu, 남성 -u 어간 단수 목적격)' },
          { word: 'tathāgato', meaning: '여래께서 (남성 단수 주격)' },
          { word: 'āha', meaning: '말씀하셨다 (√brū가 āha로 바뀐 완료형, 3인칭 단수)' },
        ],
        translation: '원인에서 생겨난 법들, 그것들의 원인을 여래께서는 말씀하셨고,',
      },
      {
        pali: 'Tesañca yo nirodho, evaṃvādī mahāsamaṇo',
        wordByWord: [
          { word: 'Tesañca', meaning: '그리고 그것들의 (tesaṃ + ca 연성)' },
          { word: 'tesaṃ', meaning: '그것들의 (남성 복수 소유격)' },
          { word: 'ca', meaning: '그리고' },
          { word: 'yo', meaning: '~인 것 (관계대명사 ya-, 남성 단수 주격)' },
          { word: 'nirodho', meaning: '소멸 (nirodha, 남성 단수 주격)' },
          { word: 'evaṃvādī', meaning: '이와 같이 말하는 분 (evaṃ + vādin, -in 어간 남성 단수 주격)' },
          { word: 'mahāsamaṇo', meaning: '위대한 사문은 (mahā + samaṇa, 남성 단수 주격)' },
        ],
        translation: '그것들의 소멸도 (말씀하셨다). 위대한 사문께서는 이와 같이 말씀하신다.',
      },
      {
        pali: '‘yaṃ kiñci samudayadhammaṃ, sabbaṃ taṃ nirodhadhamma’nti.',
        wordByWord: [
          { word: 'yaṃ kiñci', meaning: '무엇이든 (관계대명사 yaṃ + 의문대명사 kiṃ + ci: 어떤 것이든)' },
          { word: 'samudayadhammaṃ', meaning: '생겨나는 성질을 가진 것 (samudaya + dhamma, 중성 단수 주격)' },
          { word: 'sabbaṃ', meaning: '모두 (sabba, 중성 단수 주격)' },
          { word: 'taṃ', meaning: '그것은 (지시대명사 중성 단수 주격 — yaṃ을 다시 받음)' },
          { word: 'nirodhadhammaṃ', meaning: '사라지는 성질을 가진 것 (nirodha + dhamma, 중성 단수 주격 — 뒤의 ti와 이어지며 nirodhadhamma’nti가 됨)' },
          { word: 'ti', meaning: '~라고 (iti, 인용 끝)' },
        ],
        translation: '“생겨나는 성질을 가진 것은 무엇이든 그 모두는 사라지는 성질을 가진 것이다.” (이 게송을 듣고 사리뿟따에게 생긴 법의 눈)',
      },
    ],
  },
  'sacca-three': {
    title: 'SN 56.11 일어남·사라짐·길의 성스러운 진리',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경 (Dhammacakkappavattanasutta)',
    segments: [
      {
        pali: 'Idaṃ kho pana, bhikkhave, dukkhasamudayaṃ ariyasaccaṃ –',
        wordByWord: [
          { word: 'Idaṃ', meaning: '이것이 (지시대명사 중성 단수 주격)' },
          { word: 'kho pana', meaning: '그런데, 참으로 (강조·이음 말)' },
          { word: 'bhikkhave', meaning: '비구들이여 (남성 복수 호격)' },
          { word: 'dukkhasamudayaṃ', meaning: '괴로움의 일어남 (dukkha + samudaya, 중성 단수 주격 — ariyasaccaṃ에 맞춤)' },
          { word: 'ariyasaccaṃ', meaning: '성스러운 진리 (ariya + sacca, 중성 단수 주격)' },
        ],
        translation: '비구들이여, 이것이 괴로움의 일어남이라는 성스러운 진리이다.',
      },
      {
        pali: 'yāyaṃ taṇhā ponobbhavikā nandirāgasahagatā tatratatrābhinandinī, seyyathidaṃ – kāmataṇhā, bhavataṇhā, vibhavataṇhā.',
        wordByWord: [
          { word: 'yāyaṃ', meaning: '연성: yā(관계대명사 여성 단수 주격) + ayaṃ(지시대명사 여성 단수 주격)' },
          { word: 'taṇhā', meaning: '갈애 (여성 -ā 어간 단수 주격)' },
          { word: 'ponobbhavikā', meaning: '다시 존재로 이끄는 (puna + bhava + -ika, 여성 단수 주격)' },
          { word: 'nandirāgasahagatā', meaning: '즐김과 탐욕을 동반한 (nandi + rāga + sahagata, 여성 단수 주격)' },
          { word: 'tatratatrābhinandinī', meaning: '여기저기서 즐기는 (tatra 반복 + abhinandin, 여성 단수 주격)' },
          { word: 'seyyathidaṃ', meaning: '곧, 다음과 같다 (항목을 늘어놓는 말)' },
          { word: 'kāmataṇhā', meaning: '감각적 욕망에 대한 갈애 (kāma + taṇhā)' },
          { word: 'bhavataṇhā', meaning: '존재에 대한 갈애 (bhava + taṇhā)' },
          { word: 'vibhavataṇhā', meaning: '존재하지 않음에 대한 갈애 (vibhava + taṇhā)' },
        ],
        translation: '그것은 다시 존재로 이끌고, 즐김과 탐욕을 동반하며, 여기저기서 즐기는 갈애이니, 곧 감각적 욕망에 대한 갈애, 존재에 대한 갈애, 존재하지 않음에 대한 갈애이다.',
      },
      {
        pali: 'Idaṃ kho pana, bhikkhave, dukkhanirodhaṃ ariyasaccaṃ –',
        wordByWord: [
          { word: 'dukkhanirodhaṃ', meaning: '괴로움의 사라짐 (dukkha + nirodha, 중성 단수 주격 — ariyasaccaṃ에 맞춤)' },
        ],
        translation: '비구들이여, 이것이 괴로움의 사라짐이라는 성스러운 진리이다.',
      },
      {
        pali: 'yo tassāyeva taṇhāya asesavirāganirodho cāgo paṭinissaggo mutti anālayo.',
        wordByWord: [
          { word: 'yo', meaning: '~인 것 (관계대명사 남성 단수 주격 — 뒤의 -o 낱말들과 맞춤)' },
          { word: 'tassāyeva', meaning: '바로 그 (tassā + eva, y를 끼워 넣은 연성 — 여성 단수 소유격)' },
          { word: 'taṇhāya', meaning: '갈애의 (taṇhā, 여성 단수 소유격)' },
          { word: 'asesavirāganirodho', meaning: '남김 없는 빛바램과 사라짐 (asesa + virāga + nirodha, 남성 단수 주격)' },
          { word: 'cāgo', meaning: '버림 (cāga, 남성 단수 주격)' },
          { word: 'paṭinissaggo', meaning: '놓아 버림 (paṭinissagga, 남성 단수 주격)' },
          { word: 'mutti', meaning: '벗어남 (여성 -i 어간 단수 주격)' },
          { word: 'anālayo', meaning: '집착 없음 (an + ālaya, 남성 단수 주격)' },
        ],
        translation: '그것은 바로 그 갈애가 남김 없이 빛바래 사라짐, 버림, 놓아 버림, 벗어남, 집착 없음이다.',
      },
      {
        pali: 'Idaṃ kho pana, bhikkhave, dukkhanirodhagāminī paṭipadā ariyasaccaṃ –',
        wordByWord: [
          { word: 'dukkhanirodhagāminī', meaning: '괴로움의 사라짐으로 이끄는 (dukkhanirodha + gāminī, 여성 단수 주격 — paṭipadā에 맞춤)' },
          { word: 'paṭipadā', meaning: '길, 실천 (여성 -ā 어간 단수 주격)' },
        ],
        translation: '비구들이여, 이것이 괴로움의 사라짐으로 이끄는 길이라는 성스러운 진리이다.',
      },
      {
        pali: 'ayameva ariyo aṭṭhaṅgiko maggo, seyyathidaṃ – sammādiṭṭhi sammāsaṅkappo sammāvācā sammākammanto sammāājīvo sammāvāyāmo sammāsati sammāsamādhi.',
        wordByWord: [
          { word: 'ayameva', meaning: '바로 이 (ayaṃ + eva, ṃ이 m으로 바뀐 연성)' },
          { word: 'ariyo', meaning: '성스러운 (형용사 남성 단수 주격)' },
          { word: 'aṭṭhaṅgiko', meaning: '여덟 가지 요소를 갖춘 (aṭṭha + aṅga + -ika, 남성 단수 주격)' },
          { word: 'maggo', meaning: '길 (magga, 남성 단수 주격)' },
          { word: 'sammādiṭṭhi', meaning: '바른 견해' },
          { word: 'sammāsaṅkappo', meaning: '바른 사유' },
          { word: 'sammāvācā', meaning: '바른 말' },
          { word: 'sammākammanto', meaning: '바른 행위' },
          { word: 'sammāājīvo', meaning: '바른 생계' },
          { word: 'sammāvāyāmo', meaning: '바른 정진' },
          { word: 'sammāsati', meaning: '바른 마음챙김' },
          { word: 'sammāsamādhi', meaning: '바른 삼매' },
        ],
        translation: '바로 이 여덟 가지 요소를 갖춘 성스러운 길이니, 곧 바른 견해, 바른 사유, 바른 말, 바른 행위, 바른 생계, 바른 정진, 바른 마음챙김, 바른 삼매이다. (원문의 …pe…를 풀어 넣음)',
      },
    ],
  },
}
