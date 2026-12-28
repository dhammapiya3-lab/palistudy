// 기초 다지기 '격변화' 추가 과 3 — -ant 어간(bhagavant), -ar 어간(satthar) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL3: Record<string, GrammarLessonData> = {
  'declension-ant': {
    title: '-ant 어간 (bhagavant, arahant)',
    source: '예경문 (VRI 각 권 첫머리)',
    verse: 'Namo tassa bhagavato arahato sammāsambuddhassa',
    verseKo: '그분 세존, 아라한, 완전하게 스스로 깨달으신 분께 경배드립니다',
    explanation: [
      { title: '-ant 어간이란', content: 'bhagavant(세존), arahant(아라한), sīlavant(계를 지닌) 처럼 어간이 -ant(-vant, -mant)로 끝나는 낱말입니다.\n주격 단수는 -ā, -aṃ으로 짧아집니다: bhagavā, arahaṃ(arahā)\n그래서 사전에서는 bhagavant로 찾아야 해요.' },
      { title: '예경문 나누어 보기', content: 'Namo (경배)\ntassa (저분께 — ta의 단수 여격)\nbhagavato (세존께 — bhagavant 단수 여격)\narahato (아라한께 — arahant 단수 여격)\nsammāsambuddhassa (완전하게 스스로 깨달으신 분께 — -a 어간 단수 여격)\n\n-ato가 -ant 어간의 단수 여격·소유격 표지입니다.' },
      { title: '경전에서 자주 보는 꼴', content: 'bhagavā (주격) — Bhagavā etadavoca\nbhagavantaṃ (목적격) — bhagavantaṃ abhivādetvā\nbhagavatā (도구격) — svākkhāto bhagavatā dhammo\nbhagavato (여격·소유격) — bhagavato etadavoca' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'bhagavā', 'bhagavanto'],
        ['목적격', 'bhagavantaṃ', 'bhagavante'],
        ['도구격', 'bhagavatā', 'bhagavantehi'],
        ['여격', 'bhagavato, bhagavantassa', 'bhagavataṃ, bhagavantānaṃ'],
        ['탈격', 'bhagavatā, bhagavantasmā', 'bhagavantehi'],
        ['소유격', 'bhagavato, bhagavantassa', 'bhagavataṃ, bhagavantānaṃ'],
        ['처소격', 'bhagavati, bhagavante', 'bhagavantesu'],
        ['호격', 'bhagavā!, bhagava!', 'bhagavanto!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'bhagavato 가 될 수 있는 격은?', options: ['단수 주격', '단수 여격·소유격', '복수 목적격'], answer: 1,
        explain: '-ato는 -ant 어간의 단수 여격·소유격. 예경문에서는 ‘세존께’(여격)로 읽어요.' },
      { q: '사전에서 bhagavā 를 찾으려면 어떤 꼴로?', options: ['bhagava', 'bhagavant', 'bhagavat'], answer: 1,
        explain: 'bhagavā는 -ant 어간 bhagavant의 주격 단수예요.' },
      { q: 'Svākkhāto bhagavatā dhammo 의 bhagavatā 는?', options: ['도구격 (세존에 의해)', '처소격 (세존에게서)', '주격 (세존이)'], answer: 0,
        explain: '-atā는 단수 도구격. ‘세존에 의해 잘 설해진 법’.' },
    ],
  },
  'declension-ar': {
    title: '-ar 어간 (satthar, pitar, mātar)',
    source: 'Aṅguttara Nikāya 3.64 (AN 3.64)',
    verse: 'anuttaro purisadammasārathi satthā devamanussānaṃ',
    verseKo: '위없는 분, 길들여야 할 사람을 길들이는 분, 천신과 인간의 스승',
    explanation: [
      { title: '-ar 어간이란', content: '사람을 나타내는 몇몇 낱말은 어간이 -ar로 끝납니다.\nsatthar(스승), pitar(아버지), mātar(어머니), bhātar(형제), kattar(행하는 자)\n주격 단수는 -ā: satthā, pitā, mātā, bhātā' },
      { title: '알아 두면 좋은 꼴', content: '단수 목적격 -āraṃ: satthāraṃ, pitaraṃ, mātaraṃ\n단수 여격·소유격 -u: satthu, pitu, mātu (-uno, -ussa도 씀)\n단수 처소격 -ari: satthari, pitari\n복수 주격 -āro: satthāro, pitaro, mātaro' },
      { title: 'satthā devamanussānaṃ', content: 'satthā = satthar의 단수 주격 (스승)\ndevamanussānaṃ = deva(천신) + manussa(인간)의 복수 소유격 (천신과 인간들의)\n→ 천신과 인간의 스승 — 부처님의 아홉 가지 덕 가운데 하나' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'satthā', 'satthāro'],
        ['목적격', 'satthāraṃ', 'satthāro, satthāre'],
        ['도구격', 'satthārā', 'satthārehi'],
        ['여격', 'satthu, satthuno, satthussa', 'satthārānaṃ, satthānaṃ'],
        ['탈격', 'satthārā', 'satthārehi'],
        ['소유격', 'satthu, satthuno, satthussa', 'satthārānaṃ, satthānaṃ'],
        ['처소격', 'satthari', 'satthāresu'],
        ['호격', 'sattha!, satthā!', 'satthāro!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'satthā 의 사전 꼴(어간)은?', options: ['sattha', 'satthar', 'satthā'], answer: 1,
        explain: 'satthā는 -ar 어간 satthar(스승)의 주격 단수예요. 빠알리 프라이머에서처럼 satthu로도 적어요.' },
      { q: 'devamanussānaṃ 의 격과 수는?', options: ['복수 소유격', '단수 목적격', '복수 처소격'], answer: 0,
        explain: '-ānaṃ은 -a 어간의 복수 여격·소유격. 여기서는 ‘천신과 인간들의’.' },
      { q: '‘스승을’(단수 목적격)은?', options: ['satthu', 'satthari', 'satthāraṃ'], answer: 2,
        explain: '-ar 어간 목적격 단수는 -āraṃ. satthu는 여격·소유격, satthari는 처소격이에요.' },
    ],
  },
}
