// 기초 다지기 '경전 독해' 추가 과 3 — SN 12.21 연기 정형구, Dhp 278–279 (reading.ts의 READING_DATA에 합쳐짐)
import type { ReadingLessonData } from './reading'

export const READING_DATA4: Record<string, ReadingLessonData> = {
  'sn12-21': {
    title: 'SN 12.21 연기의 정형구',
    source: 'Saṃyutta Nikāya 12.21 십력 경 (Dasabalasutta)',
    segments: [
      {
        pali: 'Iti imasmiṃ sati idaṃ hoti,',
        wordByWord: [
          { word: 'Iti', meaning: '이와 같이 (불변화사)' },
          { word: 'imasmiṃ', meaning: '이것이 (지시대명사 ayaṃ/idaṃ, 중성 단수 처소격)' },
          { word: 'sati', meaning: '있을 때 (atthi의 현재분사 중성 단수 처소격 — imasmiṃ sati: 처소격 절대구)' },
          { word: 'idaṃ', meaning: '이것이 (지시대명사, 중성 단수 주격)' },
          { word: 'hoti', meaning: '있다 (3인칭 단수 현재)' },
        ],
        translation: '이와 같이 이것이 있을 때 이것이 있고,',
      },
      {
        pali: 'imassuppādā idaṃ uppajjati.',
        wordByWord: [
          { word: 'imassuppādā', meaning: '이것이 일어나기 때문에 (imassa + uppādā)' },
          { word: 'imassa', meaning: '이것의 (지시대명사, 중성 단수 소유격)' },
          { word: 'uppādā', meaning: '일어남으로부터 (uppāda, 남성 단수 탈격 — 까닭을 나타냄)' },
          { word: 'idaṃ', meaning: '이것이 (중성 단수 주격)' },
          { word: 'uppajjati', meaning: '일어난다 (ud + pajjati, 3인칭 단수 현재)' },
        ],
        translation: '이것이 일어나기 때문에 이것이 일어난다.',
      },
      {
        pali: 'Imasmiṃ asati idaṃ na hoti,',
        wordByWord: [
          { word: 'Imasmiṃ', meaning: '이것이 (중성 단수 처소격)' },
          { word: 'asati', meaning: '없을 때 (a + sati, 현재분사 중성 단수 처소격 — 처소격 절대구)' },
          { word: 'idaṃ', meaning: '이것이 (중성 단수 주격)' },
          { word: 'na', meaning: '않다 (부정)' },
          { word: 'hoti', meaning: '있다 (3인칭 단수 현재)' },
        ],
        translation: '이것이 없을 때 이것이 없고,',
      },
      {
        pali: 'imassa nirodhā idaṃ nirujjhati.',
        wordByWord: [
          { word: 'imassa', meaning: '이것의 (중성 단수 소유격)' },
          { word: 'nirodhā', meaning: '소멸로부터 (nirodha, 남성 단수 탈격 — 까닭을 나타냄)' },
          { word: 'idaṃ', meaning: '이것이 (중성 단수 주격)' },
          { word: 'nirujjhati', meaning: '소멸한다 (3인칭 단수 현재)' },
        ],
        translation: '이것이 소멸하기 때문에 이것이 소멸한다.',
      },
    ],
  },
  dhp278: {
    title: 'Dhp 278–279 괴로움과 무아',
    source: 'Dhammapada 278–279',
    segments: [
      {
        pali: '‘Sabbe saṅkhārā dukkhā’ti,',
        wordByWord: [
          { word: 'Sabbe', meaning: '모든 (sabba, 남성 복수 주격)' },
          { word: 'saṅkhārā', meaning: '형성된 것들은 (saṅkhāra, 남성 복수 주격)' },
          { word: 'dukkhā', meaning: '괴로움이다 (dukkha, 형용사 남성 복수 주격 — 동사 없는 ‘~이다’ 문장)' },
          { word: 'ti', meaning: '~라고 (iti, 인용 표시)' },
        ],
        translation: '‘모든 형성된 것은 괴로움이다’라고',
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
        translation: '이것이 청정에 이르는 길이다. (278게)',
      },
      {
        pali: '‘Sabbe dhammā anattā’ti,',
        wordByWord: [
          { word: 'Sabbe', meaning: '모든 (sabba, 남성 복수 주격)' },
          { word: 'dhammā', meaning: '법들은 (dhamma, 남성 복수 주격 — dhamma는 문맥에 따라 뜻이 여러 가지다. 이 게송은 ‘통찰지로 보고(paññāya passati) 괴로움에 대해 염오한다’는 위빳사나를 말하므로, 여기서 dhammā는 위빳사나의 대상이 되는 법들, 곧 다섯 무더기만을 뜻한다. 그래서 법구경 주석서도 ‘sabbe dhammāti pañcakkhandhā eva adhippetā(모든 법이란 다섯 무더기만을 뜻한다)’라고 풀이: 『Dhammapada-aṭṭhakathā』 제2권 256쪽)' },
          { word: 'anattā', meaning: '무아다 (anatta, 남성 복수 주격 — dhammā에 맞춘 꼴. 법구경 주석서가 anattā를 복수 attasuññā·assāmikā·anissarā(자아가 빈 것들·주인이 없는 것들·지배자가 없는 것들)로 풀이: 『Dhammapada-aṭṭhakathā』 제2권 256쪽)' },
          { word: 'ti', meaning: '~라고 (iti, 인용 표시)' },
        ],
        translation: '‘모든 법은 자아가 아니다’라고',
      },
      {
        pali: 'yadā paññāya passati;',
        wordByWord: [
          { word: 'yadā', meaning: '~할 때' },
          { word: 'paññāya', meaning: '통찰지로' },
          { word: 'passati', meaning: '본다' },
        ],
        translation: '통찰지로 볼 때',
      },
      {
        pali: 'Atha nibbindati dukkhe,',
        wordByWord: [
          { word: 'Atha', meaning: '그때' },
          { word: 'nibbindati', meaning: '염오한다' },
          { word: 'dukkhe', meaning: '괴로움에 대해' },
        ],
        translation: '그때 괴로움에 대해 염오한다.',
      },
      {
        pali: 'esa maggo visuddhiyā.',
        wordByWord: [
          { word: 'esa', meaning: '이것이' },
          { word: 'maggo', meaning: '길' },
          { word: 'visuddhiyā', meaning: '청정을 위한' },
        ],
        translation: '이것이 청정에 이르는 길이다. (279게)',
      },
    ],
  },
}
