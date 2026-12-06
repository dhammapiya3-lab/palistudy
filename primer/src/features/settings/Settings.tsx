// 설정 화면 — 그룹 섹션, 애니메이션 토글, 아이콘, About, 위험 구역, 동기화
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FONT_SIZES } from '../../utils/font-size'
import { APP_NAME, APP_VERSION } from '../../config/constants'
import { useSettings } from './hooks/useSettings'
import { setVoiceGender, stopPali } from '../../utils/pali-tts'
import { readVoiceGender } from '../../shared/voice-setting'
import type { VoiceGender } from '../../shared/pali-voice'
import LibraryLogin from '../../shared/LibraryLogin'
import InstallApp from '../../shared/InstallApp'
import { useSyncStatusText } from '../../shared/useSyncStatus'
import { syncStatus } from '../../utils/sync'

/** 애니메이션 토글 스위치 */
function Toggle({ value, onChange, label }: { value: boolean; onChange: () => void; label: string }) {
  return (
    <button
      onClick={onChange}
      aria-label={label}
      className="relative w-[50px] h-[28px] rounded-full transition-colors duration-300 flex-shrink-0"
      style={{ backgroundColor: value ? 'var(--color-accent)' : 'var(--color-border)' }}
      role="switch"
      aria-checked={value}
    >
      <span
        className="absolute inset-0.5 rounded-full transition-opacity duration-300"
        style={{
          background: value ? 'linear-gradient(135deg, rgba(255,255,255,0.15), transparent)' : 'none',
        }}
      />
      <span
        className="absolute top-[3px] w-[22px] h-[22px] bg-white rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          left: value ? '25px' : '3px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
        }}
      />
    </button>
  )
}

/** 설정 항목 카드 */
function SettingRow({
  icon, title, desc, right, onClick, danger,
}: {
  icon: React.ReactNode
  title: string
  desc: string
  right?: React.ReactNode
  onClick?: () => void
  danger?: boolean
}) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      onClick={onClick}
      className={`flex items-center gap-3 w-full p-4 rounded-2xl text-left transition-all ${onClick ? 'active:scale-[0.98]' : ''}`}
      style={{
        backgroundColor: 'var(--color-surface)',
        border: `1px solid ${danger ? 'var(--color-error-light, #EF5350)' : 'var(--color-border)'}`,
      }}
    >
      <span
        aria-hidden="true"
        className="flex items-center justify-center w-9 h-9 rounded-xl text-base flex-shrink-0"
        style={{
          backgroundColor: danger ? 'rgba(198,40,40,0.08)' : 'var(--color-surface-elevated)',
        }}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm" style={danger ? { color: 'var(--color-error)' } : undefined}>{title}</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{desc}</p>
      </div>
      {right}
    </Tag>
  )
}

/** 발음 목소리 (남성·여성) — 앱 전체, 기본 남성 */
function VoiceChoice() {
  const [voice, setVoice] = React.useState<VoiceGender>(readVoiceGender)
  const change = (g: VoiceGender) => { stopPali(); setVoice(g); setVoiceGender(g) }
  return (
    <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
      <div>
        <p className="font-semibold text-sm"><span aria-hidden="true">🗣️ </span>발음 목소리</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>앱 전체의 빠알리어 발음을 남성·여성 중 어느 목소리로 들을지</p>
      </div>
      <Segmented label="발음 목소리" value={voice} onChange={change}
        options={[{ v: 'm' as VoiceGender, label: '남성' }, { v: 'f' as VoiceGender, label: '여성' }]} />
    </div>
  )
}

