// 기초 다지기 '문장 구조' 추가 과 4 — 비유(va·iva·viya, seyyathāpi), 파생 접미사(-ika, -tā) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE4: Record<string, GrammarLessonData> = {
  simile: {
    title: '비유 (va · iva · viya, seyyathāpi)',
    source: 'Dhammapada 2 (Dhp 2)',
    verse: 'Manasā ce pasannena, bhāsati vā karoti vā; Tato naṃ sukhamanveti, chāyāva anapāyinī.',
    verseKo: '깨끗한 마음으로 말하거나 행동하면, 그로부터 행복이 그를 따른다, 떠나지 않는 그림자처럼.',
    explanation: [
      { title: 'iva · va · viya — ~처럼', content: '‘~처럼, ~와 같이’는 낱말 뒤에 iva를 붙여 나타냅니다.\n모음 뒤에서는 i가 떨어져 va만 남는 일이 많아요.\n\nchāyāva = chāyā + iva (그림자처럼) · Dhp 2\ncakkaṃva = cakkaṃ + iva (수레바퀴처럼) · Dhp 1\nsīhova = sīho + iva (사자처럼) · Sn 71\n\nviya도 같은 뜻으로 쓰여요.\n주의: vā(또는)와 va(~처럼)는 모음 길이로 구별합니다.' },
      { title: '문장 나누어 보기', content: 'Manasā pasannena = 깨끗한 마음으로 (-as 어간 mano의 도구격 + 과거분사 도구격)\nce = 만약 ~이면\nbhāsati vā karoti vā = 말하거나 행동하거나\nTato = 그로부터\nnaṃ = 그를 (대명사 목적격)\nsukhamanveti = sukhaṃ + anveti (행복이 따라간다)\nchāyāva = chāyā + iva (그림자처럼)\nanapāyinī = 떠나지 않는 (an + apāyin, 여성 단수 주격 — chāyā를 꾸밈)' },
      { title: 'seyyathāpi … evameva — 긴 비유', content: '경에서는 긴 비유를 ‘seyyathāpi(마치 ~처럼) … evameva(그와 같이) …’로 짝지어 말합니다.\n\n대념처경(DN 22) 요소 관찰:\n‘‘Seyyathāpi, bhikkhave, dakkho goghātako … nisinno assa, evameva kho, bhikkhave, bhikkhu imameva kāyaṃ … dhātuso paccavekkhati’’\n(비구들이여, 마치 솜씨 좋은 소 잡는 이가 … 앉아 있는 것처럼, 그와 같이 비구는 바로 이 몸을 … 요소별로 살펴본다)' },
    ],
    table: {
      headers: ['꼴', '나누어 보기', '뜻'],
      rows: [
        ['chāyāva', 'chāyā + iva', '그림자처럼 (Dhp 2)'],
        ['cakkaṃva', 'cakkaṃ + iva', '수레바퀴처럼 (Dhp 1)'],
        ['sīhova', 'sīho + iva', '사자처럼 (Sn 71)'],
        ['seyyathāpi … evameva', 'seyyathā + api … evaṃ + eva', '마치 ~처럼 … 그와 같이'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'chāyāva 의 뜻은?', options: ['그림자 또는', '그림자처럼', '그림자를'], answer: 1,
        explain: 'chāyā + iva. 짧은 va는 ‘~처럼’, 긴 vā는 ‘또는’이에요.' },
      { q: '긴 비유에서 seyyathāpi와 짝을 이루는 말은?', options: ['evameva', 'yadā', 'ce'], answer: 0,
        explain: '‘마치 ~처럼(seyyathāpi) … 그와 같이(evameva)’로 짝지어 말해요.' },
      { q: 'anapāyinī 가 꾸미는 낱말은?', options: ['sukhaṃ', 'chāyā', 'manasā'], answer: 1,
        explain: '여성 주격 단수로 같은 여성 chāyā(그림자)를 꾸며요: 떠나지 않는 그림자.' },
    ],
  },
  derivation: {
    title: '파생 접미사 (-ika, -tā)',
    source: 'Dīgha Nikāya 16 (DN 16) 등 — 법의 공덕',
    verse: 'svākkhāto bhagavatā dhammo sandiṭṭhiko akāliko ehipassiko opaneyyiko paccattaṃ veditabbo viññūhī',
    verseKo: '세존께서 잘 설하신 법은 스스로 볼 수 있고, 시간이 걸리지 않고, 와서 보라고 할 만하고, (자기 안으로) 이끌어 올 만하며, 지혜로운 이들이 각자 알아야 하는 것이다',
    explanation: [
      { title: '-ika — ~에 관련된, ~하는', content: '명사 뒤에 -ika를 붙이면 ‘~에 관련된, ~하는’이라는 형용사가 됩니다.\n이때 첫 음절 모음이 길어지거나 바뀌기도 해요 (u → o 등).\n\nsandiṭṭhi (직접 봄) + -ika → sandiṭṭhika (스스로 볼 수 있는)\na + kāla (시간) + -ika → akālika (시간이 걸리지 않는)\nehi passa (와서 보라) + -ika → ehipassika (와서 보라고 할 만한)\nupa + √nī (이끌다) → opaneyya + -ika → opaneyyika (이끌어 올 만한)\ndhamma + -ika → dhammika (법다운)\n\n경에서는 dhammo(남성)를 꾸미므로 모두 남성 단수 주격 -o로 끝나요.' },
      { title: '-tā — ~임, ~함 (추상명사)', content: '형용사나 명사 뒤에 -tā를 붙이면 ‘~임, ~함’이라는 여성 추상명사가 됩니다.\n\nkataññu (은혜를 아는) + -tā → kataññutā (은혜를 앎)\n축복경: ‘santuṭṭhi ca kataññutā’ (만족과 은혜를 앎)\nanicca (무상한) + -tā → aniccatā (무상함)\n\n-tta도 같은 일을 해요 (중성명사).' },
      { title: '이 문장의 다른 낱말', content: 'svākkhāto = su + akkhāto (잘 설해진, 과거분사)\nbhagavatā = 세존에 의해 (-ant 어간 도구격)\npaccattaṃ = 각자, 스스로 (부사)\nveditabbo = 알아야 할 (미래수동분사(의무분사))\nviññūhī = 지혜로운 이들에 의해 (복수 도구격)' },
    ],
    table: {
      headers: ['바탕 낱말', '파생어', '뜻'],
      rows: [
        ['sandiṭṭhi', 'sandiṭṭhika', '스스로 볼 수 있는'],
        ['kāla', 'akālika', '시간이 걸리지 않는'],
        ['ehi passa', 'ehipassika', '와서 보라고 할 만한'],
        ['dhamma', 'dhammika', '법다운'],
        ['kataññu', 'kataññutā', '은혜를 앎'],
        ['anicca', 'aniccatā', '무상함'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'sandiṭṭhiko 의 -ika가 더하는 뜻은?', options: ['~에 관련된, ~하는 (형용사)', '~하지 마라 (금지)', '~하고서 (절대분사)'], answer: 0,
        explain: '명사 + -ika → 형용사. sandiṭṭhi(직접 봄) → sandiṭṭhika(스스로 볼 수 있는).' },
      { q: 'kataññutā 의 뜻은?', options: ['은혜를 아는 이', '은혜를 앎', '은혜를 알았다'], answer: 1,
        explain: '-tā는 ‘~임, ~함’이라는 추상명사를 만들어요.' },
      { q: 'akāliko 의 a- 는?', options: ['부정 (~않는)', '강조', '과거 표시'], answer: 0,
        explain: 'a + kālika: 시간이 걸리지 않는 (곧바로 결과를 주는).' },
    ],
  },
}
