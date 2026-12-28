// 찾기 자료 만들기 — 빌드할 때 각 앱의 scripts/gen-search-index.mts가 부름
// 결과는 앱의 public/search-index.json → 사이트 /primer/search-index.json, /suttalog/search-index.json
// 두 앱이 서로의 파일도 받아 '두 앱 모두' 찾기를 함 (과 내용 전체를 받지 않아도 됨)

/** 낱말: [낱말, 뜻, 한글 발음, 문법(짧게), 원형, 과 id, 단계 번호] */
export type IdxWord = [string, string, string, string, string, string, number]
/** 구절: [빠알리, 번역, 과 id, 단계 번호, 이름('구절 3')] */
export type IdxLine = [string, string, string, number, string]
/** 문법 설명: [제목, 예문, 과 id, 단계 번호] */
export type IdxGram = [string, string, string, number]
/** 해설: [낱말·제목, 뜻, 해설 글(문법 설명·뜻 깊이 이해하기·구절 메모·과 소개 등), 과 id, 단계 번호] */
export type IdxNote = [string, string, string, string, number]

export interface SearchIndex {
  app: 'primer' | 'sutta'
  /** 과 id → 과 이름 */
  lessons: Record<string, string>
  words: IdxWord[]
  lines: IdxLine[]
  grammar: IdxGram[]
  /** 해설 글 — 예전 자료에는 없을 수 있음 */
  notes?: IdxNote[]
}

type LooseStep = { type: string } & Record<string, unknown>
export interface IndexSource { id: string; title: string; steps: LooseStep[] }

const str = (v: unknown) => (typeof v === 'string' ? v : '')

/** 긴 글(문법 설명·구절 번역)은 결과 줄에 보일 첫 부분만 (나머지는 카드에서 봄) */
function shortLine(g: string): string {
  const first = g.trim().split('\n')[0].trim()
  return first.length > 70 ? first.slice(0, 68) + '…' : first
}

type Cmt = { text?: unknown }
/** 카드 한 장의 해설 글 — 문법 칸 둘째 줄부터·문법 설명·불교 해설·뜻 깊이 이해하기(우리말 풀이만)
 *  구절 카드는 구절 아래 메모, 소개 카드는 작은 제목·소개 글 (운영자 요청 2026-12-28 — 화면에 보이는데 찾기에 안 나오던 글) */
function noteText(s: LooseStep): string {
  const parts: string[] = []
  if (s.type === 'teach') {
    parts.push(str(s.grammar).split('\n').slice(1).join('\n'), str(s.formNote), str(s.buddhism))
  } else if (s.type === 'teach-grammar') {
    parts.push(str(s.explanation), str(s.detail))
  } else if (s.type === 'verse') {
    parts.push(str(s.note))
  } else if (s.type === 'intro') {
    parts.push(str(s.subtitle), str(s.description))
  }
  if (Array.isArray(s.cmt)) parts.push(...(s.cmt as Cmt[]).map(c => str(c?.text)))
  // 줄바꿈·겹친 빈칸은 한 칸으로 (찾기 결과에는 앞뒤 글만 한 줄로 보임)
  return parts.map(t => t.trim()).filter(Boolean).join(' ').replace(/\s+/g, ' ')
}

/**
 * 과 목록 → 찾기 자료
 * @param lineKinds 구절로 칠 단계 종류 (경전 앱: verse, 프라이머: verse·speak)
 * @param lineName 구절 이름 앞말 ('구절' / '문장')
 */
export function buildSearchIndex(app: SearchIndex['app'], sources: IndexSource[], lineKinds: string[], lineName: string): SearchIndex {
  const idx: SearchIndex = { app, lessons: {}, words: [], lines: [], grammar: [], notes: [] }
  for (const src of sources) {
    idx.lessons[src.id] = src.title
    const seen = new Set<string>()
    const seenNote = new Set<string>()
    let lineNo = 0
    src.steps.forEach((s, at) => {
      // 단계 번호: 단계에 raw가 있으면 그것(기초 다지기 과), 없으면 목록 자리
      const raw = typeof s.raw === 'number' ? s.raw : at
      // 해설 — 같은 과에서 같은 글은 한 번만 (되풀이 카드)
      const note = noteText(s)
      if (note && !seenNote.has(note)) {
        seenNote.add(note)
        const head = str(s.word).trim() || str(s.title).trim() || str(s.pali).trim().split('\n')[0]
        idx.notes!.push([head, str(s.meaning).trim() || shortLine(str(s.translation)), note, src.id, raw])
      }
      if (s.type === 'teach') {
        const w = str(s.word).trim(), m = str(s.meaning).trim()
        if (!w) return
        // 같은 과에서 같은 낱말·같은 뜻은 한 번만 (구절마다 되풀이한 카드)
        const key = `${w}\u0000${m}`
        if (seen.has(key)) return
        seen.add(key)
        idx.words.push([w, m, str(s.pronKo), shortLine(str(s.grammar)), str(s.baseForm).trim(), src.id, raw])
      } else if (lineKinds.includes(s.type)) {
        const pali = str(s.pali).trim()
        if (!pali) return
        lineNo++
        idx.lines.push([pali, str(s.translation).trim(), src.id, raw, `${lineName} ${lineNo}`])
      } else if (s.type === 'teach-grammar') {
        const t = str(s.title).trim()
        if (t) idx.grammar.push([t, str(s.example).trim(), src.id, raw])
      }
    })
  }
  return idx
}
