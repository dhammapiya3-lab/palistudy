// 대문 일반 화면 — 시각장애인용 단순 화면으로 가는 길 (법보시 도서관 dhammadana.kr 과 같은 방식)
// - 맨 앞 숨은 링크 '시각장애인용 단순 모드로 보기'(Tab을 누르면 보임), 위쪽 '단순 | 일반'
// - 처음 온 기기(화면 방식을 고른 적 없음): 본문 제목 바로 앞에 '시각장애인용 단순 모드로 보기. Enter를 누르면 바뀝니다.'를
//   두고 커서를 거기에 — 낭독기가 맨 먼저 읽음. 화면에는 보이지 않음. 한 번만(기록 palistudy-ui-asked, 두 앱과 함께 씀)
// - 그 뒤로는 커서를 본문 제목에 두고, 제목 바로 다음에도 숨은 링크 — 제목부터 읽다가 첫 Tab 이 늘 단순 모드 링크
// - 고른 모드는 기록 palistudy-ui('simple'): 링크를 눌렀을 때만 정함(주소를 열기만 해서는 바꾸지 않음)
(function () {
  function get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }
  function set(k, v) { try { localStorage.setItem(k, v) } catch (e) { /* 기억 못 해도 이동은 함 */ } }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-ui="simple"]')
    if (a) set('palistudy-ui', 'simple')
  })
  function link(cls, text) {
    var a = document.createElement('a')
    a.className = cls; a.href = '/simple/?ui=simple'; a.setAttribute('data-ui', 'simple'); a.textContent = text
    return a
  }
  function go() {
    if (location.hash || (document.activeElement && document.activeElement !== document.body)) return
    var h = document.querySelector('main h1')
    if (!h) return
    if (!get('palistudy-ui') && !get('palistudy-ui-asked')) {
      set('palistudy-ui-asked', '1')
      var a = link('skip quiet', '시각장애인용 단순 모드로 보기. Enter를 누르면 바뀝니다.')
      a.addEventListener('blur', function () { a.classList.remove('quiet') }, { once: true })
      h.parentNode.insertBefore(a, h)
      try { a.focus({ preventScroll: true }); return } catch (e) { /* 아래로 */ }
    }
    if (!document.querySelector('.ui-after')) h.after(link('skip ui-after', '시각장애인용 단순 모드로 보기'))
    h.setAttribute('tabindex', '-1')
    try { h.focus({ preventScroll: true }) } catch (e) { /* 무시 */ }
  }
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true })
})()
