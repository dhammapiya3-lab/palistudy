// 15과: 원망형 (Optative / Conditional) — -eyya
// 조건문 + 불변화사: sace, yadi, ca, pi, na, viya
import type { StepWithoutId } from './types'

const V_OPT = 'Sace bhikkhu sīlaṃ rakkheyya, sukhī assa.'
const V_OPT_K = '만약 비구가 계를 지킨다면, 행복할 것이다.'

export const LESSON_14: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '15과: 원망형', subtitle: 'Sattamī (Optative)', description: '원망형: ~할 수 있다, ~해야 한다, ~한다면\n현재 어간 + eyya\n\n• paceyya = 요리할 수 있다/해야 한다\n• sace paceyya = 만약 요리한다면\n\n불변화사: sace(만약), ca(그리고), pi(또한)', icon: '🌙' },

  // === 대표 예문 (교재 작문) ===
  { type: 'verse', pali: V_OPT, pronKo: '사쩨- 빅쿠 실-랑 락케이야, 수키- 앗사', translation: V_OPT_K, highlight: ['Sace', 'rakkheyya', 'assa'], note: '※ 교재 작문 예문 (경전 구절 아님)\nsace = 만약 (조건 불변화사)\nrakkheyya = rakkhati(지키다)의 원망형\nassa = atthi(있다)의 원망형\n"만약 ~한다면, ~일 것이다"' },

  // === 원망형 문법 ===
  { type: 'teach-grammar', icon: '🌠', title: '원망형 활용 — -eyya', example: '3인칭: paceyya / paceyyuṃ\n2인칭: paceyyāsi / paceyyātha\n1인칭: paceyyāmi / paceyyāma', exampleKo: '단수 / 복수', explanation: '원망형 공식: 현재 어간 + eyya + 인칭어미\n\n인칭 | 단수 | 복수\n3인칭 | -eyya | -eyyuṃ\n2인칭 | -eyyāsi | -eyyātha\n1인칭 | -eyyāmi | -eyyāma\n\n의미:\n① 소원/희망: ~하기를 바란다\n② 가능: ~할 수 있다\n③ 당위: ~해야 한다\n④ 조건: sace/yadi와 함께 "만약 ~한다면"', detail: '원망형(-eyya)의 여러 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다.\n\n■ 문법서가 정한 쓰임\n• 『깟짜야나 문법』 416 "Anumatiparikappatthesu sattamī": 허락(anumati)과 가정(parikappa)의 뜻에 원망형을 쓴다. 예문: tvaṃ gaccheyyāsi 너는 가도 좋다 · kimahaṃ kareyyāmi 내가 무엇을 해야 할까 (M 218쪽)\n• 『빠다루빠싯디』 454는 이 규칙을 풀며 명령·초대 같은 뜻(vidhinimantanādi)도 포함된다고 덧붙입니다. 가정은 "만약 ~라면"(yadi nāma bhaveyyā) 하고 헤아리는 것, 원인이 있으면 결과도 있으리라 헤아리는 것이라고 풉니다. 바람(patthana)의 예로 ahaṃ sukhī bhave(나는 행복하기를) · buddho bhaveyyaṃ(나는 붓다가 되기를)을 듭니다 (M 270~272쪽).\n• 『목갈라나 문법』 6.8 "Hetuphalesveyya…": 원인과 결과를 말하는 문장에 쓴다 (M 213쪽).\n• 『목갈라나 문법』 6.9 "Pañhapatthanāvidhīsu": 물음(pañha)·바람(patthanā)·지시(vidhi)에 쓴다. 허락(anuññā)과 때가 됨(pattakāla)도 지시에 든다고 밝힙니다 (M 213쪽).\n• 『삿다니띠』는 원망형을 \'가정의 때(parikappakālika)\'라고 부르면서, 이 이름은 대표하는 뜻일 뿐 허락 등의 뜻으로도 쓰인다고 밝힙니다 (M 67쪽).\n\n① 소원·바람 (patthanā) — ~하기를 바란다\n• Labheyyāhaṃ, bhante, bhagavato santike pabbajjaṃ, labheyyaṃ upasampadaṃ (DN 8 등)\n  존자시여, 저는 세존 곁에서 출가를 얻기를, 구족계를 얻기를 바랍니다.\n  『목갈라나 문법』 6.9가 이 문장을 \'바람\'의 예로 듭니다.\n\n② 가능·허락 (anumati·anuññā) — ~해도 좋다, ~할 수 있다\n• 깟짜야나 416 예문: tvaṃ gaccheyyāsi 너는 가도 좋다\n• 목갈라나 6.9 예문: evaṃ kareyyāsi 이렇게 해도 좋다\n※ 문법서는 \'가능\'을 따로 이름 붙이지 않습니다. 우리말로 \'~할 수 있다\'로 옮기는 자리는 대개 허락이나, 그럴 수 있으리라 헤아리는 가정에 해당합니다.\n\n③ 당위·지시 (vidhi) — ~해야 한다, ~하라\n• Abhittharetha kalyāṇe, pāpā cittaṃ nivāraye (Dhp 116)\n  선한 일에 서둘러야 하고, 악으로부터 마음을 막아야 한다.\n• Na ca khuddamācare kiñci, yena viññū pare upavadeyyuṃ (Khp 9 자애경)\n  지혜로운 이들이 나무랄 만한 작은 허물도 행하지 말아야 한다.\n  쿳다까빠타 주석서는 아주 작은 것조차 행하지 말라는 뜻(appamattakampi aṇumattakampi na samācare)으로 풉니다 (207쪽).\n• ācare·nivāraye처럼 -e로 끝나는 꼴도 원망형입니다. 『빠다루빠싯디』 454는 pace와 paceyya를 같은 원망형으로 듭니다.\n\n④ 조건·가정 (hetu·phala, parikappa) — 만약 ~한다면, ~할 것이다\n• 목갈라나 6.8 예문: sace saṅkhārā niccā bhaveyyuṃ, na nirujjheyyuṃ 만약 형성들이 항상하다면 소멸하지 않을 것이다\n• Rūpañca hidaṃ, bhikkhave, attā abhavissa, nayidaṃ rūpaṃ ābādhāya saṃvatteyya (SN 22.59 무아상경)\n  비구들이여, 이 물질이 자아였더라면 이 물질은 괴롭힘으로 이어지지 않을 것이다. — 결과 쪽에 원망형\n• 목갈라나 6.8은 이 자리에 미래형을 써도 된다고 밝힙니다: dakkhiṇena ce gamissati, na sakaṭaṃ pariyābhavissati 남쪽으로 간다면 수레가 부서지지 않을 것이다.\n\n⑤ 물음 (pañha) — ~할까?\n• 깟짜야나 416 예문: kimahaṃ kareyyāmi 내가 무엇을 해야 할까\n• 목갈라나 6.9 예문: kimāyasmā vinayaṃ pariyāpuṇeyya, udāhu dhammaṃ 존자는 율을 배울까, 아니면 법을 배울까\n\n⑥ 정중한 제안·때가 됨 (pattakāla)\n• Suṇātu me, bhante, saṅgho. Yadi saṅghassa pattakallaṃ, saṅgho uposathaṃ kareyya, pātimokkhaṃ uddiseyya (율장 『마하왁가』 단락 134)\n  존자들이시여, 승가는 제 말을 들으십시오. 승가에 때가 되었다면, 승가는 포살을 하고 빠띠목카를 읊어야 합니다.\n  『목갈라나 문법』 6.9가 \'yadi saṅghassa pattakallaṃ saṅgho uposathaṃ kareyya\'를 \'때가 됨\'의 예로 듭니다.\n\n※ 같은 -eyya 꼴이 이렇게 여러 뜻이 되므로, 경전에서는 sace·yadi(조건), kiṃ·kathaṃ(물음), 부르는 말(bhante)과 앞뒤 문맥을 보고 뜻을 고릅니다.' },

  // === 불변화사 학습 ===
  { type: 'teach-grammar', icon: '🔗', title: '불변화사 — 조건·접속·부정', example: 'sace / yadi = 만약 (~한다면)\nca = 그리고, 또한\npi = 또한, ~조차\nna = 아니다 (부정)\nviya = ~처럼, ~같이', exampleKo: '조건: sace, yadi\n접속: ca, pi\n부정: na\n비유: viya', explanation: '주요 불변화사(nipāta) 용법:\n\n• sace/yadi + 원망형: 조건문\n  sace gaccheyya = 만약 간다면\n• ca: 연결하는 각 단어 뒤에 붙는 후접 불변화사(nipāta)\n  naro ca nārī ca = 남자와 여자\n• pi: 강조 (~도, ~조차)\n  so pi gaccheyya = 그도 갈 것이다\n• na: 동사 앞에 위치\n  na gaccheyya = 가지 않을 것이다\n• viya: 비유 (~처럼)\n  sīho viya = 사자처럼' },

  // === 단어 학습 ===
  { type: 'teach', word: 'sace / yadi', pronKo: '사쩨- / 야디', meaning: '만약 (~한다면)', icon: '❓', grammar: '조건 불변화사', baseForm: 'sace, yadi', formNote: 'sace + 원망형: 조건문\n두 단어 의미 동일' },
  { type: 'teach', word: 'ca', pronKo: '짜', meaning: '그리고, 또한', icon: '🔗', grammar: '접속 불변화사 (후접어)', baseForm: 'ca', formNote: '연결하는 각 단어 뒤에 붙음\nnaro ca nārī ca = 남자와 여자' },
  { type: 'teach', word: 'pi', pronKo: '삐', meaning: '또한, ~조차', icon: '➕', grammar: '강조 불변화사', baseForm: 'pi', formNote: '= api의 축약형\nso pi = 그도' },
  { type: 'teach', word: 'na', pronKo: '나', meaning: '아니다, ~않다', icon: '🚫', grammar: '부정 불변화사', baseForm: 'na', formNote: '동사 앞에 위치\nna gacchati = 가지 않는다' },
  { type: 'teach', word: 'viya', pronKo: '위야', meaning: '~처럼, ~같이', icon: '🪞', grammar: '비유 불변화사', baseForm: 'viya', formNote: '= iva의 변형\nsīho viya = 사자처럼' },
  { type: 'teach', word: 'paceyya', pronKo: '빠쩨이야', meaning: '요리할 수 있다/해야 한다', icon: '🍳', grammar: '원망형 3인칭 단수', baseForm: 'pacati', formNote: '현재: pacati\n원망형: paceyya\n복수: paceyyuṃ' },
  { type: 'teach', word: 'gaccheyya', pronKo: '갓체이야', meaning: '갈 수 있다/간다면', icon: '🚶', grammar: '원망형 3인칭 단수', baseForm: 'gacchati', formNote: '현재: gacchati\n원망형: gaccheyya\n복수: gaccheyyuṃ' },
  { type: 'teach', word: 'dadeyya', pronKo: '다데이야', meaning: '줄 수 있다/준다면', icon: '🎁', grammar: '원망형 3인칭 단수', baseForm: 'dadāti', formNote: '현재: dadāti/deti\n원망형: dadeyya\n복수: dadeyyuṃ' },
  { type: 'teach', word: 'labhetha', pronKo: '라베-타', meaning: '얻을 수 있다', icon: '🏆', grammar: '원망형 3인칭 단수 (반조태/attanopada -etha)', baseForm: 'labhati', formNote: '현재: labhati\n원망형: labheyya/labhetha\n두 형태 모두 사용\nlabheyya(능동태형)와 같은 뜻 — 2인칭 복수 labheyyātha와 구별' },

  // === 예문 3쌍 ===
  { type: 'verse', pali: 'Sace samaṇo dhammaṃ deseyya, manussā suṇeyyuṃ.\nYadi samaṇā dhammaṃ deseyyuṃ, manussā suṇeyyuṃ.', pronKo: '사쩨- 사마노- 담망 데-세이야, 마눗사- 수네이융\n야디 사마나- 담망 데-세이융, 마눗사- 수네이융', translation: '만약 사문이 법을 설한다면, 사람들이 들을 것이다.\n만약 사문들이 법을 설한다면, 사람들이 들을 것이다.', highlight: ['deseyya', 'deseyyuṃ', 'suṇeyyuṃ'], note: 'sace/yadi + 원망형 = 조건문\n-eyya(단수) / -eyyuṃ(복수)' },
  { type: 'verse', pali: 'Upāsako dānaṃ dadeyya.\nUpāsakā dānāni dadeyyuṃ.', pronKo: '우빠-사꼬- 다-낭 다데이야\n우빠-사까- 다-나-니 다데이융', translation: '우바새는 보시를 줄 수 있다.\n우바새들은 보시들을 줄 수 있다.', highlight: ['dadeyya', 'dadeyyuṃ'] },
  { type: 'verse', pali: 'Sace tvaṃ sīlaṃ rakkheyyāsi, sukhaṃ labheyyāsi.\nSace tumhe sīlaṃ rakkheyyātha, sukhaṃ labheyyātha.', pronKo: '사쩨- 뜨왕 실-랑 락케이야-시, 수캉 라베이야-시\n사쩨- 뚬헤- 실-랑 락케이야-타, 수캉 라베이야-타', translation: '만약 네가 계를 지킨다면, 행복을 얻을 것이다.\n만약 너희가 계를 지킨다면, 행복을 얻을 것이다.', highlight: ['rakkheyyāsi', 'rakkheyyātha', 'labheyyāsi', 'labheyyātha'], note: '2인칭: -eyyāsi(단수) / -eyyātha(복수)' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Sace puriso dhammaṃ suṇeyya, paññaṃ labheyya.', options: ['만약 사람이 법을 듣는다면, 지혜를 얻을 것이다', '사람은 법을 듣고 지혜를 얻는다', '만약 사람들이 법을 듣는다면, 지혜를 얻을 것이다', '사람이 법을 들어야 한다'], answer: 0, hint: 'sace + 원망형 = 조건문, suṇeyya=듣는다면, labheyya=얻을 것이다' },
  { type: 'quiz', question: '2. Bhikkhu sīlaṃ rakkheyya. (당위로 해석)', options: ['비구는 계를 지켜야 한다', '비구는 계를 지켰다', '비구들은 계를 지켜야 한다', '나는 계를 지켜야 한다'], answer: 0, hint: 'rakkheyya = 원망형 — 당위: ~해야 한다' },
  { type: 'quiz', question: '3. Yadi kassako khettaṃ kaseyya, sassaṃ labheyya.', options: ['만약 농부가 밭을 갈면, 곡식을 얻을 것이다', '농부가 밭을 간다', '만약 농부들이 밭을 갈면, 곡식을 얻을 것이다', '농부는 밭을 갈아야 한다'], answer: 0, hint: 'yadi=만약, kaseyya=간다면(원망형), labheyya=얻을 것이다' },
  { type: 'quiz', question: '4. Ahaṃ vihāraṃ gaccheyyāmi. (가능으로 해석)', options: ['나는 정사에 갈 수 있다', '나는 정사에 갔다', '너는 정사에 갈 수 있다', '우리는 정사에 갈 수 있다'], answer: 0, hint: 'gaccheyyāmi = 1인칭 단수 원망형 (가능: ~할 수 있다)' },
  { type: 'quiz', question: '5. Manussā sīho viya vīriyaṃ kareyyuṃ.', options: ['사람들은 사자처럼 노력을 해야 한다', '사람들은 사자처럼 걷는다', '사람은 사자처럼 노력을 해야 한다', '사람들은 사자처럼 노력한다'], answer: 0, hint: 'viya=~처럼, kareyyuṃ=해야 한다(원망형 복수)' },
  { type: 'quiz', question: '6. Upāsakā ca upāsikā ca dānaṃ dadeyyuṃ. (당위로 해석)', options: ['우바새들과 우바이들은 보시를 줘야 한다', '우바새와 우바이는 보시를 준다', '우바새들과 우바이들은 보시를 주었다', '우바새들은 보시를 줘야 한다'], answer: 0, hint: 'ca...ca = ~와 ~, dadeyyuṃ = 줘야 한다(원망형 복수)' },
  { type: 'quiz', question: '7. Na so pāpaṃ kareyya.', options: ['그는 악을 행하지 말아야 한다', '그는 악을 행한다', '그는 악을 행하지 않는다', '그들은 악을 행하지 말아야 한다'], answer: 0, hint: 'na=아니다, kareyya=행해야 한다(원망형) → 부정원망형' },
  { type: 'quiz', question: '8. Tvaṃ pi dhammaṃ suṇeyyāsi. (당위로 해석)', options: ['너도 법을 들어야 한다', '너는 법을 듣는다', '나도 법을 들어야 한다', '너희도 법을 들어야 한다'], answer: 0, hint: 'pi=~도, suṇeyyāsi=들어야 한다(2인칭 단수 원망형)' },
  { type: 'quiz', question: '9. Sace mayaṃ kusalaṃ kareyyāma, sukhī bhaveyyāma.', options: ['만약 우리가 선을 행한다면, 행복해질 것이다', '우리가 선을 행한다', '만약 내가 선을 행한다면, 행복해질 것이다', '우리는 선을 행해야 한다'], answer: 0, hint: 'kareyyāma, bhaveyyāma = 1인칭 복수 원망형' },
  { type: 'quiz', question: '10. Sace devo vasseyya, kassako khettaṃ kaseyya.', options: ['만약 비가 내린다면, 농부는 밭을 갈 것이다', '비가 내리고 농부는 밭을 간다', '만약 비가 내린다면, 농부들은 밭을 갈 것이다', '비가 내려서 농부는 밭을 갈았다'], answer: 0, hint: 'devo vasseyya = 비가 내린다면 (deva=비/신, vassati=비가 오다)' },

  // === 마무리 ===
  { type: 'speak', pali: 'Sace sīlaṃ rakkheyya sukhī assa', pronKo: '사쩨- 실-랑 락케이야 수키- 앗사', translation: '만약 (비구가) 계를 지킨다면 행복할 것이다.' },
]
