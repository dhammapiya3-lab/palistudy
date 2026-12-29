// 5과: -a 남성명사 여격 (교재 5과 완전 수록)
// 경전: 삼귀의 — 붓다·담마·상가에게 귀의하다 (여격 개념)
import type { StepWithoutId } from './types'

const V_SARANA = 'Namo tassa bhagavato arahato sammāsambuddhassa.'
const V_SARANA_K = '그분 세존, 아라한, 완전하게 스스로 깨달으신 분께 경배드립니다.'

export const LESSON_05: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '5과: 남성명사 여격 (Dative)', subtitle: 'Catutthī vibhatti (Dative)', description: '여격은 수여·목적·대상을 나타냅니다.\n~에게, ~를 위하여, ~를 목적으로\n\n경전: "Namo tassa bhagavato"\n(그분 세존께 경배합니다)', icon: '🎁' },

  // === 경전 구절 ===
  { type: 'verse', pali: V_SARANA, pronKo: '나모- 땃사 바가와또- 아라하또- 삼마-삼붓닷사', translation: V_SARANA_K, highlight: ['tassa', 'bhagavato', 'arahato', 'sammāsambuddhassa'], note: 'tassa = ta(그)의 여격 "저 ~께"\nbhagavato = bhagavant(세존)의 여격\narahato = arahant(아라한)의 여격\nsammāsambuddhassa = sammāsambuddha + ssa(여격)\n※ 여격과 소유격 형태 유사!' },

  // === 여격 문법 ===
  { type: 'teach-grammar', icon: '🎁', title: '여격 (Dative) — ~에게/위하여/목적으로', example: 'nara + āya = narāya (사람에게)\nnara + ssa = narassa (사람에게)\nnara + ānaṃ = narānaṃ (사람들에게)', exampleKo: '단수: -āya / -ssa\n복수: -ānaṃ', explanation: '여격의 주요 의미:\n• 수여 대상: narāya dadāti (사람에게 준다)\n• 목적/이유: lābhāya gacchati (이득을 위해 간다)\n• 이익/불이익의 대상: kassakassa āharati (농부를 위해 가져온다)\n\n-a 남성명사:\n• 단수: -āya (narāya), -ssa (narassa)\n• 복수: -ānaṃ (narānaṃ)\n※ -ssa는 소유격(소유)과 형태 동일!', detail: '여격의 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다. 주석서는 여격을 sampadāna(vacana)라고 부릅니다.\n\n■ 문법서\n• 『목갈라나 문법』 2.24 "Catutthī sampadāne": 주는 대상에 여격 (M 74쪽)\n• 2.25 "Tādatthye": \'~을 위함\'(목적)에 여격 (M 74쪽)\n• 『빠다루빠싯디』 305: namo·sotthi·svāgata 같은 말과 함께 여격 (M 156쪽)\n\n① 주는 대상 (~에게)\n• 목갈라나 2.24 예문: saṅghassa dadāti 승가에 준다\n  같은 곳에서 처소격으로도 쓴다고 밝힙니다: saṅghe dehi 승가에 주어라.\n\n② 위함·목적 (~을 위하여, ~으로)\n• bahujanahitāya bahujanasukhāya … atthāya hitāya sukhāya devamanussānaṃ (AN 1.170) 많은 사람의 이익을 위하여, 많은 사람의 행복을 위하여 … 신과 인간의 이로움과 이익과 행복을 위하여\n• nibbidāya virāgāya nirodhāya upasamāya abhiññāya sambodhāya nibbānāya saṃvattati (DN 9 등) 염오로, 빛바램으로, 소멸로, 고요함으로, 최상의 앎으로, 바른 깨달음으로, 열반으로 이끈다\n• 목갈라나 2.25 예문: nālaṃ dārabharaṇāya 아내를 부양하기에 충분하지 않다\n\n③ namo·sotthi·svāgataṃ과 함께\n• Namo tassa bhagavato arahato sammāsambuddhassa 그분 세존·아라한·정등각자께 예경합니다\n• 『빠다루빠싯디』 305 예문: namo te buddha vīratthu 영웅이신 붓다여, 당신께 예경합니다 · sotthi pajānaṃ 사람들에게 안녕을 · svāgataṃ te mahārāja 대왕이여, 잘 오셨습니다\n• 『목갈라나 문법』 2.25 풀이는 namo te 같은 자리를 관계의 소유격으로도 봅니다 (M 75쪽). 문법서끼리 보는 방법이 다르지만 꼴은 같습니다.\n\n④ ruccati(마음에 들다)·khamati(받아들여지다)와 함께\n• Khamati saṅghassa (율장 갈마문) 승가에게 받아들여진다\n• 앱은 『깟짜야나 문법』 276에 따라 여격으로 봅니다. 『목갈라나 문법』 2.25는 소유격으로 봅니다 (M 74~75쪽).\n\n⑤ 알리거나 가르치는 대상 (~에게)\n• 깟짜야나 277 예문: ārocayāmi vo, bhikkhave 비구들이여, 그대들에게 알린다 (M 146쪽) · dhammaṃ vo desessāmi 그대들에게 법을 설하겠다 (M 148쪽)\n\n⑥ 응답하는 대상 (~에게)\n• 깟짜야나 277 예문: te bhikkhū bhagavato paccassosuṃ 그 비구들은 세존께 응답하였다 (M 146쪽)\n\n⑦ 축원을 받는 이 (~에게)\n• 깟짜야나 277 예문: sukhaṃ bhavato hotu 그대에게 행복이 있기를 (M 147쪽)\n\n⑧ 나타남을 겪는 이 (~에게) — 여격·소유격 둘 다 됨\n• 여격으로 보는 근거: 깟짜야나 277은 tassa me sakko pāturahosi(그런 나에게 삭까가 나타났다)의 me를 여격(sampadāna)의 예로 듭니다 (M 148쪽).\n• 소유격으로 보는 근거: 『우다나 주석서』는 paṭibhāti maṃ(나에게 떠오른다)을 upaṭṭhāti mama로 풀고, 이 maṃ이 소유격의 뜻(sāmiatthe)이라고 밝힙니다 (222쪽).\n• 이 앱은 이런 자리를 소유격으로 적습니다 → 소유격 단원의 \'‘~에게’로 옮겨도 소유격인 경우\' 카드\n\n※ -āya를 빼면 여격과 소유격은 꼴이 모두 같습니다(『빠다루빠싯디』 92). 그래서 \'~에게\'로 옮겨진다고 다 여격은 아닙니다. 소유격 단원의 \'‘~에게’로 옮겨도 소유격인 경우\'를 함께 보세요.' },

  // === 명사 10개 (교재 전체) ===
  { type: 'teach', word: 'tāpasa', pronKo: '따-빠사', meaning: '고행자', icon: '🧘', grammar: '남성명사', baseForm: 'tāpasa', formNote: '단수 여격: tāpasāya / tāpasassa\n복수 여격: tāpasānaṃ' },
  { type: 'teach', word: 'ācariya', pronKo: '아-짜리야', meaning: '스승', icon: '👨‍🏫', grammar: '남성명사', baseForm: 'ācariya', formNote: '단수 여격: ācariyāya / ācariyassa\n복수 여격: ācariyānaṃ' },
  { type: 'teach', word: 'vejja', pronKo: '웻자', meaning: '의사', icon: '👨‍⚕️', grammar: '남성명사', baseForm: 'vejja', formNote: '단수 여격: vejjāya / vejjassa\n복수 여격: vejjānaṃ' },
  { type: 'teach', word: 'sīha', pronKo: '시-하', meaning: '사자', icon: '🦁', grammar: '남성명사', baseForm: 'sīha', formNote: '단수 여격: sīhāya / sīhassa\n복수 여격: sīhānaṃ' },
  { type: 'teach', word: 'luddaka', pronKo: '룻다까', meaning: '사냥꾼', icon: '🏹', grammar: '남성명사', baseForm: 'luddaka', formNote: '단수 여격: luddakāya / luddakassa\n복수 여격: luddakānaṃ' },
  { type: 'teach', word: 'aja', pronKo: '아자', meaning: '염소', icon: '🐐', grammar: '남성명사', baseForm: 'aja', formNote: '단수 여격: ajāya / ajassa\n복수 여격: ajānaṃ' },
  { type: 'teach', word: 'vānara', pronKo: '와-나라', meaning: '원숭이 (= makkaṭa)', icon: '🐒', grammar: '남성명사', baseForm: 'vānara / makkaṭa', formNote: '단수 여격: vānarāya / vānarassa\n복수 여격: vānarānaṃ' },
  { type: 'teach', word: 'lābha', pronKo: '라-바', meaning: '이득, 이익', icon: '💰', grammar: '남성명사', baseForm: 'lābha', formNote: '단수 여격: lābhāya\n"lābhāya gacchati" = 이득을 위해 간다' },
  { type: 'teach', word: 'mañca', pronKo: '만짜', meaning: '침대', icon: '🛏️', grammar: '남성명사', baseForm: 'mañca', formNote: '단수 여격: mañcāya / mañcassa\n복수 여격: mañcānaṃ' },
  { type: 'teach', word: 'kuddāla', pronKo: '꿋달-라', meaning: '괭이', icon: '⛏️', grammar: '남성명사', baseForm: 'kuddāla', formNote: '단수 여격: kuddālāya / kuddālassa\n복수 여격: kuddālānaṃ' },

  // === 동사 10개 (교재 전체) ===
  { type: 'teach', word: 'rodati', pronKo: '로-다띠', meaning: '울다', icon: '😢', grammar: '동사 · 현재 3인칭 단수', baseForm: 'rodati', formNote: '복수: rodanti' },
  { type: 'teach', word: 'hasati', pronKo: '하사띠', meaning: '웃다', icon: '😄', grammar: '동사 · 현재 3인칭 단수', baseForm: 'hasati', formNote: '복수: hasanti' },
  { type: 'teach', word: 'labhati', pronKo: '라바띠', meaning: '얻다', icon: '🤲', grammar: '동사 · 현재 3인칭 단수', baseForm: 'labhati', formNote: '복수: labhanti' },
  { type: 'teach', word: 'pavisati', pronKo: '빠위사띠', meaning: '들어가다', icon: '🚶', grammar: '동사 · 현재 3인칭 단수', baseForm: 'pavisati', formNote: '복수: pavisanti' },
  { type: 'teach', word: 'dadāti', pronKo: '다다-띠', meaning: '주다', icon: '🤝', grammar: '동사 · 현재 3인칭 단수', baseForm: 'dadāti', formNote: '복수: dadanti\n여격과 함께 사용: narāya dadāti (사람에게 준다)' },
  { type: 'teach', word: 'ādadāti', pronKo: '아-다다-띠', meaning: '얻다, 가지다', icon: '✊', grammar: '동사 · 현재 3인칭 단수', baseForm: 'ādadāti', formNote: '복수: ādadanti' },
  { type: 'teach', word: 'kīḷati', pronKo: '낄-라띠', meaning: '놀다', icon: '🎮', grammar: '동사 · 현재 3인칭 단수', baseForm: 'kīḷati', formNote: '복수: kīḷanti' },
  { type: 'teach', word: 'nahāyati', pronKo: '나하-야띠', meaning: '목욕하다', icon: '🛁', grammar: '동사 · 현재 3인칭 단수', baseForm: 'nahāyati', formNote: '복수: nahāyanti' },
  { type: 'teach', word: 'ākaḍḍhati', pronKo: '아-깟다띠', meaning: '끌다', icon: '🪢', grammar: '동사 · 현재 3인칭 단수', baseForm: 'ākaḍḍhati', formNote: '복수: ākaḍḍhanti' },
  { type: 'teach', word: 'pajahati', pronKo: '빠자하띠', meaning: '버리다', icon: '🗑️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'pajahati', formNote: '복수: pajahanti' },

  // === 교재 예문 3쌍 ===
  { type: 'verse', pali: 'Dhīvaro narāya macchaṃ āharati.\nDhīvarā narānaṃ macche āharanti.', pronKo: '디-와로- 나라-야 맛창 아-하라띠\n디-와라- 나라-낭 맛체- 아-하란띠', translation: '어부는 사람에게 물고기를 가져온다.\n어부들은 사람들에게 물고기들을 가져온다.', highlight: ['narāya', 'narānaṃ'] },
  { type: 'verse', pali: 'Putto mātulassa odanaṃ dadāti.\nPuttā mātulānaṃ odanaṃ dadanti.', pronKo: '뿟또- 마-뚤랏사 오-다낭 다다-띠\n뿟따- 마-뚤라-낭 오-다낭 다단띠', translation: '아들은 삼촌에게 밥을 준다.\n아들들은 삼촌들에게 밥을 준다.', highlight: ['mātulassa', 'mātulānaṃ'] },
  { type: 'verse', pali: 'Vāṇijo kassakassa ajaṃ dadāti.\nVāṇijā kassakānaṃ aje dadanti.', pronKo: '와-니조- 깟사깟사 아장 다다-띠\n와-니자- 깟사까-낭 아제- 다단띠', translation: '상인은 농부에게 염소를 준다.\n상인들은 농부들에게 염소들을 준다.', highlight: ['kassakassa', 'kassakānaṃ'] },

  // === 연습문제 5 (10문제) ===
  { type: 'quiz', question: '1. Upāsako ācariyassa phalaṃ dadāti.', options: ['우바새는 스승에게 과일을 준다', '우바새는 스승으로부터 과일을 받는다', '우바새들은 스승에게 과일을 준다', '우바새는 스승과 함께 과일을 먹는다'], answer: 0, hint: 'ācariyassa=스승에게(여격), dadāti=주다' },
  { type: 'quiz', question: '2. Tāpaso vejjassa pattaṃ āharati.', options: ['고행자는 의사에게서 발우를 받는다', '고행자는 의사에게 발우를 가져온다', '고행자들은 의사에게 발우를 가져온다', '고행자는 의사와 함께 발우를 가져온다'], answer: 1, hint: 'vejjassa=의사에게(여격), āharati=가져오다' },
  { type: 'quiz', question: '3. Luddako sīhāya macchaṃ khādāpeti.', options: ['사냥꾼은 사자에게 물고기를 먹인다', '사냥꾼은 사자로부터 물고기를 얻는다', '사냥꾼들은 사자에게 물고기를 먹인다', '사냥꾼은 사자와 함께 물고기를 먹는다'], answer: 0, hint: 'sīhāya=사자에게(여격), khādāpeti=먹이다' },
  { type: 'quiz', question: '4. Kumārā vānarānaṃ phale dadanti.', options: ['소년들은 원숭이들과 함께 과일들을 먹는다', '소년들은 원숭이들에게 과일들을 준다', '소년은 원숭이들에게 과일들을 준다', '소년들은 원숭이들로부터 과일들을 얻는다'], answer: 1, hint: 'vānarānaṃ=원숭이들에게(복수 여격), phale=과일들을' },
  { type: 'quiz', question: '5. Bhūpālo amaccassa lābhāya sakaṭaṃ dadāti.', options: ['왕은 신하로부터 이득을 위해 짐수레를 받는다', '왕은 신하의 이득을 위해 짐수레를 준다', '왕들은 신하에게 짐수레를 준다', '왕은 신하에게서 짐수레를 받는다'], answer: 1, hint: 'amaccassa lābhāya=신하의 이득을 위해, sakaṭaṃ=짐수레를\n※ amaccassa를 여격(신하에게)으로 보아 "신하에게 이득을 위해 준다"로 읽는 것도 문법적으로 가능하나, 교재는 소유격 해석을 따름' },
  { type: 'quiz', question: '6. Dhīvarā ajānaṃ bhattaṃ āharanti.', options: ['어부들은 염소들에게 밥을 가져온다', '어부는 염소에게 밥을 가져온다', '어부들은 염소들로부터 밥을 가져온다', '어부들은 염소들에게 물고기를 가져온다'], answer: 0, hint: 'ajānaṃ=염소들에게(복수 여격), bhattaṃ=밥을' },
  { type: 'quiz', question: '7. Putto ācariyāya mañcaṃ āharati.', options: ['아들은 스승을 위해 침대를 가져온다', '아들은 스승으로부터 침대를 가져온다', '아들들은 스승을 위해 침대를 가져온다', '아들은 스승과 함께 침대를 만든다'], answer: 0, hint: 'ācariyāya=스승을 위해(여격), mañcaṃ=침대를' },
  { type: 'quiz', question: '8. Kassakā vejjānaṃ kuddāle dadanti.', options: ['농부들은 의사들에게 괭이들을 준다', '농부는 의사에게 괭이를 준다', '농부들은 의사들로부터 괭이들을 받는다', '농부들은 의사들과 함께 괭이들을 쓴다'], answer: 0, hint: 'vejjānaṃ=의사들에게(복수 여격), kuddāle=괭이들을' },
  { type: 'quiz', question: '9. Vāṇijo tāpasānaṃ sāṭake dadāti.', options: ['상인은 고행자들에게서 옷들을 받는다', '상인들은 고행자들에게 옷들을 준다', '상인은 고행자들에게 옷들을 준다', '상인은 고행자들과 함께 옷들을 씻는다'], answer: 2, hint: 'tāpasānaṃ=고행자들에게(복수 여격), sāṭake=옷들을' },
  { type: 'quiz', question: '10. Dārakā makkaṭānaṃ phale āharanti.', options: ['아이들은 원숭이들에게 과일들을 가져온다', '아이들은 원숭이들로부터 과일들을 받는다', '아이는 원숭이들에게 과일들을 가져온다', '아이들은 원숭이들과 함께 과일들을 먹는다'], answer: 0, hint: 'makkaṭānaṃ=원숭이들에게(복수 여격), phale=과일들을' },

  // === 마무리 ===
  { type: 'speak', pali: 'Namo tassa bhagavato arahato sammāsambuddhassa', pronKo: '나모- 땃사 바가와또- 아라하또- 삼마-삼붓닷사', translation: '그분 세존, 아라한, 완전하게 스스로 깨달으신 분께 경배드립니다.' },
]
