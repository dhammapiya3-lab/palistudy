// 기초 단어 학습 데이터 — VocabLesson.tsx에서 씀 (발음 녹음 목록 scripts/tts-texts.mts도 이 파일을 읽음)
import { VOCAB_DATA2 } from './vocab2'
import { VOCAB_DATA3 } from './vocab3'
import { VOCAB_DATA4 } from './vocab4'
import { VOCAB_DATA5 } from './vocab5'
import { VOCAB_DATA6 } from './vocab6'
import { VOCAB_DATA7 } from './vocab7'
import { VOCAB_DATA8 } from './vocab8'
import { VOCAB_DATA9 } from './vocab9'

export type VocabLessonData = {
  title: string; source: string; sourceVerse: string; sourceKo: string;
  words: { pali: string; ko: string; grammar: string; pronKo: string; root?: string }[];
}

const VOCAB_BASE: Record<string, VocabLessonData> = {
  refuge: {
    title: '삼보 (Buddha, Dhamma, Saṅgha)',
    source: 'Khuddakapāṭha 1 삼귀의 (Saraṇattaya) — Dhp 190–192 귀의 게송 참조',
    sourceVerse: 'Buddhaṃ saraṇaṃ gacchāmi.\nDhammaṃ saraṇaṃ gacchāmi.\nSaṅghaṃ saraṇaṃ gacchāmi.',
    sourceKo: '부처님께 귀의합니다.\n법에 귀의합니다.\n승가에 귀의합니다.',
    words: [
      { pali: 'Buddha', ko: '깨달은 자, 부처', grammar: '남성명사', pronKo: '붓다', root: '√budh (깨닫다)' },
      { pali: 'Dhamma', ko: '법, 가르침, 진리', grammar: '남성명사', pronKo: '담마', root: '√dhar (지탱하다)' },
      { pali: 'Saṅgha', ko: '승가, 공동체', grammar: '남성명사', pronKo: '상가', root: 'saṃ + √han (함께 모이다)' },
      { pali: 'saraṇaṃ', ko: '귀의처, 보호처', grammar: '중성명사 단수 목적격', pronKo: '사라낭', root: '√sar (보호하다; 주석서: hiṃsā "부수다")' },
      { pali: 'gacchāmi', ko: '(나는) 갑니다', grammar: '동사 1인칭 단수 현재', pronKo: '갓차-미', root: '√gam (가다)' },
    ],
  },
  mind: {
    title: '마음 (citta, mano, vedanā)',
    source: 'Dhammapada 1-2게',
    sourceVerse: 'Manopubbaṅgamā dhammā,\nmanoseṭṭhā manomayā.',
    sourceKo: '마음이 모든 법의 선구자이다.\n마음이 으뜸이며, 마음이 만들어낸다.',
    words: [
      { pali: 'mano', ko: '마음, 마노', grammar: '남성/중성명사', pronKo: '마노-', root: '√man (생각하다)' },
      { pali: 'citta', ko: '마음, 심(心)', grammar: '중성명사', pronKo: '찟따', root: '√cit (알다)' },
      { pali: 'vedanā', ko: '느낌, 수(受)', grammar: '여성명사', pronKo: '웨-다나-', root: '√vid (알다)' },
      { pali: 'saññā', ko: '인식, 상(想)', grammar: '여성명사', pronKo: '산냐-', root: 'saṃ+√ñā (알다)' },
      { pali: 'dukkha', ko: '괴로움, 고(苦), 괴로운', grammar: '중성명사/형용사', pronKo: '둑카', root: 'du(나쁜) + kha(공간) — 전통적 어원 풀이(Vism)' },
      { pali: 'sukha', ko: '행복, 즐거움, 즐거운, 행복한', grammar: '중성명사/형용사', pronKo: '수카', root: 'su(좋은) + kha(공간) — 전통적 어원 풀이(Vism)' },
    ],
  },
  numbers: {
    title: '수사 (eka~dasa)',
    source: 'Aṅguttara Nikāya 분류 기준',
    sourceVerse: 'Ekañca, bhikkhave, dhammaṃ\nbhāvayato bahulīkaroto...',
    sourceKo: '비구들이여, 이 하나의 법을\n닦고 많이 행하면...',
    words: [
      { pali: 'eka', ko: '하나, 1', grammar: '수사', pronKo: '에-까' },
      { pali: 'dvi (dve)', ko: '둘, 2', grammar: '수사', pronKo: '드위 (드웨-)' },
      { pali: 'ti (tayo)', ko: '셋, 3', grammar: '수사', pronKo: '띠 (따요-)' },
      { pali: 'catu (cattāro)', ko: '넷, 4', grammar: '수사', pronKo: '짜뚜 (짯따-로-)' },
      { pali: 'pañca', ko: '다섯, 5', grammar: '수사', pronKo: '빤짜' },
      { pali: 'cha', ko: '여섯, 6', grammar: '수사', pronKo: '차' },
      { pali: 'satta', ko: '일곱, 7', grammar: '수사', pronKo: '삿따' },
      { pali: 'aṭṭha', ko: '여덟, 8', grammar: '수사', pronKo: '앗타' },
      { pali: 'nava', ko: '아홉, 9', grammar: '수사', pronKo: '나와' },
      { pali: 'dasa', ko: '열, 10', grammar: '수사', pronKo: '다사' },
    ],
  },
  particles: {
    title: '작은 낱말 (ce, vā, ca, na, iti …)',
    source: 'Dhammapada 1',
    sourceVerse: 'Manasā ce paduṭṭhena,\nbhāsati vā karoti vā;\nTato naṃ dukkhamanveti,\ncakkaṃva vahato padaṃ.',
    sourceKo: '만약 더럽혀진 마음으로\n말하거나 행동하면,\n그로부터 괴로움이 그를 따른다,\n수레바퀴가 끄는 (소의) 발을 따르듯이.',
    words: [
      { pali: 'ce', ko: '만약 ~이면', grammar: '불변화사 (조건)', pronKo: '쩨-' },
      { pali: 'vā', ko: '또는, ~거나', grammar: '불변화사 (접속) — A vā B vā: A거나 B거나', pronKo: '와-' },
      { pali: 'ca', ko: '그리고, ~와', grammar: '불변화사 (접속) — 이어 주는 낱말 뒤에 놓임', pronKo: '짜' },
      { pali: 'na', ko: '~않다, 아니다', grammar: '불변화사 (부정)', pronKo: '나' },
      { pali: 'iti', ko: '~라고', grammar: '불변화사 (인용 끝맺음) — 모음 뒤에서 ’ti로 줄어듦', pronKo: '이띠' },
      { pali: 'eva', ko: '바로, 오직', grammar: '불변화사 (강조) — 줄여서 va', pronKo: '에-와' },
      { pali: 'iva', ko: '~처럼, ~같이', grammar: '불변화사 (비유) — cakkaṃva = cakkaṃ + iva', pronKo: '이와' },
      { pali: 'pi', ko: '~도, 또한', grammar: '불변화사 — 문장 앞에서는 api', pronKo: '삐' },
      { pali: 'kho', ko: '참으로, 실로', grammar: '불변화사 (강조) — 흔히 옮기지 않음', pronKo: '코-' },
      { pali: 'tato', ko: '그로부터, 그래서', grammar: '부사 (ta의 탈격에서)', pronKo: '따또-' },
    ],
  },
  people: {
    title: '사람 (bhagavā, bhikkhu, upāsaka …)',
    source: 'Majjhima Nikāya 1 (MN 1) 등 많은 경',
    sourceVerse: 'Tatra kho bhagavā bhikkhū āmantesi – ‘‘bhikkhavo’’ti.\n‘‘Bhadante’’ti te bhikkhū bhagavato paccassosuṃ.',
    sourceKo: '그때 세존께서 비구들을 부르셨다. "비구들이여!"\n"존자시여!"라고 그 비구들은 세존께 대답하였다.',
    words: [
      { pali: 'bhagavā', ko: '세존, 복되신 분', grammar: '남성명사 bhagavant의 단수 주격', pronKo: '바가와-', root: 'bhaga(복) + -vant(~을 지닌)' },
      { pali: 'bhikkhu', ko: '비구, 출가 수행승', grammar: '남성명사 (-u 어간)', pronKo: '빅쿠', root: '√bhikkh (빌다, 탁발하다)' },
      { pali: 'bhikkhave', ko: '비구들이여!', grammar: 'bhikkhu(남성)의 복수 호격 (경전에서 쓰는 꼴, bhikkhavo도 씀)', pronKo: '빅카웨-' },
      { pali: 'bhikkhunī', ko: '비구니', grammar: '여성명사 (-ī 어간)', pronKo: '빅쿠니-' },
      { pali: 'upāsaka', ko: '남자 재가신도', grammar: '남성명사', pronKo: '우빠-사까', root: 'upa + √ās (가까이 앉다)' },
      { pali: 'upāsikā', ko: '여자 재가신도', grammar: '여성명사', pronKo: '우빠-시까-' },
      { pali: 'sāvaka', ko: '제자', grammar: '남성명사', pronKo: '사-와까', root: '√su (듣다) — 가르침을 듣는 이' },
      { pali: 'samaṇa', ko: '사문, 출가 수행자', grammar: '남성명사', pronKo: '사마나' },
      { pali: 'brāhmaṇa', ko: '바라문', grammar: '남성명사', pronKo: '브라-흐마나' },
      { pali: 'deva', ko: '천신', grammar: '남성명사', pronKo: '데-와' },
      { pali: 'manussa', ko: '사람, 인간', grammar: '남성명사', pronKo: '마눗사' },
    ],
  },
  practice: {
    title: '수행 (sīla, samādhi, paññā …)',
    source: 'Dīgha Nikāya 16 대반열반경',
    sourceVerse: 'Sīlaṃ samādhi paññā ca,\nvimutti ca anuttarā;\nAnubuddhā ime dhammā,\ngotamena yasassinā.',
    sourceKo: '계와 삼매와 통찰지,\n그리고 위없는 해탈 —\n이 법들을 명성 높은\n고따마께서 깨달으셨다.',
    words: [
      { pali: 'sīla', ko: '계, 도덕', grammar: '중성명사 (sīlaṃ 단수 주격)', pronKo: '실-라' },
      { pali: 'samādhi', ko: '삼매, 집중', grammar: '남성명사 (-i 어간)', pronKo: '사마-디', root: 'saṃ + ā + √dhā (모아 두다)' },
      { pali: 'paññā', ko: '통찰지, 지혜', grammar: '여성명사 (-ā 어간)', pronKo: '빤냐-', root: 'pa + √ñā (알다)' },
      { pali: 'vimutti', ko: '해탈', grammar: '여성명사 (-i 어간)', pronKo: '위뭇띠', root: 'vi + √muc (풀려나다)' },
      { pali: 'sati', ko: '마음챙김, 새김, 알아차림', grammar: '여성명사 (-i 어간)', pronKo: '사띠', root: '√sar (기억하다)' },
      { pali: 'dāna', ko: '보시, 베풂', grammar: '중성명사', pronKo: '다-나', root: '√dā (주다)' },
      { pali: 'bhāvanā', ko: '수행, 닦음', grammar: '여성명사', pronKo: '바-와나-', root: '√bhū (되다)의 사역 — 있게 함, 키움' },
      { pali: 'kusala', ko: '선한, 유익한, 선(善)', grammar: '형용사 / 중성명사', pronKo: '꾸살라' },
      { pali: 'akusala', ko: '불선한, 해로운, 불선(不善)', grammar: '형용사 / 중성명사 (a- 부정 + kusala)', pronKo: '아꾸살라' },
      { pali: 'magga', ko: '길, 도(道)', grammar: '남성명사', pronKo: '막가' },
      { pali: 'nibbāna', ko: '열반', grammar: '중성명사', pronKo: '닙바-나' },
    ],
  },
  animals: {
    title: '동물 (sīha, hatthī, assa, go …)',
    source: 'Suttanipāta 1.3 무소의 뿔 경 (Sn 71게)',
    sourceVerse: 'Sīhova saddesu asantasanto,\nvātova jālamhi asajjamāno;\nPadumaṃva toyena alippamāno,\neko care khaggavisāṇakappo.',
    sourceKo: '소리에 놀라지 않는 사자처럼,\n그물에 걸리지 않는 바람처럼,\n물에 젖지 않는 연꽃처럼,\n무소의 뿔처럼 혼자서 가라.',
    words: [
      { pali: 'sīha', ko: '사자', grammar: '남성명사 — sīhova = sīho + iva (사자처럼)', pronKo: '시-하' },
      { pali: 'khaggavisāṇa', ko: '무소(코뿔소)의 뿔', grammar: '남성명사 (khagga 칼 + visāṇa 뿔) — -kappa: ~와 같은', pronKo: '칵가위사-나' },
      { pali: 'hatthī', ko: '코끼리', grammar: '남성명사 (-in 어간 hatthin의 단수 주격)', pronKo: '핫티-', root: 'hattha (손, 코끼리의 코)를 지닌 것' },
      { pali: 'nāga', ko: '큰 코끼리, 용', grammar: '남성명사 — 뛰어난 이를 가리키기도 함', pronKo: '나-가' },
      { pali: 'assa', ko: '말(馬)', grammar: '남성명사', pronKo: '앗사' },
      { pali: 'go', ko: '소', grammar: '남성명사 (불규칙 — 복수 주격 gāvo)', pronKo: '고-' },
      { pali: 'usabha', ko: '황소', grammar: '남성명사 — 으뜸가는 이에 비유', pronKo: '우사바' },
      { pali: 'miga', ko: '사슴, 짐승', grammar: '남성명사', pronKo: '미가' },
      { pali: 'sakuṇa', ko: '새', grammar: '남성명사', pronKo: '사꾸나' },
      { pali: 'haṃsa', ko: '백조, 거위', grammar: '남성명사', pronKo: '항사' },
      { pali: 'sappa', ko: '뱀', grammar: '남성명사', pronKo: '삽빠' },
      { pali: 'makkaṭa', ko: '원숭이', grammar: '남성명사', pronKo: '막까따' },
      { pali: 'maccha', ko: '물고기', grammar: '남성명사', pronKo: '맛차' },
      { pali: 'kumma', ko: '거북', grammar: '남성명사', pronKo: '꿈마' },
    ],
  },
  senses: {
    title: '감각 기관 (cakkhu, sota, ghāna …)',
    source: 'Saṃyutta Nikāya 35.23 일체 경 (Sabbasutta)',
    sourceVerse: 'Cakkhuñceva rūpā ca, sotañca saddā ca,\nghānañca gandhā ca, jivhā ca rasā ca,\nkāyo ca phoṭṭhabbā ca, mano ca dhammā ca –\nidaṃ vuccati, bhikkhave, sabbaṃ.',
    sourceKo: '눈과 형색들, 귀와 소리들,\n코와 냄새들, 혀와 맛들,\n몸과 감촉들, 마음과 법들 —\n비구들이여, 이것을 일체라고 한다.',
    words: [
      { pali: 'cakkhu', ko: '눈', grammar: '중성명사 — cakkhuñceva = cakkhuṃ + ca + eva', pronKo: '짝쿠' },
      { pali: 'rūpa', ko: '형색, 눈에 보이는 것', grammar: '중성명사 — rūpā: 복수 주격 (중성이지만 -ā 복수 꼴도 씀)', pronKo: '루-빠' },
      { pali: 'sota', ko: '귀', grammar: '중성명사 — sotañca = sotaṃ + ca', pronKo: '소-따' },
      { pali: 'sadda', ko: '소리', grammar: '남성명사 — saddā: 복수 주격', pronKo: '삿다' },
      { pali: 'ghāna', ko: '코', grammar: '중성명사', pronKo: '가-나' },
      { pali: 'gandha', ko: '냄새', grammar: '남성명사', pronKo: '간다' },
      { pali: 'jivhā', ko: '혀', grammar: '여성명사', pronKo: '지와-' },
      { pali: 'rasa', ko: '맛', grammar: '남성명사', pronKo: '라사' },
      { pali: 'kāya', ko: '몸', grammar: '남성명사', pronKo: '까-야' },
      { pali: 'phoṭṭhabba', ko: '감촉, 닿는 것', grammar: '중성명사 — 본래 ‘닿아야 할 것’ (phusati의 미래수동분사(의무분사))', pronKo: '폿탑바', root: '√phus (닿다)' },
      { pali: 'mano', ko: '마음, 마노', grammar: '남성/중성명사 (-as 어간)', pronKo: '마노-', root: '√man (생각하다)' },
      { pali: 'dhamma', ko: '법, 마음의 대상', grammar: '남성명사 — 여기서는 마음으로 아는 대상', pronKo: '담마' },
      { pali: 'sabba', ko: '모든, 일체', grammar: '대명사적 형용사 — sabbaṃ: 중성 단수 주격 ‘모든 것’', pronKo: '삽바' },
      { pali: 'āyatana', ko: '감각 장소, 처(處)', grammar: '중성명사 — 눈~마음과 그 대상 열둘을 묶어 부르는 말', pronKo: '아-야따나' },
    ],
  },
  elements: {
    title: '네 가지 요소 (pathavī, āpo, tejo, vāyo)',
    source: 'Dīgha Nikāya 22 대념처경 — 요소 마음기울임 (DN 22)',
    sourceVerse: 'atthi imasmiṃ kāye pathavīdhātu\nāpodhātu tejodhātu vāyodhātū',
    sourceKo: '이 몸에는 땅의 요소,\n물의 요소, 불의 요소, 바람의 요소가 있다',
    words: [
      { pali: 'dhātu', ko: '요소, 계(界)', grammar: '여성명사 — 제 성질을 지니는 것', pronKo: '다-뚜', root: '√dhā (지니다)' },
      { pali: 'pathavī', ko: '땅', grammar: '여성명사 — pathavīdhātu: 땅의 요소 (단단함)', pronKo: '빠타위-' },
      { pali: 'āpo', ko: '물', grammar: '중성명사 (-as 어간) — āpodhātu: 물의 요소 (뭉침)', pronKo: '아-뽀-' },
      { pali: 'tejo', ko: '불, 열', grammar: '남성/중성명사 (-as 어간) — tejodhātu: 불의 요소 (뜨거움·차가움)', pronKo: '떼-조-' },
      { pali: 'vāyo', ko: '바람', grammar: '중성명사 (-as 어간) — vāyodhātu: 바람의 요소 (움직임)', pronKo: '와-요-' },
      { pali: 'atthi', ko: '있다', grammar: '동사 3인칭 단수 현재 (√as)', pronKo: '앗티' },
      { pali: 'imasmiṃ', ko: '이 ~에', grammar: '지시대명사 ayaṃ의 단수 처소격 (남성·중성 꼴이 같음)', pronKo: '이마스밍' },
      { pali: 'kāye', ko: '몸에', grammar: '남성명사 kāya의 단수 처소격', pronKo: '까-예-' },
      { pali: 'udaka', ko: '물 (일상에서 쓰는 말)', grammar: '중성명사', pronKo: '우다까' },
      { pali: 'aggi', ko: '불 (일상에서 쓰는 말)', grammar: '남성명사 (-i 어간)', pronKo: '악기' },
      { pali: 'vāta', ko: '바람 (일상에서 쓰는 말)', grammar: '남성명사 — Sn 71 vātova: 바람처럼', pronKo: '와-따' },
      { pali: 'ākāsa', ko: '허공, 공간', grammar: '남성명사 — 네 요소에 더해 다섯째 요소로 들기도 함', pronKo: '아-까-사' },
    ],
  },
}

// 나눠 둔 추가 과를 한데 모음
export const VOCAB_DATA: Record<string, VocabLessonData> = { ...VOCAB_BASE, ...VOCAB_DATA2, ...VOCAB_DATA3, ...VOCAB_DATA4, ...VOCAB_DATA5, ...VOCAB_DATA6, ...VOCAB_DATA7, ...VOCAB_DATA8, ...VOCAB_DATA9 }
