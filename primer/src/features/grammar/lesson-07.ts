// 7과: 처소격 (Locative) - 교재 7과 완전 수록
// 경전: 초전법륜경 도입부 "bārāṇasiyaṃ viharati isipatane migadāye"
import type { StepWithoutId } from './types'

const V_EKAM = 'Ekaṃ samayaṃ bhagavā bārāṇasiyaṃ viharati isipatane migadāye.'
const V_EKAM_K = '한때 세존께서 바라나시 이시빠따나의 녹야원에 머물고 계셨다.'

export const LESSON_07: StepWithoutId[] = [
  // === 도입 ===
  { type: 'intro', title: '7과: 남성명사 처소격', subtitle: 'Sattamī vibhatti (Locative)', description: '처소격은 장소·시간·대상을 나타냅니다.\n~에, ~에서, ~에 관하여, ~가운데\n\n단수: -e/-mhi/-smiṃ\n복수: -esu\n\n경전: "bārāṇasiyaṃ viharati\n(바라나시에 머물다)"', icon: '📍' },

  // === 경전 구절 ===
  { type: 'verse', pali: V_EKAM, pronKo: '에-깡 사마양 바가와- 바-라-나시양 위하라띠 이시빠따네- 미가다-예-', translation: V_EKAM_K, highlight: ['bārāṇasiyaṃ', 'isipatane', 'migadāye'], note: 'bārāṇasiyaṃ = bārāṇasī(여성명사 -ī)의 단수 처소격 -iyaṃ (바라나시에) — 여성명사는 뒤 과에서 다룸\nisipatane = 이시빠따나에 (처소격 -e)\nmigadāye = 녹야원(鹿野苑)에 (처소격 -e)\n※ 이 장소(바라나시 이시빠따나 녹야원)는 초전법륜경(SN 56.11) 등 일부 경에만 나오지만,\n많은 경이 "Ekaṃ samayaṃ bhagavā [장소] viharati" 형식으로 시작' },

  // === 처소격 문법 ===
  { type: 'teach-grammar', icon: '📍', title: '처소격 (Locative) — ~에/~에서', example: 'nara + e = nare (사람에서/사람에 대해서)\nnara + mhi = naramhi (사람에서/사람에 대해서)\nnara + smiṃ = narasmiṃ (사람에서/사람에 대해서)\nnara + esu = naresu (사람들에서/사람들에 대해서)', exampleKo: '단수: -e / -mhi / -smiṃ\n복수: -esu', explanation: '처소격의 다양한 의미:\n• 장소: gāme vasati (마을에 산다)\n• 위치: rukkhe nisīdati (나무에 앉다)\n• 동작이 닿는 몸의 부위: purisaṃ sīse paharati (사람을 머리에서 때린다 => 사람의 머리를 때린다)\n• 대상: Buddhe pasīdati (붓다에 대해 기뻐하다)\n• ~가운데: manussesu (사람들 가운데)\n\n단수 3형태(-e/-mhi/-smiṃ)는 의미 동일\n-e가 가장 보편적', detail: '처소격의 쓰임을 빠알리 문법서와 경전에서 확인한 근거입니다. 주석서는 처소격을 bhumma(vacana)라고 부릅니다.\n\n■ 문법서 (『목갈라나 문법』)\n• 2.32 "Sattamyādhāre": 동작이 일어나는 자리에 처소격 (M 79쪽)\n• 2.33 "Nimitte": 까닭을 나타낼 때 (M 79쪽)\n• 2.34 "Yabbhāvobhāvalakkhaṇaṃ": 한 일이 다른 일의 때를 알려 줄 때 (M 79쪽)\n• 2.35·2.36: 아랑곳하지 않음, 무리 가운데 골라냄 (소유격도 됨) (M 80쪽)\n\n① 장소 (~에, ~에서)\n• Ekaṃ samayaṃ bhagavā kurūsu viharati (DN 22) 한때 세존께서 꾸루에 머무셨다\n• 목갈라나 2.32 예문: kaṭe nisīdati 돗자리에 앉는다 · thāliyaṃ odanaṃ pacati 냄비에 밥을 짓는다\n\n② 대상·영역 (~에 대해)\n• Kāye kāyānupassī viharati (DN 22) 몸에서 몸을 관찰하며 머문다\n• 목갈라나 2.35 풀이: ñāṇasmiṃ pasanno 지혜에 대해 맑은 믿음이 있는 — 영역의 처소격(visayasattamī). 도구격 ñāṇena pasanno도 됨 (M 80쪽)\n\n③ 까닭 (~ 때문에, ~에 대해)\n• sampajānamusāvāde pācittiyaṃ (율장) 알면서 거짓말함에 대해 빠찟띠야\n• 목갈라나 2.33 예문: musāvāde pācittiyaṃ\n• 주석서는 이것을 까닭의 처소격(nimittatthe bhummaṃ)이라고 부릅니다. 예: 이띠웃따까 주석서가 saṅghe bhinne(승가가 깨질 때)를 \'깨짐 때문에\'로 풉니다 (65쪽).\n\n④ 때 (~할 때, ~하자)\n• Evaṃ vutte te bhikkhū bhagavantaṃ etadavocuṃ (DN 1) 이렇게 말씀하시자 그 비구들이 세존께 말씀드렸다\n• 목갈라나 2.34 예문: gāvīsu duyhamānāsu gato 소젖을 짤 때 갔다\n\n⑤ 아랑곳하지 않음 (~가 보는데도)\n• 목갈라나 2.35 예문: pekkhamāne mahājane 많은 사람이 보는데도\n\n⑥ 무리 가운데 (~ 중에서)\n• 목갈라나 2.36 예문: kaṇhā gāvīsu sampannakhīratamā 소들 가운데 검은 소가 젖이 가장 많다\n• manussesu 사람들 가운데\n\n⑦ 동작이 닿는 몸의 부위 (~에 => ~를) — ① 장소의 한 갈래\n우리말로는 ‘머리를 때리다, 목을 묶다’라고 하지만, 빠알리어로는 흔히 ‘누구를(목적격) 머리에·목에(처소격) 때리다·묶다’라고 합니다. 때리고 묶는 동작이 닿는 자리라서 처소격을 씁니다.\n\n머리에 때리다 (sīse paharati)\n• 『니룻띠디빠니』 327 예문: purisaṃ sīse paharati 사람을 머리에서 때린다 (=> 사람의 머리를 때린다). 이 책은 이 처소격을 자리(ādhāra)의 처소격으로 봅니다 (M 211쪽).\n• sattisatena sīse pahariyamāno viya hoti 백 자루의 창으로 머리에 때려지는 사람처럼 된다 (=> 머리를 맞는 것처럼 된다) (디가 니까야 주석서 제2권 129쪽). 수동이 되어도 맞는 자리 sīse는 처소격 그대로입니다.\n\n목에 묶다 (gīvāya·gale bandhati)\n• mahājanaṃ gīvāya bandhitvā 많은 사람을 목에 묶어 (=> 많은 사람의 목을 묶어) (디가 니까야 주석서 제1권 117쪽)\n• yottena gale bandhitvā 끈으로 목에 묶어 (=> 끈으로 목을 묶어) (맛지마 니까야 주석서 제3권 35쪽)\n• gīvāya는 여성명사 gīvā(목)의 처소격입니다. 다른 격과 꼴이 같지만, 같은 뜻의 문장에 처소격으로만 읽히는 gīvāyaṃ도 쓰입니다: rañño nāgassa gīvāyaṃ upanibandhāhi 왕의 코끼리 목에 묶어라 (MN 125).\n\n※ sīsaṃ paharitvā(머리를 때리고)처럼 몸의 부위를 목적격으로 쓰기도 합니다.' },

  // === 명사 13개 ===
  { type: 'teach', word: 'nāvika', pronKo: '나-위까', meaning: '선원', icon: '⛵', grammar: '남성명사', baseForm: 'nāvika', formNote: '처소격: nāvike/nāvikamhi\n복수: nāvikesu' },
  { type: 'teach', word: 'ākāsa', pronKo: '아-까-사', meaning: '허공, 하늘', icon: '🌌', grammar: '남성명사', baseForm: 'ākāsa', formNote: '처소격: ākāse\n"허공에"' },
  { type: 'teach', word: 'samudda', pronKo: '사뭇다', meaning: '바다', icon: '🌊', grammar: '남성명사', baseForm: 'samudda', formNote: '처소격: samudde\n"바다에서"' },
  { type: 'teach', word: 'deva / sura', pronKo: '데-와 / 수라', meaning: '천신, 신', icon: '✨', grammar: '남성명사', baseForm: 'deva, sura', formNote: 'deva = 천신 (더 일반적)\nsura = 신 (동의어)\n처소격: deve/sure' },
  { type: 'teach', word: 'loka', pronKo: '로-까', meaning: '세계, 세상', icon: '🌍', grammar: '남성명사', baseForm: 'loka', formNote: '처소격: loke\n"세상에서"', buddhism: '삼계(三界): kāmaloka(욕계), rūpaloka(색계), arūpaloka(무색계)' },
  { type: 'teach', word: 'āloka', pronKo: '알-로-까', meaning: '빛, 광명', icon: '💡', grammar: '남성명사', baseForm: 'āloka', formNote: '처소격: āloke\nā(접두사) + √lok(보다·비추다) — loka(세계)에 접두사가 붙은 말이 아님' },
  { type: 'teach', word: 'sakuṇa', pronKo: '사꾸나', meaning: '새', icon: '🐦', grammar: '남성명사', baseForm: 'sakuṇa', formNote: '처소격: sakuṇe\n복수: sakuṇesu' },
  { type: 'teach', word: 'kāka', pronKo: '까-까', meaning: '까마귀', icon: '🐦‍⬛', grammar: '남성명사', baseForm: 'kāka', formNote: '처소격: kāke\n의성어에서 유래' },
  { type: 'teach', word: 'nivāsa', pronKo: '니와-사', meaning: '집, 거처', icon: '🏠', grammar: '남성명사', baseForm: 'nivāsa', formNote: '처소격: nivāse\n"집에서"' },
  { type: 'teach', word: 'sappurisa / asappurisa', pronKo: '삽뿌리사 / 아삽뿌리사', meaning: '선인(善人) / 악인(惡人)', icon: '⚖️', grammar: '남성명사', baseForm: 'sappurisa, asappurisa', formNote: 'sat(선한) + purisa(사람)\na(부정) + sat + purisa', buddhism: '경전에서 자주 대비되는 쌍' },
  { type: 'teach', word: 'kāya', pronKo: '까-야', meaning: '몸, 신체', icon: '🧍', grammar: '남성명사', baseForm: 'kāya', formNote: '처소격: kāye/kāyasmiṃ\n"몸에/몸에서"', buddhism: 'kāyānupassanā = 몸에 대한 관찰 (사념처)' },
  { type: 'teach', word: 'dūta', pronKo: '두-따', meaning: '심부름꾼, 사자(使者)', icon: '📨', grammar: '남성명사', baseForm: 'dūta', formNote: '처소격: dūte' },
  { type: 'teach', word: 'goṇa', pronKo: '고-나', meaning: '황소', icon: '🐂', grammar: '남성명사', baseForm: 'goṇa', formNote: '처소격: goṇe\n복수: goṇesu' },

  // === 동사 12개 ===
  { type: 'teach', word: 'āhiṇḍati', pronKo: '아-힌다띠', meaning: '방황하다, 돌아다니다', icon: '🚶', grammar: '동사 · 현재 3인칭 단수', baseForm: 'āhiṇḍati', formNote: '복수: āhiṇḍanti\nā + hiṇḍ(방황하다)' },
  { type: 'teach', word: 'carati', pronKo: '짜라띠', meaning: '걷다, 행하다', icon: '🚶‍♂️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'carati', formNote: '복수: caranti\n√car(가다, 행하다) → carati, cariyā(행위)', buddhism: 'brahmacariya(중성) = 청정한 행위(범행)' },
  { type: 'teach', word: 'nisīdati', pronKo: '니시-다띠', meaning: '앉다', icon: '🪑', grammar: '동사 · 현재 3인칭 단수', baseForm: 'nisīdati', formNote: '복수: nisīdanti\nni + √sad(앉다)' },
  { type: 'teach', word: 'sannipatati', pronKo: '산니빠따띠', meaning: '모이다, 집합하다', icon: '👥', grammar: '동사 · 현재 3인칭 단수', baseForm: 'sannipatati', formNote: '복수: sannipatanti\nsaṃ + ni + pat(떨어지다)' },
  { type: 'teach', word: 'viharati', pronKo: '위하라띠', meaning: '거주하다, 머물다', icon: '🏛️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'viharati', formNote: '복수: viharanti\nvi + har(운반하다)', buddhism: '경전 도입부 필수 동사\n"bhagavā viharati = 세존께서 머물다"' },
  { type: 'teach', word: 'vasati', pronKo: '와사띠', meaning: '살다, 거주하다', icon: '🏡', grammar: '동사 · 현재 3인칭 단수', baseForm: 'vasati', formNote: '복수: vasanti\nviharati와 유사 의미' },
  { type: 'teach', word: 'jīvati', pronKo: '지-와띠', meaning: '살다, 생존하다', icon: '❤️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'jīvati', formNote: '복수: jīvanti\njīva = 생명' },
  { type: 'teach', word: 'tiṭṭhati', pronKo: '띳타띠', meaning: '서 있다, 머물다', icon: '🧍‍♂️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'tiṭṭhati', formNote: '복수: tiṭṭhanti\nṭhā(서다)에서 파생' },
  { type: 'teach', word: 'uppatati', pronKo: '웁빠따띠', meaning: '날다, 날아오르다', icon: '🕊️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'uppatati', formNote: '복수: uppatanti\nud + pat(떨어지다/날다)' },
  { type: 'teach', word: 'tarati', pronKo: '따라띠', meaning: '건너다', icon: '🏊', grammar: '동사 · 현재 3인칭 단수', baseForm: 'tarati', formNote: '복수: taranti\ntarati=건너다 → ogha-taraṇa(폭류를 건넘)' },
  { type: 'teach', word: 'uttarati', pronKo: '웃따라띠', meaning: '(물에서) 나오다, 건너나오다', icon: '🏖️', grammar: '동사 · 현재 3인칭 단수', baseForm: 'uttarati', formNote: '복수: uttaranti\nud + tar(건너다)' },
  { type: 'teach', word: 'pasīdati', pronKo: '빠시-다띠', meaning: '기뻐하다, 정화되다', icon: '😊', grammar: '동사 · 현재 3인칭 단수', baseForm: 'pasīdati', formNote: '복수: pasīdanti\npa + √sad(가라앉다/맑아지다)', buddhism: 'pasāda = 정신의 맑음, 환희\nBuddhe pasīdati = 붓다에 대해 환희하다' },

  // === 교재 예문 3쌍 ===
  { type: 'verse', pali: 'Nāviko samudde tarati.\nNāvikā samuddesu taranti.', pronKo: '나-위꼬- 사뭇데- 따라띠\n나-위까- 사뭇데-수 따란띠', translation: '선원은 바다에서 건넌다.\n선원들은 바다들에서 건넌다.', highlight: ['samudde', 'samuddesu'] },
  { type: 'verse', pali: 'Sakuṇo ākāse uppatati.\nSakuṇā ākāsesu uppatanti.', pronKo: '사꾸노- 아-까-세- 웁빠따띠\n사꾸나- 아-까-세-수 웁빠딴띠', translation: '새는 허공에서 난다.\n새들은 허공들에서 난다.', highlight: ['ākāse', 'ākāsesu'] },
  { type: 'verse', pali: 'Sappuriso loke jīvati.\nSappurisā lokesu jīvanti.', pronKo: '삽뿌리소- 로-께- 지-와띠\n삽뿌리사- 로-께-수 지-완띠', translation: '선인은 세상에서 산다.\n선인들은 세상들에서 산다.', highlight: ['loke', 'lokesu'] },

  // === 연습문제 10개 ===
  { type: 'quiz', question: '1. Goṇā gāme āhiṇḍanti.', options: ['황소들은 마을에서 돌아다닌다', '황소는 마을에서 돌아다닌다', '황소들은 마을로 달린다', '황소들은 마을에서 산다'], answer: 0, hint: 'gāme=마을에서(처소격), āhiṇḍanti=돌아다니다(복수)' },
  { type: 'quiz', question: '2. Dūto bhūpālassa nivāse tiṭṭhati.', options: ['심부름꾼은 왕의 집에서 서 있다', '심부름꾼은 왕의 마을에서 서 있다', '심부름꾼들은 왕의 집에서 서 있다', '심부름꾼은 왕에게 집에서 서 있다'], answer: 0, hint: 'bhūpālassa nivāse=왕의 집에서(소유격+처소격)' },
  { type: 'quiz', question: '3. Kākā rukkhesu nisīdanti.', options: ['까마귀들은 나무들에 앉는다', '까마귀는 나무에 앉는다', '새들은 나무들에 앉는다', '까마귀들은 나무들에서 난다'], answer: 0, hint: 'rukkhesu=나무들에(복수 처소격), nisīdanti=앉다(복수)' },
  { type: 'quiz', question: '4. Samaṇo vihārasmiṃ viharati.', options: ['사문은 정사에서 머문다', '사문들은 정사에서 머문다', '사문은 정사로 간다', '사문은 마을에서 머문다'], answer: 0, hint: 'vihārasmiṃ=정사에서(처소격 -smiṃ), viharati=머물다' },
  { type: 'quiz', question: '5. Manussā loke caranti.', options: ['사람들은 세상에서 행한다', '사람은 세상에서 걷는다', '사람들은 세상을 본다', '사람들은 세상으로 간다'], answer: 0, hint: 'loke=세상에서(처소격), caranti=행하다/걷다(복수)' },
  { type: 'quiz', question: '6. Nāvikā samudde macche passanti.', options: ['선원들은 바다에서 물고기들을 본다', '선원은 바다에서 물고기를 본다', '선원들은 바다로 물고기를 가져온다', '선원들은 바다에서 물고기를 잡는다'], answer: 0, hint: 'samudde=바다에서(처소격), macche=물고기들을' },
  { type: 'quiz', question: '7. Upāsako Buddhe pasīdati.', options: ['우바새는 붓다에 대해 환희한다', '우바새는 붓다에게 경배한다', '우바새들은 붓다에 대해 환희한다', '우바새는 붓다에게 간다'], answer: 0, hint: 'Buddhe=붓다에 대해(처소격), pasīdati=환희하다' },
  { type: 'quiz', question: '8. Devā ākāse sannipatanti.', options: ['천신들은 허공에 모인다', '천신은 허공에서 난다', '천신들은 하늘로 날아오른다', '천신들은 허공에서 걷는다'], answer: 0, hint: 'ākāse=허공에(처소격), sannipatanti=모이다(복수)' },
  { type: 'quiz', question: '9. Asappurisā pāpe vasanti.', options: ['악인들은 악 속에 산다', '선인들은 악 속에 산다', '악인들은 악을 행한다', '악인은 악 속에 산다'], answer: 0, hint: 'pāpe=악에서(처소격), vasanti=살다(복수)' },
  { type: 'quiz', question: '10. Sakuṇā rukkhamhi nisīdanti.', options: ['새들은 나무에 앉는다', '새는 나무에 앉는다', '새들은 나무에서 난다', '새들은 나무들에 앉는다'], answer: 0, hint: 'rukkhamhi=나무에(처소격 -mhi 단수), nisīdanti=앉다(복수)' },

  // === 마무리 ===
  { type: 'speak', pali: V_EKAM, pronKo: '에-깡 사마양 바가와- 바-라-나시양 위하라띠 이시빠따네- 미가다-예-', translation: '한때 세존께서 바라나시 이시빠따나의 녹야원에 머물고 계셨다.' },
]
