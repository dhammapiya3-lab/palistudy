// 기초 다지기 '동사 활용' 추가 과 9 — 1·2인칭 동사 더 보기 (gacchāmi, gacchāma, maññasi, maññatha, ehi, etha) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: DN 2 (M 1.0080), DN 14 (M 2.0035), DN 11 (M 1.0204·1.0208), MN 61 (M 2.0077–78),
// SN 12.51 (M 1.0311), Vin Mahāvagga 단락 18 (M 0.0017), DN 6 (M 1.0149)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB9: Record<string, GrammarLessonData> = {
  'person-more': {
    title: '1·2인칭 동사 더 보기 (gacchāmi, gacchāma, maññasi, maññatha, ehi)',
    source: 'Dīgha Nikāya 2 사문과경 (DN 2) · DN 11 · DN 14 · MN 61 · SN 12.51 · Vin Mahāvagga',
    verse: 'Esāhaṃ, bhante, bhagavantaṃ saraṇaṃ gacchāmi dhammañca bhikkhusaṅghañca',
    verseKo: '존자시여, 저는 세존께 귀의합니다. 법과 비구 승가께도.',
    explanation: [
      { title: '인칭 돌아보기', content: '‘현재시제 활용’ 과에서 표로 본 것을 경전 문장으로 다시 봐요.\n3인칭: 그가·그들이 / 2인칭: 너가·너희가 / 1인칭: 내가·우리가\n\n빠알리어는 동사 끝이 인칭을 알려 주기 때문에 ahaṃ(나는), tvaṃ(너는) 같은 대명사가 없어도 돼요.\n이야기 부분은 3인칭이 많고, 대화 부분에 1·2인칭이 많이 나와요.' },
      { title: '1인칭 단수 -āmi · -emi (내가 ~한다)', content: 'Esāhaṃ, bhante, bhagavantaṃ saraṇaṃ gacchāmi (DN 2)\n= 존자시여, 저는 세존께 귀의합니다\nesāhaṃ = eso + ahaṃ (이 저는)\n\nna kho ahaṃ, kevaṭṭa, bhikkhūnaṃ evaṃ dhammaṃ desemi (DN 11)\n= 께왓따여, 나는 비구들에게 이와 같이 법을 설하지 않는다\ndeseti처럼 -eti로 끝나는 동사는 1인칭이 -emi가 돼요.' },
      { title: '1인칭 복수 -āma (우리가 ~한다)', content: 'Ete mayaṃ, bhante, bhagavantaṃ saraṇaṃ gacchāma dhammañca (DN 14)\n= 존자시여, 저희는 세존께 귀의합니다, 법에도\n\nmayampi kho, bhikkhu, na jānāma (DN 11)\n= 비구여, 우리도 알지 못한다 (jānāti → jānāma)' },
      { title: '2인칭 단수 -asi · 복수 -atha (너가·너희가 ~한다)', content: 'passasi no tvaṃ, rāhula, imaṃ parittaṃ udakāvasesaṃ (MN 61)\n= 라훌라여, 너는 이 조금 남은 물을 보느냐?\n\nTaṃ kiṃ maññasi, rāhula, kimatthiyo ādāso (MN 61)\n= 라훌라여, 어떻게 생각하느냐? 거울은 무엇을 위한 것이냐?\n\nTaṃ kiṃ maññatha, bhikkhave (SN 12.51)\n= 비구들이여, 어떻게 생각하느냐? — 한 사람에게는 maññasi, 여럿에게는 maññatha' },
      { title: '2인칭 명령: ehi · cara / etha · karotha', content: '명령형 2인칭 단수는 어미 없이 어간만 쓰는 일이 많아요.\n‘Ehi bhikkhū’ti bhagavā avoca – ‘svākkhāto dhammo, cara brahmacariyaṃ’ (Vin Mahāvagga)\n= “오라, 비구여” 하고 세존께서 말씀하셨다. “법은 잘 설해졌다. 청정범행을 닦아라”\nehi ← eti (오다), cara ← carati (행하다)\n\n복수는 -tha예요.\netha tumhe, bhikkhave, … iddhipāṭihāriyaṃ karothā (DN 11) = 비구들이여, 너희는 오라, … 신통 기적을 행하라\n\n과거 1인칭 -aṃ: Ahaṃ etadavocaṃ (DN 6) = 나는 이렇게 말했다 (avoca의 1인칭)' },
    ],
    table: {
      headers: ['', '단수', '복수', '뜻'],
      rows: [
        ['1인칭 현재', 'gacchāmi · desemi', 'gacchāma · jānāma', '내가 / 우리가 ~한다'],
        ['2인칭 현재', 'passasi · maññasi', 'maññatha', '너가 / 너희가 ~한다'],
        ['2인칭 명령', 'ehi · cara', 'etha · karotha', '~하라'],
        ['1인칭 과거', 'avocaṃ', '—', '내가 ~했다'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'saraṇaṃ gacchāma 의 -āma 가 알려 주는 것은?', options: ['내가 귀의한다', '우리가 귀의한다', '너희가 귀의한다'], answer: 1,
        explain: '-āma는 1인칭 복수 현재 어미: ‘저희는 귀의합니다’ (DN 14).' },
      { q: 'Taṃ kiṃ maññasi, rāhula 에서 maññasi 는?', options: ['2인칭 단수 (너는 생각하느냐)', '2인칭 복수 (너희는 생각하느냐)', '1인칭 단수 (나는 생각한다)'], answer: 0,
        explain: '-asi는 2인칭 단수 현재. 라훌라 한 사람에게 묻는 말이에요 (MN 61). 여럿에게는 maññatha.' },
      { q: '‘Ehi bhikkhū’ti 의 ehi 는?', options: ['그가 온다', '오라 (명령 2인칭 단수)', '오는 자'], answer: 1,
        explain: 'eti(오다)의 명령형 2인칭 단수: ‘오라, 비구여’ (Vin Mahāvagga). 복수는 etha.' },
      { q: 'dhammaṃ desemi 의 desemi 는 어느 동사의 1인칭?', options: ['deseti (설하다)', 'disati (보이다)', 'dadāti (주다)'], answer: 0,
        explain: '-eti로 끝나는 deseti는 1인칭 단수가 -emi: ‘나는 법을 설한다’ (DN 11).' },
    ],
  },
}
