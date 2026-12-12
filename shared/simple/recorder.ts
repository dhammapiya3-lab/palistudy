// 내 발음 비교 듣기 — 내 목소리를 녹음해 앱 녹음과 번갈아 들음 (기계로 맞고 틀림을 판정하지 않음)
// 녹음은 이 기기 화면 안에만 잠시 둠(저장·전송하지 않음). 페이지를 닫으면 사라짐.
import type { Line, Sound, View } from './listbox'
import { open, refresh, toast } from './listbox'
import type { LessonPack } from './data'
import { isPart, partName } from './data'
import { beep, playUrls, recUrl, stopSound, wait } from './audio'
import { paliHtml, paliName, slowRate } from './say'

const mine = new Map<string, string>() // 빠알리 글 → 내 녹음(blob 주소)
let rec: MediaRecorder | null = null
let stopTimer = 0

async function startRec(s: Sound): Promise<void> {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    toast('이 기기나 브라우저에서는 녹음을 할 수 없습니다.'); return
  }
  let stream: MediaStream
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch {
    toast('마이크를 쓸 수 없습니다. 브라우저에서 마이크 허용을 눌러 주세요.'); return
  }
  stopSound()
  toast('삐 소리 뒤에 말씀하세요. 다 말하면 Enter.')
  await wait(1800) // 낭독기가 안내를 다 읽을 때까지
  await beep(880)
  const chunks: Blob[] = []
  rec = new MediaRecorder(stream)
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data) }
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop())
    const old = mine.get(s.pali)
    if (old) URL.revokeObjectURL(old)
    mine.set(s.pali, URL.createObjectURL(new Blob(chunks, { type: rec?.mimeType || 'audio/webm' })))
    rec = null
    void beep(440).then(() => { toast('녹음했습니다. 아래로 내려 번갈아 듣기를 누르세요.'); refresh() })
  }
  rec.start()
  refresh()
  // 길어도 15초에서 저절로 멈춤
  stopTimer = window.setTimeout(() => { if (rec?.state === 'recording') rec.stop() }, 15000)
}

function stopRec(): void {
  window.clearTimeout(stopTimer)
  if (rec?.state === 'recording') rec.stop()
}

export function voiceView(s: Sound, what: string): () => View {
  return () => {
    const app = recUrl(s.pali)
    const me = mine.get(s.pali)
    const recording = rec?.state === 'recording'
    const lines: Line[] = [
      { label: `앱 녹음 듣기, ${paliName(s.pali, s.ko)}`, html: `앱 녹음 듣기, ${paliHtml(s.pali)}`, item: s, act: () => { if (app) void playUrls([app]) } },
      { label: '앱 녹음 천천히 듣기', item: s, act: () => { if (app) void playUrls([app], slowRate()) } },
      recording
        ? { label: '녹음 중입니다. 다 말했으면 Enter로 멈추기', act: stopRec, cls: 'no' }
        : { label: me ? '다시 녹음하기' : '내 목소리 녹음하기, Enter를 누르면 삐 소리 뒤에 녹음', act: () => void startRec(s) },
      ...(me ? [
        { label: '번갈아 듣기: 앱 녹음, 내 목소리, 앱 녹음, 내 목소리', act: () => { if (app) void playUrls([app, me, app, me], 1, 900) } },
        { label: '내 목소리만 듣기', act: () => void playUrls([me]) },
        { label: '천천히 번갈아 듣기', act: () => { if (app) void playUrls([app, me], slowRate(), 900) } },
      ] : []),
      { label: '안내: 기계가 맞고 틀림을 판정하지 않습니다. 두 소리를 견주어 들으며 고쳐 보세요. 녹음은 이 화면 안에만 있고 어디에도 보내지 않습니다.' },
    ]
    return { title: `내 발음 비교하기, ${what}`, item: s, lines, start: recording ? 2 : me ? 3 : 2 }
  }
}

/** 과에서 고르기 — 구절(문장)과 주요 낱말 */
export function voicePickView(p: LessonPack): () => View {
  return () => ({
    title: '내 발음 비교 듣기',
    sub: '연습할 문장이나 낱말을 고르세요.',
    lines: [
      ...p.parts.map(x => ({
        label: `${partName(p, x.no)} 문장`, html: paliHtml(x.verse.pali, partName(p, x.no)), item: { pali: x.verse.pali, ko: x.verse.pronKo },
        act: () => open(voiceView({ pali: x.verse.pali, ko: x.verse.pronKo }, `${partName(p, x.no)} 문장`)),
      })),
      ...p.words.filter(w => !isPart(w)).map(w => ({
        label: `낱말, ${paliName(w.word, w.pronKo)}, ${w.meaning}`, html: paliHtml(w.word, w.meaning), item: { pali: w.word, ko: w.pronKo },
        act: () => open(voiceView({ pali: w.word, ko: w.pronKo }, w.meaning)),
      })),
    ],
  })
}
