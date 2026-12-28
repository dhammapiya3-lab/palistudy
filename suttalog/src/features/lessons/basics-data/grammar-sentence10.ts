// 기초 다지기 '문장 구조' 추가 과 10 — 짝 이음말·이유와 목적·ya-/ta- 짝 구문 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인함
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE10: Record<string, GrammarLessonData> = {
  'conj-pair': {
    title: '짝을 이루는 이음말 (ca … ca, vā … vā, neva … no)',
    source: 'Dīgha Nikāya 16 (DN 16)',
    verse: 'Sīlaṃ samādhi paññā ca, vimutti ca anuttarā',
    verseKo: '계와 삼매와 지혜, 그리고 위없는 해탈',
    explanation: [
      { title: 'ca: ~와, 그리고', content: 'ca는 혼자 앞에 서지 못하고 이어 주는 낱말 바로 뒤에 붙어요.\n\nSīlaṃ samādhi paññā ca\n= 계, 삼매, 지혜 ca → ‘계와 삼매와 지혜’\n\n여럿을 늘어놓을 때는 마지막 낱말 뒤에만 ca를 붙여도 됩니다.\nvimutti ca = 그리고 해탈' },
      { title: 'ceva … ca: ~도 ~도', content: 'ca … ca처럼 짝으로 쓰면 둘을 함께 묶어요. 앞의 ca는 흔히 eva와 합쳐 ceva가 됩니다.\n\ncakkhuñceva rūpā ca (DN 28)\n= cakkhuṃ ca eva + rūpā ca\n→ 눈과 형색\n\n(ṃ + c → ñc: 연성으로 cakkhuṃ이 cakkhuñ-가 됐어요)' },
      { title: 'vā … vā: ~이거나 ~이거나', content: 'vā도 낱말 뒤에 붙어요. 짝으로 쓰면 ‘~든 ~든’.\n\nbhāsati vā karoti vā (Dhp 1)\n→ 말하거나 행하거나\n\najjhattaṃ vā bahiddhā vā (SN 22.59)\n→ 안의 것이든 밖의 것이든' },
      { title: 'neva … no: ~도 아니고 ~도 아니다', content: 'neva = na + eva, no = na의 힘준 꼴. 둘 다 부정하는 짝이에요.\n\nneva attahitāya paṭipanno hoti, no parahitāya (AN 5.19)\n→ 자기 이익을 위해서도 실천하지 않고, 남의 이익을 위해서도 실천하지 않는다' },
    ],
    table: {
      headers: ['짝', '예', '뜻'],
      rows: [
        ['… ca', 'sīlaṃ samādhi paññā ca', '계와 삼매와 지혜'],
        ['ceva … ca', 'cakkhuñceva rūpā ca', '눈과 형색'],
        ['vā … vā', 'bhāsati vā karoti vā', '말하거나 행하거나'],
        ['neva … no', 'neva attahitāya … no parahitāya', '자기 이익도 남의 이익도 아닌'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'ca는 문장에서 어디에 놓일까요?', options: ['이어 주는 낱말 바로 앞', '이어 주는 낱말 바로 뒤', '언제나 문장 맨 끝'], answer: 1,
        explain: 'ca·vā는 앞 낱말 뒤에 붙는 말이에요. paññā ca = 그리고 지혜.' },
      { q: 'ajjhattaṃ vā bahiddhā vā 의 뜻은?', options: ['안과 밖 모두 아닌', '안의 것이든 밖의 것이든', '안에서 밖으로'], answer: 1,
        explain: 'vā … vā는 ‘~이거나 ~이거나, ~든 ~든’이에요.' },
      { q: 'neva … no 짝의 뜻은?', options: ['~도 ~도 (둘 다)', '~이거나 ~이거나', '~도 아니고 ~도 아니다'], answer: 2,
        explain: 'neva(= na eva)와 no는 모두 부정이에요. 둘을 함께 부정합니다.' },
    ],
  },
  'reason-purpose': {
    title: '이유와 목적 (yasmā … tasmā, kissa hetu, atthāya)',
    source: 'Saṃyutta Nikāya 22.59 (SN 22.59)',
    verse: 'Yasmā ca kho, bhikkhave, rūpaṃ anattā, tasmā rūpaṃ ābādhāya saṃvattati',
    verseKo: '비구들이여, 물질은 자아가 아니기 때문에 괴롭힘으로 이어진다',
    explanation: [
      { title: 'yasmā … tasmā: ~이기 때문에, 그러므로', content: 'yasmā는 관계대명사 ya-의 탈격, tasmā는 ta-의 탈격이에요.\n탈격은 ‘~에서, ~때문에’를 나타내지요.\n\nYasmā … rūpaṃ anattā = 물질은 자아가 아니기 때문에\ntasmā rūpaṃ ābādhāya saṃvattati = 그러므로 물질은 괴롭힘으로 이어진다\n\nca kho는 ‘그런데, 실로’ 하고 앞 문장과 이어 주는 말이에요.' },
      { title: 'tasmā 혼자서: 그러므로', content: 'tasmā만 따로 나와 앞에서 한 말을 이유로 받기도 해요.\n\nTasmātiha, bhikkhave (SN 22.59)\n= tasmā + iha → 그러므로 여기서, 비구들이여\n\n경전에서 결론을 말할 때 아주 자주 나옵니다.' },
      { title: '이유를 묻기: Taṃ kissa hetu?', content: 'Taṃ kissa hetu? (MN 1)\n= taṃ(그것은) + kissa(무엇의, ki-의 소유격) + hetu(원인)\n→ 그것은 무엇 때문인가?\n\n부처님이 이렇게 스스로 묻고 바로 이유를 대답하시는 경우가 많아요.' },
      { title: '목적: 여격 -āya (~을 위하여)', content: 'caratha, bhikkhave, cārikaṃ bahujanahitāya bahujanasukhāya (DN 14)\n→ 비구들이여, 많은 사람의 이익을 위하여, 많은 사람의 행복을 위하여 유행을 떠나라\n\nhitāya, sukhāya, atthāya의 -āya는 여격이에요. ‘~을 위하여’라는 목적을 나타냅니다.\nābādhāya saṃvattati도 같아요: 괴롭힘으로(괴롭힘을 향해) 이어진다.' },
    ],
    table: {
      headers: ['표현', '나누어 보기', '뜻'],
      rows: [
        ['yasmā … tasmā', 'ya-의 탈격 … ta-의 탈격', '~이기 때문에 … 그러므로'],
        ['tasmātiha', 'tasmā + iha', '그러므로 여기서'],
        ['kissa hetu', 'kissa(무엇의) + hetu(원인)', '무엇 때문에'],
        ['bahujanahitāya', 'bahujana + hita의 여격', '많은 사람의 이익을 위하여'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'yasmā와 tasmā는 무슨 격일까요?', options: ['처소격', '탈격', '여격'], answer: 1,
        explain: '둘 다 탈격(-smā)이에요. 탈격은 ‘~때문에’라는 이유를 나타낼 수 있어요.' },
      { q: 'Taṃ kissa hetu? 의 뜻은?', options: ['그것은 어디에 있는가?', '그것은 무엇 때문인가?', '그것은 누구의 것인가?'], answer: 1,
        explain: 'kissa = 무엇의, hetu = 원인 → 무엇 때문인가.' },
      { q: 'bahujanahitāya 의 -āya가 나타내는 것은?', options: ['목적 (~을 위하여)', '장소 (~에서)', '함께 (~와 함께)'], answer: 0,
        explain: '-āya는 여격. ‘많은 사람의 이익을 위하여’라는 목적이에요.' },
    ],
  },
  'correlative': {
    title: 'ya- … ta- 짝 구문 (yathā … tathā, yadā … atha)',
    source: 'Dīgha Nikāya 29 (DN 29)',
    verse: 'Yathāvādī, cunda, tathāgato tathākārī, yathākārī tathāvādī',
    verseKo: '쭌다여, 여래는 말하는 대로 행하고, 행하는 대로 말한다',
    explanation: [
      { title: '앞에서 묻고 뒤에서 받는 짝', content: 'ya-로 시작하는 말(관계)이 앞에서 기준을 세우면, ta-로 시작하는 말(지시)이 뒤에서 그것을 받아요.\n\n관계대명사 과의 yo … so(~하는 자, 그는)와 같은 짜임이에요.\n한국어로는 ‘~하는 대로 그렇게’, ‘~할 때 그때’처럼 옮깁니다.' },
      { title: 'yathā … tathā: ~하는 대로 그렇게', content: 'Yathāvādī … tathākārī\n= yathā(~하는 대로) + vādī(말하는 이)\n  tathā(그렇게) + kārī(행하는 이)\n→ 말하는 대로 행하는 이\n\n여기서는 yathā·tathā가 낱말 앞에 붙어 복합어가 됐어요.\nvādī·kārī는 -in 어간(vādin, kārin)의 주격 단수입니다.' },
      { title: 'yaṃ … taṃ, yadā … atha', content: 'Yadaniccaṃ taṃ dukkhaṃ (SN 35.1)\n= yaṃ aniccaṃ, taṃ dukkhaṃ → 무상한 것, 그것은 괴로움이다\n\nyadā paññāya passati, atha nibbindati dukkhe (Dhp 277)\n→ 지혜로 볼 때, 그때 괴로움에 대해 염오한다\n(yadā의 짝으로 tadā 대신 atha가 자주 와요)' },
      { title: 'yāvakīvañca: ~하는 한', content: 'Yāvakīvañca, ānanda, vajjī abhiṇhaṃ sannipātā sannipātabahulā bhavissanti, vuddhiyeva … pāṭikaṅkhā, no parihāni (DN 16)\n→ 아난다여, 왓지 사람들이 자주 모이고 모임을 많이 갖는 한, 번영만이 기대되고 쇠퇴는 없을 것이다\n\n받는 말(tāva) 없이 뒤 문장이 바로 받는 경우도 있어요.' },
    ],
    table: {
      headers: ['짝', '예', '뜻'],
      rows: [
        ['yathā … tathā', 'yathāvādī tathākārī', '말하는 대로 행하는'],
        ['yaṃ … taṃ', 'yadaniccaṃ taṃ dukkhaṃ', '무상한 것, 그것은 괴로움'],
        ['yadā … atha', 'yadā paññāya passati, atha nibbindati', '지혜로 볼 때, 그때 염오한다'],
        ['yāvakīvañca …', 'yāvakīvañca … bhavissanti', '~하는 한'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'ya- … ta- 짝에서 ta-로 시작하는 말이 하는 일은?', options: ['앞의 ya- 말을 뒤에서 받는다', '문장을 부정한다', '질문을 만든다'], answer: 0,
        explain: 'ya-가 기준을 세우고 ta-가 그것을 받아요. yathā … tathā, yaṃ … taṃ.' },
      { q: 'yathāvādī tathākārī 의 뜻은?', options: ['말하지 않고 행하는', '말하는 대로 행하는', '행한 뒤에 말하는'], answer: 1,
        explain: 'yathā(~하는 대로) vādī(말하는 이), tathā(그렇게) kārī(행하는 이).' },
      { q: 'Yadaniccaṃ taṃ dukkhaṃ 을 나누면?', options: ['yadā + aniccaṃ', 'yaṃ + aniccaṃ', 'yadi + aniccaṃ'], answer: 1,
        explain: 'yaṃ + aniccaṃ → 모음 앞에서 yaṃ의 본디 꼴 yad가 나와 yadaniccaṃ (tadanattā의 tad, etadavoca의 etad와 같아요). ‘무상한 것, 그것은 괴로움’.' },
    ],
  },
}
