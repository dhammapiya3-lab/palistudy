// 기초 다지기 '문장 구조' 추가 과 5 — 추상명사 만들기(-tta·-anā·-ya), 비교 표현 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 경전 과(VRI 6차 결집본 대조 완료)에 들어 있는 문장에서 가져옴
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE5: Record<string, GrammarLessonData> = {
  'abstract-noun': {
    title: '추상명사 더 보기 (-tta, -anā, -ya)',
    source: 'Dīgha Nikāya 22 (DN 22)',
    verse: 'Soko socanā socitattaṃ antosoko antoparisoko',
    verseKo: '슬픔, 슬퍼함, 슬퍼하는 상태, 안의 슬픔, 안의 깊은 슬픔',
    explanation: [
      { title: '한 뿌리에서 여러 낱말', content: '√suc (슬퍼하다)에서\nsoko — 슬픔 (남성명사)\nsocanā — 슬퍼함 (-anā)\nsocita — 슬퍼한 (과거분사)\nsocitattaṃ — 슬퍼하는 상태 (socita + -tta)\n\n경은 이렇게 같은 뜻을 여러 낱말로 겹쳐 말해 뜻을 분명히 해요.' },
      { title: '-tā (여성): ~인 상태 — 복습', content: '‘파생 접미사’ 과에서 배운 -tā도 같은 무리예요.\n\njīraṇa(늙어 감) + tā → jīraṇatā 노쇠 (DN 22)\nsovacassa(말을 잘 들음) + tā → sovacassatā 가르치기 쉬움 (Snp 2.4)' },
      { title: '-tta (중성): ~인 상태', content: '-tā와 뜻이 같아요. 중성명사가 돼요.\n\nsocita(슬퍼한) + tta → socitattaṃ 슬퍼하는 상태 (DN 22)' },
      { title: '-ana·-anā: ~하는 일', content: '동사 뿌리에 붙여 ‘~함’을 만들어요.\n\n√dis(보다) → dassanaṃ 봄 (중성)\nbhāveti(닦다) → bhāvanā 닦음 (여성)\n√suc(슬퍼하다) → socanā 슬퍼함 (여성)' },
      { title: '-ya: 첫 모음이 길어지는 파생', content: 'bahussuta(많이 들은) + ya → bāhusaccaṃ 많이 배움 (Snp 2.4)\n※ 첫 모음 a가 ā로 길어지고, t + y가 cc로 바뀌어요.' },
    ],
    table: {
      headers: ['낱말', '만든 방법', '성', '뜻'],
      rows: [
        ['jīraṇatā', 'jīraṇa + -tā', '여성', '노쇠'],
        ['socitattaṃ', 'socita + -tta', '중성', '슬퍼하는 상태'],
        ['socanā', '√suc + -anā', '여성', '슬퍼함'],
        ['dassanaṃ', '√dis + -ana', '중성', '봄'],
        ['bāhusaccaṃ', 'bahussuta + -ya', '중성', '많이 배움'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'socanā 를 만든 방법은?', options: ['√suc + -anā', 'soca + -nā', 'so + canā'], answer: 0,
        explain: '뿌리 √suc(슬퍼하다)에 -anā가 붙어 ‘슬퍼함’이 됐어요. u가 o로 바뀌었어요.' },
      { q: 'socitattaṃ 을 나누면?', options: ['socita + tta', 'soci + tattaṃ', 'so + citattaṃ'], answer: 0,
        explain: 'socita(슬퍼한, 과거분사) + -tta(상태) → 슬퍼하는 상태.' },
      { q: '-tā 로 만든 낱말의 성은?', options: ['남성', '여성', '중성'], answer: 1,
        explain: '-tā는 여성, 같은 뜻의 -tta는 중성이에요.' },
    ],
  },

  comparison: {
    title: '비교 표현 (samaṃ, uttara·uttama)',
    source: 'Khuddakapāṭha 6 (Khp 6)',
    verse: 'Na no samaṃ atthi tathāgatena',
    verseKo: '여래와 같은 것은 결코 없다',
    explanation: [
      { title: '같음: samaṃ + 도구격', content: 'na no = 결코 ~ 아니다 (no는 강조하는 말)\nsamaṃ = 같은 것\natthi = 있다\ntathāgatena = 여래와 (도구격)\n\n→ ‘여래와 같은 것은 결코 없다’\n견주는 상대는 도구격으로 나타내요.' },
      { title: '-tara (더) · -tama (가장)', content: 'ud(위)에서\nuttara = 더 높은\nuttama = 가장 높은, 으뜸인\n\nan + uttara → anuttara 위없는 (더 높은 것이 없는)\nmaṅgalamuttamaṃ = maṅgalaṃ + uttamaṃ 최상의 축복 (Snp 2.4)\n\n-iṭṭha도 ‘가장’의 뜻: seṭṭha 가장 뛰어난\nbuddhaseṭṭho = 붓다 가운데 최고 (Khp 6)\n\n‘~보다’는 탈격으로 나타내요.' },
    ],
    table: {
      headers: ['낱말', '나누어 보기', '뜻'],
      rows: [
        ['uttara', 'ud + -tara', '더 높은'],
        ['uttama', 'ud + -tama', '가장 높은, 으뜸인'],
        ['anuttara', 'an + uttara', '위없는'],
        ['seṭṭha', '-iṭṭha 꼴', '가장 뛰어난'],
        ['samaṃ … tathāgatena', 'samaṃ + 도구격', '여래와 같은'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'maṅgalamuttamaṃ 의 uttamaṃ 뜻은?', options: ['더 높은', '가장 높은, 최상의', '높지 않은'], answer: 1,
        explain: 'uttama는 -tama(가장)가 붙은 꼴. ‘최상의 축복’이에요.' },
      { q: 'samaṃ 과 함께 견주는 상대를 나타내는 격은?', options: ['도구격', '여격', '처소격'], answer: 0,
        explain: 'samaṃ … tathāgatena = 여래와 같은. 상대는 도구격이에요.' },
      { q: 'anuttara 의 뜻은?', options: ['더 높은', '위없는 (더 높은 것이 없는)', '가장 낮은'], answer: 1,
        explain: 'an(없는) + uttara(더 높은). 더 높은 것이 없으니 ‘위없는’이에요.' },
    ],
  },
}
