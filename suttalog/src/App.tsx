import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, useEffect, useState } from 'react'
import Layout from './components/Layout'
import Onboarding from './features/onboarding/Onboarding'
import Home from './features/home/Home'
import { schedulePrefetch } from './features/settings/offline-prefetch'
import MemoFab from './components/memo/MemoFab'
import { migrateLocalMemos } from './utils/memo-cloud'
import { getLessonTitle } from './utils/lessons-meta'
import { initSyncOnStart } from './utils/sync'
import InstallNudge from './shared/InstallNudge'
import ScrollToTop from './shared/ScrollToTop'
import SimpleModeSwitch from './shared/SimpleModeSwitch'
import { lazyScreen, preloadScreens } from './shared/lazy-screen'
import Loading from './components/Loading'

// 홈 외의 화면은 첫 로딩에서 빼 두었다가 한가할 때 미리 받아 둠(누르면 바로 넘어가게). 경전 데이터(약 2MB)는 경전 학습 화면을 열 때만 받음.
const StudyMap = lazyScreen(() => import('./features/studymap/StudyMap'))
const SkillDetail = lazyScreen(() => import('./features/studymap/SkillDetail'))
const AlphabetLesson = lazyScreen(() => import('./features/lessons/AlphabetLesson'))
const VocabLesson = lazyScreen(() => import('./features/lessons/VocabLesson'))
const GrammarLesson = lazyScreen(() => import('./features/lessons/GrammarLesson'))
const ReadingLesson = lazyScreen(() => import('./features/lessons/ReadingLesson'))
const ScriptureLearn = lazyScreen(() => import('./features/lessons/ScriptureLearn'))
const Lesson = lazyScreen(() => import('./features/lesson/Lesson'))
const LessonComplete = lazyScreen(() => import('./features/lesson/LessonComplete'))
const Review = lazyScreen(() => import('./features/review/Review'))
const Settings = lazyScreen(() => import('./features/settings/SettingsPage'))
const MemoList = lazyScreen(() => import('./features/memo/MemoList'))
const NotFound = lazyScreen(() => import('./features/notfound/NotFound'))
const WordReview = lazyScreen(() => import('./features/review/WordReview'))
const Textbook = lazyScreen(() => import('./features/review/Textbook'))
const WordBook = lazyScreen(() => import('./features/review/WordBook'))
const Library = lazyScreen(() => import('./features/library/LibraryPage'))
const Recite = lazyScreen(() => import('./features/recite/Recite'))
const SuttaFull = lazyScreen(() => import('./features/recite/SuttaFull'))
const Search = lazyScreen(() => import('./features/search/Search'))

export default function App() {
  const [onboarded, setOnboarded] = useState(
    localStorage.getItem('suttalog-onboarded') === 'true' || window.location.search.includes('skip')
  )

  // 오프라인 대비: 한가할 때 모든 경전 레슨을 미리 받아 둠(설정에서 끌 수 있음)
  useEffect(() => {
    if (!onboarded) return
    schedulePrefetch()
    // 다른 화면 파일도 미리 받아 둠 → 메뉴를 처음 누를 때 멈칫하지 않음
    preloadScreens()
  }, [onboarded])

  // 예전에 기기에만 저장된 메모를 온라인 메모 저장소로 옮김 (옮긴 뒤 기기에서 지움, 인터넷이 안 되면 다음에 다시)
  useEffect(() => {
    const t = window.setTimeout(() => { migrateLocalMemos(id => getLessonTitle(id) || id) }, 1500)
    return () => window.clearTimeout(t)
  }, [])

  // 로그인한 적이 있으면 앱을 열 때 다른 기기의 학습 기록을 가져오고 자동 저장을 켬
  // 가져온 기록이 이 기기와 다르면 화면을 새로 그림 (공부 중인 화면은 그대로 둠)
  const [syncTick, setSyncTick] = useState(0)
  useEffect(() => {
    initSyncOnStart()
    const onSynced = () => { if (!/\/(learn|lesson|recite|review\/words)/.test(window.location.pathname)) setSyncTick(t => t + 1) }
    window.addEventListener('suttalog-synced', onSynced)
    return () => window.removeEventListener('suttalog-synced', onSynced)
  }, [])

  const completeOnboarding = () => {
    // 처음 쓰는 분: 쓰기 문제는 꺼 둔 채로 시작(설정 → 더 자세한 학습 설정에서 켤 수 있음)
    if (localStorage.getItem('suttalog-writing') === null) localStorage.setItem('suttalog-writing', 'off')
    localStorage.setItem('suttalog-onboarded', 'true')
    setOnboarded(true)
  }

  if (!onboarded) {
    return (
      <BrowserRouter basename="/suttalog" unstable_useTransitions={false}>
        {/* 시각장애인용 단순 화면으로 가는 숨은 링크(맨 앞) — 처음 오신 분은 첫 안내에서 바로 */}
        <SimpleModeSwitch />
        <Onboarding onComplete={completeOnboarding} />
      </BrowserRouter>
    )
  }

  // unstable_useTransitions={false}: 새 화면 파일을 받는 동안 예전 화면이 멈춰 보이지 않고 '불러오는 중…'이 바로 뜨게
  return (
    <BrowserRouter basename="/suttalog" unstable_useTransitions={false}>
      {/* 시각장애인용 단순 화면으로 가는 숨은 링크(맨 앞) · 홈 위 '단순 | 일반' */}
      <SimpleModeSwitch />
      {/* 새 화면은 맨 위부터 (기초 다지기 세부 항목 등이 아래쪽에서 시작하던 문제) */}
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
        <Routes key={syncTick}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<StudyMap />} />
            <Route path="/skill/:skillId" element={<SkillDetail />} />
            <Route path="/review" element={<Review />} />
            <Route path="/profile" element={<Navigate to="/settings" replace />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/memos" element={<MemoList />} />
            <Route path="/words" element={<WordBook />} />
            <Route path="/library" element={<Library />} />
            <Route path="/search" element={<Search />} />
            {/* 낱말 복습·독송문 외우기는 하단 메뉴 없이 한 화면 */}
            <Route path="/review/words" element={<WordReview />} />
            <Route path="/review/textbook" element={<Textbook />} />
            <Route path="/recite/:lessonId" element={<Recite />} />
            {/* 과 전체 경전 보기(과 마친 화면·내 서재에서) */}
            <Route path="/full/:lessonId" element={<SuttaFull />} />
            {/* 학습 화면(/learn/*)과 레슨 완료 화면은 Layout이 하단 메뉴를 숨김 */}
            <Route path="/learn/alphabet/:lessonId" element={<AlphabetLesson />} />
            <Route path="/learn/vocab/:lessonId" element={<VocabLesson />} />
            <Route path="/learn/grammar/:lessonId" element={<GrammarLesson />} />
            <Route path="/learn/reading/:lessonId" element={<ReadingLesson />} />
            <Route path="/learn/scripture/:lessonId" element={<ScriptureLearn />} />
            <Route path="/lesson/:skillId" element={<Lesson />} />
            <Route path="/lesson-complete" element={<LessonComplete />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
      <MemoFab />
      {/* 처음 오신 분께 한 번 '홈 화면에 추가' 안내 (첫 안내를 마친 뒤) */}
      <InstallNudge />
    </BrowserRouter>
  )
}
