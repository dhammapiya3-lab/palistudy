// 기초 다지기 '문장 구조' 추가 과 — 연성, 복합어 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE: Record<string, GrammarLessonData> = {
  sandhi: {
    title: '연성 (낱말이 붙을 때 소리 바뀜)',
    source: 'Dhammapada 1',
    verse: 'Tato naṃ dukkhamanveti, cakkaṃva vahato padaṃ.',
    verseKo: '그로부터 괴로움이 그를 따른다, 수레바퀴가 끄는 (소의) 발을 따르듯이.',
    explanation: [
      { title: '연성(sandhi)이란?', content: '두 낱말이 이어질 때 소리가 바뀌거나 빠지며 한 덩어리로 붙는 것입니다.\n경전에서 낯선 긴 낱말을 만나면, 먼저 연성으로 붙은 것인지 나누어 보세요.' },
      { title: '자주 보는 규칙', content: '① 모음 앞의 ṃ → m: dukkhaṃ + anveti → dukkhamanveti\n② 모음이 겹치면 하나가 빠짐: cakkaṃ + iva → cakkaṃva, dve + ime → dveme\n③ iti → ti: bhikkhavo + iti → bhikkhavo’ti' },
      { title: '경전 속 예', content: 'SN 56.11 Dveme, bhikkhave, antā (이 두 극단이)\n자애경 puttamāyusā = puttaṃ + āyusā\n자애경 ekaputtamanurakkhe = ekaputtaṃ + anurakkhe' },
    ],
    table: {
      headers: ['붙은 꼴', '나누면', '일어난 일'],
      rows: [
        ['dukkhamanveti', 'dukkhaṃ + anveti', 'ṃ → m'],
        ['cakkaṃva', 'cakkaṃ + iva', 'i 빠짐'],
        ['dveme', 'dve + ime', 'e 빠짐'],
        ['bhikkhavo’ti', 'bhikkhavo + iti', 'i 빠짐'],
        ['etadavoca', 'etaṃ + avoca', 'etaṃ의 본디 꼴 etad'],
      ],
      paliCols: [0, 1],
    },
    check: [
      { q: 'dukkhamanveti 를 나누면?', options: ['dukkha + manveti', 'dukkhaṃ + anveti', 'dukkham + veti'], answer: 1,
        explain: '모음(a) 앞에서 ṃ이 m으로 바뀌어 붙었어요. 뜻: 괴로움이 따른다.' },
      { q: 'cakkaṃva 의 va 는 원래 어떤 낱말?', options: ['vā (또는)', 'eva (바로)', 'iva (~처럼)'], answer: 2,
        explain: 'cakkaṃ + iva → i가 빠져 cakkaṃva: 수레바퀴처럼.' },
      { q: 'bhikkhavo’ti 의 ’ti 는?', options: ['iti (~라고)', 'ti (셋)', 'te (그들)'], answer: 0,
        explain: '인용을 끝맺는 iti가 모음 뒤에서 ’ti로 줄었어요: ‘비구들이여’라고.' },
    ],
  },
  compound: {
    title: '복합어 (낱말 + 낱말)',
    source: 'Dhammapada 1',
    verse: 'Manopubbaṅgamā dhammā',
    verseKo: '법들은 마음을 앞세운다',
    explanation: [
      { title: '복합어(samāsa)란?', content: '두 낱말 이상이 하나로 묶인 낱말입니다.\n앞 낱말은 보통 격어미 없이 어간 그대로 오고, 끝 낱말에만 격어미가 붙습니다.\n예: buddha(어간) + sāsanaṃ → buddhasāsanaṃ (부처님의 가르침)' },
      { title: '나누는 요령', content: '① 끝 낱말의 격어미로 문장 속 역할을 봅니다.\n② 앞 낱말과 끝 낱말의 관계(~의, ~인, ~와, ~을 지닌)를 찾습니다.\n③ 연성이 함께 일어난 곳도 있어요: mano(manas, 마음이 복합어 앞에서 쓰는 꼴) + pubbaṅgamā' },
      { title: '소유 복합어 manopubbaṅgamā', content: '"마음을 앞세운 (것들)" — 복합어 전체가 다른 낱말(dhammā)을 꾸미는 형용사처럼 쓰입니다.' },
    ],
    table: {
      headers: ['종류', '예', '나누면', '뜻'],
      rows: [
        ['의존 (tappurisa)', 'buddhasāsana', 'buddhassa sāsanaṃ', '부처님의 가르침'],
        ['동격 (kammadhāraya)', 'sammāsambuddha', 'sammā + sambuddha', '완전하게 스스로 깨달은 분'],
        ['수 (digu)', 'pañcasīla', 'pañca + sīla', '다섯 가지 계'],
        ['병렬 (dvanda)', 'samaṇabrāhmaṇā', 'samaṇā ca brāhmaṇā ca', '사문들과 바라문들'],
        ['소유 (bahubbīhi)', 'manopubbaṅgamā', 'mano + pubbaṅgamā', '마음을 앞세운 (것들)'],
        ['불변 (abyayībhāva)', 'yathābhūtaṃ', 'yathā + bhūtaṃ', '있는 그대로'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'buddhasāsana 에서 두 낱말의 관계는?', options: ['부처님과 가르침 (~와)', '부처님의 가르침 (~의)', '부처님인 가르침 (~인)'], answer: 1,
        explain: '앞 낱말이 소유격(buddhassa)으로 풀리는 격한정 복합어입니다.' },
      { q: 'samaṇabrāhmaṇā 는 어떤 복합어?', options: ['수 복합어', '불변 복합어', '병렬 (A와 B)'], answer: 2,
        explain: 'samaṇā ca brāhmaṇā ca — 두 낱말을 ‘~와’로 나란히 묶은 병렬 복합어.' },
      { q: '복합어에서 격어미가 붙는 곳은 보통?', options: ['끝 낱말', '앞 낱말', '모든 낱말'], answer: 0,
        explain: '앞 낱말은 어간 그대로, 끝 낱말에만 격어미가 붙어요.' },
    ],
  },
}
