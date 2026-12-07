// 내 서재 저장소 — 책갈피한 구절과 직접 붙여넣은 빠알리어 글
// 로그인하면 다른 기기와 맞춤(mergeFrom): 양쪽 것을 모두 남기고, 같은 것은 나중에 고친 쪽, 지운 것은 '<storageKey>-removed'에 적어 되살아나지 않게
// 두 앱(경전으로 배우기·빠알리 프라이머)이 함께 씀. 앱마다 저장 이름(storageKey)만 다름.
export type Bookmark = {
  id: string
  kind: 'lesson' | 'mine'     // lesson: 공부 화면에서 책갈피 / mine: 직접 붙여넣음
  pali: string
  pronKo?: string             // 과 자료의 발음 (붙여넣은 글은 비워 두고 화면에서 자동으로 만듦)
  translation?: string        // 과 자료의 번역 또는 내가 적은 뜻
  note?: string               // 내 메모
  lessonId?: string
  raw?: number                // 과 안의 단계 번호 (그 자리로 돌아가기)
  at: number                  // 저장한 때
  up?: number                 // 마지막으로 고친 때 (기기 맞출 때 나중 것을 남김)
}

export type LessonMark = { lessonId: string; raw: number; pali: string; pronKo?: string; translation?: string }

export type LibraryStore = ReturnType<typeof createLibraryStore>

export function createLibraryStore(storageKey: string) {
  const listeners = new Set<() => void>()
  const removedKey = storageKey + '-removed'
  const TOMB_DAYS = 365 // 지운 기록은 1년 동안만 기억

  function readRemoved(): Record<string, number> {
    try { const v = JSON.parse(localStorage.getItem(removedKey) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {} } catch { return {} }
  }
  function writeRemoved(r: Record<string, number>) {
    const old = Date.now() - TOMB_DAYS * 864e5
    for (const k of Object.keys(r)) if (!(r[k] > old)) delete r[k]
    try { localStorage.setItem(removedKey, JSON.stringify(r)) } catch { /* 무시 */ }
  }
  function markRemoved(id: string) { const r = readRemoved(); r[id] = Date.now(); writeRemoved(r) }
  function unmarkRemoved(id: string) { const r = readRemoved(); if (id in r) { delete r[id]; writeRemoved(r) } }

  function read(): Bookmark[] {
    try {
      const v = JSON.parse(localStorage.getItem(storageKey) || '[]')
      if (!Array.isArray(v)) return []
      return v
        .filter(b => b && typeof b.pali === 'string')
        // 처음 판에서는 책갈피 종류를 'sutta'라고 적었음
        .map(b => (b.kind === 'sutta' ? { ...b, kind: 'lesson' } : b)) as Bookmark[]
    } catch { return [] }
  }

  function write(list: Bookmark[]) {
    try { localStorage.setItem(storageKey, JSON.stringify(list)) } catch { /* 저장 공간 부족 등은 무시 */ }
    listeners.forEach(f => f())
  }

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
  const same = (b: Bookmark, lessonId: string, raw: number) => b.kind === 'lesson' && b.lessonId === lessonId && b.raw === raw

  return {
    read,
    /** 바뀔 때마다 알림 받기 (돌려받은 함수를 부르면 그만 받음) */
    onChange(f: () => void): () => void {
      listeners.add(f)
      return () => { listeners.delete(f) }
    },
    findLesson(lessonId: string, raw: number): Bookmark | undefined {
      return read().find(b => same(b, lessonId, raw))
    },
    /** 공부 화면의 구절을 책갈피에 넣거나 뺌 — 넣었으면 true */
    toggleLesson(m: LessonMark): boolean {
      const list = read()
      const i = list.findIndex(b => same(b, m.lessonId, m.raw))
      if (i >= 0) { const [gone] = list.splice(i, 1); markRemoved(gone.id); write(list); return false }
      list.unshift({ id: newId(), kind: 'lesson', at: Date.now(), ...m })
      write(list)
      return true
    },
    /** 학습 메모 저장소로 쓸 때: 메모 한 개 더하기 (같은 자리에 여러 개 가능, 책갈피처럼 넣고 빼지 않음) */
    addNote(m: { pali: string; note: string; translation?: string; lessonId?: string; raw?: number }): Bookmark {
      const b: Bookmark = { id: newId(), kind: 'lesson', at: Date.now(), ...m }
      write([b, ...read()])
      return b
    },
    addMine(pali: string, translation?: string): Bookmark {
      const b: Bookmark = { id: newId(), kind: 'mine', pali: pali.trim(), translation: translation?.trim() || undefined, at: Date.now() }
      write([b, ...read()])
      return b
    },
    update(id: string, patch: Partial<Pick<Bookmark, 'pali' | 'translation' | 'note'>>) {
      write(read().map(b => (b.id === id ? { ...b, ...patch, up: Date.now() } : b)))
    },
    remove(id: string): Bookmark | undefined {
      const list = read()
      const i = list.findIndex(b => b.id === id)
      if (i < 0) return undefined
      const [gone] = list.splice(i, 1)
      markRemoved(gone.id)
      write(list)
      return gone
    },
    /** 지운 것 되돌리기 (원래 자리에) */
    restore(b: Bookmark) {
      unmarkRemoved(b.id)
      b = { ...b, up: Date.now() }
      const list = read().filter(x => x.id !== b.id)
      const at = list.findIndex(x => x.at < b.at)
      list.splice(at < 0 ? list.length : at, 0, b)
      write(list)
    },
    /** 다른 기기(클라우드)의 내 서재와 합침 — 이 기기 내용이 바뀌었으면 true */
    mergeFrom(cloudListRaw: unknown, cloudRemovedRaw: unknown): boolean {
      const parse = (v: unknown) => { if (typeof v !== 'string') return v; try { return JSON.parse(v) } catch { return null } }
      const cl = parse(cloudListRaw), cr = parse(cloudRemovedRaw)
      const cloudList: Bookmark[] = Array.isArray(cl) ? cl.filter(b => b && typeof b.pali === 'string' && typeof b.id === 'string').map(b => (b.kind === 'sutta' ? { ...b, kind: 'lesson' } : b)) : []
      const removed = readRemoved()
      if (cr && typeof cr === 'object' && !Array.isArray(cr)) for (const [k, t] of Object.entries(cr as Record<string, unknown>)) if (typeof t === 'number' && !(removed[k] >= t)) removed[k] = t
      const when = (b: Bookmark) => b.up || b.at || 0
      const byId = new Map<string, Bookmark>()
      for (const b of [...read(), ...cloudList]) { const had = byId.get(b.id); if (!had || when(b) > when(had)) byId.set(b.id, b) }
      // 지운 때보다 나중에 고친(되살린) 것만 남김
      const merged = [...byId.values()].filter(b => !(removed[b.id] >= when(b))).sort((a, b) => b.at - a.at)
      const before = localStorage.getItem(storageKey) || '[]', beforeR = localStorage.getItem(removedKey) || '{}'
      writeRemoved(removed)
      const changed = JSON.stringify(merged) !== before
      if (changed) write(merged)
      return changed || (localStorage.getItem(removedKey) || '{}') !== beforeR
    },
  }
}
