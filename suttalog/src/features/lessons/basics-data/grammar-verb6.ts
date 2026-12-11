// 기초 다지기 '동사 활용' 추가 과 6 — 반조태 원망형 -etha, 현재분사 -māna형 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 경전 과(VRI 6차 결집본 대조 완료)에 들어 있는 문장에서 가져옴
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB6: Record<string, GrammarLessonData> = {
  middle: {
    title: '-etha · -māna 꼴 (nikubbetha, vedayamāno)',
    source: 'Khuddakapāṭha 9 (Khp 9)',
    verse: 'Na paro paraṃ nikubbetha, nātimaññetha katthaci na kañci',
    verseKo: '서로 속이지 말고, 어디서도 누구도 경멸하지 말기를',
    explanation: [
      { title: '두 무리의 어미', content: '빠알리 동사 어미에는 두 무리가 있어요.\n\nparassapada(‘남을 위한 말’): gacchati, maññati 처럼 -ti\nattanopada(‘자기를 위한 말’): maññate 처럼 -te\n\nattanopada는 원래 ‘자기를 위해 하는’ 뜻이었지만, 빠알리에서는 뜻이 능동태와 거의 같아요. 주로 게송과 정형구에 남아 있으니 모양을 알아보는 것이 중요해요.' },
      { title: '원망형 반조태 -etha', content: '보통 원망형(~하기를)은 -eyya: iccheyya (바라기를)\n반조태 원망형은 -etha\n\nni + √kar (kubbati) → nikubbetha 속이기를\nati + √man (maññati) → atimaññetha 경멸하기를\nna + atimaññetha → nātimaññetha 경멸하지 말기를\n\n같은 게송 다음 줄에 능동태도 나와요.\nnāññamaññassa dukkhamiccheyya\n= 서로에게 괴로움을 바라지 말기를 (iccheyya: -eyya)' },
      { title: '현재분사 -māna형', content: '현재분사 -ant형: gacchanto (가면서), tiṭṭhaṃ (서서)\n현재분사 -māna형(-āna 꼴 포함): 뜻은 같아요 (~하면서, ~하는)\n\nvedayamāno = 느끼면서 (DN 22)\nsayāno = 누워 있으면서 (Khp 9, DN 22)\n\n-māna는 보통 동사에도 붙어요.\nuppajjati → uppajjamānā 일어나며 (DN 22)\netthesā taṇhā uppajjamānā uppajjati\n= 여기서 이 갈애가 일어나며 일어난다' },
    ],
    table: {
      headers: ['꼴', '보통 꼴', '-etha · -māna 쪽 꼴'],
      rows: [
        ['현재 3인칭 단수', '-ti (maññati)', '-te (maññate)'],
        ['원망형 3인칭 단수', '-eyya (iccheyya)', '-etha (atimaññetha, 반조태)'],
        ['현재분사', '-ant형 (gacchanto)', '-māna형 (vedayamāno, sayāno)'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'nātimaññetha 를 나누면?', options: ['na + atimaññetha', 'nāti + maññetha', 'nā + timaññetha'], answer: 0,
        explain: 'na(않다) + atimaññetha(경멸하기를) → 경멸하지 말기를. 모음이 만나 ā가 됐어요.' },
      { q: '-etha 는 어떤 꼴인가요?', options: ['과거형', '반조태 원망형', '절대분사'], answer: 1,
        explain: '보통 원망형 -eyya에 해당하는 반조태 어미예요. ‘~하기를’의 뜻.' },
      { q: 'vedayamāno 의 뜻은?', options: ['느끼면서', '느꼈다', '느끼고서'], answer: 0,
        explain: '-māna형 현재분사예요. ‘~하면서, ~하는’.' },
    ],
  },
}
