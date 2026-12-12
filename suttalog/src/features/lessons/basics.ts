// 기초 과정(발음·단어·문법·독해) — 실제 데이터가 있는 일반 레슨만 모은 목록과 완료 기록.
// 학습맵의 '기초 다지기'와 과 상세(/skill/:id)에서 사용.
import type { NavigateFunction } from 'react-router-dom'
import { markStudyToday } from '../../utils/study-time'

export type BasicKind = 'alphabet' | 'vocab' | 'grammar' | 'reading'

export type BasicLesson = { kind: BasicKind; id: string; title: string; desc: string }
export type BasicSkill = { id: string; title: string; icon: string; desc: string; source: string; lessons: BasicLesson[] }

export const BASIC_SKILLS: BasicSkill[] = [
  {
    id: '1', title: '알파벳·발음', icon: '🔤', desc: '빠알리어 문자와 발음부호', source: 'Dhammapada 1게',
    lessons: [
      { kind: 'alphabet', id: 'vowels', title: '모음 (a ā i ī u ū e o)', desc: 'Dhp 1게로 배우는 단모음·장모음' },
      { kind: 'alphabet', id: 'consonants1', title: '자음 기초 (k c t p 계열 · y r l v s h)', desc: 'Dhp 1게로 배우는 점 없는 자음 24자' },
      { kind: 'alphabet', id: 'special', title: '특수 발음부호 (ṃ ṅ ñ ṭ ṭh ḍ ḍh ṇ ḷ)', desc: '아래 점·위 점·물결표가 붙은 글자' },
    ],
  },
  {
    id: '2', title: '기초 단어', icon: '💬', desc: '경전에 자주 나오는 낱말', source: 'Khp · Dhp',
    lessons: [
      { kind: 'vocab', id: 'refuge', title: '삼보 (Buddha, Dhamma, Saṅgha)', desc: 'Khp 1 삼귀의문' },
      { kind: 'vocab', id: 'mind', title: '마음 (citta, mano, vedanā)', desc: 'Dhp 1~2게 마음 관련 단어' },
      { kind: 'vocab', id: 'numbers', title: '수사 (eka~dasa)', desc: '경전 속 숫자 표현' },
      { kind: 'vocab', id: 'ordinals', title: '서수 (paṭhama, dutiya, tatiya …)', desc: 'Dutiyampi · 첫째·둘째·셋째' },
      { kind: 'vocab', id: 'particles', title: '작은 낱말 (ce, vā, ca, na, iti …)', desc: 'Dhp 1게로 배우는 불변화사' },
      { kind: 'vocab', id: 'time-place', title: '때·곳을 나타내는 낱말 (idha, tatra, yadā …)', desc: 'yadā … atha · Dhp 277' },
      { kind: 'vocab', id: 'senses', title: '감각 기관 (cakkhu, sota, ghāna …)', desc: 'SN 35.23 눈과 형색, 귀와 소리 …' },
      { kind: 'vocab', id: 'khandha', title: '오온 (rūpa, vedanā, saññā …)', desc: 'SN 22.59 다섯 무더기' },
      { kind: 'vocab', id: 'people', title: '사람 (bhagavā, bhikkhu, upāsaka …)', desc: '경에 나오는 사람 부르는 말' },
      { kind: 'vocab', id: 'family', title: '가족 (mātā, pitā, putta, dāra, ñātaka …)', desc: 'Khp 5 Mātāpitu upaṭṭhānaṃ · 부모 봉양' },
      { kind: 'vocab', id: 'practice', title: '수행 (sīla, samādhi, paññā …)', desc: 'DN 16 계·정·혜 게송' },
      { kind: 'vocab', id: 'eightfold', title: '팔정도 (sammādiṭṭhi … sammāsamādhi)', desc: 'SN 56.11 ariyo aṭṭhaṅgiko maggo' },
      { kind: 'vocab', id: 'animals', title: '동물 (sīha, hatthī, assa, go …)', desc: 'Sn 71 사자처럼, 무소의 뿔처럼' },
      { kind: 'vocab', id: 'elements', title: '네 가지 요소 (pathavī, āpo, tejo, vāyo)', desc: 'DN 22 이 몸에는 땅·물·불·바람의 요소가' },
      { kind: 'vocab', id: 'body', title: '몸 (kāya, kesā, lomā, nakhā, dantā, taco …)', desc: 'DN 22 이 몸에는 머리카락, 몸털, 손발톱, 이, 살갗이' },
      { kind: 'vocab', id: 'nivarana', title: '다섯 장애 (kāmacchanda, byāpāda, thinamiddha …)', desc: 'DN 22 pañcasu nīvaraṇesu' },
      { kind: 'vocab', id: 'bojjhanga', title: '일곱 깨달음 요소 (sati, dhammavicaya, vīriya …)', desc: 'DN 22 sattasu bojjhaṅgesu' },
      { kind: 'vocab', id: 'satipatthana', title: '네 가지 마음챙김의 확립 (kāya, vedanā, citta, dhamma)', desc: 'DN 22 kāye kāyānupassī viharati' },
      { kind: 'vocab', id: 'appamanna', title: '네 가지 한량없는 마음 (mettā, karuṇā, muditā, upekkhā)', desc: 'DN 13 mettāsahagatena cetasā' },
      { kind: 'vocab', id: 'mula', title: '해로운 뿌리·유익한 뿌리 (lobha, dosa, moha)', desc: 'AN 3.69 Lobho akusalamūlaṃ' },
      { kind: 'vocab', id: 'paticca', title: '연기의 열두 고리 (avijjā, saṅkhārā, viññāṇa …)', desc: 'SN 12.1 Avijjāpaccayā saṅkhārā' },
      { kind: 'vocab', id: 'ariya-puggala', title: '네 부류의 성자 (sotāpanna, sakadāgāmī, anāgāmī, arahā)', desc: 'AN 8.59 aṭṭha puggalā' },
      { kind: 'vocab', id: 'gati', title: '다섯 갈 곳 (niraya, tiracchānayoni, pettivisaya …)', desc: 'MN 12 Pañca kho imā gatiyo' },
      { kind: 'vocab', id: 'vedana-three', title: '세 가지 느낌 (sukhā, dukkhā, adukkhamasukhā)', desc: 'SN 36.1 Tisso imā vedanā' },
      { kind: 'vocab', id: 'ayatana', title: '여섯 감각 장소와 대상 (cakkhu·rūpa … mano·dhamma)', desc: 'SN 35.23 Cakkhuñceva rūpā ca' },
      { kind: 'vocab', id: 'kamma', title: '몸·말·마음의 행위 (kāya, vācā, mano)', desc: 'AN 6.63 kāyena vācāya manasā' },
      { kind: 'vocab', id: 'bodhipakkhiya', title: '바른 노력·성취수단·기능·힘 (sammappadhāna, iddhipāda, indriya, bala)', desc: 'DN 28 cattāro sammappadhānā, cattāro iddhipādā …' },
      { kind: 'vocab', id: 'samyojana', title: '열 가지 족쇄와 세 가지 번뇌 (saṃyojana, āsava)', desc: 'AN 10.13 Dasayimāni, bhikkhave, saṃyojanāni' },
      { kind: 'vocab', id: 'requisites', title: '스님의 네 가지 필수품 (cīvara, piṇḍapāta, senāsana …)', desc: 'MN 2 paṭisaṅkhā yoniso cīvaraṃ paṭisevati' },
      { kind: 'vocab', id: 'parami', title: '열 가지 바라밀 (dāna, sīla, nekkhamma …)', desc: 'Bv 2 pūraya dasa pāramī' },
    ],
  },
  {
    id: '3', title: '문장 구조', icon: '📝', desc: '어순·격·연성·복합어', source: 'Dhammapada',
    lessons: [
      { kind: 'grammar', id: 'sov', title: '주어-목적어-동사 (SOV)', desc: '예문으로 배우는 SOV 어순' },
      { kind: 'grammar', id: 'nom-acc', title: '주격과 목적격 (-o, -aṃ)', desc: '누가(주격) 무엇을(목적격)' },
      { kind: 'grammar', id: 'sandhi', title: '연성 (dukkhamanveti = dukkhaṃ + anveti)', desc: '붙은 낱말 나누어 읽기' },
      { kind: 'grammar', id: 'sandhi-more', title: '연성 더 보기 (yadaniccaṃ, netaṃ, nayidaṃ)', desc: 'Yadaniccaṃ taṃ dukkhaṃ · SN 35.1' },
      { kind: 'grammar', id: 'sandhi-three', title: '연성의 세 갈래 (모음·자음·ṃ 연성)', desc: 'Appamādo amatapadaṃ · Dhp 21' },
      { kind: 'grammar', id: 'simile', title: '비유 (va · iva · viya)', desc: '떠나지 않는 그림자처럼 · Dhp 2' },
      { kind: 'grammar', id: 'emphasis', title: '강조하는 작은 낱말 (eva, pi, kho, hi)', desc: 'Na hi verena verāni · Dhp 5' },
      { kind: 'grammar', id: 'conj-pair', title: '짝을 이루는 이음말 (ca … ca, vā … vā, neva … no)', desc: 'Sīlaṃ samādhi paññā ca · DN 16' },
      { kind: 'grammar', id: 'negative-prefix', title: '부정 접두사 (a-, an-: anicca, anattā)', desc: 'Rūpaṃ, bhikkhave, anattā · SN 22.59' },
      { kind: 'grammar', id: 'compound', title: '복합어 (buddhasāsana …)', desc: '여섯 가지 복합어' },
      { kind: 'grammar', id: 'compound-types', title: '복합어 여섯 갈래 자세히 (dvanda … bahubbīhi)', desc: 'Sabbadānaṃ dhammadānaṃ jināti · Dhp 354' },
      { kind: 'grammar', id: 'derivation', title: '파생 접미사 (-ika, -tā)', desc: 'sandiṭṭhiko akāliko · DN 16' },
      { kind: 'grammar', id: 'adverbs', title: '부사 만들기 (sādhukaṃ, yena … tena, sabbaso, bahudhā)', desc: 'ekopi hutvā bahudhā hoti · DN 2' },
      { kind: 'grammar', id: 'abstract-noun', title: '추상명사 더 보기 (-tta, -anā, -ya)', desc: 'soko socanā socitattaṃ · DN 22' },
      { kind: 'grammar', id: 'comparison', title: '비교 표현 (samaṃ, uttara·uttama)', desc: 'Na no samaṃ atthi tathāgatena · Khp 6' },
      { kind: 'grammar', id: 'relative', title: '관계대명사 (yo … so)', desc: '법을 보는 자는 나를 본다 · SN 22.87' },
      { kind: 'grammar', id: 'correlative', title: 'ya- … ta- 짝 구문 (yathā … tathā, yadā … atha)', desc: 'yathāvādī tathākārī · DN 29' },
      { kind: 'grammar', id: 'reason-purpose', title: '이유와 목적 (yasmā … tasmā, kissa hetu, atthāya)', desc: 'Yasmā … anattā, tasmā … · SN 22.59' },
      { kind: 'grammar', id: 'conditional', title: '조건문 더 보기 (sace, no ce, -issa)', desc: 'Sace bhāyatha dukkhassa · Ud 5.4' },
      { kind: 'grammar', id: 'question', title: '의문문과 인용 (kiṃ, ‘…’ti)', desc: 'Taṃ kiṃ maññatha · SN 22.59' },
      { kind: 'grammar', id: 'loc-absolute', title: '처소격 절대구 (evaṃ vutte)', desc: '~하자, ~할 때 · MN 5' },
      { kind: 'grammar', id: 'gen-absolute', title: '소유격 절대구 (rudantānaṃ mātāpitūnaṃ)', desc: '부모님이 우시는데도 · MN 26' },
      { kind: 'grammar', id: 'peyyala', title: '줄임표 읽기 (…pe…)', desc: 'Saññā anattā…pe… · SN 22.59' },
      { kind: 'grammar', id: 'verse-order', title: '게송의 어순 (mātā yathā, cakkaṃva)', desc: '운율 때문에 바뀐 순서 · Khp 9' },
    ],
  },
  {
    id: '4', title: '격변화', icon: '🔀', desc: '명사·대명사 8격', source: '빠알리 문법',
    lessons: [
      { kind: 'grammar', id: 'declension-a', title: '남성 -a 어간 8격', desc: 'buddha의 격변화표' },
      { kind: 'grammar', id: 'declension-neuter-a', title: '중성 -a 어간 (citta)', desc: '주격 = 목적격 · Dhp 35' },
      { kind: 'grammar', id: 'declension-fem-aa', title: '여성 -ā 어간 (vedanā)', desc: '-āya 하나가 다섯 격 · DN 22' },
      { kind: 'grammar', id: 'declension-i-u', title: '남성 -i · -u 어간 (aggi, bhikkhu)', desc: 'bhikkhave는 어디서 왔을까 · Dhp 202' },
      { kind: 'grammar', id: 'declension-fem-i', title: '여성 -i · -ī 어간 (jāti)', desc: 'jātipi dukkhā · SN 56.11' },
      { kind: 'grammar', id: 'declension-ant', title: '-ant 어간 (bhagavant, arahant)', desc: 'Namo tassa bhagavato의 -ato' },
      { kind: 'grammar', id: 'declension-ar', title: '-ar 어간 (satthar, pitar)', desc: 'satthā devamanussānaṃ · AN 3.64' },
      { kind: 'grammar', id: 'declension-as', title: '-as 어간 (mano, manasā)', desc: 'Manasā ce paduṭṭhena · Dhp 1' },
      { kind: 'grammar', id: 'declension-an', title: '-an 어간 (attā, attano, brahmunā)', desc: 'Attā hi attano nātho · Dhp 160' },
      { kind: 'grammar', id: 'declension-neuter-iu', title: '중성 -i·-u 어간과 여성 -u 어간 (cakkhu, aṭṭhi, dhātu)', desc: 'cakkhunā rūpaṃ disvā · DN 2' },
      { kind: 'grammar', id: 'declension-in', title: '-in 어간 (sukhī, sukhino)', desc: 'Sukhinova khemino hontu · Khp 9' },
      { kind: 'grammar', id: 'pronouns', title: '인칭대명사 (ahaṃ, tvaṃ, so)', desc: 'Evaṃ me sutaṃ의 me' },
      { kind: 'grammar', id: 'demonstrative', title: '지시대명사 (ayaṃ, idaṃ, eso)', desc: 'Idaṃ … dukkhaṃ ariyasaccaṃ · SN 56.11' },
      { kind: 'grammar', id: 'pronoun-ya-ka', title: '관계·의문대명사의 격변화 (yāni, yassa, ko, kenaci)', desc: 'Yānīdha bhūtāni samāgatāni · Khp 6' },
      { kind: 'grammar', id: 'sabba', title: 'sabba (모든)의 격변화 (sabbe, sabbaṃ)', desc: 'Sabbe saṅkhārā aniccā · Dhp 277' },
      { kind: 'grammar', id: 'numerals', title: '수사의 격변화 (dve, cattāro, catūsu)', desc: 'Dveme, bhikkhave, antā · SN 56.11' },
      { kind: 'grammar', id: 'case-nom-voc', title: '주격·호격의 쓰임 (bhikkhave, ānanda, bhante, āvuso)', desc: 'vayadhammā saṅkhārā · DN 16' },
      { kind: 'grammar', id: 'case-accusative', title: '목적격의 쓰임 (~을, ~로, ~동안)', desc: 'Buddhaṃ saraṇaṃ gacchāmi · Khp 1' },
      { kind: 'grammar', id: 'case-instrumental', title: '도구격의 쓰임 (~로써, ~에 의해)', desc: 'puttamāyusā · Khp 9' },
      { kind: 'grammar', id: 'case-dative', title: '여격의 쓰임 (~을 위해, ~에게)', desc: 'sattānaṃ visuddhiyā · DN 22' },
      { kind: 'grammar', id: 'case-ablative', title: '탈격의 쓰임 (~에서, ~때문에)', desc: 'uddhaṃ pādatalā · DN 22' },
      { kind: 'grammar', id: 'case-gen-loc', title: '소유격·처소격의 쓰임 (~의, ~에서)', desc: 'kurūsu viharati · DN 22' },
      { kind: 'grammar', id: 'agreement', title: '형용사 일치 (ariyo maggo, majjhimā paṭipadā)', desc: '꾸미는 말은 이름씨를 따라간다 · SN 56.11' },
    ],
  },
  {
    id: '5', title: '동사 활용', icon: '🏃', desc: '시제·분사·명령', source: '빠알리 문법',
    lessons: [
      { kind: 'grammar', id: 'present', title: '현재시제 활용', desc: 'gacchati, passati, karoti' },
      { kind: 'grammar', id: 'verb-class', title: '동사의 일곱 갈래 (bhavati, suṇāti, jānāti, karoti …)', desc: 'Taṃ suṇātha, sādhukaṃ manasi karotha · MN 1' },
      { kind: 'grammar', id: 'person-more', title: '1·2인칭 동사 더 보기 (gacchāma, maññasi, ehi)', desc: 'saraṇaṃ gacchāmi · Taṃ kiṃ maññasi · DN 2·MN 61' },
      { kind: 'grammar', id: 'atthi-hoti', title: '있다·이다 (atthi, hoti)', desc: 'Atthi, bhikkhave, ajātaṃ · Ud 8.3' },
      { kind: 'grammar', id: 'imperative', title: '명령형·원망형 (bhavantu, hontu)', desc: '자애경 Khp 9' },
      { kind: 'grammar', id: 'optative', title: '원망형·조건 표현 (bhāvaye, yathā … evaṃ, ce)', desc: 'mānasaṃ bhāvaye aparimāṇaṃ · Khp 9' },
      { kind: 'grammar', id: 'optative-more', title: '원망형 1·2인칭 더 보기 (labheyyaṃ, labheyyāma, kareyyātha)', desc: 'Labheyyāma mayaṃ … pabbajjaṃ · DN 14·MN 21' },
      { kind: 'grammar', id: 'aorist', title: '과거형 (avoca, āmantesi)', desc: 'Bhagavā etadavoca' },
      { kind: 'grammar', id: 'aorist-more', title: '과거형 더 보기 (udapādi, ahosi, addasā, nisīdiṃsu)', desc: 'dhammacakkhuṃ udapādi · SN 56.11' },
      { kind: 'grammar', id: 'future', title: '미래형 (desessāmi)', desc: '-issati: ~할 것이다 · MN 1' },
      { kind: 'grammar', id: 'past-participle', title: '과거분사 (suta, kata)', desc: 'Svākkhāto bhagavatā dhammo' },
      { kind: 'grammar', id: 'vant-participle', title: '-vant·-āvī 꼴 (sutavā, assutavā, vusitavā)', desc: 'sutavā ariyasāvako · SN 22.12' },
      { kind: 'grammar', id: 'prefixes', title: '동사 접두사 (upa-, abhi-, saṃ- …)', desc: 'upasamāya abhiññāya sambodhāya · SN 56.11' },
      { kind: 'grammar', id: 'present-participle', title: '현재분사 (gacchanto)', desc: '~하면서 · 대념처경' },
      { kind: 'grammar', id: 'middle', title: '-etha · -māna 꼴 (nikubbetha, vedayamāno)', desc: '-etha · -māna · Khp 9' },
      { kind: 'grammar', id: 'absolutive', title: '절대분사 (-tvā: ~하고서)', desc: 'upasaṅkamitvā … nisīdi' },
      { kind: 'grammar', id: 'absolutive-ya', title: '절대분사 -ya 꼴 더 보기 (ādāya, upasampajja, abhisamecca)', desc: 'sacchikatvā upasampajja viharati · MN 12' },
      { kind: 'grammar', id: 'causative', title: '사역형 (bhāveti: 닦다)', desc: 'maggaṃ bhāveti · SN 45.2' },
      { kind: 'grammar', id: 'prohibitive', title: '금지 (mā pamādattha)', desc: '방일하지 마라 · MN 19' },
      { kind: 'grammar', id: 'passive', title: '수동태 (vuccati)', desc: 'ayaṃ vuccati … sammādiṭṭhi · DN 22' },
      { kind: 'grammar', id: 'tabba-tum', title: '미래수동분사(의무분사)·부정사', desc: '-tabba ~해야 할 · -tuṃ ~하려고' },
    ],
  },
  {
    id: '6', title: '경전 독해', icon: '📖', desc: '정형구·게송 읽기', source: 'SN · MN · Dhp',
    lessons: [
      { kind: 'reading', id: 'evam', title: '"Evaṃ me sutaṃ" 공식', desc: '경전 서두 정형구 분석' },
      { kind: 'reading', id: 'sn56-11', title: 'SN 56.11 초전법륜경 첫 부분', desc: '사성제 첫 설법 독해' },
      { kind: 'reading', id: 'dukkha-sacca', title: 'SN 56.11 괴로움의 성스러운 진리', desc: 'jātipi dukkhā …' },
      { kind: 'reading', id: 'sacca-three', title: 'SN 56.11 일어남·사라짐·길의 성스러운 진리', desc: 'dukkhasamudayaṃ ariyasaccaṃ …' },
      { kind: 'reading', id: 'bhikkhavo', title: '"Bhikkhavo" 비구들을 부르는 정형구', desc: 'MN 1 등 많은 경의 첫머리' },
      { kind: 'reading', id: 'closing', title: '경을 끝맺는 정형구 ‘Idamavoca bhagavā’', desc: 'Attamanā … abhinanduṃ · SN 22.59 · MN 1' },
      { kind: 'reading', id: 'itipiso', title: 'AN 11.11 ‘Itipi so’ 붓다를 거듭 새기는 정형구', desc: 'Itipi so bhagavā arahaṃ sammāsambuddho' },
      { kind: 'reading', id: 'anatta-qa', title: 'SN 22.59 ‘이것은 내 것이 아니다’ 무아의 문답', desc: 'Netaṃ mama, nesohamasmi, na meso attā' },
      { kind: 'reading', id: 'ye-dhamma', title: '율장 대품 ‘Ye dhammā’ 사리뿟따를 깨우친 게송', desc: 'Ye dhammā hetuppabhavā' },
      { kind: 'reading', id: 'sn12-21', title: 'SN 12.21 연기의 정형구', desc: 'Imasmiṃ sati idaṃ hoti' },
      { kind: 'reading', id: 'last-words', title: 'DN 16 부처님의 마지막 말씀', desc: 'appamādena sampādetha · Aniccā vata saṅkhārā' },
      { kind: 'reading', id: 'five-reflections', title: 'AN 5.57 자주 되새겨야 할 다섯 가지', desc: 'Jarādhammomhi · Kammassakomhi' },
      { kind: 'reading', id: 'kalama', title: 'AN 3.65 깔라마 사람들에게', desc: 'mā anussavena · attanāva jāneyyātha' },
      { kind: 'reading', id: 'bahiya', title: 'Ud 1.10 바히야에게 주신 짧은 가르침', desc: 'diṭṭhe diṭṭhamattaṃ bhavissati' },
      { kind: 'reading', id: 'bhaddekaratta', title: 'MN 131 지복한 하룻밤 게송', desc: 'Atītaṃ nānvāgameyya' },
      { kind: 'reading', id: 'sn1-1', title: 'SN 1.1 거센 물을 건넘', desc: 'Kathaṃ nu tvaṃ, mārisa, oghamatarī' },
      { kind: 'reading', id: 'an1-51', title: 'AN 1.51–52 빛나는 마음', desc: 'Pabhassaramidaṃ, bhikkhave, cittaṃ' },
      { kind: 'reading', id: 'aditta', title: 'SN 35.28 불타오름 경 첫 부분', desc: 'Sabbaṃ, bhikkhave, ādittaṃ' },
      { kind: 'reading', id: 'dhp1', title: 'Dhp 1–2 마음이 앞서간다', desc: 'Manopubbaṅgamā dhammā' },
      { kind: 'reading', id: 'dhp3', title: 'Dhp 3–4 원한을 품는 이, 품지 않는 이', desc: 'Akkocchi maṃ avadhi maṃ' },
      { kind: 'reading', id: 'dhp5', title: 'Dhp 5 원한은 원한으로 그치지 않는다', desc: 'Na hi verena verāni' },
      { kind: 'reading', id: 'dhp21', title: 'Dhp 21 불방일은 불사의 길', desc: 'Appamādo amatapadaṃ' },
      { kind: 'reading', id: 'dhp160', title: 'Dhp 160 자기 자신이 자신의 의지처', desc: 'Attā hi attano nātho' },
      { kind: 'reading', id: 'dhp183', title: 'Dhp 183 모든 부처님의 가르침', desc: 'Sabbapāpassa akaraṇaṃ' },
      { kind: 'reading', id: 'dhp204', title: 'Dhp 204 건강은 으뜸가는 이익', desc: 'Ārogyaparamā lābhā' },
      { kind: 'reading', id: 'dhp223', title: 'Dhp 223 분노하지 않음으로 분노를 이겨라', desc: 'Akkodhena jine kodhaṃ' },
      { kind: 'reading', id: 'dhp277', title: 'Dhp 277 모든 형성된 것은 무상하다', desc: 'Sabbe saṅkhārā aniccā' },
      { kind: 'reading', id: 'dhp278', title: 'Dhp 278–279 괴로움과 무아', desc: 'Sabbe saṅkhārā dukkhā · Sabbe dhammā anattā' },
      { kind: 'reading', id: 'dhp354', title: 'Dhp 354 법의 보시는 모든 보시를 이긴다', desc: 'Sabbadānaṃ dhammadānaṃ jināti' },
    ],
  },
]

