// 기초 다지기 '경전 독해' 추가 과 10 — 다섯 가지 거듭 새김, 깔라마 사람들에게, 바히야에게 주신 가르침 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인:
//   AN 5.57 Abhiṇhapaccavekkhitabbaṭhānasutta (M 2.0063, 단락 57)
//   AN 3.65 Kesamuttisutta (M 1.0189, 단락 66) — 낱말 뜻은 VRI 주석서(Tikanipāta-aṭṭhakathā, M 2.0181)를 따름
//   Ud 1.10 Bāhiyasutta (M 0.0085, 단락 10)
import type { ReadingLessonData } from './reading'

export const READING_DATA11: Record<string, ReadingLessonData> = {
  'five-reflections': {
    title: 'AN 5.57 자주 되새겨야 할 다섯 가지',
    source: 'AN 5.57 자주 되새겨야 할 경우 경',
    segments: [
      {
        pali: '‘Jarādhammomhi, jaraṃ anatīto’ti abhiṇhaṃ paccavekkhitabbaṃ itthiyā vā purisena vā gahaṭṭhena vā pabbajitena vā.',
        wordByWord: [
          { word: 'Jarādhammomhi', meaning: '나는 늙기 마련이다 (jarādhammo 늙는 성질을 지닌 + amhi 나는 ~이다, 연성)' },
          { word: 'jaraṃ', meaning: '늙음을 (jarā, 여성 단수 목적격)' },
          { word: 'anatīto’ti', meaning: '벗어나지 못했다 (an 아님 + atīta 넘어선, 남성 단수 주격 + iti 인용)' },
          { word: 'abhiṇhaṃ', meaning: '자주, 거듭 (부사)' },
          { word: 'paccavekkhitabbaṃ', meaning: '되새겨야 한다 (paccavekkhati의 미래수동분사(의무분사), 중성 단수 주격)' },
          { word: 'itthiyā vā', meaning: '여자에 의해서나 (itthī, 단수 도구격 + vā 또는)' },
          { word: 'purisena vā', meaning: '남자에 의해서나 (purisa, 단수 도구격)' },
          { word: 'gahaṭṭhena vā', meaning: '재가자에 의해서나 (gahaṭṭha, 단수 도구격)' },
          { word: 'pabbajitena vā', meaning: '출가자에 의해서나 (pabbajita, 단수 도구격 — 의무분사의 행위자는 도구격)' },
        ],
        translation: '‘나는 늙기 마련이어서 늙음을 벗어나지 못했다’라고 여자든 남자든, 재가자든 출가자든 자주 되새겨야 한다.',
      },
      {
        pali: '‘Byādhidhammomhi, byādhiṃ anatīto’ti',
        wordByWord: [
          { word: 'Byādhidhammomhi', meaning: '나는 병들기 마련이다 (byādhi 병 + dhammo + amhi)' },
          { word: 'byādhiṃ', meaning: '병을 (byādhi, 남성 단수 목적격)' },
          { word: 'anatīto’ti', meaning: '벗어나지 못했다 + 인용' },
        ],
        translation: '‘나는 병들기 마련이어서 병을 벗어나지 못했다’',
      },
      {
        pali: '‘Maraṇadhammomhi, maraṇaṃ anatīto’ti',
        wordByWord: [
          { word: 'Maraṇadhammomhi', meaning: '나는 죽기 마련이다 (maraṇa 죽음 + dhammo + amhi)' },
          { word: 'maraṇaṃ', meaning: '죽음을 (maraṇa, 중성 단수 목적격)' },
          { word: 'anatīto’ti', meaning: '벗어나지 못했다 + 인용' },
        ],
        translation: '‘나는 죽기 마련이어서 죽음을 벗어나지 못했다’',
      },
      {
        pali: '‘Sabbehi me piyehi manāpehi nānābhāvo vinābhāvo’ti',
        wordByWord: [
          { word: 'Sabbehi', meaning: '모든 (sabba, 남성 복수 도구격 — piyehi manāpehi를 꾸밈)' },
          { word: 'me', meaning: '나의 (ahaṃ의 짧은 꼴, 단수 소유격)' },
          { word: 'piyehi', meaning: '사랑하는 이들과 (piya, 남성 복수 도구격)' },
          { word: 'manāpehi', meaning: '마음에 드는 이들과 (manāpa, 남성 복수 도구격)' },
          { word: 'nānābhāvo', meaning: '달라짐 (nānā 여러 가지로 + bhāva 상태, 남성 단수 주격)' },
          { word: 'vinābhāvo’ti', meaning: '헤어짐 (vinā 떨어져 + bhāva, 남성 단수 주격 + 인용)' },
        ],
        translation: '‘내가 사랑하고 마음에 들어 하는 모든 이들과 나는 달라지고 헤어지게 된다’',
      },
      {
        pali: '‘Kammassakomhi, kammadāyādo kammayoni kammabandhu kammapaṭisaraṇo. Yaṃ kammaṃ karissāmi – kalyāṇaṃ vā pāpakaṃ vā – tassa dāyādo bhavissāmī’ti',
        wordByWord: [
          { word: 'Kammassakomhi', meaning: '나는 업이 자기 것이다 (kamma 업 + saka 자기의 + amhi)' },
          { word: 'kammadāyādo', meaning: '업의 상속자 (dāyāda 상속자)' },
          { word: 'kammayoni', meaning: '업을 모태로 하는 이 (yoni 모태, 근원)' },
          { word: 'kammabandhu', meaning: '업을 친척으로 하는 이 (bandhu 친척)' },
          { word: 'kammapaṭisaraṇo', meaning: '업을 의지처로 하는 이 (paṭisaraṇa 의지처)' },
          { word: 'Yaṃ', meaning: '어떤 ~이든 (관계대명사, 중성 단수 목적격 — kammaṃ을 꾸밈)' },
          { word: 'kammaṃ', meaning: '업을 (kamma, 중성 단수 목적격)' },
          { word: 'karissāmi', meaning: '내가 지을 것이다 (karoti의 미래형 1인칭 단수)' },
          { word: 'kalyāṇaṃ vā', meaning: '선한 것이든 (kalyāṇa, 중성 단수 목적격)' },
          { word: 'pāpakaṃ vā', meaning: '악한 것이든 (pāpaka, 중성 단수 목적격)' },
          { word: 'tassa', meaning: '그것의 (ta, 중성 단수 소유격 — yaṃ과 짝)' },
          { word: 'dāyādo', meaning: '상속자 (남성 단수 주격)' },
          { word: 'bhavissāmī’ti', meaning: '내가 될 것이다 (bhavati의 미래형 1인칭 단수 + 인용)' },
        ],
        translation: '‘나는 업이 자기 것이고, 업의 상속자이고, 업을 모태로 하고, 업을 친척으로 하고, 업을 의지처로 한다. 내가 선한 업이든 악한 업이든 어떤 업을 지으면 나는 그것의 상속자가 될 것이다.’',
      },
    ],
  },
  kalama: {
    title: 'AN 3.65 깔라마 사람들에게 — 무엇을 믿을까',
    source: 'AN 3.65 께사뭇띠 경 (깔라마경) — 낱말 뜻은 VRI 주석서를 따름',
    segments: [
      {
        pali: '‘‘Etha tumhe, kālāmā, mā anussavena, mā paramparāya, mā itikirāya, mā piṭakasampadānena,',
        wordByWord: [
          { word: 'Etha', meaning: '오라, 자 (eti의 명령형 2인칭 복수 — 권하는 말)' },
          { word: 'tumhe', meaning: '그대들은 (tvaṃ의 복수 주격)' },
          { word: 'kālāmā', meaning: '깔라마 사람들이여 (남성 복수 호격)' },
          { word: 'mā', meaning: '~하지 마라 (금지)' },
          { word: 'anussavena', meaning: '전해 들은 말로 (anussava, 남성 단수 도구격)' },
          { word: 'paramparāya', meaning: '대대로 이어 온 말로 (paramparā, 여성 단수 도구격)' },
          { word: 'itikirāya', meaning: '‘그렇다더라’ 하는 소문으로 (itikirā, 여성 단수 도구격)' },
          { word: 'piṭakasampadānena', meaning: '우리 성전과 맞는다는 것으로 (piṭaka 성전 + sampadāna, 중성 단수 도구격)' },
        ],
        translation: '“깔라마 사람들이여, 전해 들은 말이라고, 대대로 이어 온 말이라고, ‘그렇다더라’ 하는 소문이라고, 우리 성전과 맞는다고 (그대로 받아들이지) 마라.',
      },
      {
        pali: 'mā takkahetu, mā nayahetu, mā ākāraparivitakkena, mā diṭṭhinijjhānakkhantiyā, mā bhabbarūpatāya, mā samaṇo no garūti.',
        wordByWord: [
          { word: 'takkahetu', meaning: '논리로 따져서 (takka 논리 + hetu ~때문에)' },
          { word: 'nayahetu', meaning: '추론해서 (naya 추론 + hetu)' },
          { word: 'ākāraparivitakkena', meaning: '그럴듯한 이유를 헤아려 봄으로 (ākāra 이유 + parivitakka 헤아림, 남성 단수 도구격)' },
          { word: 'diṭṭhinijjhānakkhantiyā', meaning: '깊이 생각해 받아들인 자기 견해와 맞는다는 것으로 (diṭṭhi 견해 + nijjhāna 숙고 + khanti 받아들임, 여성 단수 도구격)' },
          { word: 'bhabbarūpatāya', meaning: '(말하는 이가) 능력 있어 보인다는 것으로 (bhabbarūpatā, 여성 단수 도구격)' },
          { word: 'samaṇo', meaning: '이 사문은 (남성 단수 주격)' },
          { word: 'no', meaning: '우리의 (mayaṃ의 짧은 꼴, 단수 소유격)' },
          { word: 'garūti', meaning: '스승이다 (garu 존중받는 스승 + iti 인용)' },
        ],
        translation: '논리로 따졌다고, 추론했다고, 그럴듯한 이유를 헤아렸다고, 깊이 생각해 받아들인 견해와 맞는다고, 말하는 이가 능력 있어 보인다고, ‘이 사문은 우리 스승이다’라고 (그대로 받아들이지) 마라.',
      },
      {
        pali: 'Yadā tumhe, kālāmā, attanāva jāneyyātha – ‘ime dhammā akusalā, ime dhammā sāvajjā, ime dhammā viññugarahitā, ime dhammā samattā samādinnā ahitāya dukkhāya saṃvattantī’’’ti, atha tumhe, kālāmā, pajaheyyātha.',
        wordByWord: [
          { word: 'Yadā … atha', meaning: '~할 때 … 그때에는' },
          { word: 'attanāva', meaning: '스스로 (attā의 남성 단수 도구격 attanā + eva 바로)' },
          { word: 'jāneyyātha', meaning: '안다면 (jānāti의 원망형 2인칭 복수)' },
          { word: 'ime', meaning: '이 (지시대명사, 남성 복수 주격)' },
          { word: 'dhammā', meaning: '법들은, 일들은 (남성 복수 주격)' },
          { word: 'akusalā', meaning: '불선하다, 해롭다 (akusala, 남성 복수 주격)' },
          { word: 'sāvajjā', meaning: '허물이 있다 (sa 있는 + vajja 허물)' },
          { word: 'viññugarahitā', meaning: '지혜로운 이들이 나무란다 (viññū 지혜로운 이 + garahita 나무람받은)' },
          { word: 'samattā', meaning: '온전히 (해서) (주석서: 가득 채워)' },
          { word: 'samādinnā', meaning: '받아 지니면 (samādiyati의 과거분사, 남성 복수 주격)' },
          { word: 'ahitāya', meaning: '해로움으로 (ahita, 중성 단수 여격)' },
          { word: 'dukkhāya', meaning: '괴로움으로 (dukkha, 중성 단수 여격)' },
          { word: 'saṃvattantī’’’ti', meaning: '이끈다 (saṃvattati의 현재 3인칭 복수 + iti 인용)' },
          { word: 'pajaheyyātha', meaning: '버려야 한다 (pajahati의 원망형 2인칭 복수)' },
        ],
        translation: '깔라마 사람들이여, ‘이 일들은 불선하다, 이 일들은 허물이 있다, 이 일들은 지혜로운 이들이 나무란다, 이 일들을 온전히 받아 지니면 해로움과 괴로움으로 이끈다’라고 그대들 스스로 알게 될 때, 그때 그대들은 그것들을 버려야 한다.',
      },
    ],
  },
  bahiya: {
    title: 'Ud 1.10 바히야에게 주신 짧은 가르침',
    source: 'Udāna 1.10 바히야 경 (Ud 1.10)',
    segments: [
      {
        pali: '‘‘Tasmātiha te, bāhiya, evaṃ sikkhitabbaṃ – ‘diṭṭhe diṭṭhamattaṃ bhavissati, sute sutamattaṃ bhavissati, mute mutamattaṃ bhavissati, viññāte viññātamattaṃ bhavissatī’ti.',
        wordByWord: [
          { word: 'Tasmātiha', meaning: '그러므로 여기서 (tasmā 그러므로 + iha 여기서)' },
          { word: 'te', meaning: '그대에 의해 (tvaṃ의 짧은 꼴 — 의무분사의 행위자)' },
          { word: 'bāhiya', meaning: '바히야여 (남성 단수 호격)' },
          { word: 'evaṃ', meaning: '이와 같이' },
          { word: 'sikkhitabbaṃ', meaning: '공부지어야 한다 (sikkhati의 미래수동분사(의무분사), 중성 단수 주격)' },
          { word: 'diṭṭhe', meaning: '보여진 것에서는 (diṭṭha 과거분사, 중성 단수 처소격)' },
          { word: 'diṭṭhamattaṃ', meaning: '보여진 것일 뿐 (diṭṭha + matta ~뿐, 중성 단수 주격)' },
          { word: 'bhavissati', meaning: '될 것이다 (bhavati의 미래형 3인칭 단수)' },
          { word: 'sute sutamattaṃ', meaning: '들린 것에서는 들린 것일 뿐 (suta 들린)' },
          { word: 'mute mutamattaṃ', meaning: '감지된 것에서는 감지된 것일 뿐 (muta 냄새·맛·닿음으로 감지된)' },
          { word: 'viññāte viññātamattaṃ', meaning: '알아진 것에서는 알아진 것일 뿐 (viññāta 마음으로 알아진)' },
          { word: 'bhavissatī’ti', meaning: '될 것이다 + 인용 (인용 앞에서 i가 ī로 길어짐)' },
        ],
        translation: '“그러므로 바히야여, 그대는 이와 같이 공부지어야 한다. ‘보여진 것에서는 보여진 것일 뿐이고, 들린 것에서는 들린 것일 뿐이고, 감지된 것에서는 감지된 것일 뿐이고, 알아진 것에서는 알아진 것일 뿐이리라’라고.',
      },
      {
        pali: 'Evañhi te, bāhiya, sikkhitabbaṃ.',
        wordByWord: [
          { word: 'Evañhi', meaning: '참으로 이와 같이 (evaṃ + hi 참으로, 연성)' },
          { word: 'te', meaning: '그대에 의해' },
          { word: 'bāhiya', meaning: '바히야여' },
          { word: 'sikkhitabbaṃ', meaning: '공부지어야 한다' },
        ],
        translation: '바히야여, 그대는 참으로 이와 같이 공부지어야 한다.',
      },
    ],
  },
}
