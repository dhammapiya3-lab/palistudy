// 기초 다지기 '동사 활용' 추가 과 8 — 과거형 더 보기 (udapādi, ahosi, addasā, -iṃsu·-uṃ, -iṃ) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: SN 56.11 (M 3.0369–70), SN 45.5 (M 3.0006), SN 35.1 (M 2.0236), Vin Mahāvagga 단락 18·60
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB8: Record<string, GrammarLessonData> = {
  'aorist-more': {
    title: '과거형 더 보기 (udapādi, ahosi, addasā, nisīdiṃsu)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경 (SN 56.11) · SN 45.5 · SN 35.1 · Vin Mahāvagga',
    verse: 'Imasmiñca pana veyyākaraṇasmiṃ bhaññamāne āyasmato koṇḍaññassa virajaṃ vītamalaṃ dhammacakkhuṃ udapādi',
    verseKo: '이 (게송 없는) 상세한 설명이 설해지고 있을 때, 꼰단냐 존자에게 티 없고 때 없는 법의 눈이 생겨났다.',
    explanation: [
      { title: '앞 과 돌아보기', content: '‘과거형’ 과에서 avoca(말했다), āmantesi(불렀다)를 배웠어요.\n경전 이야기 부분은 거의 과거형으로 이어져요. 이번 과에서는 자주 나오는 꼴을 더 모아 봐요.\n\n과거형은 앞에 a-가 붙는 일이 많아요: bhāsati → abhāsi (말했다)' },
      { title: '3인칭 단수 ① -i', content: 'dhammacakkhuṃ udapādi (SN 56.11) = 법의 눈이 생겨났다\nudapādi ← uppajjati (생겨나다)\n\nimaṃ dhammapariyāyaṃ abhāsi (Vin Mahāvagga) = 이 법문을 말했다\nrājagahaṃ piṇḍāya pāvisi (Vin Mahāvagga) = 탁발하러 라자가하에 들어갔다\nāyasmatā assajinā saddhiṃ sammodi (Vin Mahāvagga) = 앗사지 존자와 인사를 나누었다' },
      { title: '3인칭 단수 ② -si · -ā', content: '-si로 끝나는 꼴\nSāva tassa āyasmato upasampadā ahosi (Vin Mahāvagga) = 바로 그것이 그 존자의 구족계였다\nahosi ← hoti (있다, ~이다)\nekamantaṃ aṭṭhāsi (Vin Mahāvagga) = 한쪽에 섰다 (aṭṭhāsi ← tiṭṭhati 서다)\n\n-ā로 끝나는 꼴\nAddasā kho sāriputto … āyasmantaṃ assajiṃ (Vin Mahāvagga) = 사리뿟따는 앗사지 존자를 보았다\naddasā ← passati (보다)\n\naññāsi vata, bho, koṇḍañño (SN 56.11) = 꼰단냐는 참으로 알았다 (aññāsi ← jānāti 알다)' },
      { title: '3인칭 복수: -iṃsu · -uṃ', content: 'Atha kho sambahulā bhikkhū yena bhagavā tenupasaṅkamiṃsu … ekamantaṃ nisīdiṃsu (SN 45.5)\n= 그때 많은 비구들이 세존께 다가갔다 … 한쪽에 앉았다\n\nte bhikkhū bhagavato paccassosuṃ (SN 35.1) = 그 비구들은 세존께 대답했다\nbhagavantaṃ etadavocuṃ (SN 45.5) = 세존께 이렇게 말했다 (avoca의 복수 avocuṃ)' },
      { title: '1인칭 단수: -iṃ', content: '부처님이 스스로를 말씀하실 때는 1인칭이에요.\n\n‘anuttaraṃ sammāsambodhiṃ abhisambuddho’ti paccaññāsiṃ (SN 56.11)\n= ‘위없는 바른 깨달음을 완전하게 깨달았다’라고 나는 선언했다\n\n참고: 위 예문의 bhaññamāne는 bhaññati(설해지다)의 현재분사 처소격 — ‘처소격 절대구’ 과에서 본 ‘~하고 있을 때’예요.' },
    ],
    table: {
      headers: ['현재', '과거 (3인칭 단수)', '과거 (3인칭 복수)', '뜻'],
      rows: [
        ['uppajjati', 'udapādi', '—', '생겨나다'],
        ['bhāsati', 'abhāsi', '—', '말하다'],
        ['hoti', 'ahosi', 'ahesuṃ', '있다, ~이다'],
        ['passati', 'addasā', '—', '보다'],
        ['jānāti', 'aññāsi', '—', '알다'],
        ['tiṭṭhati', 'aṭṭhāsi', '—', '서다'],
        ['nisīdati', 'nisīdi', 'nisīdiṃsu', '앉다'],
        ['upasaṅkamati', 'upasaṅkami', 'upasaṅkamiṃsu', '다가가다'],
        ['(√vac)', 'avoca', 'avocuṃ', '말하다'],
      ],
      paliCols: [0, 1, 2],
    },
    check: [
      { q: 'dhammacakkhuṃ udapādi 의 udapādi 는?', options: ['생겨날 것이다', '생겨났다', '생겨나게 하라'], answer: 1,
        explain: 'uppajjati(생겨나다)의 과거형: 법의 눈이 생겨났다 (SN 56.11).' },
      { q: 'ekamantaṃ nisīdiṃsu 의 -iṃsu 가 알려 주는 것은?', options: ['한 사람이 앉았다', '여러 사람이 앉았다', '내가 앉았다'], answer: 1,
        explain: '-iṃsu는 3인칭 복수 과거: 비구들이 한쪽에 앉았다 (SN 45.5).' },
      { q: 'Addasā kho sāriputto 의 addasā 는 어느 동사의 과거형?', options: ['passati (보다)', 'dadāti (주다)', 'hoti (있다)'], answer: 0,
        explain: 'addasā = 보았다. 현재형 passati와 꼴이 많이 달라서 따로 외워 두면 좋아요 (Vin Mahāvagga).' },
    ],
  },
}
