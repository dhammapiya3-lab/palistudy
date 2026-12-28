// 기초 다지기 '문장 구조' 추가 과 11 — 조건문 더 보기·소유격 절대구 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인함
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE11: Record<string, GrammarLessonData> = {
  'conditional': {
    title: '조건문 더 보기 (sace, no ce, -issa)',
    source: 'Udāna 5.4 (Ud 5.4)',
    verse: 'Sace bhāyatha dukkhassa, sace vo dukkhamappiyaṃ; Mākattha pāpakaṃ kammaṃ, āvi vā yadi vā raho',
    verseKo: '만약 그대들이 괴로움을 두려워한다면, 만약 그대들에게 괴로움이 싫다면, 드러나게든 숨어서든 악한 업을 짓지 마라',
    explanation: [
      { title: 'sace: 만약 ~라면', content: 'sace는 ce와 뜻이 같지만 문장 맨 앞에 와요.\n(ce는 Manasā ce paduṭṭhena처럼 둘째 자리에 와요.)\n\nSace bhāyatha dukkhassa\n= 만약 + (그대들이) 두려워한다 + 괴로움을\nbhāyati(두려워하다)는 두려운 대상을 소유격(dukkhassa)으로 받아요.\n\nsace vo dukkhamappiyaṃ\n= 만약 + 그대들에게 + 괴로움이 싫다 (dukkhaṃ appiyaṃ, 동사 없는 문장)' },
      { title: '조건 뒤에 오는 말', content: 'Mākattha pāpakaṃ kammaṃ\n= mā + akattha → 짓지 마라 (금지 mā + 과거형, 2인칭 복수)\n\nāvi vā yadi vā raho = 드러나게든 숨어서든\n조심! 여기 yadi vā는 ‘만약’이 아니라 ‘또는’이에요. vā … yadi vā는 ‘~든 ~든’입니다.' },
      { title: 'no ce: 만약 ~하지 않는다면', content: 'Sace ākaṅkhatha, bhuñjatha, no ce tumhe bhuñjissatha … (MN 3)\n→ 원한다면 먹어라. 만약 그대들이 먹지 않는다면 …\n\nno ce = no(아니) + ce(만약) → 만약 ~하지 않으면' },
      { title: '사실과 반대되는 조건: -issa', content: 'Rūpañca hidaṃ, bhikkhave, attā abhavissa, nayidaṃ rūpaṃ ābādhāya saṃvatteyya (SN 22.59)\n→ 비구들이여, 만약 물질이 자아라면 물질은 괴롭힘으로 이어지지 않을 것이다\n\nabhavissa(있었다면)는 조건법이라는 동사 꼴이에요. ce·sace 없이도 ‘만약 ~라면(실제로는 아니지만)’을 나타내요. 뒤에는 원망형(saṃvatteyya)이 짝으로 옵니다.' },
    ],
    table: {
      headers: ['표현', '예', '뜻'],
      rows: [
        ['ce (둘째 자리)', 'manasā ce paduṭṭhena', '만약 타락한 마음으로'],
        ['sace (첫 자리)', 'sace bhāyatha dukkhassa', '만약 괴로움을 두려워한다면'],
        ['no ce', 'no ce tumhe bhuñjissatha', '만약 그대들이 먹지 않는다면'],
        ['-issa (조건법)', 'attā abhavissa', '만약 자아라면 (실제로는 아님)'],
        ['vā … yadi vā', 'āvi vā yadi vā raho', '드러나게든 숨어서든'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'sace와 ce의 다른 점은?', options: ['뜻이 반대다', 'sace는 맨 앞, ce는 둘째 자리에 온다', 'sace는 게송에만 나온다'], answer: 1,
        explain: '둘 다 ‘만약 ~라면’. sace는 문장 첫머리, ce는 첫 낱말 뒤에 와요.' },
      { q: 'āvi vā yadi vā raho 에서 yadi vā의 뜻은?', options: ['만약', '또는 (~든)', '왜냐하면'], answer: 1,
        explain: 'vā … yadi vā는 ‘~든 ~든’. 드러나게든 숨어서든.' },
      { q: 'attā abhavissa 처럼 조건법 -issa가 나타내는 것은?', options: ['이미 일어난 일', '사실과 반대되는 가정', '명령'], answer: 1,
        explain: '물질은 실제로 자아가 아니에요. ‘만약 자아라면’ 하고 사실과 반대로 가정하는 말이에요.' },
    ],
  },
  'gen-absolute': {
    title: '소유격 절대구 (rudantānaṃ mātāpitūnaṃ)',
    source: 'Majjhima Nikāya 26 (MN 26)',
    verse: 'akāmakānaṃ mātāpitūnaṃ assumukhānaṃ rudantānaṃ kesamassuṃ ohāretvā kāsāyāni vatthāni acchādetvā agārasmā anagāriyaṃ pabbajiṃ',
    verseKo: '부모님이 원하지 않으시고 눈물 젖은 얼굴로 우시는데도, 나는 머리카락과 수염을 깎고 가사를 입고 집에서 집 없는 곳으로 출가하였다',
    explanation: [
      { title: '소유격 절대구란', content: '명사와 분사를 둘 다 소유격으로 두어\n‘~하는데도, ~하는 것을 아랑곳하지 않고’를 나타냅니다.\n빠알리 문법에서는 ‘무시함(anādara)의 소유격’이라고 불러요.\n\n처소격 절대구(evaṃ vutte ‘이렇게 말하자’)의 짝이에요.\n처소격은 때·형편을, 소유격은 ‘그런데도’를 나타내는 일이 많아요.' },
      { title: '낱말 나누기', content: 'akāmakānaṃ = 원하지 않는 (akāmaka, 복수 소유격)\nmātāpitūnaṃ = 부모님이 (mātā + pitar, 복수 소유격)\nassumukhānaṃ = 눈물 젖은 얼굴인 (assu 눈물 + mukha 얼굴, 복수 소유격)\nrudantānaṃ = 우시는 (rodati의 현재분사, 복수 소유격)\n\n넷이 모두 -ānaṃ / -ūnaṃ으로 끝나는 소유격 복수예요.\n이 묶음이 뒤의 큰 문장(나는 출가하였다)과 따로 떨어져 있어요.' },
      { title: '큰 문장', content: 'kesamassuṃ ohāretvā = 머리카락과 수염을 깎고 (절대분사 -tvā)\nkāsāyāni vatthāni acchādetvā = 가사를 입고\nagārasmā anagāriyaṃ pabbajiṃ = 집에서 집 없는 곳으로 출가하였다 (pabbajati의 과거형 1인칭 단수)\n\n부처님이 출가하시던 날을 직접 말씀하시는 대목이에요.' },
    ],
    table: {
      headers: ['절대구', '격', '뜻'],
      rows: [
        ['mātāpitūnaṃ rudantānaṃ', '소유격 + 소유격', '부모님이 우시는데도'],
        ['akāmakānaṃ mātāpitūnaṃ', '소유격 + 소유격', '부모님이 원하지 않으시는데도'],
        ['evaṃ vutte', '처소격 (비교)', '이렇게 말하자'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'rudantānaṃ 의 격은?', options: ['처소격', '소유격', '주격'], answer: 1,
        explain: '-ānaṃ은 복수 소유격. rodati(울다)의 현재분사 rudant의 소유격 복수예요.' },
      { q: '소유격 절대구가 자주 나타내는 뜻은?', options: ['~하는데도 (아랑곳하지 않고)', '~을 위하여', '~보다 더'], answer: 0,
        explain: '부모님이 우시는데도 출가했다 — ‘무시함의 소유격’이라고 불러요.' },
      { q: '소유격 절대구(mātāpitūnaṃ rudantānaṃ)와 evaṃ vutte 의 다른 점은?', options: ['evaṃ vutte는 처소격 절대구다', '둘은 완전히 같은 꼴이다', 'evaṃ vutte는 소유격이다'], answer: 0,
        explain: 'vutte는 처소격(-e). 처소격 절대구는 ‘~하자, ~할 때’를 나타내요.' },
    ],
  },
}
