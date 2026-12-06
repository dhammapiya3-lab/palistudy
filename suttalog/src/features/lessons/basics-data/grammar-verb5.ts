// 기초 다지기 '동사 활용' 추가 과 5 — 동사 접두사 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB5: Record<string, GrammarLessonData> = {
  prefixes: {
    title: '동사 접두사 (upa-, abhi-, saṃ-, ni- …)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경 (SN 56.11)',
    verse: 'majjhimā paṭipadā tathāgatena abhisambuddhā cakkhukaraṇī ñāṇakaraṇī upasamāya abhiññāya sambodhāya nibbānāya saṃvattati',
    verseKo: '여래가 완전하게 깨달은 중도는 눈을 만들고 앎을 만들며, 고요함과 최상의 앎과 바른 깨달음과 열반으로 이끈다',
    explanation: [
      { title: '접두사란', content: '동사 어근 앞에 붙어 뜻을 더하거나 바꾸는 작은 말입니다.\n그 동사에서 나온 명사에도 그대로 남아요.\n\n√gam (가다)\ngacchati = 간다\nāgacchati = 온다 (ā- 이쪽으로)\nupagacchati = 다가간다 (upa- 가까이)\nadhigacchati = 얻는다, 이른다 (adhi- 위로)' },
      { title: '문장 나누어 보기', content: 'paṭipadā = paṭi + padā: 길, 실천 (여성명사)\nabhisambuddhā = abhi + saṃ + buddha: 완전하게 깨달은 (과거분사, 여성 주격)\nupasamāya = upa + sama: 고요함을 위해 (여격)\nabhiññāya = abhi + ññā: 최상의 앎을 위해 (여격)\nsambodhāya = saṃ + bodha: 바른 깨달음을 위해 (여격)\nnibbānāya = ni(r) + vāna: 열반을 위해 (여격)\nsaṃvattati = saṃ + vattati: 이끈다, 이바지한다\n\n접두사가 둘 겹치기도 해요: abhi + saṃ + buddha.' },
      { title: '접두사가 붙으며 바뀌는 소리', content: 'saṃ- 뒤 자음에 따라: saṃ + bodhi → sambodhi (b 앞에서 m)\nni(r)- 뒤 모음·v에 따라: nir + vāna → nibbāna (rv → bb)\nud- + pajjati → uppajjati (일어나다, dp → pp)\n\n글자가 바뀌어도 바탕 동사를 찾으면 뜻을 짐작할 수 있어요.' },
    ],
    table: {
      headers: ['접두사', '기본 뜻', '예'],
      rows: [
        ['ā-', '이쪽으로', 'āgacchati 온다'],
        ['upa-', '가까이', 'upasaṅkamati 다가간다'],
        ['abhi-', '향하여, 뛰어나게', 'abhiññā 최상의 앎'],
        ['saṃ-', '함께, 완전히', 'sambodhi 바른 깨달음'],
        ['vi-', '떨어져, 나누어', 'vibhajati 나눈다'],
        ['ni(r)-', '밖으로, 없이', 'nibbāna 꺼짐, 열반'],
        ['pa-', '앞으로', 'pajānāti 꿰뚫어 안다'],
        ['paṭi-', '거슬러, 되받아', 'paṭipadā 길, 실천'],
        ['anu-', '따라', 'anupassati 따라가며 본다'],
        ['ud-', '위로', 'uppajjati 일어난다'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'āgacchati 의 뜻은?', options: ['간다', '온다', '얻는다'], answer: 1,
        explain: 'ā-(이쪽으로) + gacchati(간다) → 온다.' },
      { q: 'abhisambuddhā 에 들어 있는 접두사 둘은?', options: ['abhi- 와 saṃ-', 'upa- 와 ni-', 'vi- 와 pa-'], answer: 0,
        explain: 'abhi + saṃ + buddha: 완전하게 깨달은.' },
      { q: 'nibbāna 의 bb 는 어디서 왔을까?', options: ['ni(r) + vāna (rv → bb)', 'nibba라는 어근', 'bh가 약해진 것'], answer: 0,
        explain: 'nir- 뒤에 v가 오면 bb로 바뀌어요.' },
    ],
  },
}
