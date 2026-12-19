// 빠알리어 점자 배우기 — 11개 과(선택 과정, 단순 화면에만). 계획: 프로젝트 문서 「palistudy 단순 화면(시각장애인용) 계획」
// 1~7과 글자 41자(프라이머 '자모와 발음'과 같은 차례) → 8과 부호 → 9과 한국어 사이의 빠알리어 → 10과 낱말 → 11과 게송.
// 예시 낱말은 경전에 자주 나오는 낱말 가운데 그 과 글자가 든 것(운영자 결정 2026-12-13). 아직 안 배운 글자가 섞일 수 있어
// 과 소개 끝에 '모르는 글자는 글자 화면에서 점을 들으세요' 안내를 붙임(course.ts). 뜻은 두 앱 낱말 카드와 같게.

export type BWord = { pali: string; meaning: string; note?: string }

/** 글자표에 없는 설명 칸(8·9과) — 칸 목록을 그대로 보여 주고 읽어 줌 */
export type BShow = { say: string; text?: string; cells?: number[][] }

export type BLesson = {
  id: string
  no: number
  title: string
  /** 과 소개(첫 줄) */
  intro: string
  /** 이 과에서 배우는 글자(DOTS 키) 또는 부호(MARKS 키) */
  letters: string[]
  /** 짝 비교 — [글자, 글자, 도움말]. 점 번호는 화면이 붙임(도움말에는 로마자를 쓰지 않음 — 낭독기 조사가 어긋나지 않게) */
  pairs: [string, string, string][]
  /** 주의할 점 */
  notes?: string[]
  /** 칸으로 보여 줄 설명(부호·로마자표) */
  shows?: BShow[]
  words: BWord[]
  /** 낱말 맞히기 문제에 쓸 낱말(없으면 words 가운데 한 낱말인 것) */
  quizWords?: string[]
  /** 쓰기 연습 — 글자·낱말 */
  write: string[]
}

