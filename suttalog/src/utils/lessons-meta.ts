// 13개 경전 과(課)의 메타 정보 — 이름·순서·아이콘의 단일 출처(SSOT).
// 홈, 온보딩, 학습맵, 복습, 메모, ScriptureLearn 등 경전 이름이 필요한 곳은 모두 여기서 가져온다.

export type LessonMeta = {
  title: string
  subtitle: string
  source: string
  icon: string
}

// 학습맵 순서(제1과 → 제13과) — 과 ID는 그대로 두고 보여 주는 순서·번호만 정함.
// 귀에 익은 독송문을 먼저(제1~8과), 이어서 경전 읽기(제9~13과).
// 가장 긴 대념처경을 맨 끝에 — 제12과 불타오름 경, 제13과 대념처경 (운영자 결정 2026-12-29).
export const LESSON_ORDER = [
  'namo', 'trisarana', 'pancasila', 'atthasila', 'tisarana-guna', 'metta', 'mangala', 'ratana',
  'sn45-8', 'sn56-11', 'sn22-59', 'sn35-28', 'mn10',
] as const

/** 학습맵의 두 갈래 묶음 */
export const LESSON_GROUPS: { key: string; title: string; desc: string; icon: string; ids: readonly string[] }[] = [
  { key: 'chant', title: '독송문 먼저', icon: '🙏', desc: '예불 때 귀에 익은 글부터 — 뜻을 알고 외워요',
    ids: ['namo', 'trisarana', 'pancasila', 'atthasila', 'tisarana-guna', 'metta', 'mangala', 'ratana'] },
  { key: 'sutta', title: '경전 읽기', icon: '📜', desc: '부처님 말씀을 처음부터 끝까지 빠짐없이',
    ids: ['sn45-8', 'sn56-11', 'sn22-59', 'sn35-28', 'mn10'] },
]

/** 독송문 과 — '외우기' 모드가 있는 과 */
export const RECITE_LESSONS: readonly string[] = LESSON_GROUPS[0].ids

export function isReciteLesson(id: string): boolean {
  return RECITE_LESSONS.includes(canonicalLessonId(id))
}

/** 이 과 전에 보면 좋은 기초 다지기 레슨 (학습맵 카드에 연결 표시)
 *  기초 다지기 순서대로 적고, 카드에는 아직 안 본 것 중 첫째 하나만 보여 준다. */
