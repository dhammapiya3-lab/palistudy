// 단순 화면 내 서재 — 책갈피(일반 화면과 같은 기록)와 로그인
// 책갈피는 Alt+Shift+B 또는 문장·낱말 화면의 '책갈피 넣기' 줄로 넣고 뺌. 빼기 전에는 한 번 더 물음(도서관 단순 화면처럼).
import type { Bookmark } from '../library-store'
import type { LessonDef, SimpleApp } from './data'
import { lessonName, lessonSr } from './data'
import { allLessons } from './all-lessons'
import type { Line, Mark, View } from './listbox'
import { back, currentMark, esc, open, refresh, toast, up } from './listbox'
import { paliHtml, paliName, srText } from './say'

let app: SimpleApp | null = null
let openLesson: (d: LessonDef) => void = () => { /* 시작 때 채움 */ }

export function initMine(a: SimpleApp, opener: (d: LessonDef) => void): void {
  app = a
  openLesson = opener
}

/** 책갈피 넣기·빼기(Alt+Shift+B · '책갈피' 줄) */
export function toggleMark(m: Mark | undefined = currentMark()): void {
  if (!app?.library) return toast('이 앱에는 아직 책갈피가 없습니다.')
  if (!m) return toast('책갈피할 문장이나 낱말을 먼저 고르세요.')
  const on = app.library.toggleLesson(m)
  toast(on ? '책갈피에 넣었습니다. 내 서재에서 볼 수 있습니다.' : '책갈피에서 뺐습니다.')
  refresh()
}

/** 문장·낱말 화면에 붙일 '책갈피' 줄(휴대폰에서도 쓰게) */
export function markLine(m: Mark): Line[] {
  if (!app?.library) return []
  const on = !!app.library.findLesson(m.lessonId, m.raw)
  return [{ label: on ? '책갈피에서 빼기, 지금 책갈피에 있음' : '책갈피 넣기', act: () => toggleMark(m) }]
}

const lessonOf = (b: Bookmark) => allLessons(app).find(d => (d.markId ?? d.id) === b.lessonId)

function markName(b: Bookmark): string {
  const d = lessonOf(b)
  return `${paliName(b.pali, b.pronKo)}${b.translation ? `, ${srText(b.translation).replace(/[.。]\s*$/, '')}` : ''}${d ? `, ${lessonSr(d)}` : ''}`
}

function markView(b: Bookmark): () => View {
  const d = lessonOf(b)
  const s = { pali: b.pali, ko: b.pronKo }
  return () => ({
    title: '책갈피', item: s,
    lines: [
      { label: `녹음 듣기, ${paliName(b.pali, b.pronKo)}. Enter로 듣기`, html: paliHtml(b.pali, '— Enter로 듣기'), item: s, act: () => toast('스페이스로도 들을 수 있습니다.') },
      ...(b.translation ? [{ label: `뜻: ${srText(b.translation)}`, html: `뜻: ${esc(b.translation)}`, item: s }] : []),
      ...(b.note ? [{ label: `내 메모: ${srText(b.note)}`, html: `내 메모: ${esc(b.note)}` }] : []),
      ...(d ? [{ label: `이 과 열기: ${lessonSr(d)}`, html: `이 과 열기: ${esc(lessonName(d))}`, act: () => openLesson(d) }] : []),
      { label: '책갈피에서 빼기', act: () => open(askRemove(b)) },
    ],
  })
}

function askRemove(b: Bookmark): () => View {
  return () => ({
    title: '이 책갈피를 뺄까요?',
    titleSr: `${paliName(b.pali, b.pronKo)} 책갈피를 뺄까요?`,
    lines: [
      { label: '예, 뺍니다', act: () => { app?.library?.remove(b.id); back(2, () => toast('책갈피에서 뺐습니다.')) } },
      { label: '아니요, 그대로 둡니다', act: up },
    ],
  })
}

function marksView(): View {
  const list = app?.library?.read() ?? []
  return {
    title: '책갈피', sub: list.length ? `${list.length}개 · 최근에 넣은 것부터` : undefined,
    lines: list.length
      ? list.map(b => ({ label: markName(b), html: paliHtml(b.pali, b.translation ? `— ${b.translation}` : '')  /* paliHtml이 escape함 — 두 번 하면 &quot; 가 보임 */, item: { pali: b.pali, ko: b.pronKo }, act: () => open(markView(b)) }))
      : [{ label: '책갈피가 없습니다. 문장이나 낱말 화면에서 Alt 시프트 B, 또는 책갈피 넣기 줄로 넣습니다.' }],
  }
}

/** 로그인 화면 */
function accountView(): View {
  const a = app!.account!
  const who = a.user()
  if (who) {
    return {
      title: '로그인',
      lines: [
        { label: `${who} 님으로 로그인되어 있습니다. 진도와 책갈피를 다른 기기와 함께 씁니다.`, html: `${esc(who)} 님으로 로그인되어 있습니다.` },
        { label: '로그아웃', act: () => { void a.logout().then(() => { toast('로그아웃했습니다.'); refresh() }) } },
      ],
    }
  }
  return {
    title: '로그인',
    sub: '로그인하면 진도와 책갈피를 다른 기기(컴퓨터·휴대폰)와 함께 씁니다.',
    lines: [
      // 낭독기도 읽는 안내 줄(위 sub는 화면에만 보임) — 운영자 요청 2026-12-13
      { label: '법보시 도서관에서 로그인했어도 이 사이트에는 저절로 이어지지 않습니다. 같은 도서관 아이디와 비밀번호로 여기서 한 번 로그인하면, 이 기기에서는 계속 로그인된 채로 있고 진도와 책갈피가 다른 기기와 맞춰집니다.' },
      { label: '법보시 도서관 아이디로 로그인, 아이디와 비밀번호 넣기', act: () => open(libLoginView) },
      { label: '구글 계정으로 로그인, 새 창이 열립니다', act: () => { void a.google().then(ok => { toast(ok ? '구글 계정으로 로그인했습니다.' : '로그인하지 못했습니다. 다시 해 주세요.'); refresh() }) } },
      { label: '아이디가 없으면 법보시 도서관에서 회원 가입, 다른 사이트로 갑니다', act: () => { location.href = 'https://dhammadana.kr/simple/account/' } },
    ],
  }
}

function libLoginView(): View {
  return {
    title: '법보시 도서관 아이디로 로그인',
    form: {
      fields: [{ name: 'id', label: '아이디', auto: 'username' }, { name: 'pw', label: '비밀번호', type: 'password', auto: 'current-password' }],
      submit: '로그인',
      onSubmit: async v => {
        const err = await app!.account!.library(v.id ?? '', v.pw ?? '')
        if (!err) back(1, () => toast('로그인했습니다. 진도와 책갈피를 함께 씁니다.'))
        return err
      },
    },
    lines: [{ label: '아이디와 비밀번호를 잊었으면 법보시 도서관 회원 화면의 찾기를 쓰세요.' }],
  }
}

/** 내 서재(Alt+Shift+L) */
export function mineView(): View {
  const n = app?.library?.read().length ?? 0
  const who = app?.account?.user()
  return {
    title: '내 서재',
    lines: [
      ...(app?.library ? [{ label: `책갈피, ${n}개`, act: () => open(marksView) }] : []),
      ...(app?.account ? [{ label: who ? `로그인: ${who} 님, Enter로 로그아웃` : '로그인, 다른 기기와 진도와 책갈피를 함께 쓰기', act: () => open(accountView) }] : []),
    ],
  }
}