const DONE_KEY = 'suttalog-basic-done' // JSON 배열: ['alphabet/vowels', ...]

function readDone(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(DONE_KEY) || '[]')
    return Array.isArray(v) ? v : []
  } catch { return [] }
}

export function isBasicDone(kind: BasicKind, id: string): boolean {
  return readDone().includes(`${kind}/${id}`)
}

export function basicRoute(l: Pick<BasicLesson, 'kind' | 'id'>): string {
  return `/learn/${l.kind}/${l.id}`
}

export function skillOfLesson(kind: BasicKind, id: string): BasicSkill | undefined {
  return BASIC_SKILLS.find(s => s.lessons.some(l => l.kind === kind && l.id === id))
}

export function countBasicDone(): { done: number; total: number } {
  const all = BASIC_SKILLS.flatMap(s => s.lessons)
  const done = readDone()
  return { done: all.filter(l => done.includes(`${l.kind}/${l.id}`)).length, total: all.length }
}

/** 일반 레슨을 끝까지 마쳤을 때: 완료 기록 + 학습일 기록 후 과 상세로 돌아감 */
export function finishBasicLesson(nav: NavigateFunction, kind: BasicKind, id: string, title: string): void {
  const done = readDone()
  const key = `${kind}/${id}`
  if (!done.includes(key)) { done.push(key); localStorage.setItem(DONE_KEY, JSON.stringify(done)) }
  markStudyToday()
  const skill = skillOfLesson(kind, id)
  nav(skill ? `/skill/${skill.id}` : '/map', { replace: true, state: { justDone: title } })
}

/** 레슨 닫기(✕): 앱 안에서 들어왔으면 뒤로, 주소로 바로 열었으면 과 상세(없으면 학습맵)로 */
export function closeBasicLesson(nav: NavigateFunction, kind: BasicKind, id: string | undefined): void {
  const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
  if (idx > 0) { nav(-1); return }
  const skill = id ? skillOfLesson(kind, id) : undefined
  nav(skill ? `/skill/${skill.id}` : '/map', { replace: true })
}
