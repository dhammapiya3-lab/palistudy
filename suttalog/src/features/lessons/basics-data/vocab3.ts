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
      { pali: 'kāya', ko: '몸', grammar: '남성명사 — imasmiṃ kāye 이 몸에 (처소격 단수)', ipa: '/kaː.jɐ/' },
      { pali: 'kesā', ko: '머리카락들', grammar: 'kesa(남성명사)의 주격 복수 — 서른두 부분의 첫째', ipa: '/keː.saː/' },
      { pali: 'lomā', ko: '몸털들', grammar: 'loma(남성명사)의 주격 복수', ipa: '/loː.maː/' },
      { pali: 'nakhā', ko: '손발톱들', grammar: 'nakha(남성명사)의 주격 복수', ipa: '/nɐ.kʰaː/' },
      { pali: 'dantā', ko: '이들', grammar: 'danta(남성명사)의 주격 복수', ipa: '/dɐn.taː/' },
      { pali: 'taco', ko: '살갗', grammar: 'taca(남성명사)의 주격 단수 — 하나뿐이라 단수', ipa: '/tɐ.tɕo/' },
      { pali: 'maṃsaṃ', ko: '살', grammar: 'maṃsa(중성명사)의 주격 단수', ipa: '/mɐṃ.sɐṃ/' },
      { pali: 'nhāru', ko: '힘줄', grammar: '남성명사 (-u 어간) 주격 — 앞의 n+h는 한 소리', ipa: '/n̥aː.ru/' },
      { pali: 'aṭṭhi', ko: '뼈', grammar: '중성명사 (-i 어간) 주격 단수 — aṭṭhimiñjaṃ 골수 (aṭṭhi + miñja)', ipa: '/ɐʈ.ʈʰi/' },
      { pali: 'hadayaṃ', ko: '심장', grammar: 'hadaya(중성명사)의 주격 단수', ipa: '/hɐ.dɐ.jɐṃ/' },
      { pali: 'lohitaṃ', ko: '피', grammar: 'lohita(중성명사)의 주격 단수', ipa: '/loː.hi.tɐṃ/' },
      { pali: 'assu', ko: '눈물', grammar: '중성명사 (-u 어간) 주격 단수', ipa: '/ɐs.su/' },
    ],
  },
}
