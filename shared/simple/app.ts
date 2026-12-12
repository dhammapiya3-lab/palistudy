// 단순 화면(시각장애인용) 시작 — 두 앱이 각자 과 목록(SimpleApp)과 진도 기록 연결을 넘겨 부름
// 법보시 도서관 단순 화면과 같은 방식(목록 하나 · ↑↓ · Enter · Backspace · Alt+Shift 단축키)
import './simple.css'
import type { Line, View } from './listbox'
import { currentSound, esc, initListbox, open, refresh, setSpaceSound, toast } from './listbox'
import { loadRecordings, stopSound } from './audio'
import { lessonName, loadPack, type LessonDef, type SimpleApp } from './data'
import { hasProgress, nextLesson, stateText, setProgressLink } from './progress'
import { hear, hearSlow, hearSyllables, spell } from './hear'
import { lessonSr, lessonView } from './views-lesson'
import { voiceView } from './recorder'
import { SIZES, SLOW_STEPS, phOn, readVoiceGender, saveVoiceGender, setPh, setSize, setSlow, sizeIdx, slowRate, srText } from './say'

const KEYS: [string, string, () => void][] = [
  ['R', '지금 고른 낱말이나 문장 녹음 다시 듣기', () => void hear(currentSound())],
  ['T', '천천히 듣기', () => void hearSlow(currentSound())],
  ['Y', '음절 나눠 듣기', () => void hearSyllables(currentSound())],
  ['S', '철자 듣기', () => spell(currentSound())],
  ['M', '내 발음 비교하기 화면 열기', () => { const s = currentSound(); if (s) open(voiceView(s, '고른 글')); else toast('먼저 낱말이나 문장을 고르세요.') }],
  ['H', '단축키 안내', () => open(keysView)],
]

function keysView(): View {
  return {
    title: '단축키 안내',
    lines: [
      { label: '목록: 위아래 화살표로 고르기, Enter로 열기나 듣기, 스페이스로 고른 낱말이나 문장의 녹음 듣기, 백스페이스로 위로, Home과 End로 처음과 끝, 글자 키로 그 글자로 시작하는 줄 찾기.' },
      { label: '확인 문제: 숫자 1부터 4로 보기 고르기, Enter로 정하기.' },
      { label: 'Esc: 나오는 소리 멈추기.' },
      ...KEYS.map(([k, what]) => ({ label: `Alt 시프트 ${k}: ${what}` })),
      { label: '낭독기 읽기 모드에서는 화살표와 글자 키를 낭독기가 먼저 가져갑니다. 목록에서 입력 모드(포커스 모드)로 바꾸어 쓰세요.' },
    ],
  }
}

function settingsView(): View {
  const g = readVoiceGender()
  const si = sizeIdx()
  return {
    title: '설정',
    lines: [
      { label: `한글 음역 읽기: ${phOn() ? '켬. 빠알리 낱말을 한글 발음으로 읽습니다. 한글 발음은 대강의 소리이니 바른 소리는 앱 녹음으로 들으세요' : '끔. 빠알리 낱말은 빠알리 낱말이라고만 알리고 소리는 Space나 Enter로 앱 녹음을 듣습니다'}. Enter로 바꾸기`, act: () => { setPh(!phOn()); refresh() } },
      { label: `녹음 목소리: ${g === 'f' ? '여성' : '남성'}. Enter로 바꾸기`, act: () => { saveVoiceGender(g === 'f' ? 'm' : 'f'); refresh() } },
      { label: `천천히 듣기 빠르기: ${slowRate()}배. Enter로 바꾸기`, act: () => { const i = SLOW_STEPS.indexOf(slowRate()); setSlow(SLOW_STEPS[(i + 1) % SLOW_STEPS.length]); refresh() } },
      { label: `글자 크기: ${SIZES[si].name}. Enter로 바꾸기`, act: () => { setSize((si + 1) % SIZES.length); refresh() } },
    ],
  }
}

/** 과 열기 — 과 자료는 열 때 받음 */
function openLesson(d: LessonDef): void {
  toast('과를 불러오는 중입니다.')
  loadPack(d).then(p => open(lessonView(p)), () => toast('과를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 Enter를 누르세요.'))
}

const lessonLine = (d: LessonDef): Line => ({ label: `${lessonSr(d)}${stateText(d.id)}`, html: `${esc(lessonName(d))}${esc(stateText(d.id))}`, act: () => openLesson(d) })

/** 과 목록 — 묶음이 있으면 묶음 목록 먼저 */
function listView(app: SimpleApp): () => View {
  const groups = [...new Set(app.lessons.map(d => d.group).filter((g): g is string => !!g))]
  if (groups.length < 2) return () => ({ title: `${app.appName} 과 목록`, lines: app.lessons.map(lessonLine) })
  return () => ({
    title: `${app.appName} 과 목록`,
    sub: `${app.lessons.length}개 과를 ${groups.length}묶음으로 나눴습니다.`,
    lines: groups.map(g => {
      const ds = app.lessons.filter(d => d.group === g)
      const done = ds.filter(d => stateText(d.id) === ', 다 배움').length
      return {
        label: `${srText(g)}, ${ds.length}개 과${hasProgress() && done ? `, ${done}개 다 배움` : ''}`, html: esc(g),
        act: () => open(() => ({ title: g, titleSr: srText(g), lines: ds.map(lessonLine) })),
      }
    }),
  })
}

function homeView(app: SimpleApp): () => View {
  return () => {
    const nid = nextLesson()
    const next = app.lessons.find(d => d.id === nid) ?? app.lessons[0]
    return {
      title: `${app.appName}, 단순 화면`,
      lines: [
        { label: `이어서 학습하기: ${lessonSr(next)}${stateText(next.id)}`, html: `이어서 학습하기: ${esc(lessonName(next))}`, act: () => openLesson(next) },
        { label: `${app.appName} 과 목록, ${app.lessons.length}개 과`, act: () => open(listView(app)) },
        { label: '단축키 안내', act: () => open(keysView) },
        { label: '설정', act: () => open(settingsView) },
        // 대문 단순 화면(/simple/ — 두 앱 고르기)으로. 기록은 그대로(단순 화면)
        { label: '빠알리어 공부 첫 화면으로, 두 앱 고르기', act: () => { location.href = '/simple/' } },
        { label: '일반 화면으로', act: () => { chooseGeneral(); location.href = `${import.meta.env.BASE_URL}` } },
      ],
    }
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { stopSound(); return }
  if (!(e.altKey && e.shiftKey) || e.ctrlKey || e.metaKey) return
  const k = KEYS.find(([key]) => e.code === `Key${key}`)
  if (k) { e.preventDefault(); k[2]() }
})

/** 일반 화면을 고름 — 다음에 앱을 열어도 일반 화면(SimpleModeSwitch와 같은 기록) */
function chooseGeneral(): void {
  try { localStorage.removeItem('palistudy-ui') } catch { /* 무시 */ }
}
document.addEventListener('click', e => {
  if ((e.target as Element).closest?.('.s-mode a:not([aria-current])')) chooseGeneral()
})

/** 단순 화면 시작 */
export async function startSimple(app: SimpleApp): Promise<void> {
  setSize(sizeIdx())
  initListbox()
  setSpaceSound(s => void hear(s))
  setProgressLink(app.progress)
  await loadRecordings()
  open(homeView(app))
}