export type LessonPrereq = { kind: 'vocab' | 'grammar' | 'reading'; id: string; label: string }
export const LESSON_PREREQ: Record<string, LessonPrereq[]> = {
  'namo':          [{ kind: 'grammar', id: 'declension-ant', label: '-ant 어간 (bhagavato)' }],
  'trisarana':     [{ kind: 'vocab', id: 'refuge', label: '삼보 낱말' },
                    { kind: 'vocab', id: 'ordinals', label: '서수 (dutiyampi)' },
                    { kind: 'grammar', id: 'nom-acc', label: '주격과 목적격' },
                    { kind: 'grammar', id: 'case-accusative', label: '목적격의 쓰임 (saraṇaṃ gacchāmi)' },
                    { kind: 'grammar', id: 'person-more', label: '1·2인칭 동사 (gacchāmi)' }],
  'pancasila':     [{ kind: 'grammar', id: 'declension-a', label: '격변화' }],
  'atthasila':     [{ kind: 'grammar', id: 'declension-a', label: '격변화' }],
  'tisarana-guna': [{ kind: 'grammar', id: 'derivation', label: '파생 접미사 (sandiṭṭhiko)' },
                    { kind: 'grammar', id: 'declension-ant', label: '-ant 어간 (bhagavā)' },
                    { kind: 'reading', id: 'itipiso', label: 'Itipi so 정형구 독해' },
                    { kind: 'vocab', id: 'ariya-puggala', label: '네 부류의 성자 (aṭṭha purisapuggalā)' }],
  'metta':         [{ kind: 'vocab', id: 'appamanna', label: '네 가지 한량없는 마음 (mettā)' },
                    { kind: 'grammar', id: 'declension-in', label: '-in 어간 (sukhino)' },
                    { kind: 'grammar', id: 'imperative', label: '명령형·원망형' },
                    { kind: 'grammar', id: 'optative', label: '원망형·조건 (bhāvaye)' }],
  'mangala':       [{ kind: 'vocab', id: 'family', label: '가족 낱말 (mātāpitu)' },
                    { kind: 'grammar', id: 'derivation', label: '파생 접미사 (kataññutā)' },
                    { kind: 'grammar', id: 'comparison', label: '비교·최상 (uttamaṃ)' },
                    { kind: 'reading', id: 'evam', label: 'Evaṃ me sutaṃ 정형구' }],
  'ratana':        [{ kind: 'grammar', id: 'relative', label: '관계대명사 (yāni)' },
                    { kind: 'grammar', id: 'declension-a', label: '격변화' },
                    { kind: 'grammar', id: 'pronoun-ya-ka', label: '관계대명사의 격변화 (yāni)' },
                    { kind: 'grammar', id: 'sabba', label: 'sabba의 격변화 (sabbeva)' },
                    { kind: 'vocab', id: 'ariya-puggala', label: '네 부류의 성자 (puggalā aṭṭha)' },
                    { kind: 'vocab', id: 'gati', label: '다섯 갈 곳 (catūhapāyehi)' }],
  'sn45-8':        [{ kind: 'vocab', id: 'eightfold', label: '팔정도 낱말' },
                    { kind: 'grammar', id: 'future', label: '미래형 (desessāmi)' },
                    { kind: 'grammar', id: 'passive', label: '수동태 (vuccati)' },
                    { kind: 'reading', id: 'evam', label: 'Evaṃ me sutaṃ 정형구' }],
  'sn56-11':       [{ kind: 'vocab', id: 'eightfold', label: '팔정도 낱말' },
                    { kind: 'grammar', id: 'numerals', label: '수사의 격변화 (dveme)' },
                    { kind: 'grammar', id: 'agreement', label: '형용사 일치 (majjhimā paṭipadā)' },
                    { kind: 'grammar', id: 'aorist-more', label: '과거형 더 보기 (udapādi)' },
                    { kind: 'grammar', id: 'prefixes', label: '동사 접두사 (abhiññāya)' },
                    { kind: 'reading', id: 'sn56-11', label: '초전법륜경 첫 부분 독해' },
                    { kind: 'reading', id: 'sacca-three', label: '일어남·사라짐·길의 진리 독해' }],
  'sn22-59':       [{ kind: 'vocab', id: 'khandha', label: '오온 낱말' },
                    { kind: 'grammar', id: 'sandhi-more', label: '연성 더 보기 (nesohamasmi)' },
                    { kind: 'grammar', id: 'negative-prefix', label: '부정 접두사 (anattā)' },
                    { kind: 'grammar', id: 'question', label: '의문문과 인용' },
                    { kind: 'grammar', id: 'declension-an', label: '-an 어간 (attā)' },
                    { kind: 'grammar', id: 'case-nom-voc', label: '주격·호격의 쓰임 (bhante)' },
                    { kind: 'reading', id: 'anatta-qa', label: '무아의 문답 독해' },
                    { kind: 'reading', id: 'aditta', label: '불타오름 경 독해 (nibbindati)' }],
  'mn10':          [{ kind: 'vocab', id: 'satipatthana', label: '네 가지 마음챙김의 확립 낱말' },
                    { kind: 'vocab', id: 'elements', label: '네 가지 요소' },
                    { kind: 'vocab', id: 'nivarana', label: '다섯 장애 낱말' },
                    { kind: 'vocab', id: 'bojjhanga', label: '일곱 깨달음 요소 낱말' },
                    { kind: 'grammar', id: 'simile', label: '비유 (seyyathāpi)' },
                    { kind: 'grammar', id: 'declension-neuter-iu', label: '중성 -u·여성 -u 어간 (dhātu)' },
                    { kind: 'grammar', id: 'case-dative', label: '여격의 쓰임 (visuddhiyā)' },
                    { kind: 'grammar', id: 'present-participle', label: '현재분사 (gacchanto)' },
                    { kind: 'reading', id: 'evam', label: 'Evaṃ me sutaṃ 정형구' },
                    { kind: 'vocab', id: 'vedana-three', label: '세 가지 느낌 (sukhaṃ vedanaṃ)' },
                    { kind: 'vocab', id: 'ayatana', label: '여섯 감각 장소와 대상 (cakkhuñca pajānāti)' }],
  'sn35-28':       [{ kind: 'reading', id: 'aditta', label: '불타오름 경 독해 (Sabbaṃ ādittaṃ)' },
                    { kind: 'vocab', id: 'ayatana', label: '여섯 감각 장소와 대상 (cakkhu·rūpā)' },
                    { kind: 'vocab', id: 'vedana-three', label: '세 가지 느낌 (sukhaṃ vā dukkhaṃ vā)' }],
}

