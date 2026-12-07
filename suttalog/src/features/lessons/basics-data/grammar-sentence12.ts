// 기초 다지기 '문장 구조' 추가 과 12 — 줄임표(…pe…) 읽기·게송의 어순 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인함
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE12: Record<string, GrammarLessonData> = {
  'peyyala': {
    title: '줄임표 읽기 (…pe…)',
    source: 'Saṃyutta Nikāya 22.59 (SN 22.59)',
    verse: 'Saññā anattā…pe… saṅkhārā anattā',
    verseKo: '인식은 자아가 아니다 …(줄임)… 형성들은 자아가 아니다',
    explanation: [
      { title: '…pe…는 무엇인가', content: 'pe는 peyyāla(줄임)를 줄인 표시예요.\n앞에서 나온 문장 틀이 그대로 되풀이될 때, 같은 부분을 빼고 …pe…라고만 적어요.\n\n6차 결집본(VRI)은 …pe…를 쓰고, 다른 판본에서는 la 같은 표시를 쓰기도 해요.' },
      { title: '펼쳐 읽기', content: '바로 앞 vedanā 단락이 틀이 됩니다.\nVedanā anattā. Vedanā ca hidaṃ, bhikkhave, attā abhavissa, nayidaṃ vedanā ābādhāya saṃvatteyya …\n\n여기서 vedanā 자리에 saññā를 넣어 펼치면:\nSaññā anattā. Saññā ca hidaṃ, bhikkhave, attā abhavissa, nayidaṃ saññā ābādhāya saṃvatteyya …\n\n그 단락이 끝나면 saṅkhārā anattā부터 다시 원문이 이어져요.' },
      { title: '펼칠 때 조심할 것: 격과 수', content: '낱말만 바꿔 끼우면 안 되고, 바뀐 낱말에 맞게 꼴을 맞춰야 해요.\n\n· 여성 단수 vedanā·saññā → 처소격은 vedanāya·saññāya\n· 남성 복수 saṅkhārā → 동사도 복수: saṃvatteyyuṃ, hontu\n\n실제로 원문의 saṅkhārā 단락은 saṅkhārā … saṃvatteyyuṃ, saṅkhāresu처럼 복수로 적혀 있어요.' },
      { title: '더 긴 줄임', content: 'pabbajito…pe… (DN 4)\n앞에서 길게 나온 덕목 목록을 다시 쓰지 않고 줄였어요.\n\n(Yathā purimasuttantaṃ, evaṃ vitthāretabbaṃ) (SN 35 Vajjīsutta)\n= 앞의 경처럼 그렇게 넓혀 읽어야 한다\n\n이렇게 어디를 틀로 삼을지 직접 알려 주는 경우도 있어요.' },
    ],
    table: {
      headers: ['틀 (앞 단락)', '펼친 글', '바뀐 것'],
      rows: [
        ['vedanā … attā abhavissa', 'saññā … attā abhavissa', 'vedanā → saññā'],
        ['ca vedanāya', 'ca saññāya', '-āya 그대로'],
        ['vedanā … saṃvatteyya', 'saṅkhārā … saṃvatteyyuṃ', '복수 -eyyuṃ'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: '…pe…는 무엇을 뜻할까요?', options: ['문장의 끝', '되풀이되는 부분을 줄였다는 표시', '게송이 시작된다는 표시'], answer: 1,
        explain: 'pe = peyyāla(줄임). 앞의 틀을 그대로 되풀이해서 읽으면 돼요.' },
      { q: '…pe…를 펼칠 때 틀로 삼는 곳은?', options: ['보통 바로 앞에 온전히 적힌 단락', '경의 맨 마지막 줄', '아무 곳이나'], answer: 0,
        explain: 'Saññā anattā…pe…는 바로 앞 vedanā 단락을 틀로 삼아요.' },
      { q: 'saṅkhārā(복수) 단락을 펼칠 때 saṃvatteyya는?', options: ['그대로 saṃvatteyya', '복수 saṃvatteyyuṃ', '과거형 saṃvatti'], answer: 1,
        explain: '주어가 복수이면 동사도 복수 -eyyuṃ으로 맞춰요. 원문도 그렇게 적혀 있어요.' },
    ],
  },
  'verse-order': {
    title: '게송의 어순 (mātā yathā, cakkaṃva vahato padaṃ)',
    source: 'Khuddakapāṭha 9 (Khp 9)',
    verse: 'Mātā yathā niyaṃ puttamāyusā ekaputtamanurakkhe; Evampi sabbabhūtesu, mānasaṃ bhāvaye aparimāṇaṃ',
    verseKo: '어머니가 자신의 외아들을 목숨 다해 보호하듯, 모든 존재에 대해 한량없는 마음을 닦으라',
    explanation: [
      { title: '게송은 운율이 먼저', content: '게송은 정해진 소리 길이(운율)에 맞춰 지어요.\n그래서 산문이라면 맨 앞에 올 말이 뒤로 가거나, 한 묶음인 낱말이 떨어지기도 해요.\n\n격어미가 역할을 알려 주니까 순서가 바뀌어도 뜻은 풀 수 있어요.' },
      { title: 'Mātā yathā: yathā가 둘째 자리에', content: '산문 순서라면 yathā mātā …처럼 yathā가 앞에 오지만, 게송에서는 mātā 뒤로 갔어요.\n\nniyaṃ puttaṃ … ekaputtaṃ = 자신의 아들을, 외아들을\nāyusā = 목숨으로 (도구격)\nanurakkhe = 보호하다 (원망형)\n\n뒤 구절의 evampi(이와 같이)가 앞의 yathā를 받아요 — yathā … evaṃ 짝이에요.' },
      { title: 'cakkaṃva vahato padaṃ (Dhp 1)', content: 'Tato naṃ dukkhamanveti, cakkaṃva vahato padaṃ\n→ 그러면 괴로움이 그를 따른다, 끄는 소의 발을 바퀴가 따르듯\n\n산문으로 풀면: vahato padaṃ cakkaṃ iva (끄는 이의 발을 바퀴처럼)\n· cakkaṃva = cakkaṃ + iva (iva가 va로 줄었어요)\n· vahato(끄는 이의, 소유격)와 padaṃ(발을)이 cakkaṃva 뒤로 갔어요' },
    ],
    table: {
      headers: ['게송 순서', '산문으로 풀면', '뜻'],
      rows: [
        ['mātā yathā', 'yathā mātā', '어머니가 ~하듯'],
        ['puttamāyusā', 'puttaṃ āyusā', '아들을 목숨으로'],
        ['ekaputtamanurakkhe', 'ekaputtaṃ anurakkhe', '외아들을 보호하듯'],
        ['cakkaṃva vahato padaṃ', 'vahato padaṃ cakkaṃ iva', '끄는 소의 발을 바퀴가 따르듯'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: '게송에서 어순이 바뀌는 가장 큰 까닭은?', options: ['뜻을 숨기려고', '운율(소리 길이)을 맞추려고', '틀려서'], answer: 1,
        explain: '게송은 운율에 맞춰 지어서 낱말 자리가 자유롭게 바뀌어요.' },
      { q: 'Mātā yathā … 에서 yathā를 받는 말은?', options: ['evampi', 'āyusā', 'mānasaṃ'], answer: 0,
        explain: 'yathā(~하듯) … evaṃ(이와 같이) 짝이에요. evampi = evaṃ + pi.' },
      { q: 'cakkaṃva 를 나누면?', options: ['cakkaṃ + va(또는)', 'cakkaṃ + iva(~처럼)', 'cakka + aṃva'], answer: 1,
        explain: 'iva가 va로 줄어 붙었어요. ‘바퀴처럼’.' },
    ],
  },
}
