// 기초 다지기 '동사 활용' 추가 과 7 — 원망형(-eyya)과 조건 표현(ce, yathā … evaṃ, abhavissa) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: Khp 9, Dhp 1·157·160, SN 22.59, AN 11.11
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_VERB7: Record<string, GrammarLessonData> = {
  optative: {
    title: '원망형·조건 표현 (bhāvaye, yathā … evaṃ, ce)',
    source: 'Khuddakapāṭha 9 자애경 (Khp 9) · Dhp 1 · Dhp 157 · Dhp 160 · SN 22.59 · AN 11.11',
    verse: 'Mātā yathā niyaṃ puttamāyusā ekaputtamanurakkhe; Evampi sabbabhūtesu, mānasaṃ bhāvaye aparimāṇaṃ.',
    verseKo: '어머니가 하나뿐인 자기 아들을 목숨 바쳐 보호하듯이, 그와 같이 모든 존재에 대해 한량없는 마음을 닦아야 한다.',
    explanation: [
      { title: '원망형 -eyya: 마땅히 ~해야 한다', content: '‘명령형·원망형’ 과에서 짧게 본 원망형을 자세히 봐요.\n원망형은 ‘~해야 한다, ~하기를, ~한다면’을 나타냅니다.\n\n3인칭 단수: -eyya, 짧게 -e\nbhāveti(닦다) → bhāveyya, 짧게 bhāvaye (닦아야 한다)\nanurakkhati(보호하다) → anurakkhe (보호하듯이)\n\nEtaṃ satiṃ adhiṭṭheyya (Khp 9)\nadhiṭṭheyya = 확고히 지녀야 한다' },
      { title: '사람에 따라 바뀌는 꼴', content: '3인칭 복수 -eyyuṃ\nNa ca khuddamācare kiñci, yena viññū pare upavadeyyuṃ (Khp 9)\nupavadeyyuṃ = (다른 지혜로운 이들이) 나무랄 만한\nācare = ācareyya의 짧은 꼴: 행하지 말아야 한다\n\n2인칭 단수 -eyyāsi\nIdha tvaṃ, mahānāma, tathāgataṃ anussareyyāsi (AN 11.11)\n= 마하나마여, 그대는 여래를 거듭 새겨야 한다\n\natthi(있다)의 원망형은 siyā\nko hi nātho paro siyā (Dhp 160) = 다른 누가 의지처가 되겠는가' },
      { title: 'ce: 만약 ~라면', content: 'ce는 문장 둘째 자리에 와서 ‘만약 ~라면’을 나타내요.\n\nManasā ce paduṭṭhena, bhāsati vā karoti vā (Dhp 1)\n= 만약 타락한 마음으로 말하거나 행하면\n\nAttānañce piyaṃ jaññā, rakkheyya naṃ surakkhitaṃ (Dhp 157)\n= 만약 자기를 사랑스럽다고 안다면, 그를 잘 보호해야 한다\njaññā = jānāti(알다)의 원망형, rakkheyya = 보호해야 한다' },
      { title: 'yathā … evaṃ: ~하듯이, 그와 같이', content: 'Mātā yathā … anurakkhe (Khp 9) = 어머니가 … 보호하듯이\nEvampi … bhāvaye (Khp 9) = 그와 같이 … 닦아야 한다\nyathā가 앞의 비유를, evaṃ이 뒤의 가르침을 엮어요.' },
      { title: '사실과 다른 가정: abhavissa', content: 'Rūpañca hidaṃ, bhikkhave, attā abhavissa, nayidaṃ rūpaṃ ābādhāya saṃvatteyya (SN 22.59)\n= 만약 이 물질이 자아라면, 이 물질은 괴롭힘으로 이어지지 않을 것이다\n\nabhavissa = bhavati의 조건법: (실제로는 아니지만) ~였다면\nsaṃvatteyya = 원망형: ~하게 될 것이다\n→ 물질은 자아가 아니라는 것을 보여 주는 말투예요.' },
    ],
    table: {
      headers: ['꼴', '사람', '예', '뜻'],
      rows: [
        ['-eyya · -e', '3인칭 단수', 'bhāvaye, anurakkhe, adhiṭṭheyya', '~해야 한다, ~하듯이'],
        ['-eyyuṃ', '3인칭 복수', 'upavadeyyuṃ', '(그들이) ~할 만한'],
        ['-eyyāsi', '2인칭 단수', 'anussareyyāsi', '그대는 ~해야 한다'],
        ['siyā', 'atthi의 원망형', 'paro siyā', '~이겠는가, ~일 수 있다'],
        ['a- … -issa', '조건법', 'abhavissa', '(사실과 달리) ~였다면'],
      ],
      paliCols: [0, 2],
    },
    check: [
      { q: 'mānasaṃ bhāvaye 의 bhāvaye 는?', options: ['닦았다 (과거형)', '닦아야 한다 (원망형)', '닦게 한다 (사역형만)'], answer: 1,
        explain: 'bhāveyya의 짧은 꼴 bhāvaye: 한량없는 마음을 닦아야 한다 (Khp 9).' },
      { q: 'Manasā ce paduṭṭhena 의 ce 는?', options: ['그리고', '만약 ~라면', '~처럼'], answer: 1,
        explain: 'ce는 ‘만약 ~라면’: 만약 타락한 마음으로 (Dhp 1).' },
      { q: 'attā abhavissa 가 나타내는 것은?', options: ['사실과 다른 가정 (~였다면)', '앞으로의 일 (~일 것이다)', '명령 (~이어라)'], answer: 0,
        explain: '조건법 abhavissa: 만약 물질이 자아였다면 — 실제로는 그렇지 않음을 드러내요 (SN 22.59).' },
    ],
  },
}
