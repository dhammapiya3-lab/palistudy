// 단순 화면(시각장애인용) 시작 — 두 앱이 각자 과 목록(SimpleApp)과 진도·책갈피·로그인 연결을 넘겨 부름
// 법보시 도서관 단순 화면과 같은 방식(목록 하나 · ↑↓ · Enter · Backspace · Alt+Shift 단축키).
// 단축키 글자도 도서관과 맞춤(2026-12-12): M 첫 화면 · L 내 서재 · B 책갈피 · K 지금 위치 · S 설정 · V 화면 · H 안내 · P 듣기
import './simple.css'
import type { Line, View } from './listbox'
import { current, currentSound, esc, home, open, openFromKey, openLine, replay, savedPath, toast, up, whereText } from './listbox'
import { withKey } from './toast'
import { stepSib } from './sib'
import { initListbox, setSpaceSound } from './listkeys'
import { loadRecordings, stopSound } from './audio'
import { lessonName, lessonSr, loadPack, type LessonDef, type SimpleApp } from './data'
import { hasProgress, nextLesson, stateText, setProgressLink } from './progress'
import { hear, hearSlow, hearSyllables, spell } from './hear'
import { lessonView } from './views-lesson'
import { voiceView } from './recorder'
import { srText } from './say'
import { settingsView } from './views-settings'
import { initLook, nextTheme } from './look'
import { initMine, mineView, toggleMark } from './views-mine'
import { brailleHome, openBrailleLesson } from './braille/course'
import { initFind, openFind } from './find'
import { goToStep } from './find-views'
import { textbookView } from './views-textbook'

// 첫 화면 '과 목록' 줄 번호(단축키 N이 첫 화면의 그 줄을 엶)
const HOME_LIST = 1

/** [글자, 설명, 할 일, 묶음] — 묶음: 듣기 · 이동 · 화면 */
const KEYS: [string, string, () => void, string][] = [
  ['P', '고른 낱말이나 문장 녹음 듣기', () => void hear(currentSound()), '듣기'],
  ['T', '천천히 듣기', () => void hearSlow(currentSound()), '듣기'],
  ['Y', '음절 나눠 듣기', () => void hearSyllables(currentSound()), '듣기'],
  ['E', '철자 듣기', () => spell(currentSound()), '듣기'],
  ['R', '내 발음 녹음해 비교하기', () => { const s = currentSound(); if (s) openFromKey(voiceView(s, '고른 글')); else toast('먼저 낱말이나 문장을 고르세요.') }, '듣기'],
  ['B', '책갈피 넣기와 빼기', () => toggleMark(), '이동'],
  ['K', '지금 위치 알리기', () => toast(whereText()), '이동'],
  ['오른쪽 화살표', '다음 구절이나 낱말, 구절 화면과 낱말 화면에서', () => stepSib(1), '이동'],
  ['왼쪽 화살표', '앞 구절이나 낱말', () => stepSib(-1), '이동'],
  ['M', '첫 화면으로', () => home(), '이동'],
  ['N', '과 목록', () => home(() => openLine(HOME_LIST)), '이동'],
  ['L', '토글: 내 서재, 책갈피와 로그인', () => toggleView('내 서재', mineView), '이동'],
  ['F', '찾기, 두 앱의 낱말과 구절과 문법', () => openFind(openFromKey), '이동'],
  ['S', '토글: 설정', () => toggleView('설정', settingsView), '화면'],
  ['V', '화면 색 바꾸기, 기본, 밝은 화면, 흑백, 고대비', nextTheme, '화면'],
  ['H', '토글: 단축키 안내', () => toggleView('단축키 안내', keysView), '화면'],
]

/** 켜고 끄는 단축키(H·S·L) — 그 화면이 이미 열려 있으면 앞 화면으로 돌아감(2026-12-14 이용자 의견, 도서관과 같음) */
function toggleView(title: string, make: () => View): void {
  if (current()?.title === title) up(); else openFromKey(make)
}

