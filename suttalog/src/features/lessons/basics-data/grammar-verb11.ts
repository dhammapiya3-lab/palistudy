// 기초 다지기 '동사 활용' 추가 과 11 — 절대분사 -ya 꼴 더 보기 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: MN 12 (M 1.0102), DN 9 (M 1.0166), Khp 9 (M 0.0010)
// 낱말 풀이는 VRI 주석서에 따름: MN 6 주석 (M 1.0169) upasampajjāti pāpuṇitvā sampādetvā, sayaṃ abhiññāti attanoyeva paññāya
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB11: Record<string, GrammarLessonData> = {
  'absolutive-ya': {
    title: '절대분사 -ya 꼴 더 보기 (ādāya, upasampajja, abhisamecca)',
    source: 'Majjhima Nikāya 12 사자후 큰 경 (MN 12) · DN 9 · Khp 9 자애경',
    verse: 'tathāgato āsavānaṃ khayā anāsavaṃ cetovimuttiṃ paññāvimuttiṃ diṭṭheva dhamme sayaṃ abhiññā sacchikatvā upasampajja viharati',
    verseKo: '여래는 번뇌들이 다하여 번뇌 없는 마음의 해탈과 지혜의 해탈을 바로 지금 여기에서 스스로 최상의 지혜로 실현하고 성취하여 머문다.',
    explanation: [
      { title: '절대분사 돌아보기', content: '‘절대분사’ 과에서 -tvā(~하고서)를 배웠어요.\nupasaṅkamitvā 다가가서, katvā 하고서, disvā 보고서\n\n그런데 경전에는 -tvā 대신 -ya로 끝나는 절대분사도 아주 많아요.\n뜻은 똑같이 ‘~하고서, ~한 뒤에’예요.' },
      { title: '-ya는 주로 접두사가 붙은 동사에', content: '동사 앞에 ā-, upa-, abhi- 같은 접두사가 붙으면 -ya 꼴을 많이 써요.\n\nnivāsetvā pattacīvaramādāya sāvatthiṃ piṇḍāya pāvisi (DN 9)\n= (아래옷을) 입고, 발우와 가사를 들고서 사왓티로 탁발하러 들어가셨다\nnivāsetvā = -tvā 꼴 (입고서)\npattacīvaramādāya = pattacīvaraṃ + ādāya\nādāya = ā + √dā + ya (가지고서, 들고서)\n\n한 문장 안에 -tvā 꼴과 -ya 꼴이 나란히 나와요.' },
      { title: '-ya가 앞 자음과 만나면 겹자음', content: 'y가 앞 자음에 녹아들어 같은 자음이 겹치기도 해요.\n\nupasampajja = upa + saṃ + √pad + ya → pajja (d + y → jj)\n= 성취하고서, 이르러서\n주석서: upasampajjāti pāpuṇitvā sampādetvā (이르러서, 갖추어서) — -tvā로 풀어 줘요.\n\nabhisamecca = abhi + saṃ + √i + ya → ecca (꿰뚫어 깨닫고서, Khp 9)\nanupaggamma = an + upagamma (√gam + ya → gamma) 다가가지 않고 (Khp 9)' },
      { title: '헷갈리기 쉬운 abhiññā', content: 'sayaṃ abhiññā sacchikatvā (MN 12)\n= 스스로 최상의 지혜로 실현하고서\n\nsacchikatvā = sacchi(눈앞에) + katvā (실현하고서, -tvā 꼴)\nabhiññā는 주석서가 paññāya(지혜로써)로 풀어요.\n주석서: sayaṃ abhiññā sacchikatvāti attanoyeva paññāya paccakkhaṃ katvā\n(스스로 자신의 지혜로 눈앞에 두고서)' },
      { title: '-ya 꼴이 줄어든 것: vinaya', content: 'Kāmesu vinaya gedhaṃ (Khp 9)\n= 감각적 쾌락에 대한 탐욕을 다스리고서\n\nvinaya = vineti(다스리다, 없애다)의 절대분사 (vineyya가 줄어든 꼴)\n게송에서는 박자를 맞추려고 이렇게 짧아지기도 해요.' },
    ],
    table: {
      headers: ['낱말', '나누기', '뜻'],
      rows: [
        ['ādāya', 'ā + √dā + ya', '가지고서, 들고서'],
        ['upasampajja', 'upa + saṃ + √pad + ya', '성취하고서, 이르러서'],
        ['abhisamecca', 'abhi + saṃ + √i + ya', '꿰뚫어 깨닫고서'],
        ['anupaggamma', 'an + upa + √gam + ya', '다가가지 않고'],
        ['vinaya', 'vineti의 절대분사', '다스리고서'],
        ['sacchikatvā', 'sacchi + katvā', '실현하고서 (-tvā 꼴)'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'pattacīvaramādāya 의 ādāya 뜻은?', options: ['가졌다', '가지고서', '가지기를'], answer: 1,
        explain: 'ā + √dā에 -ya가 붙은 절대분사: 발우와 가사를 들고서 (DN 9).' },
      { q: 'upasampajja 를 주석서는 어떻게 풀까?', options: ['pāpuṇitvā sampādetvā', 'pāpuṇāti', 'sampādetabbaṃ'], answer: 0,
        explain: '-ya 꼴을 -tvā 꼴로 풀어 줘요: 이르러서, 갖추어서 (MN 6 주석).' },
      { q: '-ya 절대분사와 -tvā 절대분사의 뜻은?', options: ['-ya는 미래, -tvā는 과거', '둘 다 ‘~하고서’', '-ya는 명령, -tvā는 바람'], answer: 1,
        explain: '꼴만 다르고 뜻은 같아요. 접두사가 붙은 동사에 -ya가 많아요.' },
    ],
  },
}
