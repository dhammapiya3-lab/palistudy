// 19과: 과거분사 -(i)ta/-na
import type { StepWithoutId } from './types'

export const LESSON_18: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '19과: 과거분사', subtitle: 'Atītakāla kita (Past Participle)', description: '과거분사 -(i)ta / -na 형태\n타동사 → 수동 의미 (된, 받은)\n자동사 → 능동 의미 (간, 앉은)\n불규칙 과거분사 학습', icon: '⏪' },

  // === 규칙적 과거분사 -(i)ta ===
  { type: 'teach-grammar', icon: '✅', title: '과거분사 -(i)ta 형태', example: 'pac(요리하다) → pacita (요리된)\nbhās(말하다) → bhāsita (말해진)\nrakkh(지키다) → rakkhita (지켜진)\nlikh(쓰다) → likhita (쓰인)', exampleKo: '어근 + ita = 과거분사', explanation: '과거분사는 동작의 완료를 나타냅니다.\n\n타동사 과거분사 → 수동 의미:\n• pacita = 요리된 (pac + ita)\n• bhāsita = 말해진 (bhās + ita)\n\n자동사 과거분사 → 능동 의미:\n• gata = 간 (gam + ta)\n• ṭhita = 선 (ṭhā + ta, ā→i)' },

  { type: 'teach-grammar', icon: '🔄', title: '과거분사의 뜻 — 수동인가 능동인가', example: 'Buddhena bhāsito dhammo\nGato puriso', exampleKo: '붓다에 의해 말해진 법 (수동)\n간 사람 (능동)', explanation: '과거분사의 뜻은 동사가 목적어를 갖는지에 따라 갈립니다.\n\n① 타동사(목적어를 갖는 동사) → 수동 "~된, ~해진"\n• bhāsita 말해진 · desita 설해진 · kata 행해진\n• dinna 주어진 · diṭṭha 보여진 · pahīna 버려진\n• 행위자는 도구격: Buddhena bhāsito (붓다에 의해 말해진)\n\n② 자동사(가다·오다·서다·앉다·생기다·죽다 등) → 능동 "~한"\n• gata 간 · āgata 온 · ṭhita 선 · nisinna 앉은\n• jāta 생긴 · mata 죽은 · uppanna 일어난\n\n③ 대부분의 과거분사는 ①입니다. ②는 몇몇 동작·상태 동사뿐입니다.\n\n※ 어떤 동사가 능동이 되는지는 다음 카드에서 문법서 근거와 함께 봅니다.\n\n※ 우리말로 "얻은 재물"이라고 해도 뜻은 수동(얻어진 재물)입니다.' },
  { type: 'teach-grammar', fixedId: 'lesson-18-teach-grammar-active-pp', icon: '📜', title: '능동으로 쓰이는 과거분사 — 문법서의 근거', example: 'Ṭhito bhikkhu · Gato puriso\nUppannaṃ dukkhaṃ · Tiṇṇo samuddaṃ', exampleKo: '선 비구 · 간 사람\n일어난 괴로움 · 바다를 건넌 (이)', explanation: '빠알리 문법서 『목갈라나 문법』(Moggallānabyākaraṇa)은 과거분사가 행위자(kattari)의 뜻, 곧 능동으로 쓰이는 경우를 규칙으로 정해 두었습니다.\n\n① 자세·머묾·생겨남 동사 (5.58)\nṭhā 서다 · ās 곁에 앉다 · vas 머물다 · silis 달라붙다 · sī 눕다 · ruh 오르다 · jar 늙다 · jan 태어나다\n• ṭhita 선 · jāta 태어난 · āruḷha 오른\n• 문법서 예문: āruḷho rukkhaṃ 나무에 오른 (목적어가 있어도 능동)\n\n② 움직임 동사 (5.59)\n가다·오다·건너다·이르다처럼 움직임을 뜻하는 동사는 목적어를 받아도 능동입니다.\n• gata 간 · āgata 온 · atīta 지나간 · tiṇṇa 건넌 · patta 이른\n• 문법서 예문: iha te yātā 여기로 그들이 갔다\n\n③ 목적어 없는 동사(자동사) (5.59)\n앉다·잠들다·생기다·죽다·꺼지다, 마음이 맑아지다·화나다 같은 동사입니다.\n• nisinna 앉은 · sutta 잠든 · uppanna 일어난 · mata 죽은\n• khīṇa 다한 · āditta 불타는 · parinibbuta 완전히 꺼진 · pabbajita 출가한\n• pasanna 맑은 · paduṭṭha 타락한 · vimutta 해탈한\n\n④ 관례로 능동으로 읽는 말\n• buddha 깨달은 (분): 주석 문헌이 "진리를 깨닫는 이"라는 행위자의 뜻으로 풀이합니다 (청정도론 대복주).\n• sata 마음챙긴 · suppayutta 잘 몰두한: 문법서 규칙에는 들지 않지만 관례로 능동으로 읽습니다.\n\n※ 이 밖의 타동사 과거분사는 수동으로 읽습니다: bhāsita 말해진 · diṭṭha 보여진 · kata 행해진.\n※ 경전으로 배우기의 낱말 카드에도 능동인 과거분사에는 이 근거를 적어 두었습니다.\n※ 이 동사들도 문맥에 따라 수동으로 쓰일 수 있습니다. 다음 카드에서 봅니다.' },
  { type: 'teach-grammar', fixedId: 'lesson-18-teach-grammar-both-pp', icon: '⚖️', title: '능동도 수동도 되는 과거분사 — 문맥으로 가리기', example: 'Arahattaṃ patto · Patto me āsavakkhayo\nAnissito viharati · Phalena nissito', exampleKo: '아라한과에 이른 (이) (능동) · 나에 의해 얻어진 번뇌의 소멸 (수동)\n의지하지 않고 머문다 (능동) · 결과에 의해 의지되는 (것) (수동)', explanation: "앞 카드의 규칙(목갈라나 문법 5.57~5.59)에는 모두 \"yathāpattañca\"(본래대로도)라는 말이 붙어 있습니다. 행위자의 뜻(능동)으로도 쓰이지만, 본래의 수동 뜻으로도 쓰인다는 말입니다. 그래서 이런 과거분사는 문맥을 보고 능동인지 수동인지 가려야 합니다.\n\n① 문법서 예문 (능동 / 수동)\n• upaṭṭhito guruṃ bhavaṃ 그대는 스승을 시봉했다 / upaṭṭhito guru bhotā 스승이 그대에 의해 시봉받았다 (5.58)\n• āruḷho rukkhaṃ bhavaṃ 그대는 나무에 올랐다 / āruḷho rukkho bhotā 나무가 그대에 의해 올라졌다 (5.58)\n• iha te yātā 그들이 여기로 갔다 / ayaṃ tehi yāto patho 이 길은 그들에 의해 가졌다, 곧 그들이 간 길 (5.59)\n\n② patta 이른, 얻은 (pa + āp 이르다, 움직임 동사)\n• 능동: so bhikkhu arahattaṃ patto 그 비구는 아라한과에 이르렀다 (AN 5.56)\n• 수동: patto me āsavakkhayo 번뇌의 소멸이 나에 의해 얻어졌다 (Thag 116)\n  주석서도 이 구절을 \"mayā patto adhigato\"(나에 의해 얻어지고 증득되었다)로 풀이합니다 (테라가타 주석서).\n\n③ nissita 의지한, 의지된 (ni + si 기대다)\n• 능동: anissito ca viharati 의지하지 않고 머문다 (DN 22)\n  주석서: 갈애라는 의지처와 사견이라는 의지처에 기대지 않고 머문다는 뜻입니다 (디가 니까야 주석서).\n• 수동: attano phalena nissito 자기 결과에 의해 의지되는 (것)\n  원인을 왜 '의지처(nissaya)'라고 부르는지 이렇게 풀이합니다 (빳타나 복주석서, 청정도론 대복주).\n• 같은 꼴(-ssita)의 adhissita도 문법서 5.58 예문에 능동(adhissito khaṭopikaṃ bhavaṃ)과 수동(adhissitā khaṭopikā bhotā)으로 함께 나옵니다.\n\n④ 가리는 법\n• 목적격 목적어(arahattaṃ)를 받거나, 주어가 그 동작을 한 이이면 → 능동\n• 행위자가 도구격(mayā·bhotā·phalena)이나 me로 나오고, 주어가 동작을 받은 것이면 → 수동\n\n※ 낱말 카드의 뜻 칸에는 그 문맥에 맞는 뜻 하나만 적습니다 (nissito 의지한, pattā 얻은 (이들))." },

  // === 규칙적 과거분사 -na ===
  { type: 'teach-grammar', fixedId: 'lesson-18-teach-grammar-3', icon: '✅', title: '과거분사 -na 형태', example: 'chid(자르다) → chinna (잘린)\nbhid(부수다) → bhinna (파괴된)\nni+sad → nisinna (앉은)\ntarati → tiṇṇa (건넌)', exampleKo: '어근이 변형되며 -na/-ṇṇa 붙음', explanation: '-na 과거분사는 어근이 변형됩니다:\n• chinna = 잘린 (chid + na → nn)\n• bhinna = 파괴된 (bhid + na → nn)\n• nisinna = 앉은 (ni + sad + na)\n• tiṇṇa = 건넌 (tar + na → ṇṇa, 움직임 동사라 능동)\n\n※ hata = 죽인/죽은 (han + ta)는 -na형이 아니라\n-ta형입니다(불규칙: 어근 끝 비음 탈락).' },

  // === 불규칙 과거분사 ===
  { type: 'teach-grammar', fixedId: 'lesson-18-teach-grammar-4', icon: '⚠️', title: '불규칙 과거분사 (특별 형태)', example: 'passati (√dis) → diṭṭha (보여진)\ndadāti → dinna (주어진)\nkaroti → kata (행해진)\nbhuñjati → bhutta (먹힌)\nvapati → vutta (뿌려진)\nlabhati → laddha (얻어진)', exampleKo: '어근 변화가 큰 불규칙형', explanation: '자주 쓰이는 불규칙 과거분사:\n• diṭṭha = 보여진 (dis → diṭṭha)\n• dinna = 주어진 (dā → dinna)\n• kata = 행해진 (kar → kata)\n• bhutta = 먹힌 (bhuj → bhutta)\n• vutta = 뿌려진 (vap → vutta)\n• laddha = 얻어진 (labh → laddha)\n• daṭṭha = 물린 (ḍaṃs → daṭṭha)\n• phuṭṭha = 접촉된 (phus → phuṭṭha)\n• bhūta = 된 (bhū → bhūta)\n• dhota = 씻긴 (dhov → dhota)\n• pahīna = 멸해진 (pa+hā → pahīna)\n• mutta = 해탈된 (muc → mutta)' },

  // === 단어 학습 ===
  { type: 'teach', word: 'pacita', pronKo: '빠찌따', meaning: '요리된', icon: '🍳', grammar: '과거분사 (pac)', formNote: '타동사 → 수동: 요리된 밥' },
  { type: 'teach', word: 'bhāsita', pronKo: '바-시따', meaning: '말해진', icon: '🗣️', grammar: '과거분사 (bhās)', formNote: '타동사 → 수동: 말해진 법' },
  { type: 'teach', word: 'gata', pronKo: '가따', meaning: '간', icon: '🚶', grammar: '과거분사 (gam) · 움직임 동사라 능동 (목갈라나 문법 5.59)', formNote: '자동사 → 능동: 간 사람', buddhism: 'sugata = 잘 가신 분 (붓다)' },
  { type: 'teach', word: 'diṭṭha', pronKo: '딧타', meaning: '보여진', icon: '👁️', grammar: '불규칙 과거분사 (dis)', formNote: 'dis → diṭṭha (불규칙)', buddhism: 'diṭṭhi = 견해(見)' },
  { type: 'teach', word: 'dinna', pronKo: '딘나', meaning: '주어진', icon: '🎁', grammar: '불규칙 과거분사 (dā)', formNote: 'dā → dinna (불규칙)', buddhism: 'dinna = 보시된' },
  { type: 'teach', word: 'kata', pronKo: '까따', meaning: '행해진, 만들어진', icon: '✅', grammar: '불규칙 과거분사 (kar)', formNote: 'kar → kata (불규칙)', buddhism: 'kataṃ = 행해진 것, karaṇīya = 할 일' },
  { type: 'teach', word: 'laddha', pronKo: '랏다', meaning: '얻어진', icon: '🏆', grammar: '불규칙 과거분사 (labh)', formNote: 'labh → laddha (불규칙)' },
  { type: 'teach', word: 'mutta', pronKo: '뭇따', meaning: '해탈된, 풀린', icon: '🕊️', grammar: '불규칙 과거분사 (muc)', formNote: 'muc → mutta (불규칙)', buddhism: 'vimutta = 완전히 해탈된' },

  // === 교재 예문 6개 ===
  { type: 'verse', pali: 'Buddhena bhāsitaṃ dhammaṃ suṇāma.', pronKo: '붓데-나 바-시땅 담망 수나-마', translation: '우리는 붓다에 의해 말해진 법을 듣는다.', highlight: ['bhāsitaṃ'], note: 'bhāsitaṃ = 말해진 (과거분사, 수동)' },
  { type: 'verse', pali: 'Corena dinnaṃ dhanaṃ na gaṇhāmi.', pronKo: '쪼-레-나 딘낭 다낭 나 간하-미', translation: '나는 도둑에 의해 주어진 재물을 받지 않는다.', highlight: ['dinnaṃ'], note: 'dinnaṃ = 주어진 (dinna의 중성 단수 목적격, dhanaṃ 수식)' },
  { type: 'verse', pali: 'Gato so puriso nagaraṃ.', pronKo: '가또- 소- 뿌리소- 나가랑', translation: '그 사람은 도시로 갔다.', highlight: ['Gato'], note: 'gato = 간 (자동사 → 능동 의미)' },
  { type: 'verse', pali: 'Nisinnā bhikkhū dhammaṃ suṇanti.', pronKo: '니신나- 빅쿠- 담망 수난띠', translation: '앉은 비구들은 법을 듣는다.', highlight: ['Nisinnā'], note: 'nisinnā = 앉은 (복수 주격)' },
  { type: 'verse', pali: 'Hatā pāpakā dhammā.', pronKo: '하따- 빠-빠까- 담마-', translation: '악한 법들은 죽임 당했다(제거되었다).', highlight: ['Hatā'], note: 'hatā = 죽은/제거된 (han → hata)' },
  { type: 'verse', pali: 'Tiṇṇo samuddaṃ paṇḍito.', pronKo: '띤노- 사뭇당 빤디또-', translation: '현자는 바다를 건넜다.', highlight: ['Tiṇṇo'], note: 'tiṇṇo = 건넌 (tar → tiṇṇa, 남성 단수 주격)' },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Buddhena desitaṃ dhammaṃ suṇāmi.', options: ['나는 붓다에 의해 설해진 법을 듣는다', '나는 붓다에게 법을 설한다', '나는 붓다의 법을 읽는다', '나는 붓다와 함께 법을 듣는다'], answer: 0, hint: 'desitaṃ = 설해진 (과거분사, 수동)' },
  { type: 'quiz', question: '2. Gato puriso vihāraṃ.', options: ['사람은 정사로 갔다', '사람은 정사에서 왔다', '사람은 정사에 머문다', '사람은 정사에서 나왔다'], answer: 0, hint: 'gato = 간 (자동사 능동), vihāraṃ = 정사로' },
  { type: 'quiz', question: '3. "chinna"의 의미는?', options: ['잘린', '부서진', '건넌', '앉은'], answer: 0, hint: 'chid(자르다) → chinna' },
  { type: 'quiz', question: '4. Laddhaṃ dhanaṃ rakkhati puriso.', options: ['사람은 얻은 재물을 지킨다', '사람은 재물을 얻는다', '사람은 재물을 잃는다', '사람은 얻은 재물을 버린다'], answer: 0, hint: 'laddhaṃ = 얻은 (과거분사, 타동사 → 수동: 얻어진)' },
  { type: 'quiz', question: '5. "mutta"는 어떤 동사의 과거분사인가?', options: ['muc (풀다, 해탈하다)', 'mut (죽다)', 'muc (묶다)', 'mud (기뻐하다)'], answer: 0, hint: 'muc → mutta (해탈된, 풀린)' },
  { type: 'quiz', question: '6. Katāni puññāni samaṇehi.', options: ['공덕들은 사문들에 의해 행해졌다', '사문들은 공덕을 행한다', '사문들이 공덕으로 행한다', '공덕은 사문에 의해 행해졌다'], answer: 0, hint: 'katāni = 행해진 (중성 복수 주격, puññāni와 일치), samaṇehi = 사문들에 의해' },
  { type: 'quiz', question: '7. "diṭṭha"의 뜻은?', options: ['보여진', '들려진', '말해진', '주어진'], answer: 0, hint: 'dis(보다) → diṭṭha' },
  { type: 'quiz', question: '8. Bhuttaṃ bhojanaṃ sāduṃ.', options: ['먹은 음식은 맛있다', '먹을 음식은 맛있다', '음식을 먹는다', '맛있는 음식을 먹는다'], answer: 0, hint: 'bhuttaṃ = 먹은 (과거분사, 타동사 → 수동: 먹힌)' },
  { type: 'quiz', question: '9. 자동사 과거분사의 의미는?', options: ['능동 의미 (~한)', '수동 의미 (~된)', '미래 의미 (~할)', '명령 의미 (~하라)'], answer: 0, hint: 'gata = 간 (능동), nisinna = 앉은 (능동)' },
  { type: 'quiz', question: '10. Pahīnā kilesā arahato.', options: ['아라한의 번뇌들은 멸해졌다', '아라한은 번뇌를 멸한다', '아라한의 번뇌들은 남아있다', '번뇌가 아라한을 멸했다'], answer: 0, hint: 'pahīnā = 멸해진 (복수), arahato = 아라한의' },

  // === 마무리 ===
  { type: 'speak', pali: 'Buddhena bhāsitaṃ dhammaṃ suṇāma', pronKo: '붓데-나 바-시땅 담망 수나-마', translation: '우리는 붓다에 의해 말해진 법을 듣는다.' },
]