function keysView(): View {
  const group = (g: string) => KEYS.filter(k => k[3] === g).map(([k, what]) => ({ label: `${g}: Alt 시프트 ${k}, ${what}` }))
  // 켜고 끄는 키(토글)는 한 번 더 누르면 앞 화면으로 돌아갑니다
  return {
    title: '단축키 안내',
    sub: '단축키는 모두 Alt와 시프트를 함께 누른 채 글자를 누릅니다. 맥은 Option과 시프트.',
    lines: [
      { label: '목록: 위아래 화살표로 고르기, Enter로 열기나 듣기, 스페이스로 고른 낱말이나 문장의 녹음 듣기, 백스페이스로 위로, Home과 End로 처음과 끝, PageUp과 PageDown으로 열 줄씩, 글자 키로 그 글자로 시작하는 줄 찾기.' },
      { label: '확인 문제: 숫자 1부터 4로 보기 고르기, Enter로 정하기.' },
      { label: '찾기: 찾을 말 칸에 쓰면 잠깐 뒤 아래에 결과가 나옵니다. 아래 화살표나 Enter로 결과에 들어가고, 시프트 탭으로 칸에 돌아옵니다.' },
      { label: 'Esc: 나오는 소리 멈추기.' },
      ...group('듣기'), ...group('이동'), ...group('화면'),
      { label: '위쪽 줄의 가 빼기 작게, 가 더하기 크게 단추로 글자 크기를 바꿉니다.' },
      { label: '낭독기 읽기 모드에서는 화살표와 글자 키를 낭독기가 먼저 가져갑니다. 목록에서 입력 모드(포커스 모드)로 바꾸어 쓰세요.' },
    ],
  }
}

// 단순 화면에서 마지막으로 연 과 — 첫 화면 '최근에 연 과' 줄(2026-12-14 이용자 의견: 이어서 학습하기에 공부하던 과가 안 보임)
let lastKey = 'palistudy-simple-last'
const lastOpened = (): string | null => { try { return localStorage.getItem(lastKey) } catch { return null } }

/** 과 열기 — 과 자료는 열 때 받음 */
function openLesson(d: LessonDef): void {
  try { localStorage.setItem(lastKey, d.id) } catch { /* 무시 */ }
  toast('과를 불러오는 중입니다.')
  loadPack(d).then(p => open(lessonView(p)), () => toast('과를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 Enter를 누르세요.'))
}

const lessonLine = (d: LessonDef): Line => ({ label: `${lessonSr(d)}${stateText(d.id)}`, html: `${esc(lessonName(d))}${esc(stateText(d.id))}`, folder: true, act: () => openLesson(d) })

/** 과 목록 — 묶음이 있으면 묶음 목록 먼저 (과 목록 · 기초 다지기) */
function listView(title: string, lessons: LessonDef[]): () => View {
  const groups = [...new Set(lessons.map(d => d.group).filter((g): g is string => !!g))]
  if (groups.length < 2) return () => ({ title, titleSr: srText(title), lines: lessons.map(lessonLine) })
  return () => ({
    title, titleSr: srText(title),
    sub: `${lessons.length}개 과를 ${groups.length}묶음으로 나눴습니다.`,
    lines: groups.map(g => {
      const ds = lessons.filter(d => d.group === g)
      const done = ds.filter(d => stateText(d.id) === ', 다 배움').length
      return {
        label: `${srText(g)}, ${ds.length}개 과${hasProgress() && done ? `, ${done}개 다 배움` : ''}`, html: esc(g), folder: true,
        act: () => open(() => ({ title: g, titleSr: srText(g), lines: ds.map(lessonLine) })),
      }
    }),
  })
}

function basicsLine(b: NonNullable<SimpleApp['basics']>): Line {
  const groups = new Set(b.lessons.map(d => d.group)).size
  return { label: `${b.title}, ${groups}묶음 ${b.lessons.length}개 과`, folder: true, act: () => open(listView(b.title, b.lessons)) }
}

