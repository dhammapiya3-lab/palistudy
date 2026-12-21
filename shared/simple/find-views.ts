// 단순 화면 찾기 결과 — 결과 줄(낱말·구절·문법·해설) · 낱말 결과 화면 · 그 자리로 가기
// 다른 앱의 자리는 그 앱 단순 화면 주소(?find=과&step=단계)로 넘어가서 같은 자리를 엶(goToStep)
import { APP_NAME, type GramHit, type LineHit, type Loc, type NoteHit, type WordHit } from '../search/search-core'
import type { Line, View } from './listbox'
import { esc, open, toast } from './listbox'
import { loadPack, partName, type LessonPack, type SimpleApp } from './data'
import { allLessons } from './all-lessons'
import { lessonView, openGrammar, partView, speakName, speakParts, wordView } from './views-lesson'
import { hear, hearSlow, spell } from './hear'
import { paliHtml, paliName, srText } from './say'

let app: SimpleApp | null = null
export function setFindApp(a: SimpleApp): void { app = a }

const DIR = { primer: '/primer/simple/', sutta: '/suttalog/simple/' } as const
const NOT_HERE = '이 자리는 단순 화면에 없습니다. 뜻과 문법은 찾기 결과에서 들을 수 있습니다.'

/** 자리 이름 — '경전으로 배우기, 11과 무아상경, 구절 2' */
const placeSr = (loc: Loc, extra = '') => `${APP_NAME[loc.app]}, ${srText(loc.title)}${extra ? `, ${extra}` : ''}`
const placeHtml = (loc: Loc, extra = '') => esc(`${APP_NAME[loc.app]} ${loc.title}${extra ? `, ${extra}` : ''}`)

/** 그 자리로 가기 — 같은 앱이면 과를 열고 그 낱말·구절·문법 화면까지, 다른 앱이면 그 앱 단순 화면으로 */
export function goTo(loc: Loc): void {
  if (!app) return
  if (loc.app !== app.searchApp) {
    location.href = `${DIR[loc.app]}?find=${encodeURIComponent(loc.lessonId)}&step=${loc.raw}`
    return
  }
  goToStep(loc.lessonId, loc.raw)
}

/** 이 앱의 과 id·단계 번호로 가기(다른 앱에서 넘어온 주소도 이것으로) */
export function goToStep(lessonId: string, raw: number): void {
  const def = allLessons(app).find(d => d.id === lessonId)
  if (!def) return toast(NOT_HERE)
  toast('과를 불러오는 중입니다.')
  loadPack(def).then(p => { open(lessonView(p)); openAt(p, raw) }, () => toast('과를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 Enter를 누르세요.'))
}

/** 과 폴더 안에서 단계 번호의 화면을 엶 — 찾지 못하면 과 폴더에 머묾 */
function openAt(p: LessonPack, raw: number): void {
  const part = p.parts.find(x => x.verse.at === raw)
  if (part) return open(partView(p, part, partName(p, part.no)))
  const sp = speakParts(p).find(x => x.verse.at === raw)
  if (sp) return open(partView(p, sp, speakName(sp.no)))
  const w = p.words.find(x => x.at === raw)
  if (w) return open(wordView(w, p.id))
  const g = p.grammar.find(x => x.at === raw)
  if (g) return openGrammar(p, g)
  toast('과 폴더를 열었습니다.')
}

/** 낱말 결과 줄 — Enter로 낱말 결과 화면, 스페이스로 녹음 */
export function wordLine(w: WordHit): Line {
  const where = w.locs.length === 1 ? placeSr(w.locs[0]) : `나오는 곳 ${w.locs.length}곳`
  return {
    label: `낱말: ${paliName(w.word, w.pronKo)}, ${srText(w.meaning, false)}, ${where}`,
    html: `낱말: ${paliHtml(w.word, `— ${w.meaning} · ${w.locs.length === 1 ? `${APP_NAME[w.locs[0].app]} ${w.locs[0].title}` : `나오는 곳 ${w.locs.length}곳`}`)}`,
    item: { pali: w.word, ko: w.pronKo },
    act: () => open(wordHitView(w)),
  }
}

function wordHitView(w: WordHit): () => View {
  const s = { pali: w.word, ko: w.pronKo }
  return () => ({
    title: `${paliName(w.word, w.pronKo) === '빠알리 낱말' ? '낱말' : paliName(w.word, w.pronKo)}: ${w.meaning}`,
    titleSr: `${paliName(w.word, w.pronKo) === '빠알리 낱말' ? '낱말' : paliName(w.word, w.pronKo)}: ${srText(w.meaning)}`,
    sub: w.word,
    item: s,
    lines: [
      { label: '녹음 듣기, Enter로 듣기', html: paliHtml(w.word, '녹음 듣기, Enter로 듣기'), item: s, act: () => void hear(s) },
      { label: '천천히 듣기', item: s, act: () => void hearSlow(s) },
      { label: '철자 듣기', item: s, act: () => spell(s) },
      { label: `뜻: ${srText(w.meaning)}`, html: `뜻: ${esc(w.meaning)}`, item: s },
      ...(w.grammar ? [{ label: `문법: ${srText(w.grammar)}`, html: `문법: ${esc(w.grammar)}`, item: s }] : []),
      ...(w.base && w.base !== w.word ? [{ label: `원형: ${srText(w.base)}`, html: `원형: ${esc(w.base)}` }] : []),
      ...w.locs.map((loc, i) => ({
        label: `나오는 곳 ${i + 1}: ${placeSr(loc)}. Enter로 그 낱말 카드로 가기`, html: `나오는 곳 ${i + 1}: ${placeHtml(loc)}`,
        item: s, act: () => goTo(loc),
      })),
    ],
  })
}

/** 구절 결과 줄 — Enter로 그 구절 화면, 스페이스로 녹음 */
export function lineLine(h: LineHit): Line {
  return {
    label: `구절: ${paliName(h.pali)}${h.ko ? `, 뜻: ${srText(h.ko)}` : ''}, ${placeSr(h.loc, h.name)}`,
    html: `구절: ${paliHtml(h.pali, `— ${APP_NAME[h.loc.app]} ${h.loc.title}, ${h.name}`)}`,
    item: { pali: h.pali },
    act: () => goTo(h.loc),
  }
}

/** 문법 결과 줄 — Enter로 그 문법 설명 */
export function gramLine(h: GramHit): Line {
  return {
    label: `문법: ${srText(h.title)}, ${placeSr(h.loc)}`,
    html: `문법: ${esc(h.title)} — ${placeHtml(h.loc)}`,
    ...(h.example ? { item: { pali: h.example } } : {}),
    act: () => goTo(h.loc),
  }
}

/** 해설 결과 줄 — 찾은 말 앞뒤 글을 읽어 주고, Enter로 그 낱말 카드(또는 설명)로 */
export function noteLine(h: NoteHit): Line {
  const head = h.head ? `${paliName(h.head)}${h.meaning ? `, ${srText(h.meaning, false)}` : ''}` : ''
  return {
    label: `해설: ${head}${head ? '. ' : ''}${srText(h.snip)}. ${placeSr(h.loc)}`,
    html: `해설: ${esc(h.head)}${h.meaning ? ` · ${esc(h.meaning)}` : ''} — ${esc(h.snip)} — ${placeHtml(h.loc)}`,
    ...(h.head ? { item: { pali: h.head } } : {}),
    act: () => goTo(h.loc),
  }
}
