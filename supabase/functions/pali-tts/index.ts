// 빠알리어 클라우드 목소리 — 녹음이 없는 글(내 서재에 직접 넣은 글 등)을
// 앱 녹음과 같은 목소리(Azure 텔루구어 Mohan/Shruti, 30% 느리게)로 읽어 mp3로 돌려줌.
// - 앱이 빠알리 로마자를 텔루구 문자로 바꿔 보냄(shared/pali-voice.ts textForVoice와 같은 규칙)
// - Azure 열쇠는 Supabase 비밀 값(AZURE_SPEECH_KEY, AZURE_SPEECH_REGION)에만 둠 — 앱 코드에는 없음
// - Azure 무료 등급(F0, 매달 50만 자)이라 한도를 넘으면 요금 없이 그 달만 멈춤 → 앱은 기기 목소리로 읽음

const VOICES: Record<string, string> = { m: 'te-IN-MohanNeural', f: 'te-IN-ShrutiNeural' }
const MAX_CHARS = 2000 // 한 번에 읽는 글 길이 한도
// 이 앱 주소에서 온 요청만 받음
const ALLOWED = [
  'https://palistudy.dhammadana.kr',
  'https://dhammapiya3-lab.github.io',
  'http://localhost:3023',
  'http://127.0.0.1:3023',
]

function cors(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type, apikey, authorization, x-client-info',
    'Vary': 'Origin',
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin') || ''
  const headers = cors(origin)
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  const fail = (status: number, msg: string) =>
    new Response(JSON.stringify({ error: msg }), { status, headers: { ...headers, 'Content-Type': 'application/json' } })

  if (req.method !== 'POST') return fail(405, 'POST만 받습니다')
  if (!ALLOWED.includes(origin)) return fail(403, '허용되지 않은 주소')

  let text = ''
  let gender = 'm'
  try {
    const body = await req.json()
    text = String(body?.text ?? '').trim()
    gender = body?.gender === 'f' ? 'f' : 'm'
  } catch { return fail(400, '요청 형식 오류') }

  if (!text) return fail(400, '읽을 글이 없음')
  if (text.length > MAX_CHARS) return fail(413, '글이 너무 김')
  // 텔루구 문자(빠알리를 바꾼 글)와 공백·문장부호·숫자만 받음 — 다른 용도로 쓰이지 않게
  if (/[A-Za-zऀ-ॿ가-힣]/.test(text)) return fail(400, '텔루구 문자로 바꾼 글만 받습니다')

  const key = Deno.env.get('AZURE_SPEECH_KEY')
  const region = Deno.env.get('AZURE_SPEECH_REGION') || 'eastus'
  if (!key) return fail(503, '목소리 열쇠가 아직 없음')

  const voice = VOICES[gender]
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="te-IN">` +
    `<voice name="${voice}"><prosody rate="-30%">${esc(text)}</prosody></voice></speak>`
  try {
    const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'palistudy',
      },
      body: ssml,
    })
    if (!r.ok) return fail(r.status === 429 ? 429 : 502, `Azure ${r.status}`)
    return new Response(r.body, {
      headers: { ...headers, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000' },
    })
  } catch {
    return fail(502, 'Azure 연결 실패')
  }
})
