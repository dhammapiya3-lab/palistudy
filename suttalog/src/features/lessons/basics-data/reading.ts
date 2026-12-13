// 경전 독해 학습 데이터 — ReadingLesson.tsx에서 씀. 추가 과는 reading2~reading16.ts에 나눠 둠 (발음 녹음 목록 scripts/tts-texts.mts도 이 파일을 읽음)
import { READING_DATA2 } from './reading2'
import { READING_DATA3 } from './reading3'
import { READING_DATA4 } from './reading4'
import { READING_DATA5 } from './reading5'
import { READING_DATA6 } from './reading6'
import { READING_DATA7 } from './reading7'
import { READING_DATA8 } from './reading8'
import { READING_DATA9 } from './reading9'
import { READING_DATA10 } from './reading10'
import { READING_DATA11 } from './reading11'
import { READING_DATA12 } from './reading12'
import { READING_DATA13 } from './reading13'
import { READING_DATA14 } from './reading14'
import { READING_DATA15 } from './reading15'
import { READING_DATA16 } from './reading16'

export type ReadingLessonData = {
  title: string; source: string;
  // cmt: 뜻 깊이 이해하기 — VRI 주석서·복주석서 해설(있는 구절에만, 출처 약어는 commentary-src.ts)
  segments: { pali: string; wordByWord: { word: string; meaning: string }[]; translation: string; cmt?: { text: string; src: string; orig?: string; para?: string }[] }[];
}