export const LESSON_META: Record<string, LessonMeta> = {
  'namo':          { title: '나모땃사',     subtitle: '세존께 경배',                    source: '전통 예경문', icon: '🙏' },
  'trisarana':     { title: '삼귀의',       subtitle: '붓다·담마·상가에 귀의',          source: 'Khp 1',      icon: '🪷' },
  'pancasila':     { title: '오계',         subtitle: '다섯 가지 수행 규칙',            source: 'AN 8.39',    icon: '📿' },
  'atthasila':     { title: '팔계',         subtitle: '포살일의 여덟 가지 계',          source: 'Khp 2 · AN 8.41', icon: '🌕' },
  'tisarana-guna': { title: '삼보공덕',     subtitle: '붓다·담마·상가의 공덕',          source: 'AN 11.12',   icon: '🙏' },
  'sn45-8':        { title: '도분별경',     subtitle: '팔정도 각 항목 분석',            source: 'SN 45.8',    icon: '📐' },
  'mangala':       { title: '축복경',       subtitle: '최상의 축복 38가지',             source: 'Snp 2.4',    icon: '🌸' },
  'sn56-11':       { title: '초전법륜경',   subtitle: '사성제와 팔정도 · 첫 설법',     source: 'SN 56.11',   icon: '☸️' },
  'metta':         { title: '자애경',       subtitle: '자애의 마음 수행',               source: 'Khp 9',      icon: '💛' },
  'sn22-59':       { title: '무아의 특징경', subtitle: '오온과 무아',                   source: 'SN 22.59',   icon: '🔍' },
  'ratana':        { title: '보배경',       subtitle: '삼보의 공덕과 가피',             source: 'Khp 6',    icon: '💎' },
  'mn10':          { title: '대념처경',     subtitle: '마음챙김 확립의 큰 경 · 사념처 전문(全文)', source: 'DN 22', icon: '🧘' },
  'sn35-28':       { title: '불타오름 경', subtitle: '여섯 감각 장소가 불타오름 · 천 비구의 해탈', source: 'SN 35.28', icon: '🔥' },
}

// 예전 ID → 현재 ID (같은 경전을 가리키던 별칭)
export const LESSON_ALIASES: Record<string, string> = {
  'dhp1-alphabet': 'sn56-11',
}

export function canonicalLessonId(lessonId: string): string {
  return LESSON_ALIASES[lessonId] ?? lessonId
}

export function getLessonTitle(lessonId: string): string {
  return LESSON_META[canonicalLessonId(lessonId)]?.title ?? lessonId
}

/** 학습맵 기준 과 번호(1부터). 없으면 0 */
export function lessonNumber(lessonId: string): number {
  return (LESSON_ORDER as readonly string[]).indexOf(canonicalLessonId(lessonId)) + 1
}
