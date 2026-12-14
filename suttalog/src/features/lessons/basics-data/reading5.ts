// 기초 다지기 '경전 독해' 추가 과 4 — SN 22.59 무아의 문답 정형구, AN 11.11 붓다를 거듭 새기는 정형구 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: SN 22.59 (M 2.0055–56), AN 11.11 (M 3.0530)
import type { ReadingLessonData } from './reading'

export const READING_DATA5: Record<string, ReadingLessonData> = {
  'anatta-qa': {
    title: 'SN 22.59 ‘이것은 내 것이 아니다’ 무아의 문답',
    source: 'Saṃyutta Nikāya 22.59 무아의 특징경 (Anattalakkhaṇasutta)',
    segments: [
      {
        pali: '‘Taṃ kiṃ maññatha, bhikkhave, rūpaṃ niccaṃ vā aniccaṃ vā’ti?',
        wordByWord: [
          { word: 'Taṃ', meaning: '그것을 (지시대명사 중성 단수 목적격 — 묻는 말 앞에 붙는 관용 표현)' },
          { word: 'kiṃ', meaning: '어떻게 (의문대명사 중성)' },
          { word: 'maññatha', meaning: '(너희는) 생각하는가 (maññati, 2인칭 복수 현재)' },
          { word: 'bhikkhave', meaning: '비구들이여 (bhikkhu, 남성 복수 호격)' },
          { word: 'rūpaṃ', meaning: '물질은 (rūpa, 중성 단수 주격)' },
          { word: 'niccaṃ vā aniccaṃ vā', meaning: '항상한가, 무상한가 (… vā … vā: 둘 중 하나를 묻는 말)' },
          { word: 'ti', meaning: '~라고 (iti, 인용 표시)' },
        ],
        translation: '“비구들이여, 어떻게 생각하는가? 물질은 항상한가, 무상한가?”',
      },
      {
        pali: '‘Aniccaṃ, bhante’.',
        wordByWord: [
          { word: 'Aniccaṃ', meaning: '무상합니다 (a- + nicca, 중성 단수 주격 — 물음의 낱말을 그대로 되풀이해 대답)' },
          { word: 'bhante', meaning: '세존이시여, 존자시여 (높여 부르는 남성 단수 호격)' },
        ],
        translation: '“무상합니다, 세존이시여.”',
      },
      {
        pali: '‘Yaṃ panāniccaṃ dukkhaṃ vā taṃ sukhaṃ vā’ti?',
        wordByWord: [
          { word: 'Yaṃ', meaning: '~인 것 (관계대명사 중성 단수 주격, 뒤의 taṃ과 짝)' },
          { word: 'panāniccaṃ', meaning: '그런데 무상한 것은 (pana + aniccaṃ 연성)' },
          { word: 'dukkhaṃ vā', meaning: '괴로운 것인가 (dukkha, 중성 주격)' },
          { word: 'taṃ', meaning: '그것은 (yaṃ을 다시 받음)' },
          { word: 'sukhaṃ vā', meaning: '즐거운 것인가 (sukha, 중성 주격)' },
        ],
        translation: '“그러면 무상한 것, 그것은 괴로운 것인가, 즐거운 것인가?”',
      },
      {
        pali: '‘Dukkhaṃ, bhante’.',
        wordByWord: [
          { word: 'Dukkhaṃ', meaning: '괴로운 것입니다 (중성 단수 주격)' },
          { word: 'bhante', meaning: '세존이시여 (남성 단수 호격)' },
        ],
        translation: '“괴로운 것입니다, 세존이시여.”',
      },
      {
        pali: '‘Yaṃ panāniccaṃ dukkhaṃ vipariṇāmadhammaṃ, kallaṃ nu taṃ samanupassituṃ –',
        wordByWord: [
          { word: 'vipariṇāmadhammaṃ', meaning: '변하는 성질을 가진 (복합어, 중성 단수 주격 — yaṃ의 서술어)' },
          { word: 'kallaṃ', meaning: '옳은, 적절한 (형용사 중성 단수 주격)' },
          { word: 'nu', meaning: '~인가? (묻는 말을 부드럽게 함)' },
          { word: 'taṃ', meaning: '그것을 (중성 단수 목적격)' },
          { word: 'samanupassituṃ', meaning: '여기는 것이, 바라보는 것이 (부정사 -tuṃ)' },
        ],
        translation: '“그러면 무상하고 괴롭고 변하는 성질을 가진 것을 이렇게 여기는 것이 옳은가?',
      },
      {
        pali: '‘etaṃ mama, esohamasmi, eso me attā’ti?',
        wordByWord: [
          { word: 'etaṃ', meaning: '이것은 (지시대명사 중성 단수 주격)' },
          { word: 'mama', meaning: '대명사, 1인칭 단수 소유격' },
          { word: 'esohamasmi', meaning: '이것이 나다 (eso + ahaṃ + asmi 연성)' },
          { word: 'eso', meaning: '이것은 (남성 단수 주격)' },
          { word: 'me', meaning: '나의 (ahaṃ의 단수 소유격, 짧은 꼴)' },
          { word: 'attā', meaning: '자아 (원형 atta — attan(-an 어간)의 남성 단수 주격)' },
        ],
        translation: '‘이것은 내 것이다, 이것이 나다, 이것이 나의 자아다’라고.”',
      },
      {
        pali: '‘No hetaṃ, bhante’.',
        wordByWord: [
          { word: 'No', meaning: '아닙니다 (부정, na보다 강함)' },
          { word: 'hetaṃ', meaning: '참으로 그것은 (hi + etaṃ 연성)' },
          { word: 'bhante', meaning: '세존이시여 (남성 단수 호격)' },
        ],
        translation: '“참으로 그렇지 않습니다, 세존이시여.”',
      },
      {
        pali: 'sabbaṃ rūpaṃ – ‘netaṃ mama, nesohamasmi, na meso attā’ti',
        wordByWord: [
          { word: 'sabbaṃ rūpaṃ', meaning: '모든 물질을 (중성 단수 목적격)' },
          { word: 'netaṃ', meaning: '이것은 ~아니다 (na + etaṃ)' },
          { word: 'nesohamasmi', meaning: '이것은 내가 아니다 (na + eso + ahaṃ + asmi)' },
          { word: 'na meso attā', meaning: '이것은 나의 자아가 아니다 (me + eso)' },
        ],
        translation: '모든 물질을 ‘이것은 내 것이 아니다, 이것은 내가 아니다, 이것은 나의 자아가 아니다’라고',
      },
      {
        pali: 'evametaṃ yathābhūtaṃ sammappaññāya daṭṭhabbaṃ.',
        wordByWord: [
          { word: 'evametaṃ', meaning: '이와 같이 이것은 (evaṃ + etaṃ 연성)' },
          { word: 'yathābhūtaṃ', meaning: '있는 그대로 (중성 단수 목적격 — 부사로 쓰임)' },
          { word: 'sammappaññāya', meaning: '바른 지혜로 (여성 단수 도구격)' },
          { word: 'daṭṭhabbaṃ', meaning: '보아야 한다 (미래수동분사(의무분사), 중성 단수 주격)' },
        ],
        translation: '이와 같이 있는 그대로 바른 지혜로 보아야 한다.',
      },
    ],
  },
  itipiso: {
    title: 'AN 11.11 ‘Itipi so’ 붓다를 거듭 새기는 정형구',
    source: 'Aṅguttara Nikāya 11.11 첫째 마하나마경 (Paṭhamamahānāmasutta)',
    segments: [
      {
        pali: 'Idha tvaṃ, mahānāma, tathāgataṃ anussareyyāsi –',
        wordByWord: [
          { word: 'Idha', meaning: '여기서, 이 가르침에서 (부사)' },
          { word: 'tvaṃ', meaning: '그대는 (2인칭 대명사 단수 주격)' },
          { word: 'mahānāma', meaning: '마하나마여 (남성 단수 호격)' },
          { word: 'tathāgataṃ', meaning: '여래를 (tathāgata, 남성 단수 목적격)' },
          { word: 'anussareyyāsi', meaning: '거듭 새겨야 한다 (anussarati, 원망형 2인칭 단수 -eyyāsi)' },
        ],
        translation: '마하나마여, 여기서 그대는 여래를 거듭 새겨야 한다.',
      },
      {
        pali: '‘itipi so bhagavā arahaṃ sammāsambuddho',
        wordByWord: [
          { word: 'itipi', meaning: '이러하므로 또한 (iti + pi)' },
          { word: 'so', meaning: '그분 (지시대명사 남성 단수 주격)' },
          { word: 'bhagavā', meaning: '세존께서는 (-ant 어간, 남성 단수 주격)' },
          { word: 'arahaṃ', meaning: '아라한이시고 (남성 단수 주격)' },
          { word: 'sammāsambuddho', meaning: '완전하게 스스로 깨달으신 분이시고 (복합어, 남성 단수 주격)' },
        ],
        translation: '‘이러하므로 그 세존께서는 아라한이시고, 완전하게 스스로 깨달으신 분이시고,',
      },
      {
        pali: 'vijjācaraṇasampanno sugato lokavidū',
        wordByWord: [
          { word: 'vijjācaraṇasampanno', meaning: '명지와 실천을 갖추신 분이시고 (vijjā + caraṇa + sampanna)' },
          { word: 'sugato', meaning: '잘 가신 분이시고 (su + gata, 과거분사 · 움직임 동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'lokavidū', meaning: '세상을 아는 분이시고 (loka + vidū)' },
        ],
        translation: '명지와 실천을 갖추신 분이시고, 잘 가신 분이시고, 세상을 아는 분이시고,',
      },
      {
        pali: 'anuttaro purisadammasārathi satthā devamanussānaṃ',
        wordByWord: [
          { word: 'anuttaro', meaning: '위가 없는 (an + uttara, 형용사 남성 단수 주격)' },
          { word: 'purisadammasārathi', meaning: '길들여야 할 사람을 길들이는 분 (purisa + damma + sārathi)' },
          { word: 'satthā', meaning: '스승 (-ar 어간 satthar, 남성 단수 주격)' },
          { word: 'devamanussānaṃ', meaning: '천신과 인간들의 (deva + manussa, 남성 복수 소유격)' },
        ],
        translation: '위없는 분, 길들여야 할 사람을 길들이는 분이시고, 천신과 인간들의 스승이시고,',
      },
      {
        pali: 'buddho bhagavā’ti.',
        wordByWord: [
          { word: 'buddho', meaning: '깨달은 분이시고 (남성 단수 주격)' },
          { word: 'bhagavā', meaning: '세존이시다' },
          { word: 'ti', meaning: '~라고 (iti, 인용 끝)' },
        ],
        translation: '깨달은 분이시고, 세존이시다’라고.',
      },
      {
        pali: 'Yasmiṃ, mahānāma, samaye ariyasāvako tathāgataṃ anussarati,',
        wordByWord: [
          { word: 'Yasmiṃ … samaye', meaning: '~하는 때에 (관계대명사 ya-의 처소격 + samaya 처소격, 뒤의 tasmiṃ samaye와 짝)' },
          { word: 'ariyasāvako', meaning: '성스러운 제자가 (ariya + sāvaka, 남성 단수 주격)' },
          { word: 'anussarati', meaning: '거듭 새긴다 (3인칭 단수 현재)' },
        ],
        translation: '마하나마여, 성스러운 제자가 여래를 거듭 새기는 때에는,',
      },
      {
        pali: 'nevassa tasmiṃ samaye rāgapariyuṭṭhitaṃ cittaṃ hoti,',
        wordByWord: [
          { word: 'nevassa', meaning: '그에게는 결코 ~않다 (na + eva + assa)' },
          { word: 'assa', meaning: '그의 (지시대명사 남성 단수 소유격)' },
          { word: 'tasmiṃ samaye', meaning: '그때에 (yasmiṃ samaye와 짝, 처소격)' },
          { word: 'rāgapariyuṭṭhitaṃ', meaning: '탐욕에 사로잡힌 (rāga + pariyuṭṭhita, 중성 단수 주격)' },
          { word: 'cittaṃ', meaning: '마음이 (중성 단수 주격)' },
          { word: 'hoti', meaning: '있다, ~이다' },
        ],
        translation: '그때 그의 마음은 결코 탐욕에 사로잡히지 않는다.',
      },
    ],
  },
}
