// 기초 단어 추가 과 — 서수, 오온, 때·곳을 나타내는 낱말 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 경전 과(VRI 6차 결집본 대조 완료)에 들어 있는 문장에서 가져옴
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA2: Record<string, VocabLessonData> = {
  ordinals: {
    title: '서수 (paṭhama, dutiya, tatiya …)',
    source: 'Khuddakapāṭha 1 삼귀의 (Khp 1)',
    sourceVerse: 'Dutiyampi Buddhaṃ saraṇaṃ gacchāmi.\nDutiyampi Dhammaṃ saraṇaṃ gacchāmi.\nDutiyampi Saṅghaṃ saraṇaṃ gacchāmi.',
    sourceKo: '두 번째로 부처님께 귀의합니다.\n두 번째로 가르침(법)에 귀의합니다.\n두 번째로 승가에 귀의합니다.',
    words: [
      { pali: 'paṭhama', ko: '첫째의, 첫 번째', grammar: '서수(형용사) — paṭhamaṃ jhānaṃ 초선 (SN 45.8)', pronKo: '빠타마' },
      { pali: 'dutiya', ko: '둘째의, 두 번째', grammar: '서수(형용사) — dutiyaṃ jhānaṃ 제2선', pronKo: '두띠야' },
      { pali: 'tatiya', ko: '셋째의, 세 번째', grammar: '서수(형용사)', pronKo: '따띠야' },
      { pali: 'catuttha', ko: '넷째의, 네 번째', grammar: '서수(형용사)', pronKo: '짜뚯타' },
      { pali: 'pañcama', ko: '다섯째의', grammar: '서수(형용사) — 다섯째부터는 -ma', pronKo: '빤짜마' },
      { pali: 'aṭṭhama', ko: '여덟째의', grammar: '서수(형용사) — na te bhavaṃ aṭṭhamamādiyanti (= aṭṭhamaṃ ādiyanti) 여덟 번째 생을 받지 않는다 (Khp 6)', pronKo: '앗타마' },
      { pali: 'dasama', ko: '열째의', grammar: '서수(형용사)', pronKo: '다사마' },
      { pali: 'dutiyampi', ko: '두 번째로도', grammar: '연성: dutiyaṃ(부사적 중성 단수 목적격) + pi(~도)', pronKo: '두띠얌삐' },
    ],
  },
  khandha: {
    title: '오온 (rūpa, vedanā, saññā, saṅkhāra, viññāṇa)',
    source: 'Saṃyutta Nikāya 22.59 무아의 특징경 (SN 22.59)',
    sourceVerse: 'Evaṃ passaṃ, bhikkhave, sutavā ariyasāvako rūpasmimpi nibbindati, vedanāyapi nibbindati, saññāyapi nibbindati, saṅkhāresupi nibbindati, viññāṇasmimpi nibbindati.',
    sourceKo: '비구들이여, 이와 같이 보는 잘 배운 성스러운 제자는 물질에 대해서도 싫어하여 떠나고, 느낌에 대해서도, 인식에 대해서도, 형성들에 대해서도, 의식에 대해서도 싫어하여 떠난다.',
    words: [
      { pali: 'khandha', ko: '무더기, 온(蘊)', grammar: '남성명사 — pañcakkhandhā 다섯 무더기', pronKo: '칸다' },
      { pali: 'rūpa', ko: '물질, 색(色)', grammar: '중성명사 — rūpasmiṃ 물질에 대해 (단수 처소격)', pronKo: '루-빠', root: '√rup (변하다, 부서지다)' },
      { pali: 'vedanā', ko: '느낌, 수(受)', grammar: '여성명사 — vedanāya 느낌에 대해 (단수 처소격)', pronKo: '웨-다나-', root: '√vid (알다, 느끼다)' },
      { pali: 'saññā', ko: '인식, 상(想)', grammar: '여성명사 — saññāya 인식에 대해 (단수 처소격)', pronKo: '산냐-', root: 'saṃ + √ñā (알다)' },
      { pali: 'saṅkhāra', ko: '형성, 행(行)', grammar: '남성명사 — 오온에서는 보통 복수 saṅkhārā; saṅkhāresu 형성들에 대해', pronKo: '상카-라', root: 'saṃ + √kar (함께 만들다)' },
      { pali: 'viññāṇa', ko: '의식, 식(識)', grammar: '중성명사 — viññāṇasmiṃ 의식에 대해 (단수 처소격)', pronKo: '윈냐-나', root: 'vi + √ñā (알다)' },
      { pali: 'anatta', ko: '무아, 자아 아님', grammar: '남성명사 (an- 부정 + attā) — 주격 anattā: Rūpaṃ anattā 물질은 무아다. ‘무아’라는 추상명사라 주어가 여성·복수여도 늘 남성 단수 주격 anattā (Saṅkhārā anattā). 형용사 anicca는 주어에 맞춰 꼴이 바뀜 (rūpaṃ aniccaṃ)', pronKo: '아낫따' },
    ],
  },
  'time-place': {
    title: '때·곳을 나타내는 낱말 (idha, tatra, yadā, atha …)',
    source: 'Dhammapada 277 (Dhp 277)',
    sourceVerse: '‘‘Sabbe saṅkhārā aniccā’’ti, yadā paññāya passati;\nAtha nibbindati dukkhe, esa maggo visuddhiyā.',
    sourceKo: '‘모든 형성된 것은 무상하다’고 지혜로 볼 때,\n그때 괴로움에 대해 싫어하여 떠난다. 이것이 청정에 이르는 길이다.',
    words: [
      { pali: 'yadā', ko: '~할 때', grammar: '불변화사 (때) — 뒤의 atha·tadā(그때)와 짝을 이룸 (Dhp 277)', pronKo: '야다-' },
      { pali: 'atha', ko: '그때, 그러면, 그리고', grammar: '불변화사 — atha kho: 그런데 그때 (경의 이야기 이어 가기)', pronKo: '아타' },
      { pali: 'idha', ko: '여기에서, 이 세상에서, 이 가르침에서', grammar: '불변화사 (곳) — Idha, bhikkhave, bhikkhu … 비구들이여, 여기 비구가 … (DN 16)', pronKo: '이다' },
      { pali: 'tatra', ko: '거기에서', grammar: '불변화사 (곳) — Tatra kho bhagavā bhikkhū āmantesi 거기서 세존께서 비구들을 부르셨다 (MN 1)', pronKo: '따뜨라' },
      { pali: 'tattha', ko: '거기에서', grammar: '불변화사 (곳) — tatra와 같은 뜻 · Na hi tattha kasi atthi 거기에는 농사가 없다 (Khp 7)', pronKo: '땃타' },
      { pali: 'ettha', ko: '여기에서, 이것에서', grammar: '불변화사 (곳) — Catūsu ariyasaccesu – ettha paññindriyaṃ daṭṭhabbaṃ 네 가지 성스러운 진리, 여기서 지혜의 기능을 보아야 한다 (SN 48.8)', pronKo: '엣타' },
      { pali: 'sabbattha', ko: '어디서나, 모든 곳에서', grammar: '불변화사 (곳) — sabba + -ttha · Sabbattha sotthiṃ gacchanti (Khp 5)', pronKo: '삽밧타' },
      { pali: 'kudācanaṃ', ko: '언제라도 (na와 함께: 결코 ~않다)', grammar: '불변화사 (때) — sammantīdha kudācanaṃ 이 세상에서 결코 그치지 않는다 (Dhp 5)', pronKo: '꾸다-짜낭' },
      { pali: 'dūre', ko: '멀리에', grammar: '처소격이 부사로 굳은 말 — yaṃ dūre santike vā 멀리 있든 가까이 있든 (SN 22.59)', pronKo: '두-레-' },
      { pali: 'santike', ko: '가까이에', grammar: '처소격이 부사로 굳은 말 — dūre와 짝 (SN 22.59)', pronKo: '산띠께-' },
    ],
  },
}
