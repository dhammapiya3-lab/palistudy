// 기초 다지기 '격변화' 추가 과 4 — 지시대명사(ayaṃ·eso), -as 어간(mano), -in 어간(sukhin) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL4: Record<string, GrammarLessonData> = {
  demonstrative: {
    title: '지시대명사 (ayaṃ, idaṃ, eso)',
    source: 'Saṃyutta Nikāya 56.11 (SN 56.11)',
    verse: 'Idaṃ kho pana, bhikkhave, dukkhaṃ ariyasaccaṃ',
    verseKo: '비구들이여, 이것이 괴로움의 성스러운 진리이다',
    explanation: [
      { title: '‘이것’을 가리키는 두 낱말', content: 'ayaṃ (이 — 바로 눈앞의 것)\n남성 ayaṃ, 여성 ayaṃ, 중성 idaṃ\n\neso (이, 그 — 말하고 있는 것)\n남성 eso(esa), 여성 esā, 중성 etaṃ\n\n둘 다 뒤에 오는 명사와 성·수·격을 맞춥니다.' },
      { title: 'Idaṃ … dukkhaṃ ariyasaccaṃ', content: 'Idaṃ = 이것은 (중성 단수 주격)\nkho pana = 참으로, 그런데 (강조)\nbhikkhave = 비구들이여 (복수 호격)\ndukkhaṃ ariyasaccaṃ = 괴로움의 성스러운 진리 (중성 단수 주격)\n\nariyasacca가 중성이라서 ayaṃ이 아니라 중성 idaṃ을 썼어요.' },
      { title: '경전에서 자주 보는 꼴', content: 'ayaṃ vuccati … (이것을 ~라고 한다) — DN 22\nAnubuddhā ime dhammā (이 법들을 깨달으셨다) — DN 16\nesa dhammo sanantano (이것은 오래된 법칙) — Dhp 5\nEtāni, bhikkhave, rukkhamūlāni (비구들이여, 이것들은 나무 아래이다) — MN 19\n\neso의 꼴은 so·sā·taṃ 앞에 e-를 붙인 것과 같아요: eso, esā, etaṃ / ete, etā, etāni' },
    ],
    table: {
      headers: ['격', '남성', '여성', '중성'],
      rows: [
        ['단수 주격', 'ayaṃ', 'ayaṃ', 'idaṃ, imaṃ'],
        ['단수 목적격', 'imaṃ', 'imaṃ', 'idaṃ, imaṃ'],
        ['단수 도구격', 'iminā, anena', 'imāya', 'iminā, anena'],
        ['단수 여격·소유격', 'imassa, assa', 'imissā, assā, imāya', 'imassa, assa'],
        ['단수 처소격', 'imasmiṃ, asmiṃ', 'imissaṃ, assaṃ', 'imasmiṃ, asmiṃ'],
        ['복수 주격', 'ime', 'imā, imāyo', 'imāni'],
        ['복수 소유격', 'imesaṃ, esaṃ', 'imāsaṃ', 'imesaṃ, esaṃ'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'Idaṃ … ariyasaccaṃ 에서 idaṃ 이 중성인 까닭은?', options: ['문장 맨 앞이라서', 'ariyasacca가 중성이라서', '복수라서'], answer: 1,
        explain: '지시대명사는 가리키는 명사와 성·수·격을 맞춰요. sacca(진리)는 중성.' },
      { q: 'Anubuddhā ime dhammā 의 ime 는?', options: ['남성 복수 주격 ‘이것들’', '여성 단수 목적격', '단수 도구격'], answer: 0,
        explain: 'ime는 ayaṃ의 남성 복수 주격. dhammā(남성 복수)와 맞춰요.' },
      { q: '‘이것은’(중성 단수 주격, eso 계열)은?', options: ['esā', 'etaṃ', 'ete'], answer: 1,
        explain: 'eso(남성) · esā(여성) · etaṃ(중성). ete는 남성 복수예요.' },
    ],
  },
  'declension-as': {
    title: '-as 어간 (mano, manasā)',
    source: 'Dhammapada 1',
    verse: 'Manasā ce paduṭṭhena, bhāsati vā karoti vā',
    verseKo: '만약 더럽혀진 마음으로 말하거나 행동하면',
    explanation: [
      { title: '-as 어간이란', content: 'mano(마음)의 원래 어간은 manas입니다.\n주격은 -o로 끝나 남성 -a 어간처럼 보이지만, 몇몇 격에 -as- 가 드러나요.\n\n같은 무리: ceto(마음, cetas), vaco(말, vacas), tapo(고행, tapas), yaso(명성, yasas), tejo(불, 위력, tejas), siro(머리, siras)' },
      { title: '남성일까, 중성일까?', content: '문헌마다 달라요.\n· 『삿다니띠』(1154년, 미얀마): mano를 오로지 남성으로 봐요. \'mano anicco, mano dukkho\'처럼 남성 서술어와 쓰인 경전 예가 근거예요 (빠다말라 134쪽). 중성 꾸밈말이 붙은 예(dukkhaṃ vaco, avanataṃ siro)는 \'성 바뀜(liṅgavipallāsa)\'으로 풀어요 (135쪽).\n· 『아비다나빠디삐까』(12세기, 스리랑카) 152게송: \'Cittaṃ ceto mano nitthī\' — nitthī(여성이 아님)는 남성·중성 두 성을 뜻해요. 미얀마 『삼장 빠알리-미얀마 사전』도 표제어 mana에 \'(ပု၊န) 남성·중성\'을 적고, 풀이 \'manati jānātīti mano\'와 용례가 모두 -o 꼴 mano를 다뤄요. 따로 있는 중성 낱말이 아니라 mano 하나가 두 성으로 쓰인다는 뜻이에요. 이 사전은 낱말을 \'mana + a\'(-a 어간)로 분석하고 산스끄리뜨 manas는 견줌으로만 적어요. 빠알리 문법서도 \'manas 어간\'이라 하지 않고 mano 무리(manogaṇa)로 다뤄요(『깟짜야나 문법』 181).\n· 상윳따 니까야 주석서(SN 1.24 해설, 1권 49쪽)는 산문에서 mano를 중성으로 다뤄요: \'kataraṃ taṃ mano … etaṃ mano na nivāretabbaṃ\'.\n· 『담마상가니 주석서』(184쪽)의 마음 풀이 \'Ārammaṇaṃ minamānaṃ jānātīti mano\'(대상을 재면서 아는 것이 마노)에서 minamānaṃ(재는)도 주어 mano에 맞춘 중성이에요. 남성이라면 minamāno여야 해요. 산문이라 운율 때문으로 볼 수 없어요(『마하닛데사 주석서』에도 같은 구절이 있어요).\n· 사람(manussa)이라는 말의 풀이에서도: \'Mano ussannamassāti manusso\'(『아비다나빠디삐까 복주석서』 164쪽), \'mano ussannaṃ etesanti manussā\'(『아비담맛타위바위니 띠까』 162쪽) — ussannaṃ(높은)이 중성 꼴이에요.\n· 『삿다니띠』도 \'마음\'을 뜻하는 중성 낱말이 경전에 있다는 것은 인정해요. 법구경 96 \'Santaṃ tassa manaṃ hoti\'(그의 마음은 고요하다)를 들면서, 이것은 mano 무리가 아니라 cittaṃ처럼 변하는 따로 있는 중성 낱말 manaṃ이라고 풀어요 — \'Manasaddo hi punnapuṃsakavasena dvidhā bhijjati mano manaṃ\'(mana라는 말은 남성 mano와 중성 manaṃ 두 가지로 나뉜다, 빠다말라 134쪽). 그러니 실제로 다투는 것은 -o로 끝나는 mano 꼴 자체(mano, manasā 등)가 중성일 수 있느냐예요.\n· 삼장 본문 게송에도 mano에 중성 말이 붙은 예가 있어요. \'niccaṃ ubbiggamidaṃ mano\'(이 마음은 늘 두려워 떤다, SN 2.17 수브라흐마 경, 상윳따 니까야 1권 52쪽) — 남성이라면 ayaṃ·ubbiggo여야 하는데 idaṃ·ubbiggaṃ(중성)이에요. \'Mano dantaṃ pathaṃ neti\'(Ja 545, 자따까 2권 274쪽)도 주석서가 \'manopi dantaṃ nibbisevanaṃ\'(길들여져 고분고분한 마음)이라고 풀어요(자따까 주석서 7권 148쪽). 다만 둘 다 게송이라 \'성 바뀜\'으로 볼 여지가 있어요.\n· 같은 자리에서 판본마다 mano와 manaṃ이 바뀌기도 해요. 아빠다나 삘린다왓차 장로 편은 \'ubhinnaṃ ekato manaṃ\'(29게송)과 \'ubhinnaṃ ekato mano\'(31게송)로 같은 구를 두 꼴로 적고, 6차 결집본 판본 주석에 따르면 스리랑카·태국판은 31게송도 manaṃ으로 적어요. 두 꼴을 같은 낱말로 여긴 흔적이에요.\n· 그래서 이 앱의 낱말 카드는 꾸밈말·서술어로 성이 드러나면 그 성을(Mano āditto → 남성), 드러나지 않으면 \'남성/중성\'으로 적어요.\n\n참고 — 언어학의 설명(빠알리 문헌의 설명은 아님): 이 무리 낱말(manas·cetas·vacas·tapas·tejas·siras·yasas·tamas)은 산스끄리뜨에서 모두 중성 -as 명사였어요. 빠알리어에서 끝소리 -as가 -o로 바뀌어 남성 주격(dhammo·puriso)과 꼴이 같아지자 점점 남성처럼 쓰였고, 옛 중성 쓰임이 paramaṃ tapo(Dhp 184) 같은 표현에 남았어요. 문법서가 \'성 바뀜\'이라 부르는 현상은 역사로 보면 남성으로 넘어가는 중에 남은 중성의 흔적이에요.' },
      { title: 'Manasā ce paduṭṭhena', content: 'Manasā = 마음으로 (manas 단수 도구격 -asā)\nce = 만약 ~이면\npaduṭṭhena = 더럽혀진 (paduṭṭha 단수 도구격 — manasā를 꾸밈)\nbhāsati vā karoti vā = 말하거나 행동하거나\n\n※ 형용사 paduṭṭhena는 -a 어간 꼴(-ena)이지만 같은 도구격이라 manasā와 짝이 돼요.' },
      { title: '-as 꼴이 드러나는 곳', content: '도구격 -asā: manasā, cetasā, vacasā, sirasā, tejasā\n여격·소유격 -aso: manaso, cetaso\n처소격 -asi: manasi (manasi karoti → 마음에 잡도리하다, 주의를 기울이다)\n\n그 밖의 격과 복수는 대개 -a 어간처럼 변해요(manena, mane, manā …).' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'mano', 'manā'],
        ['목적격', 'mano, manaṃ', 'mane'],
        ['도구격', 'manasā, manena', 'manehi'],
        ['여격·소유격', 'manaso, manassa', 'manānaṃ'],
        ['탈격', 'manasā, manamhā', 'manehi'],
        ['처소격', 'manasi, mane', 'manesu'],
        ['호격', 'mano!, mana!', 'manā!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'Manasā 의 격은?', options: ['주격', '도구격 (마음으로)', '처소격'], answer: 1,
        explain: '-asā는 -as 어간의 단수 도구격. ‘마음으로’.' },
      { q: 'mano 의 사전 어간은?', options: ['mana', 'manas', 'mano'], answer: 1,
        explain: 'mano는 -as 어간 manas의 주격 단수예요.' },
      { q: '‘마음에’(단수 처소격)는?', options: ['manasi', 'manaso', 'manasā'], answer: 0,
        explain: 'manasi(처소격). manaso는 여격·소유격, manasā는 도구격·탈격.' },
    ],
  },
  'declension-in': {
    title: '-in 어간 (sukhī, sukhino)',
    source: 'Khuddakapāṭha 9 자애경 (Khp 9)',
    verse: 'Sukhinova khemino hontu, sabbasattā bhavantu sukhitattā.',
    verseKo: '행복하거나 안온하기를, 모든 중생이 행복한 마음이기를',
    explanation: [
      { title: '-in 어간이란', content: '‘~을 지닌 (이)’를 뜻하는 낱말이 많습니다.\nsukhin(행복한), medhāvin(지혜로운), hatthin(코끼리 — 손(코)을 지닌), pāṇin(생명 있는 것), vippaṭisārin(후회하는)\n주격 단수는 -ī: sukhī, medhāvī, hatthī, pāṇī' },
      { title: 'Sukhinova khemino hontu', content: 'Sukhinova = sukhino + va\nsukhino = 행복한 (이들이) — sukhin 복수 주격 -ino\nva = 또는 (vā의 짧은 꼴)\nkhemino = 안온한 (이들이) — khemin 복수 주격\nhontu = ~이기를 (hoti 명령형 3인칭 복수)\n\n-ino는 소유격 단수와 꼴이 같아서 헷갈리기 쉬워요. 여기서는 동사 hontu의 주어라서 주격 복수로 읽어요.' },
      { title: '꼴이 같은 자리', content: '-ino는 세 자리에 나옵니다.\n· 단수 여격·소유격: sukhino (행복한 이의)\n· 복수 주격: sukhino (행복한 이들이)\n· 복수 목적격: sukhino (행복한 이들을)\n\n-ī도 단수 주격(sukhī)와 복수 주격·목적격(sukhī)에 함께 쓰여요.' },
    ],
    table: {
      headers: ['격', '단수', '복수'],
      rows: [
        ['주격', 'sukhī', 'sukhino, sukhī'],
        ['목적격', 'sukhinaṃ, sukhiṃ', 'sukhino, sukhī'],
        ['도구격', 'sukhinā', 'sukhīhi'],
        ['여격', 'sukhino, sukhissa', 'sukhīnaṃ'],
        ['탈격', 'sukhinā, sukhismā', 'sukhīhi'],
        ['소유격', 'sukhino, sukhissa', 'sukhīnaṃ'],
        ['처소격', 'sukhini, sukhismiṃ', 'sukhīsu'],
        ['호격', 'sukhi!', 'sukhino!'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'Sukhinova khemino hontu 의 sukhino 는?', options: ['단수 소유격 ‘행복한 이의’', '복수 주격 ‘행복한 이들이’', '단수 처소격'], answer: 1,
        explain: '동사 hontu(3인칭 복수)의 주어라서 주격 복수예요.' },
      { q: 'hatthī(코끼리)의 사전 어간은?', options: ['hatthi', 'hatthin', 'hattha'], answer: 1,
        explain: 'hatthī는 -in 어간 hatthin의 주격 단수예요.' },
      { q: '-in 어간 단수 주격 어미는?', options: ['-ī', '-o', '-aṃ'], answer: 0,
        explain: 'sukhī, medhāvī, hatthī 처럼 -ī로 끝나요.' },
    ],
  },
}