export const B_LESSONS: BLesson[] = [
  {
    id: 'b01', no: 1, title: '모음', letters: ['a', 'ā', 'i', 'ī', 'u', 'ū', 'e', 'o'],
    intro: '빠알리어 점자는 한 글자를 한 칸에 씁니다. 한 칸은 여섯 점이고, 왼쪽 줄 위에서 아래로 1점 2점 3점, 오른쪽 줄 위에서 아래로 4점 5점 6점입니다. 빠알리어 점자는 영어 점자 알파벳을 바탕으로 합니다. 영어 알파벳에도 있는 21자는 영어 점자와 같은 칸이고, 빠알리어에만 있는 20자만 따로 정한 칸입니다. 20자는 긴 모음 셋, 위나 아래에 점이나 물결이 붙은 글자 일곱, 숨소리 글자 열입니다. 이 과에서는 모음 여덟 글자를 배웁니다.',
    pairs: [
      ['a', 'ā', '짧은 소리와 긴 소리의 모양이 전혀 다르니 소리 길이와 함께 외우세요.'],
      ['i', 'e', '서로 좌우가 뒤집힌 모양입니다.'],
      ['o', 'u', '마지막 점 하나만 다릅니다.'],
    ],
    notes: ['한글 점자를 아시는 분은 특히 u(1점 3점 6점)를 조심하세요. 한글로는 모음 ㅗ라서 소리 오가 떠오르지만, 빠알리어로는 우입니다.'],
    words: [{ pali: 'evaṃ', meaning: '이렇게' }, { pali: 'idha', meaning: '여기서' }, { pali: 'upāsaka', meaning: '남자 재가신도' }],
    write: ['a', 'ā', 'i', 'ī', 'u', 'ū', 'e', 'o'],
  },
  {
    id: 'b02', no: 2, title: '목구멍소리', letters: ['k', 'kh', 'g', 'gh', 'ṅ'],
    intro: '목구멍 자리에서 나는 다섯 소리 k, kh, g, gh, ṅ을 배웁니다. kh와 gh처럼 숨소리가 붙은 글자도 한 칸에 씁니다.',
    pairs: [
      ['k', 'kh', '숨소리 글자는 숨 없는 글자에 점을 더한 모양이 아니니 따로 외우세요.'],
      ['g', 'gh', '숨소리 글자는 따로 외우세요.'],
      ['ṅ', 'ā', '마지막 점 하나만 다릅니다.'],
    ],
    words: [{ pali: 'kāya', meaning: '몸' }, { pali: 'magga', meaning: '길, 도' }, { pali: 'saṅgha', meaning: '상가, 승가' }, { pali: 'dukkha', meaning: '괴로움' }],
    write: ['k', 'kh', 'g', 'gh', 'ṅ', 'kāya', 'saṅgha'],
  },
  {
    id: 'b03', no: 3, title: '입천장소리', letters: ['c', 'ch', 'j', 'jh', 'ñ'],
    intro: '입천장 자리에서 나는 다섯 소리 c, ch, j, jh, ñ을 배웁니다.',
    pairs: [
      ['c', 'ch', '1점은 같고 둘째 점이 다릅니다.'],
      ['j', 'jh', '숨소리 글자는 따로 외우세요.'],
      ['ñ', 'ī', '5점은 같고 왼쪽 점이 2점인지 3점인지만 다릅니다.'],
    ],
    notes: ['jh(3점 5점 6점)는 한국어 문장 속에서 빠알리어가 시작될 때 쓰는 로마자표와 같은 칸입니다. 낱말 가운데 나오면 jh로 읽습니다. 예: majjhimā. 9과에서 다시 다룹니다.'],
    words: [{ pali: 'citta', meaning: '마음' }, { pali: 'jāti', meaning: '태어남' }, { pali: 'micchā', meaning: '그릇된' }, { pali: 'ñāṇa', meaning: '앎, 지혜' }],
    write: ['c', 'ch', 'j', 'jh', 'ñ', 'citta', 'micchā'],
  },
  {
    id: 'b04', no: 4, title: '혀말음소리', letters: ['ṭ', 'ṭh', 'ḍ', 'ḍh', 'ṇ'],
    intro: '혀끝을 뒤로 말아 올려 내는 다섯 소리 ṭ, ṭh, ḍ, ḍh, ṇ을 배웁니다. 글자 아래에 점이 찍힌 글자들입니다.',
    pairs: [
      ['ṭ', 'ṭh', '3점이 있고 없고의 차이입니다.'],
      ['ḍ', 'ḍh', '숨소리 글자는 여섯 점 모두입니다.'],
      ['ṇ', 'ṭ', '2점이 있고 없고의 차이입니다.'],
    ],
    notes: ['ṇ(3점 4점 5점 6점)은 숫자 앞에 쓰는 수표와 같은 칸입니다. 그래서 ṇ 뒤에 a가 오면 숫자 1처럼 보입니다. 예: guṇa, saraṇaṃ. 숫자가 아니라 낱말 속 글자라는 것을 앞뒤로 판단하세요.'],
    words: [{ pali: 'paṭicca', meaning: '의지하여' }, { pali: 'aṭṭha', meaning: '여덟' }, { pali: 'piṇḍapāta', meaning: '탁발 음식' }, { pali: 'guṇa', meaning: '덕, 공덕' }],
    write: ['ṭ', 'ṭh', 'ḍ', 'ḍh', 'ṇ', 'paṭicca', 'guṇa'],
  },
  {
    id: 'b05', no: 5, title: '잇소리', letters: ['t', 'th', 'd', 'dh', 'n'],
    intro: '혀끝을 윗니 뒤에 대고 내는 다섯 소리 t, th, d, dh, n을 배웁니다. 4과의 혀말음소리와 짝을 이룹니다.',
    pairs: [
      ['t', 'ṭ', '혀말음 글자는 잇소리 글자에 6점을 더한 모양입니다.'],
      ['th', 'ṭh', '왼쪽 점이 1점인지 2점인지만 다릅니다.'],
      ['n', 'ṇ', '1점과 6점이 서로 바뀐 모양입니다.'],
    ],
    notes: ['겹자음은 글자마다 한 칸씩 씁니다. citta는 t를 두 번, buddha처럼 d 뒤에 dh가 오면 d 한 칸과 dh 한 칸을 씁니다.'],
    words: [{ pali: 'dhamma', meaning: '담마, 법' }, { pali: 'dāna', meaning: '보시' }, { pali: 'nibbāna', meaning: '열반' }, { pali: 'tathāgata', meaning: '여래' }],
    write: ['t', 'th', 'd', 'dh', 'n', 'dhamma', 'dāna'],
  },
  {
    id: 'b06', no: 6, title: '입술소리', letters: ['p', 'ph', 'b', 'bh', 'm'],
    intro: '두 입술로 내는 다섯 소리 p, ph, b, bh, m을 배웁니다.',
    pairs: [
      ['p', 'ph', '숨소리 글자는 따로 외우세요.'],
      ['b', 'bh', '왼쪽 줄 위 두 점과 오른쪽 줄 위 두 점입니다.'],
      ['m', 'n', '5점이 있고 없고의 차이입니다.'],
    ],
    words: [{ pali: 'buddha', meaning: '부처님, 깨달은 분' }, { pali: 'bhikkhu', meaning: '비구' }, { pali: 'bhāvanā', meaning: '수행, 닦음' }, { pali: 'phala', meaning: '결실, 과' }],
    write: ['p', 'ph', 'b', 'bh', 'm', 'buddha', 'bhikkhu'],
  },
  {
    id: 'b07', no: 7, title: '나머지 글자', letters: ['y', 'r', 'l', 'v', 's', 'h', 'ḷ', 'ṃ'],
    intro: '남은 여덟 글자 y, r, l, v, s, h, ḷ, ṃ을 배웁니다. 이 과를 마치면 빠알리 글자 41자를 모두 배운 것입니다.',
    pairs: [
      ['r', 'v', '마지막 점 하나만 다릅니다.'],
      ['s', 't', '5점이 있고 없고의 차이입니다.'],
      ['ḷ', 'bh', '6점이 있고 없고의 차이입니다.'],
      ['ṃ', 'kh', '6점은 같고 위 점이 5점인지 4점인지만 다릅니다.'],
    ],
    notes: ['이 글자는 책에 따라 엠 아래가 아니라 위에 점을 찍어 적기도 합니다. 점자는 어느 쪽이든 5점 6점 한 칸입니다.'],
    words: [{ pali: 'sīla', meaning: '계, 계행' }, { pali: 'mettā', meaning: '자애' }, { pali: 'saṃsāra', meaning: '윤회' }, { pali: 'vipassanā', meaning: '위빳사나, 통찰' }, { pali: 'veḷuvana', meaning: '대나무 숲, 죽림' }],
    write: ['y', 'r', 'l', 'v', 's', 'h', 'ḷ', 'ṃ', 'sīla', 'mettā', 'saṃsāra'],
  },
  {
    id: 'b08', no: 8, title: '대문자표와 문장부호', letters: ['cap', '’', ',', ';', '.'],
    intro: '대문자 앞에 쓰는 대문자표와, 게송에 나오는 문장부호를 배웁니다.',
    pairs: [
      [',', ';', '3점이 있고 없고의 차이입니다.'],
      ['’', 'cap', '둘 다 점 하나입니다. 왼쪽 아래인지 오른쪽 아래인지 가리세요.'],
    ],
    notes: [
      '대문자표는 대문자 바로 앞에 한 칸을 씁니다. Buddho는 대문자표, b, u, d, dh, o 여섯 칸입니다.',
      '생략 부호는 두 낱말이 이어지며 모음 하나가 빠진 자리를 보여 줍니다. buddho’ti는 buddho 뒤에 iti가 오면서 iti의 첫 모음 i가 빠진 것입니다. iti의 뜻은 우리말 「~라고」입니다.',
      '한글 점자에서 작은따옴표는 두 칸이지만, 빠알리어 생략 부호는 3점 한 칸으로 씁니다.',
    ],
    words: [{ pali: 'Buddho', meaning: '부처님은' }, { pali: 'buddho’ti', meaning: '부처님이라고', note: 'buddho 더하기 iti, iti의 i가 빠짐' }],
    write: ['Buddho', 'buddho’ti', 'Namo tassa.'],
  },
  {
    id: 'b09', no: 9, title: '한국어 사이의 빠알리어', letters: [],
    intro: '한국어 문장 속에 빠알리어가 섞이면, 빠알리어 앞에 로마자표(3점 5점 6점), 뒤에 로마자 종료표(2점 5점 6점)를 씁니다. 「한국 점자 규정」 제28항입니다.',
    pairs: [],
    shows: [
      { say: '로마자표, 3점 5점 6점. 여기부터 빠알리어라는 표시입니다.', cells: [[3, 5, 6]] },
      { say: '로마자 종료표, 2점 5점 6점. 여기서 빠알리어가 끝난다는 표시입니다.', cells: [[2, 5, 6]] },
      { say: '낱말 풀이 줄 mettā 쌍점 자애: 로마자표, mettā, 종료표, 띄고, 한글 쌍점(5점, 2점), 띄고 한글 뜻.', cells: [[3, 5, 6], [1, 3, 4], [1, 5], [2, 3, 4, 5], [2, 3, 4, 5], [3, 4, 5], [2, 5, 6], [], [5], [2]] },
      { say: '괄호 안의 빠알리어 (Mettā)는 괄호가 끝을 알려 주므로 종료표를 쓰지 않습니다(제34항).' },
      { say: '게송처럼 문단 전체가 빠알리어이면 로마자표와 종료표를 쓰지 않습니다(제29항).' },
    ],
    notes: [
      'jh도 3점 5점 6점이라 로마자표와 같은 칸입니다. 낱말 첫머리에 나오면 로마자표, 낱말 가운데 나오면 jh로 읽습니다.',
      '마침표와 로마자 종료표는 둘 다 2점 5점 6점입니다. 빠알리어가 마침표로 끝나면 마침표 뒤에 종료표를 따로 쓰지 않습니다(제33항).',
    ],
    words: [],
    write: [],
  },
  {
    id: 'b10', no: 10, title: '낱말 읽기', letters: [],
    intro: '배운 글자로 낱말을 읽습니다. 한 칸으로 쓰는 숨소리 글자 열 가지와, 두 칸으로 쓰는 글자 묶음을 가려 읽는 연습을 합니다.',
    pairs: [],
    notes: [
      '한 칸으로 묶는 것은 kh, gh, ch, jh, ṭh, ḍh, th, dh, ph, bh 열 가지뿐입니다.',
      'ṇh, mh, ñh, vh, yh, lh, ḷh는 두 칸입니다. 예: taṇhā는 t, a, ṇ, h, ā 다섯 칸.',
      '겹자음 kkh, tth는 앞 글자 한 칸과 숨소리 글자 한 칸입니다. 예: dukkha는 d, u, k, kh, a.',
    ],
    words: [
      { pali: 'dukkha', meaning: '괴로움' }, { pali: 'attha', meaning: '뜻, 이로움' },
      { pali: 'taṇhā', meaning: '갈애' }, { pali: 'jivhā', meaning: '혀' },
      { pali: 'yassā’nubhāvato', meaning: '그분의 위력으로', note: 'yassā 더하기 anubhāvato, anubhāvato의 a가 빠짐' },
    ],
    write: ['dukkha', 'taṇhā', 'jivhā'],
  },
  {
    id: 'b11', no: 11, title: '게송 읽기, 삼귀의와 오계', letters: [],
    intro: '삼귀의와 오계를 점자로 읽고 씁니다. 문단 전체가 빠알리어라 로마자표 없이 씁니다. 뜻과 소리는 경전으로 배우기의 삼귀의 과와 오계 과에서 배울 수 있습니다.',
    pairs: [],
    notes: ['saraṇaṃ의 ṇa는 수표 뒤 a처럼 보여 숫자 1로 읽기 쉽습니다. 낱말 가운데 있으니 ṇ입니다.'],
    words: [
      { pali: 'Buddhaṃ saraṇaṃ gacchāmi.', meaning: '저는 붓다께 귀의합니다.' },
      { pali: 'Dhammaṃ saraṇaṃ gacchāmi.', meaning: '저는 담마에 귀의합니다.' },
      { pali: 'Saṅghaṃ saraṇaṃ gacchāmi.', meaning: '저는 상가에 귀의합니다.' },
      { pali: 'Pāṇātipātā veramaṇī sikkhāpadaṃ samādiyāmi.', meaning: '살아 있는 생명을 죽이지 않는 계를 받들겠습니다.' },
      { pali: 'Adinnādānā veramaṇī sikkhāpadaṃ samādiyāmi.', meaning: '주지 않은 것을 취하지 않는 계를 받들겠습니다.' },
      { pali: 'Kāmesu micchācārā veramaṇī sikkhāpadaṃ samādiyāmi.', meaning: '감각적 욕망들에서 삿된 행을 하지 않는 계를 받들겠습니다.' },
      { pali: 'Musāvādā veramaṇī sikkhāpadaṃ samādiyāmi.', meaning: '거짓말하지 않는 계를 받들겠습니다.' },
      { pali: 'Surāmerayamajjapamādaṭṭhānā veramaṇī sikkhāpadaṃ samādiyāmi.', meaning: '방일의 원인이 되는 곡주·과실주·취하게 하는 것을 마시지 않는 계를 받들겠습니다.' },
    ],
    quizWords: ['Buddhaṃ', 'saraṇaṃ', 'gacchāmi', 'veramaṇī', 'sikkhāpadaṃ', 'samādiyāmi'],
    write: ['Buddhaṃ', 'saraṇaṃ', 'gacchāmi'],
  },
]
