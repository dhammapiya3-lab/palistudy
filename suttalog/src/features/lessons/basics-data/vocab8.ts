// 기초 단어 추가 과 — 열 가지 바라밀 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인:
//   열 가지 바라밀 게송: DN 1 복주석서 Sīlakkhandhavaggaṭīkā, Brahmajālasuttavaṇṇanā (M 1.0068, 단락 7)
//   바라밀의 뜻 풀이(Kenaṭṭhena pāramiyo): 같은 곳 (M 1.0067)
//   Bv 2 Sumedhapatthanākathā: pūraya dasa pāramī (M 2.0320, 단락 181), Dānapāramitaṃ gaccha (M 2.0315, 단락 117)
// 뜻은 다른 기초 단어 과(수행·한량없는 마음·깨달음 요소)와 맞춤
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA8: Record<string, VocabLessonData> = {
  parami: {
    title: '열 가지 바라밀 (dāna, sīla, nekkhamma …)',
    source: 'DN 1 복주석서(Sīlakkhandhavaggaṭīkā) 바라밀 게송 · Buddhavaṃsa 2',
    sourceVerse: 'Dānaṃ sīlañca nekkhammaṃ, paññā vīriyena pañcamaṃ;\nKhanti saccaṃ adhiṭṭhānaṃ, mettupekkhāti te dasā.',
    sourceKo: '보시와 계와 출리, 지혜, 정진이 다섯째,\n인욕, 진실, 결의, 자애와 평온 — 이것이 열 가지이다.',
    words: [
      { pali: 'pāramī', ko: '바라밀, 완성', grammar: '여성명사 (-ī 어간), 단수 주격 — 복주석서: paramā(으뜸인) 보살들의 상태 또는 행위(tesaṃ bhāvo, kammaṃ vā pāramī), 곧 보시 등의 행위', pronKo: '빠-라미-' },
      { pali: 'dasa', ko: '열, 10', grammar: '수사 — Bv 2: pūraya dasa pāramī 열 가지 바라밀을 채워라', pronKo: '다사' },
      { pali: 'pūraya', ko: '채워라, 완성하라', grammar: 'pūreti(채우다)의 명령형 2인칭 단수 (Bv 2)', pronKo: '뿌-라야' },
      { pali: 'dānaṃ', ko: '보시, 베풂', grammar: 'dāna(중성명사)의 단수 주격 — Bv 2: Dānapāramitaṃ gaccha 보시 바라밀로 가라', pronKo: '다-낭', root: '√dā (주다)' },
      { pali: 'sīlaṃ', ko: '계, 지계', grammar: 'sīla(중성명사)의 단수 주격 — 게송의 sīlañca = sīlaṃ + ca', pronKo: '실-랑' },
      { pali: 'nekkhammaṃ', ko: '출리, 세속을 떠남', grammar: 'nekkhamma(중성명사)의 단수 주격', pronKo: '넥캄망' },
      { pali: 'paññā', ko: '지혜, 통찰지', grammar: '여성명사 (-ā 어간), 단수 주격', pronKo: '빤냐-', root: 'pa + √ñā (알다)' },
      { pali: 'vīriyena', ko: '정진과 함께', grammar: 'vīriya(중성명사, 정진)의 단수 도구격 — vīriyena pañcamaṃ 정진과 함께 다섯째', pronKo: '위-리예-나' },
      { pali: 'pañcamaṃ', ko: '다섯째', grammar: '서수 pañcama의 중성 단수 주격', pronKo: '빤짜망' },
      { pali: 'khanti', ko: '인욕, 참음', grammar: '여성명사 (-i 어간), 단수 주격', pronKo: '칸띠' },
      { pali: 'saccaṃ', ko: '진실', grammar: 'sacca(중성명사)의 단수 주격', pronKo: '삿짱' },
      { pali: 'adhiṭṭhānaṃ', ko: '결의, 굳은 결심', grammar: 'adhiṭṭhāna(중성명사)의 단수 주격 — adhi + √ṭhā (서다)', pronKo: '아딧타-낭' },
      { pali: 'mettā', ko: '자애(慈)', grammar: '여성명사 (-ā 어간), 단수 주격 — 게송의 mettupekkhā = mettā + upekkhā', pronKo: '멧따-' },
      { pali: 'upekkhā', ko: '평온(捨)', grammar: '여성명사 (-ā 어간), 단수 주격', pronKo: '우뻭카-' },
      { pali: 'dasā', ko: '열 가지', grammar: '수사 dasa, 남성 복수 주격 (te를 따름) — te dasā 그것들이 열 가지', pronKo: '다사-' },
    ],
  },
}