const READING_BASE: Record<string, ReadingLessonData> = {
  evam: {
    title: '"Evaṃ me sutaṃ" 경전 서두 정형구',
    source: '모든 경전의 첫 구절',
    segments: [
      {
        pali: 'Evaṃ me sutaṃ —',
        wordByWord: [
          { word: 'Evaṃ', meaning: '이와 같이' },
          { word: 'me', meaning: '나에 의해 / 나의 (by me / my) — 단축형 me, 단수 도구격/소유격' },
          { word: 'sutaṃ', meaning: '들려진 (heard)' },
        ],
        translation: '이와 같이 나는 들었다 —',
      },
      {
        pali: 'ekaṃ samayaṃ bhagavā',
        wordByWord: [
          { word: 'ekaṃ', meaning: '한 (one)' },
          { word: 'samayaṃ', meaning: '때에 (occasion)' },
          { word: 'bhagavā', meaning: '세존께서 (the Blessed One)' },
        ],
        translation: '한때 세존께서',
      },
      {
        pali: 'Bārāṇasiyaṃ viharati Isipatane Migadāye.',
        wordByWord: [
          { word: 'Bārāṇasiyaṃ', meaning: '바라나시에서 (여성 단수 처소격)' },
          { word: 'viharati', meaning: '머무신다 (=> 머무셨다) — 현재형이지만 과거의 뜻(atītatthe vattamānavacanaṃ). 산스끄리뜨는 sma를 붙여 viharati sma (dwells)' },
          { word: 'Isipatane', meaning: '이시빠따나에 (중성 단수 처소격)' },
          { word: 'Migadāye', meaning: '녹야원에 (남성 단수 처소격, Deer Park)' },
        ],
        translation: '바라나시의 이시빠따나 녹야원에 머무셨다.',
      },
    ],
  },
  'sn56-11': {
    title: 'SN 56.11 전법륜경 (첫 설법)',
    source: 'Saṃyutta Nikāya 56.11 Dhammacakkappavattana',
    segments: [
      {
        pali: '"Dveme, bhikkhave, antā pabbajitena na sevitabbā."',
        wordByWord: [
          { word: 'Dve', meaning: '두 가지 (two)' },
          { word: 'ime', meaning: '이러한 (these)' },
          { word: 'bhikkhave', meaning: '비구들이여 (남성 복수 호격)' },
          { word: 'antā', meaning: '극단들이 (extremes)' },
          { word: 'pabbajitena', meaning: '출가자에 의해 (남성 단수 도구격)' },
          { word: 'na', meaning: '~않다 (not)' },
          { word: 'sevitabbā', meaning: '따라야 할 (to be followed)' },
        ],
        translation: '"비구들이여, 출가자가 따르지 말아야 할 두 가지 극단이 있다."',
      },
    ],
  },
  bhikkhavo: {
    title: '"Bhikkhavo" 비구들을 부르는 정형구',
    source: 'Majjhima Nikāya 1 (MN 1) 등 많은 경',
    segments: [
      {
        pali: 'Tatra kho bhagavā bhikkhū āmantesi – ‘‘bhikkhavo’’ti.',
        wordByWord: [
          { word: 'Tatra', meaning: '그곳에서, 그때 (부사)' },
          { word: 'kho', meaning: '참으로 (강조, 흔히 옮기지 않음)' },
          { word: 'bhagavā', meaning: '세존께서 (남성 단수 주격)' },
          { word: 'bhikkhū', meaning: '비구들을 (남성 복수 목적격)' },
          { word: 'āmantesi', meaning: '부르셨다 (과거형 3인칭 단수)' },
          { word: 'bhikkhavo', meaning: '비구들이여 (남성 복수 호격)' },
          { word: '’ti (iti)', meaning: '~라고 (인용 끝맺음)' },
        ],
        translation: '그때 세존께서 비구들을 부르셨다. "비구들이여!"라고.',
      },
      {
        pali: '‘‘Bhadante’’ti te bhikkhū bhagavato paccassosuṃ.',
        wordByWord: [
          { word: 'Bhadante', meaning: '존자시여 (남성 단수 호격)' },
          { word: '’ti (iti)', meaning: '~라고' },
          { word: 'te', meaning: '그 (지시대명사, 남성 복수 주격)' },
          { word: 'bhikkhū', meaning: '비구들은 (남성 복수 주격)' },
          { word: 'bhagavato', meaning: '세존께 (남성 단수 여격)' },
          { word: 'paccassosuṃ', meaning: '대답하였다 (과거형 3인칭 복수)' },
        ],
        translation: '"존자시여!"라고 그 비구들은 세존께 대답하였다.',
      },
      {
        pali: 'Bhagavā etadavoca –',
        wordByWord: [
          { word: 'Bhagavā', meaning: '세존께서 (남성 단수 주격)' },
          { word: 'etad (etaṃ)', meaning: '이것을 (목적격)' },
          { word: 'avoca', meaning: '말씀하셨다 (과거형 3인칭 단수)' },
        ],
        translation: '세존께서 이렇게 말씀하셨다.',
      },
    ],
  },
  dhp183: {
    title: 'Dhp 183 칠불통계게 (모든 부처님의 가르침)',
    source: 'Dhammapada 183',
    segments: [
      {
        pali: 'Sabbapāpassa akaraṇaṃ,',
        wordByWord: [
          { word: 'Sabbapāpassa', meaning: '모든 악의 (복합어, 중성 단수 소유격) = sabba(모든) + pāpa(악)' },
          { word: 'akaraṇaṃ', meaning: '행하지 않음 (a- 부정 + karaṇa 행함, 중성 단수 주격)' },
        ],
        translation: '모든 악을 행하지 않고,',
      },
      {
        pali: 'kusalassa upasampadā;',
        wordByWord: [
          { word: 'kusalassa', meaning: '유익함(선)의 (중성 단수 소유격)' },
          { word: 'upasampadā', meaning: '갖춤, 이룸 (여성명사 단수 주격)' },
        ],
        translation: '선(善)을 갖추며,',
      },
      {
        pali: 'Sacittapariyodapanaṃ,',
        wordByWord: [
          { word: 'sa', meaning: '자기의 (복합어 앞 낱말)' },
          { word: 'citta', meaning: '마음' },
          { word: 'pariyodapanaṃ', meaning: '깨끗이 함 (중성명사 단수 주격)' },
        ],
        translation: '자기 마음을 깨끗이 하는 것,',
      },
      {
        pali: 'etaṃ buddhāna sāsanaṃ.',
        wordByWord: [
          { word: 'etaṃ', meaning: '이것이 (지시대명사 중성 단수 주격)' },
          { word: 'buddhāna', meaning: '부처님들의 (남성 복수 소유격 — 운율 때문에 buddhānaṃ의 ṃ이 빠짐)' },
          { word: 'sāsanaṃ', meaning: '가르침 (중성명사 단수 주격)' },
        ],
        translation: '이것이 모든 부처님의 가르침이다.',
      },
    ],
  },
  'dukkha-sacca': {
    title: 'SN 56.11 괴로움의 성스러운 진리',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경',
    segments: [
      {
        pali: 'Idaṃ kho pana, bhikkhave, dukkhaṃ ariyasaccaṃ –',
        wordByWord: [
          { word: 'Idaṃ', meaning: '이것이 (지시대명사 중성 단수 주격)' },
          { word: 'kho pana', meaning: '참으로, 그런데 (불변화사)' },
          { word: 'bhikkhave', meaning: '비구들이여 (남성 복수 호격)' },
          { word: 'dukkhaṃ', meaning: '괴로움 (중성 단수 주격)' },
          { word: 'ariyasaccaṃ', meaning: '성스러운 진리 (복합어 ariya + sacca, 중성 단수 주격)' },
        ],
        translation: '비구들이여, 이것이 괴로움의 성스러운 진리이다 —',
      },
      {
        pali: 'jātipi dukkhā, jarāpi dukkhā, byādhipi dukkho, maraṇampi dukkhaṃ,',
        wordByWord: [
          { word: 'jātipi', meaning: '태어남도 (jāti 여성 단수 주격 + pi)' },
          { word: 'dukkhā', meaning: '괴로운 (형용사, jāti·jarā에 맞춘 여성 단수 주격)' },
          { word: 'jarāpi', meaning: '늙음도 (jarā 여성 단수 주격 + pi)' },
          { word: 'byādhipi', meaning: '병도 (byādhi 남성 단수 주격 + pi)' },
          { word: 'dukkho', meaning: '괴로운 (byādhi에 맞춘 남성 단수 주격)' },
          { word: 'maraṇampi', meaning: '죽음도 (maraṇaṃ 중성 단수 주격 + pi, ṃ → m)' },
          { word: 'dukkhaṃ', meaning: '괴로운 (maraṇa에 맞춘 중성 단수 주격)' },
        ],
        translation: '태어남도 괴로움이고, 늙음도 괴로움이고, 병도 괴로움이고, 죽음도 괴로움이다.',
      },
      {
        pali: 'saṃkhittena pañcupādānakkhandhā dukkhā.',
        wordByWord: [
          { word: 'saṃkhittena', meaning: '간추려 말하면 (과거분사 중성 단수 도구격, 부사처럼 쓰임)' },
          { word: 'pañcupādānakkhandhā', meaning: '다섯 가지 취착의 무더기 (pañca + upādāna + khandhā, 남성 복수 주격)' },
          { word: 'dukkhā', meaning: '괴로운 (남성 복수 주격)' },
        ],
        translation: '간추려 말하면 다섯 가지 취착의 무더기가 괴로움이다.',
      },
    ],
  },
}

// 나눠 둔 추가 과를 한데 모음
export const READING_DATA: Record<string, ReadingLessonData> = { ...READING_BASE, ...READING_DATA2, ...READING_DATA3, ...READING_DATA4, ...READING_DATA5, ...READING_DATA6, ...READING_DATA7, ...READING_DATA8, ...READING_DATA9, ...READING_DATA10, ...READING_DATA11, ...READING_DATA12, ...READING_DATA13, ...READING_DATA14, ...READING_DATA15, ...READING_DATA16 }