function homeView(app: SimpleApp): () => View {
  return () => {
    const nid = nextLesson()
    const next = app.lessons.find(d => d.id === nid) ?? app.lessons[0]
    const lid = lastOpened()
    const last = lid && lid !== next.id ? [...app.lessons, ...(app.basics?.lessons ?? [])].find(d => d.id === lid) : undefined
    return {
      title: `${app.appName}, 단순 화면`,
      lines: [
        { label: `이어서 학습하기: ${lessonSr(next)}${stateText(next.id)}`, html: `이어서 학습하기: ${esc(lessonName(next))}`, folder: true, act: () => openLesson(next) },
        // 이어서 학습하기는 '다음에 배울 과'라 방금 다 배운 과는 안 보임 — 최근에 연 과를 따로 한 줄
        ...(last ? [{ label: `최근에 연 과: ${lessonSr(last)}${stateText(last.id)}`, html: `최근에 연 과: ${esc(lessonName(last))}${esc(stateText(last.id))}`, folder: true, act: () => openLesson(last) }] : []),
        { label: `${app.appName} 과 목록, ${app.lessons.length}개 과`, folder: true, act: () => open(listView(`${app.appName} 과 목록`, app.lessons)) },
        // 기초 다지기는 과 목록 바로 아래 따로 한 줄(운영자 결정 2026-12-13)
        ...(app.basics ? [basicsLine(app.basics)] : []),
        { label: '빠알리어 점자 배우기, 선택 과정, 11개 과', folder: true, act: () => openBraille(app) },
        // 교재 PDF — 일반 화면 '복습 > 교재 PDF'의 짝(2026-12-13)
        ...(app.textbook ? [{ label: '교재 PDF 받기, 전체 또는 과마다', folder: true, act: () => open(() => textbookView(app.appName)) }] : []),
        // 찾기는 '내 서재' 바로 위(운영자 결정 2026-12-13)
        { label: '찾기, 두 앱의 낱말과 구절과 문법', folder: true, act: () => openFind() },
        { label: '내 서재, 책갈피와 로그인', folder: true, act: () => open(mineView) },
        { label: '단축키 안내', folder: true, act: () => open(keysView) },
        { label: '설정', folder: true, act: () => open(settingsView) },
        // 대문 단순 화면(/simple/ — 두 앱 고르기)으로. 기록은 그대로(단순 화면)
        { label: '빠알리어 공부 첫 화면으로, 두 앱 고르기', act: () => { location.href = '/simple/' } },
        { label: '일반 화면으로', act: () => { chooseGeneral(); location.href = `${import.meta.env.BASE_URL}` } },
      ],
    }
  }
}

/** 점자 배우기 — 프라이머 단순 화면 안에서 엶(글자 녹음이 프라이머에 있음) */
function openBraille(app: SimpleApp): void {
  if (app.brailleHere) open(brailleHome)
  else location.href = '/primer/simple/?braille'
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { stopSound(); return }
  if (!(e.altKey && e.shiftKey) || e.ctrlKey || e.metaKey) return
  const code = e.code === 'ArrowRight' ? '오른쪽 화살표' : e.code === 'ArrowLeft' ? '왼쪽 화살표' : e.code.replace(/^Key/, '')
  const k = KEYS.find(([key]) => key === code)
  if (!k) return
  e.preventDefault()
  // 듣기 단축키(P·T·Y·R)는 녹음과 겹치므로 기기 목소리 알림 없이
  if ('PTYR'.includes(k[0])) k[2](); else withKey(k[2])
})

/** 일반 화면을 고름 — 다음에 앱을 열어도 일반 화면(SimpleModeSwitch와 같은 기록) */
function chooseGeneral(): void {
  try { localStorage.removeItem('palistudy-ui') } catch { /* 무시 */ }
}
document.addEventListener('click', e => {
  if ((e.target as Element).closest?.('.s-mode a:not([aria-current])')) chooseGeneral()
})

/** 단순 화면 시작 — 새로 고침이면 보던 화면으로 되돌아감 */
export async function startSimple(app: SimpleApp): Promise<void> {
  initLook()
  initListbox()
  setSpaceSound(s => void hear(s))
  setProgressLink(app.progress)
  initMine(app, openLesson)
  initFind(app)
  lastKey = `palistudy-simple-last-${app.appName}`
  const path = savedPath()
  await loadRecordings()
  open(homeView(app))
  const qs = new URLSearchParams(location.search)
  // 주소의 ?find·?braille 이 먼저 — 같은 창에서 전에 보던 화면 기록이 있으면 그것만 되살려 찾기가 열리지 않던 것(2026-12-14 이용자 시험: Alt+Shift+F)
  if (path.length && !qs.has('find') && !qs.has('braille')) await replay(path)
  // 찾기에서 온 주소 — ?find(대문 '찾기' 줄) · ?find=과&step=단계(다른 앱 찾기 결과)
  else if (qs.has('find')) {
    history.replaceState(history.state, '', location.pathname)
    const id = qs.get('find'), step = Number(qs.get('step'))
    if (id && Number.isInteger(step)) goToStep(id, step); else openFind()
  }
  // 대문·경전 앱에서 '빠알리어 점자 배우기'로 온 경우(?braille) — 첫 화면의 그 줄을 연 것처럼(새로 고침해도 그 자리)
  else if (app.brailleHere && new URLSearchParams(location.search).has('braille')) {
    const want = new URLSearchParams(location.search).get('braille')
    history.replaceState(history.state, '', location.pathname)
    openLine(HOME_LIST + 1)
    if (want) openBrailleLesson(want)
  }
}

