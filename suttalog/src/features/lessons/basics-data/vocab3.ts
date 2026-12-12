// 기초 단어 추가 과 — 몸 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인: DN 22 Mahāsatipaṭṭhānasutta, 혐오 마음기울임 (M 2.0233, 단락 377)
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA3: Record<string, VocabLessonData> = {
  body: {
    title: '몸 (kāya, kesā, lomā, nakhā, dantā, taco …)',
    source: 'Dīgha Nikāya 22 대념처경 — 혐오 마음기울임 (DN 22)',
    sourceVerse: 'atthi imasmiṃ kāye kesā lomā nakhā dantā taco,\nmaṃsaṃ nhāru aṭṭhi aṭṭhimiñjaṃ vakkaṃ',
    sourceKo: '이 몸에는 머리카락, 몸털, 손발톱, 이, 살갗,\n살, 힘줄, 뼈, 골수, 콩팥이 있다',
    words: [
      { pali: 'kāya', ko: '몸', grammar: '남성명사 — imasmiṃ kāye 이 몸에 (단수 처소격)', pronKo: '까-야' },
      { pali: 'kesā', ko: '머리카락들', grammar: 'kesa(남성명사)의 복수 주격 — 서른두 부분의 첫째', pronKo: '께-사-' },
      { pali: 'lomā', ko: '몸털들', grammar: 'loma(남성명사)의 복수 주격', pronKo: '로-마-' },
      { pali: 'nakhā', ko: '손발톱들', grammar: 'nakha(남성명사)의 복수 주격', pronKo: '나카-' },
      { pali: 'dantā', ko: '이들', grammar: 'danta(남성명사)의 복수 주격', pronKo: '단따-' },
      { pali: 'taco', ko: '살갗', grammar: 'taca(남성명사)의 단수 주격 — 하나뿐이라 단수', pronKo: '따쪼-' },
      { pali: 'maṃsaṃ', ko: '살', grammar: 'maṃsa(중성명사)의 단수 주격', pronKo: '망상' },
      { pali: 'nhāru', ko: '힘줄', grammar: '남성명사 (-u 어간) 단수 주격 — 앞의 n+h는 한 소리', pronKo: '느하-루' },
      { pali: 'aṭṭhi', ko: '뼈', grammar: '중성명사 (-i 어간) 단수 주격 — aṭṭhimiñjaṃ 골수 (aṭṭhi + miñja)', pronKo: '앗티' },
      { pali: 'hadayaṃ', ko: '심장', grammar: 'hadaya(중성명사)의 단수 주격', pronKo: '하다양' },
      { pali: 'lohitaṃ', ko: '피', grammar: 'lohita(중성명사)의 단수 주격', pronKo: '로-히땅' },
      { pali: 'assu', ko: '눈물', grammar: '중성명사 (-u 어간) 단수 주격', pronKo: '앗수' },
    ],
  },
}
