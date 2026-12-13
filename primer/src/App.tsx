// 라우트 정의 + 동기화 초기화 + 하단 네비게이션
import { useEffect, Suspense } from 'react'
import { Routes, Route, useParams, Navigate } from 'react-router-dom'
import Home from './features/home/Home'
import Courses from './features/courses/Courses'
import Review from './features/review/Review'
import GrammarLearn from './features/grammar/GrammarLearn'
import Settings from './features/settings/Settings'
import BottomNav from './components/BottomNav'
import MemoFab from './components/MemoFab'
import UpdateBanner from './components/UpdateBanner'
import InstallNudge from './shared/InstallNudge'
import SimpleModeSwitch from './shared/SimpleModeSwitch'
import ScrollToTop from './shared/ScrollToTop'
import { initSyncIfSignedIn } from './utils/sync'
import { schedulePrefetch } from './features/settings/offline-prefetch'
import { lazyScreen, preloadScreens } from './shared/lazy-screen'

// 복습 안쪽 화면·문법표는 첫 화면에서 빼 두었다가, 한가할 때 미리 받아 둠 (누르면 바로 넘어가게)
const ReviewQuiz = lazyScreen(() => import('./features/review/ReviewQuiz'))
const WordBook = lazyScreen(() => import('./features/review/WordBook'))
const Recite = lazyScreen(() => import('./features/review/Recite'))
const Textbook = lazyScreen(() => import('./features/review/Textbook'))
const GrammarTables = lazyScreen(() => import('./features/reference/GrammarTables'))
const LibraryPage = lazyScreen(() => import('./features/library/LibraryPage'))
const Search = lazyScreen(() => import('./features/search/Search'))

// 과가 바뀌면 화면 상태(단계 위치)를 새로 시작
function KeyedGrammarLearn() {
  const { lessonId } = useParams()
  return <GrammarLearn key={lessonId} />
}

// 화면 파일을 받는 동안 보여 줄 안내 (예전 화면이 멈춘 것처럼 보이지 않게)
function Loading() {
  return (
    <div className="flex items-center justify-center pt-32" role="status" aria-live="polite">
      <span className="text-sm opacity-60">불러오는 중…</span>
    </div>
  )
}

export default function App() {
  // 로그인한 적이 있을 때만 Firebase를 불러와 동기화 (처음 방문자는 Firebase를 받지 않음)
  useEffect(() => {
    initSyncIfSignedIn()
    // 와이파이일 때 한가한 틈에 모든 과를 미리 받아 둠 (오프라인 대비, 설정에서 끌 수 있음)
    schedulePrefetch()
    // 나머지 화면 파일도 미리 받아 둠 → 메뉴를 처음 누를 때 멈칫하지 않음
    preloadScreens()
  }, [])

  return (
    <div className="overflow-x-clip min-h-screen">
      {/* 시각장애인용 단순 화면으로 가는 숨은 링크(맨 앞) · 홈 위 '단순 | 일반' */}
      <SimpleModeSwitch />
      <UpdateBanner />
      {/* 새 화면은 맨 위부터 */}
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/review" element={<Review />} />
        <Route path="/review/quiz" element={<ReviewQuiz />} />
        <Route path="/review/words" element={<WordBook />} />
        <Route path="/review/recite" element={<Recite />} />
        <Route path="/review/textbook" element={<Textbook />} />
        <Route path="/tables" element={<GrammarTables />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile" element={<Settings />} />
        <Route path="/learn/:lessonId" element={<KeyedGrammarLearn />} />
        {/* 기존 경로 호환 */}
        <Route path="/settings" element={<Settings />} />
        {/* 없는 주소로 들어오면 빈 화면 대신 홈으로 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      <BottomNav />
      <MemoFab />
      {/* 처음 오신 분께 한 번 '홈 화면에 추가' 안내 */}
      <InstallNudge />
    </div>
  )
}