/** 몇 개 중 하나 고르기 (하루 목표·소리 속도·목소리) */
function Segmented<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { v: T; label: string }[]; onChange: (v: T) => void
}) {
  return (
    <div className="flex gap-2" role="radiogroup" aria-label={label}>
      {options.map(o => (
        <button key={String(o.v)} role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)}
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{
            backgroundColor: value === o.v ? 'var(--color-primary-dark)' : 'var(--color-surface-elevated)',
            color: value === o.v ? 'white' : 'var(--color-text)',
            border: value === o.v ? '1.5px solid var(--color-primary-dark)' : '1.5px solid var(--color-border)',
            minHeight: 44,
          }}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

// 다른 공부 앱으로 가는 링크 (같은 사이트 안)
function LinkRow({ href, icon, title, desc }: { href: string; icon: string; title: string; desc: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 w-full p-4 rounded-2xl text-left transition-all active:scale-[0.98]"
      style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
    >
      <span aria-hidden="true" className="flex items-center justify-center w-9 h-9 rounded-xl text-base flex-shrink-0"
        style={{ backgroundColor: 'var(--color-surface-elevated)' }}>{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{desc}</p>
      </div>
      <span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>›</span>
    </a>
  )
}

export default function Settings() {
  const nav = useNavigate()
  const { settings, sync, actions } = useSettings()
  const syncStatusText = useSyncStatusText(syncStatus)
  // 주소로 바로 들어와 앞 화면이 없으면 홈으로
  const goBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (idx > 0) nav(-1)
    else nav('/')
  }
  const sectionTitle = 'text-xs font-semibold tracking-wider px-1 mb-2'
  const sectionTitleStyle = { color: 'var(--color-text-secondary)' }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
     <div className="max-w-lg mx-auto">
      {/* 헤더 */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3 sticky top-0 z-10" style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)' }}>
        <button onClick={goBack} aria-label="뒤로" className="flex items-center justify-center w-11 h-11 rounded-full bg-[var(--color-surface)] active:scale-90 transition-transform">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <h1 className="text-lg font-bold">설정</h1>
      </div>

      <div className="px-4 py-5 space-y-6 pb-28 animate-fadeIn">
        {/* 학습 설정 */}
        <section>
          <h2 className={sectionTitle} style={sectionTitleStyle}>학습 및 화면</h2>
          <div className="space-y-3">
            <SettingRow
              icon={<span>👓</span>}
              title="쉬운 화면"
              desc="큰 글씨 · 메모·쓰기 숨김 · 보기 2개 · 연꽃잎 없이 공부"
              right={<Toggle label="쉬운 화면" value={settings.easyMode} onChange={actions.toggleEasyMode} />}
            />
            <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <div>
                <p className="font-semibold text-sm"><span aria-hidden="true">🎯 </span>하루 목표</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>홈의 링에 &lsquo;오늘 7/10분&rsquo;처럼 보여요. 짧아도 충분해요.</p>
              </div>
              <Segmented label="하루 목표" value={settings.dailyGoal} onChange={actions.setDailyGoal}
                options={[{ v: 5, label: '5분' }, { v: 10, label: '10분' }, { v: 15, label: '15분' }]} />
            </div>
            <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <div>
                <p className="font-semibold text-sm"><span aria-hidden="true">🔊 </span>소리 속도</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>발음을 천천히 듣고 따라 하고 싶을 때 &lsquo;느리게&rsquo;</p>
              </div>
              <Segmented label="소리 속도" value={settings.audioRate} onChange={actions.setAudioRate}
                options={[{ v: 0.75, label: '느리게' }, { v: 1, label: '보통' }]} />
            </div>
            <VoiceChoice />
            <SettingRow
              icon={<span>✍️</span>}
              title="쓰기 모드"
              desc="손글씨 쓰기 단계 포함"
              right={<Toggle label="쓰기 모드" value={settings.writing} onChange={actions.toggleWriting} />}
            />
            <div>
              <SettingRow
                icon={<span>🌓</span>}
                title="다크 모드"
                desc={settings.theme === 'system' ? '어두운 배경 · 지금은 휴대폰 설정을 따름' : '어두운 배경 테마 적용'}
                right={<Toggle label="다크 모드" value={settings.isDark} onChange={actions.toggleTheme} />}
              />
              {settings.theme !== 'system' && (
                <button onClick={actions.followSystemTheme}
                  className="mt-1 ml-1 text-xs underline underline-offset-2 px-1 py-2"
                  style={{ color: 'var(--color-text-secondary)' }}>
                  휴대폰(기기) 설정 따르기로 되돌리기
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 안내·오프라인 */}
        <section>
          <h2 className={sectionTitle} style={sectionTitleStyle}>도움말 · 오프라인</h2>
          <div className="space-y-3">
            <InstallApp />
            <SettingRow
              icon={<span>🪷</span>}
              title="처음 안내 다시 보기"
              desc="연꽃잎·건너뛰기·🔊·메모 버튼 설명을 다시 봐요"
              onClick={() => { actions.replayOnboarding(); nav('/') }}
              right={<span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>›</span>}
            />
            <SettingRow
              icon={<span>📥</span>}
              title="모든 과 미리 받아 두기"
              desc="와이파이일 때 쉬는 틈에 받아 두어 인터넷이 없어도 공부 (데이터 절약 모드에서는 받지 않음)"
              right={<Toggle label="모든 과 미리 받아 두기" value={settings.prefetch} onChange={actions.togglePrefetch} />}
            />
          </div>
        </section>

        {/* 글씨 크기 */}
        <section>
          <h2 className={sectionTitle} style={sectionTitleStyle}>글씨 크기</h2>
          <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
            <div className="text-center py-2 rounded-xl" style={{ backgroundColor: 'var(--color-surface-elevated)' }}>
              <p lang="pi" className="pali-text font-bold" style={{ color: 'var(--color-primary)' }}>Dhammaṃ care sucaritaṃ</p>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>법을 잘 실천하라</p>
            </div>
            <div className="flex gap-2">
              {FONT_SIZES.map(s => (
                <button key={s.key} onClick={() => actions.changeFontSize(s.key)}
                  aria-pressed={settings.fontSize === s.key}
                  className={`flex-1 py-2.5 rounded-xl text-center font-semibold transition-all active:scale-95`}
                  style={{
                    fontSize: `${s.px - 4}px`,
                    backgroundColor: settings.fontSize === s.key ? 'var(--color-primary-dark)' : 'var(--color-surface-elevated)',
                    color: settings.fontSize === s.key ? 'white' : 'var(--color-text)',
                    border: settings.fontSize === s.key ? '1.5px solid var(--color-primary-dark)' : '1.5px solid var(--color-border)',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 클라우드 동기화 */}
        <section>
          <h2 className={sectionTitle} style={sectionTitleStyle}>클라우드 동기화</h2>
          {!sync.available ? (
            <div className="p-4 rounded-2xl text-center text-xs" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
              Firebase 설정이 필요합니다.
            </div>
          ) : !sync.loggedIn ? (
            <div className="space-y-2">
              <SettingRow icon={<span>☁️</span>} title="Google 로그인" desc="다른 기기와 진도·연속 학습일·설정을 함께 씀" onClick={actions.handleSyncLogin}
                right={sync.loading ? <span className="animate-spin text-sm" aria-label="처리 중">⏳</span> : <span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>›</span>} />
              <LibraryLogin onLogin={actions.handleLibraryLogin} />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-surface)', border: '1.5px solid var(--color-accent)' }}>
                {sync.user?.photoURL ? <img src={sync.user.photoURL} alt="" className="w-9 h-9 rounded-full" /> : <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-surface-elevated)' }} aria-hidden="true">👤</span>}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{sync.user?.displayName || sync.user?.email}</p>
                  <p className="text-xs truncate" style={{ color: 'var(--color-text-secondary)' }}>{sync.user?.email}</p>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ color: 'var(--color-accent)', backgroundColor: 'var(--color-success-bg)' }}>연결됨</span>
              </div>
              <p className="text-xs px-1" role="status" style={{ color: 'var(--color-text-secondary)' }}>{syncStatusText}</p>
              <SettingRow icon={<span>🚪</span>} title="로그아웃" desc="동기화 연결 해제" onClick={actions.handleSyncLogout} />
            </div>
          )}
          {sync.message && <div role="status" className="mt-2 p-3 rounded-xl text-center text-xs font-medium animate-fadeIn" style={{ backgroundColor: 'color-mix(in srgb, var(--color-accent) 8%, transparent)', color: 'var(--color-accent)' }}>{sync.message}</div>}
        </section>

        {/* 다른 공부 앱 (경전으로 배우기와 같은 위치·같은 문구) */}
        <section>
          <h2 className={sectionTitle} style={sectionTitleStyle}>다른 공부 앱</h2>
          <div className="space-y-3">
            <LinkRow href="/suttalog/" icon="🪷" title="경전으로 배우기" desc="경전 구절을 한 낱말씩 읽으며 배우기" />
            <LinkRow href="/" icon="🏠" title="처음 화면 (빠알리어 공부)" desc="모든 공부 앱을 모아 둔 첫 화면" />
          </div>
        </section>

        {/* 데이터 및 정보 */}
        <section>
          <h2 className={sectionTitle} style={sectionTitleStyle}>기타</h2>
          <div className="space-y-3">
            <SettingRow icon={<span>🗑️</span>} title="진도 초기화" desc="전체 데이터 삭제" onClick={actions.resetAllData} danger right={<span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>›</span>} />
            <div className="p-5 rounded-2xl space-y-3 bg-[var(--color-surface)] border border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex items-center justify-center w-11 h-11 rounded-2xl text-xl text-white" style={{ background: 'var(--color-cta-gradient)' }}>📿</span>
                <div>
                  <p className="font-bold text-sm">{APP_NAME}</p>
                  <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>{APP_VERSION}</p>
                </div>
              </div>
              <hr className="border-[var(--color-border)]" />
              <div className="space-y-1 text-xs">
                {/* 교재 출처 안내 */}
                <div className="flex justify-between gap-3">
                  <span className="shrink-0" style={{ color: 'var(--color-text-secondary)' }}>교재</span>
                  <span className="text-right">원저 Lily de Silva, 『Pali Primer』<br />위빳사나 연구소(VRI) 펴냄<br />2008년 무료 전자책판을 바탕으로 법보시 학습용으로 엮음<br />경전 읽기 문법은 새로 더한 내용</span>
                </div>
                <p className="flex justify-between gap-3"><span style={{ color: 'var(--color-text-secondary)' }}>원서 무료 PDF</span><a href="https://www.vridhamma.org/system/files/free-books/E36-%20Pali%20Primer%20Lily%20de%20Silva%20-English.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">VRI 사이트에서 받기 ↗</a></p>
                <p className="flex justify-between"><span style={{ color: 'var(--color-text-secondary)' }}>제작</span><span>혜통, 담마삐야</span></p>
                <p className="flex justify-between gap-3"><span style={{ color: 'var(--color-text-secondary)' }}>의견·오류 알리기</span><a href="mailto:dhammapiya3@gmail.com" className="underline underline-offset-2">dhammapiya3@gmail.com</a></p>
                <p className="flex justify-between gap-3"><span className="shrink-0" style={{ color: 'var(--color-text-secondary)' }}>이용 조건</span><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko" className="underline underline-offset-2 text-right" target="_blank" rel="noopener noreferrer">앱과 새로 더한 내용: CC BY-NC-SA 4.0<br />(저작자표시-비영리-동일조건변경허락)</a></p>
                <p className="flex justify-between gap-3"><span className="shrink-0" style={{ color: 'var(--color-text-secondary)' }}>앱 소스</span><a href="https://github.com/dhammapiya3-lab/palistudy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">GitHub 저장소 ↗</a></p>
              </div>
            </div>
          </div>
        </section>
      </div>
     </div>
    </div>
  )
}
