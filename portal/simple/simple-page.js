// 대문 단순 화면(/simple/) 동작 — 두 앱 단순 화면(shared/simple/listbox.ts·listkeys.ts·look.ts)과 같은 키·기록
// 목록: ↑↓ · Enter·Space · Home/End · PageUp/Down · 글자 키(초성도), 끝에서 더 누르면 '목록의 끝입니다'
// 단축키: Alt+Shift+K 지금 위치 · V 화면 색 · H 사용법(토글) · M 첫 줄로 · F 찾기 / 가− 가+ 글자 크기(80~200%)
// 법보시 도서관에서 왔으면 맨 위 '▲ 위로' 줄·Backspace = 도서관 단순 화면(M은 그대로 이 사이트 첫 화면의 첫 줄)
(function () {
  var ul = document.getElementById('s-list')
  // 법보시 도서관 단순 화면에서 온 창이면 맨 위에 '▲ 위로' 줄 — Enter·Backspace로 도서관 단순 화면 첫 화면으로 (2026-12-13)
  // 도서관 일반 화면 주 메뉴에서 왔으면(값 'n') 도서관 첫 화면으로, 단순 화면에서 왔으면 도서관 단순 화면으로(2026-12-14)
  var ddv = null
  try { ddv = sessionStorage.getItem('palistudy-from-dd') } catch (e) { /* 무시 */ }
  var fromDd = ddv === '1' || ddv === 'n'
  var DD = ddv === 'n' ? 'https://dhammadana.kr/' : 'https://dhammadana.kr/simple/'
  if (fromDd) {
    var up = document.createElement('li')
    up.setAttribute('role', 'option'); up.dataset.href = DD; up.dataset.up = '1'
    up.setAttribute('aria-label', '위로, 한 단계 위: 법보시 도서관')
    up.textContent = '▲ 위로, 한 단계 위: 법보시 도서관'
    ul.insertBefore(up, ul.firstChild)
  }
  var items = [].slice.call(ul.querySelectorAll('li'))
  var toastEl = document.getElementById('s-toast')
  var timer = 0
  var sel = 0
  var ZOOMS = [80, 90, 100, 115, 130, 150, 175, 200]
  var THEMES = [['dark', '기본, 검은 바탕'], ['light', '밝은 화면, 흰 바탕'], ['mono', '흑백'], ['hc', '고대비, 검은 바탕 노란 글씨']]
  function get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }
  function put(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch (e) { /* 무시 */ } }
  function say(msg) {
    if (keyMode && get('palistudy-simple-keysay') !== '0') speak(msg)
    toastEl.textContent = ''; clearTimeout(timer); timer = setTimeout(function () { toastEl.textContent = msg }, 30)
  }
  // Alt+Shift 단축키 알림은 기기 목소리로도 — 두 앱 단순 화면(toast.ts withKey)·도서관과 같음(2026-12-14)
  var keyMode = false
  function speak(msg) {
    var ss = window.speechSynthesis
    if (!ss) return
    try {
      ss.cancel()
      var u = new SpeechSynthesisUtterance(msg); u.lang = 'ko-KR'
      var v = ss.getVoices().filter(function (x) { return /^ko/i.test(x.lang) })[0]
      if (v) u.voice = v
      ss.speak(u)
    } catch (e) { /* 목소리가 없는 기기 */ }
  }

  // 글자 크기·화면 색 — 기록 이름과 단계는 shared/simple/look.ts와 같음
  function zoomNow() {
    var v = Number(get('palistudy-simple-zoom'))
    if (ZOOMS.indexOf(v) >= 0) return v
    var old = Number(get('palistudy-simple-size'))
    return old === 1 ? 130 : old === 2 ? 150 : 100
  }
  function themeIdx() {
    var t = get('palistudy-simple-theme')
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i][0] === t) return i
    return 0
  }
  function applyLook() {
    var z = zoomNow()
    document.documentElement.style.setProperty('--sz', Math.round(28 * z) / 100 + 'px')
    document.documentElement.dataset.stheme = THEMES[themeIdx()][0]
    var zi = ZOOMS.indexOf(z)
    ;[['s-zout', 0], ['s-zin', ZOOMS.length - 1]].forEach(function (x) {
      var b = document.getElementById(x[0])
      b.setAttribute('aria-disabled', String(zi === x[1]))
      b.querySelector('.s-now').textContent = ', 지금 ' + z + '퍼센트'
    })
  }
  function zoomStep(d) {
    var j = ZOOMS.indexOf(zoomNow()) + d
    if (j < 0) return say('가장 작은 글자입니다.')
    if (j >= ZOOMS.length) return say('가장 큰 글자입니다.')
    put('palistudy-simple-zoom', ZOOMS[j] === 100 ? null : String(ZOOMS[j]))
    put('palistudy-simple-size', null)
    applyLook()
    say('글자 ' + ZOOMS[j] + '퍼센트')
  }
  function nextTheme() {
    var i = (themeIdx() + 1) % THEMES.length
    put('palistudy-simple-theme', i ? THEMES[i][0] : null)
    applyLook()
    say('화면: ' + THEMES[i][1])
  }
  document.getElementById('s-zout').addEventListener('click', function () { zoomStep(-1) })
  document.getElementById('s-zin').addEventListener('click', function () { zoomStep(1) })
  applyLook()

  function pick(i) {
    sel = Math.max(0, Math.min(i, items.length - 1))
    items.forEach(function (li, k) {
      if (k === sel) { li.setAttribute('aria-selected', 'true'); li.tabIndex = 0 } else { li.removeAttribute('aria-selected'); li.tabIndex = -1 }
    })
    items[sel].focus()
  }
  function step(d) {
    if (d > 0 && sel >= items.length - 1) return say('목록의 끝입니다.')
    if (d < 0 && sel <= 0) return say('목록의 처음입니다.')
    pick(sel + d)
  }
  // 한글 첫소리(초성) — 글자 키로 줄 찾기('ㅂ' 또는 '빠'로 빠알리 프라이머)
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
  function initial(t) {
    var c = t.charAt(0), n = c.charCodeAt(0) - 0xac00
    return n >= 0 && n < 11172 ? CHO.charAt(Math.floor(n / 588)) : c.toLowerCase()
  }
  function normal() { put('palistudy-ui', null) }
  // 사용법 — 알림 한 덩어리가 아니라 문장마다 한 줄로 보임(낭독기가 줄마다 읽음). 다시 H·백스페이스·'위로' 줄로 첫 목록(2026-12-14 이용자 시험)
  var mainItems = items, helpOn = false, mainSel = 0, h1 = document.getElementById('s-title'), h1Text = h1.textContent
  function showHelp() {
    var text = document.querySelector('[data-say]').dataset.say
    mainSel = sel; helpOn = true
    var lines = ['▲ 위로, 한 단계 위: 빠알리어 공부 첫 화면'].concat(text.split(/(?<=\.)\s+/))
    ul.innerHTML = ''
    lines.forEach(function (t, i) {
      var li = document.createElement('li')
      li.setAttribute('role', 'option'); li.setAttribute('aria-label', t); li.textContent = t
      if (i === 0) li.dataset.back = '1'
      ul.appendChild(li)
    })
    items = [].slice.call(ul.querySelectorAll('li'))
    items.forEach(function (li, i) { li.addEventListener('click', function () { pick(i); act() }) })
    h1.textContent = '사용법'
    pick(1)
  }
  function hideHelp() {
    helpOn = false
    ul.innerHTML = ''
    mainItems.forEach(function (li) { ul.appendChild(li) })
    items = mainItems
    h1.textContent = h1Text
    pick(mainSel)
  }
  function act() {
    var li = items[sel]
    if (li.dataset.back) return hideHelp()
    if (helpOn) return
    if (li.dataset.say) return showHelp()
    if (li.dataset.ui === 'normal') normal()
    location.href = li.dataset.href
  }
  ul.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    var k = e.key
    if (k === 'ArrowDown') step(1)
    else if (k === 'ArrowUp') step(-1)
    else if (k === 'Home' || k === 'PageUp') pick(0)
    else if (k === 'End' || k === 'PageDown') pick(items.length - 1)
    else if (k === 'Enter' || k === ' ') act()
    else if (k === 'Backspace' && helpOn) hideHelp()
    else if (k === 'Backspace' && fromDd) location.href = DD
    else if (k.length === 1 && /\S/.test(k)) {
      for (var d = 1; d <= items.length; d++) {
        var i = (sel + d) % items.length
        if (initial(items[i].getAttribute('aria-label')) === initial(k)) { pick(i); break }
      }
    } else return
    e.preventDefault()
  })
  // Alt+Shift 단축키 — 두 앱 단순 화면과 같은 글자
  document.addEventListener('keydown', function (e) {
    if (!(e.altKey && e.shiftKey) || e.ctrlKey || e.metaKey) return
    var c = e.code
    keyMode = true
    try {
      if (c === 'KeyK') say('지금 위치: 빠알리어 공부, 단순 화면, ' + (helpOn ? '사용법' : '두 앱 고르기') + '. ' + items.length + '줄 가운데 ' + (sel + 1) + '번째 줄, ' + items[sel].getAttribute('aria-label'))
      else if (c === 'KeyV') nextTheme()
      else if (c === 'KeyH') { if (helpOn) hideHelp(); else showHelp() } // 토글
      else if (c === 'KeyM') { if (helpOn) hideHelp(); pick(fromDd ? 1 : 0) }
      else if (c === 'KeyF') location.href = '/primer/simple/?find' // 찾기(2026-12-13)
      else return
    } finally { keyMode = false }
    e.preventDefault()
  })
  items.forEach(function (li, i) { li.addEventListener('click', function () { pick(i); act() }) })
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a[data-ui="normal"]')) normal()
  })
  // 다른 창(메모장 등)에 갔다 돌아오면 커서를 고른 줄에(2026-12-14)
  window.addEventListener('focus', function () {
    setTimeout(function () { var a = document.activeElement; if (!a || a === document.body || a === document.documentElement) pick(sel) }, 50)
  })
  pick(fromDd ? 1 : 0) // 도서관에서 왔으면 '▲ 위로' 다음 줄(빠알리 프라이머)에서 시작
})()
