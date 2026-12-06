// 기초 다지기 '문장 구조' 추가 과 2 — 관계대명사(yo … so), 의문문과 iti (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE2: Record<string, GrammarLessonData> = {
  relative: {
    title: '관계대명사 (yo … so: ~하는 자, 그는)',
    source: 'Saṃyutta Nikāya 22.87 왁깔리경',
    verse: 'Yo kho, vakkali, dhammaṃ passati so maṃ passati; yo maṃ passati so dhammaṃ passati.',
    verseKo: '왁깔리여, 법을 보는 자는 나를 보고, 나를 보는 자는 법을 본다.',
    explanation: [
      { title: 'yo … so 짝', content: '빠알리어는 ‘~하는 사람’을 yo(관계대명사)로 시작하고, 뒤에서 so(그는)로 다시 받습니다.\nYo dhammaṃ passati (법을 보는 자는) + so maṃ passati (그는 나를 본다)\n한국어로는 so를 따로 옮기지 않고 ‘법을 보는 자는 나를 본다’로 읽으면 자연스러워요.' },
      { title: '문장 나누어 보기', content: 'Yo (~하는 자는, 관계대명사 남성 주격 단수)\nkho (참으로, 강조 불변화사)\nvakkali (왁깔리여, 호격)\ndhammaṃ (법을, 목적격) passati (본다)\nso (그는, 주격) maṃ (나를, 목적격) passati (본다)' },
      { title: '성과 격에 따라 바뀜', content: 'ya-(관계)와 ta-(그것)는 모양이 나란히 바뀝니다.\n남성 yo … so / 여성 yā … sā / 중성 yaṃ … taṃ\n초전법륜경: yaṃ kiñci samudayadhammaṃ, sabbaṃ taṃ nirodhadhammaṃ\n(일어나는 성질을 가진 것은 무엇이든, 그 모두는 소멸하는 성질을 가진 것이다)' },
    ],
    table: {
      headers: ['격 (남성 단수)', '관계 ya-', '지시 ta-'],
      rows: [
        ['주격', 'yo', 'so'],
        ['목적격', 'yaṃ', 'taṃ'],
        ['도구격', 'yena', 'tena'],
        ['여격·소유격', 'yassa', 'tassa'],
        ['탈격', 'yasmā', 'tasmā'],
        ['처소격', 'yasmiṃ, yamhi', 'tasmiṃ, tamhi'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'Yo maṃ passati 의 뜻은?', options: ['나를 보는 자는', '나는 그를 본다', '그가 나를 보았다'], answer: 0,
        explain: 'yo는 관계대명사 주격 — ‘~하는 자는’. 뒤의 so가 그를 다시 받아요.' },
      { q: 'yo 와 짝을 이루어 다시 받는 말은?', options: ['ca', 'so', 'kho'], answer: 1,
        explain: 'yo … so. 중성이면 yaṃ … taṃ이 짝이에요.' },
      { q: 'tasmā 는 ta-의 어떤 격?', options: ['처소격', '탈격 (그러므로)', '도구격'], answer: 1,
        explain: '탈격 단수 tasmā는 ‘그것 때문에 → 그러므로’로 경전에 자주 나와요.' },
    ],
  },
  question: {
    title: '의문문과 인용 (kiṃ, ‘…’ti)',
    source: 'Saṃyutta Nikāya 22.59 무아의 특징경',
    verse: '‘Taṃ kiṃ maññatha, bhikkhave, rūpaṃ niccaṃ vā aniccaṃ vā’ti? ‘Aniccaṃ, bhante’.',
    verseKo: '비구들이여, 어떻게 생각하는가? 물질은 항상한가, 무상한가? 무상합니다, 세존이시여.',
    explanation: [
      { title: '묻는 말', content: 'kiṃ (무엇, 어떻게) — Taṃ kiṃ maññatha? (그것을 어떻게 생각하는가?)\nko (누가) / kā (누가, 여성) / katamaṃ (어떤 것)\nkathaṃ (어떻게) / kasmā (왜) / kuhiṃ, kattha (어디에)\nnu (~인가?) — 물음을 부드럽게 만듦' },
      { title: '… vā … vā (~인가, ~인가)', content: 'niccaṃ vā aniccaṃ vā = 항상한가, 아니면 무상한가\n둘 중 하나를 고르게 묻는 방식입니다.\n대답은 고른 말을 그대로 되풀이합니다: Aniccaṃ, bhante (무상합니다, 세존이시여)' },
      { title: 'iti (ti): 따옴표 역할', content: '말이나 생각을 옮긴 끝에 iti(줄여서 ti)를 붙입니다.\n…aniccaṃ vā’ti = ‘…무상한가?’ 하고\n앞 낱말 끝 모음이 짧으면 길어지기도 합니다: gacchāmi + ti → gacchāmī’ti\nevaṃ, bhante (그렇습니다, 세존이시여)도 자주 나오는 대답입니다.' },
    ],
    check: [
      { q: 'Taṃ kiṃ maññatha 의 뜻은?', options: ['그것을 어떻게 생각하는가?', '그것은 무엇인가?', '너희는 무엇을 원하는가?'], answer: 0,
        explain: 'maññatha = maññati(생각하다)의 2인칭 복수 — ‘너희는 생각하는가’.' },
      { q: '말을 옮긴 끝에 붙는 ‘ti’ 는 무슨 역할?', options: ['과거를 나타냄', '따옴표(인용) 표시', '부정(~아니다)'], answer: 1,
        explain: 'iti의 줄인 꼴. ‘~라고’ 하며 말이나 생각을 옮길 때 씁니다.' },
      { q: '‘왜?’에 해당하는 낱말은?', options: ['kuhiṃ', 'kathaṃ', 'kasmā'], answer: 2,
        explain: 'kasmā는 ka-(누구·무엇)의 탈격 — ‘무엇 때문에 → 왜’.' },
    ],
  },
}
