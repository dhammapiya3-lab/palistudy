// 기초 다지기 '문장 구조' 추가 과 8 — 연성 더 보기 (모음 탈락, ṃ의 바뀜, 소리 끼워 넣기) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: SN 35.1 (M 2.0236), SN 22.59, SN 56.11 (M 3.0369–70), Vin Mahāvagga 단락 60 (M 0.0050)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE8: Record<string, GrammarLessonData> = {
  'sandhi-more': {
    title: '연성 더 보기 (yadaniccaṃ, netaṃ, nayidaṃ)',
    source: 'Saṃyutta Nikāya 35.1 안의 무상 경 (SN 35.1) · SN 22.59 · SN 56.11 · Vin Mahāvagga',
    verse: 'Yadaniccaṃ taṃ dukkhaṃ; yaṃ dukkhaṃ tadanattā.',
    verseKo: '무상한 것은 괴로움이고, 괴로운 것은 무아이다.',
    explanation: [
      { title: '앞 과 돌아보기', content: '‘연성’ 과에서 dukkhamanveti = dukkhaṃ + anveti를 배웠어요.\n경전에는 이렇게 붙은 낱말이 아주 많아요. 몇 가지 규칙만 알면 대부분 나눌 수 있어요.' },
      { title: '① 모음 + 모음: 앞 모음이 빠진다', content: 'na + etaṃ → netaṃ (이것은 ~아니다)\nna + eso → neso\n‘netaṃ mama, nesohamasmi, na meso attā’ (SN 35.1)\n\natthi + āvuso → atthāvuso (Vin Mahāvagga) = 벗이여, 있습니다\npana + idaṃ → panidaṃ (SN 56.11)\n\n앞 모음이 빠지면서 뒤 모음이 길어지기도 해요.\nca + ahaṃ → cāhaṃ: tassa cāhaṃ bhagavato dhammaṃ rocemi (Vin Mahāvagga)' },
      { title: '② ṃ + 모음: m 또는 d로 바뀐다', content: 'ṃ 뒤에 모음이 오면 m으로 바뀌어 이어져요.\nevaṃ + etaṃ → evametaṃ (SN 35.1)\nahaṃ + asmi → ahamasmi\n\nyaṃ, taṃ은 원래 꼴 yad, tad로 돌아가기도 해요.\nyaṃ + aniccaṃ → yadaniccaṃ\ntaṃ + anattā → tadanattā (SN 35.1)' },
      { title: '③ 소리를 끼워 넣는다', content: '모음 둘이 부딪칠 때 사이에 y·v 같은 소리를 넣기도 해요.\n\nna + idaṃ → nayidaṃ (y를 넣음)\nnayidaṃ rūpaṃ ābādhāya saṃvatteyya (SN 22.59) = 이 물질은 괴롭힘으로 이어지지 않을 것이다\n\n(i)ti + eva → tveva (i가 v로 바뀜)\n‘aññāsikoṇḍañño’ tveva nāmaṃ ahosi (SN 56.11) = ‘안냐시꼰단냐’라는 바로 그 이름이 생겼다' },
      { title: '나누는 요령: nesohamasmi', content: '긴 덩어리는 뒤에서부터 아는 낱말을 떼어 보세요.\n\nnesohamasmi\n→ … asmi (나는 ~이다)\n→ … aham + asmi (ahaṃ의 ṃ이 m으로: ②)\n→ neso + ahaṃ + asmi\n→ na + eso + ahaṃ + asmi (모음 탈락: ①)\n= 이것은 내가 아니다' },
    ],
    table: {
      headers: ['붙은 꼴', '나눈 꼴', '규칙', '출처'],
      rows: [
        ['netaṃ, neso', 'na + etaṃ, na + eso', '앞 모음 빠짐', 'SN 35.1'],
        ['atthāvuso', 'atthi + āvuso', '앞 모음 빠짐', 'Vin Mahāvagga'],
        ['cāhaṃ', 'ca + ahaṃ', '앞 모음 빠짐, 뒤 모음 길어짐', 'Vin Mahāvagga'],
        ['evametaṃ', 'evaṃ + etaṃ', 'ṃ → m', 'SN 35.1'],
        ['yadaniccaṃ, tadanattā', 'yaṃ + aniccaṃ, taṃ + anattā', 'ṃ → d', 'SN 35.1'],
        ['nayidaṃ', 'na + idaṃ', 'y 끼워 넣기', 'SN 22.59'],
        ['tveva', '(i)ti + eva', 'i → v', 'SN 56.11'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'tadanattā 를 바르게 나눈 것은?', options: ['tad + anattā = taṃ + anattā', 'ta + danattā', 'tada + nattā'], answer: 0,
        explain: 'taṃ이 모음 앞에서 원래 꼴 tad로 돌아갔어요: 그것은 무아이다 (SN 35.1).' },
      { q: 'netaṃ mama 의 netaṃ 은?', options: ['na + etaṃ (이것은 ~아니다)', 'ne + taṃ', 'netta (눈)'], answer: 0,
        explain: 'na의 a가 뒤 모음 e 앞에서 빠졌어요: 이것은 내 것이 아니다 (SN 35.1).' },
      { q: 'nayidaṃ 의 y 는?', options: ['원래 낱말의 일부', '모음 둘 사이에 끼워 넣은 소리', '복수 표시'], answer: 1,
        explain: 'na + idaṃ 사이에 y를 넣어 부드럽게 이었어요 (SN 22.59).' },
    ],
  },
}
