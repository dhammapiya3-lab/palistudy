import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import Layout from './components/Layout'
import Onboarding from './features/onboarding/Onboarding'
import Home from './features/home/Home'
import { schedulePrefetch } from './features/settings/offline-prefetch'
import MemoFab from './components/memo/MemoFab'
import { migrateLocalMemos } from './utils/memo-cloud'
import { getLessonTitle } from './utils/lessons-meta'
import { initSyncOnStart } from './utils/sync'
import InstallNudge from './shared/InstallNudge'

// 홈 외의 화면은 필요할 때 불러옴(첫 로딩을 가볍게). 경전 데이터(약 2MB)는 경전 학습 화면을 열 때만 받음.
const StudyMap = lazy(() => import('./features/studymap/StudyMap'))
const SkillDetail = lazy(() => import('./features/studymap/SkillDetail'))
const AlphabetLesson = lazy(() => import('./features/lessons/AlphabetLesson'))
const VocabLesson = lazy(() => import('./features/lessons/VocabLesson'))
const GrammarLesson = lazy(() => import('./features/lessons/GrammarLesson'))
const ReadingLesson = lazy(() => import('./features/lessons/ReadingLesson'))
const ScriptureLearn = lazy(() => import('./features/lessons/ScriptureLearn'))
const Lesson = lazy(() => import('./features/lesson/Lesson'))
const LessonComplete = lazy(() => import('./features/lesson/LessonComplete'))
const Review = lazy(() => import('./features/review/Review'))
const Settings = lazy(() => import('./features/settings/SettingsPage'))
const MemoList = lazy(() => import('./features/memo/MemoList'))
const NotFound = lazy(() => import('./features/notfound/NotFound'))
const WordReview = lazy(() => import('./features/review/WordReview'))
const WordBook = lazy(() => import('./features/review/WordBook'))
const Library = lazy(() => import('./features/library/LibraryPage'))
const Recite = lazy(() => import('./features/recite/Recite'))

function Loading() {
  return (
    <div className="flex items-center justify-center pt-32" role="status" aria-live="polite">
      <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>불러오는 중…</span>
    </div>
  )
}

export default function App() {
  const [onboarded, setOnboarded] = useState(
    localStorage.getItem('suttalog-onboarded') === 'true' || window.location.search.includes('skip')
  )

  // 오프라인 대비: 한가할 때 모든 경전 레슨을 미리 받아 둠(설정에서 끌 수 있음)
  useEffect(() => { if (onboarded) schedulePrefetch() }, [onboarded])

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
      <BrowserRouter basename="/suttalog">
        <Onboarding onComplete={completeOnboarding} />
      </BrowserRouter>
    )
  }

  return (
    <BrowserRouter basename="/suttalog">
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
            {/* 낱말 복습·독송문 외우기는 하단 메뉴 없이 한 화면 */}
            <Route path="/review/words" element={<WordReview />} />
            <Route path="/recite/:lessonId" element={<Recite />} />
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
