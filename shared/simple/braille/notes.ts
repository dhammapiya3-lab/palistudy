// 같은 칸을 한글 점자·영어 점자(통일영어점자 UEB)로 읽으면 무엇인지 — 헷갈리지 않게 글자마다 알려 줌
// 한글 점자: 「한국 점자 규정」(2024). 2026-12-13 41자·부호를 규정 표와 한 칸씩 대조 — 점 모양은 모두 맞음,
// 첫소리 자음 하나로 쓰는 약자(나·다·마·바·자·타·파·하)를 더함. 영어 점자: 통일영어점자. 빠알리 표와 같은 뜻이면 same: true.
// 설정에서 한글·영어 비교를 각각 켜고 끔(기록 'palistudy-simple-braille-ko'·'-en').
// 한글·영어 모두 기본 끔, 기록이 '1'일 때만 켬(운영자 결정 2026-12-13 — 필요한 분만 켬. 예전에 끈 '0'은 그대로 끔).
// 단 한글은 헷갈리기 쉬운 네 글자(KO_ALWAYS)를 꺼도 늘 알려 줌.

export const KO: Record<string, string> = {
  a: '받침 ㄱ', ā: '모음 ㅑ', i: '첫소리 ㄷ, 또는 약자 다', ī: '받침 ㄷ', u: '모음 ㅗ', ū: '약자 열', e: '첫소리 ㅁ, 또는 약자 마', o: '모음 ㅣ',
  k: '받침 ㅈ', kh: '첫소리 ㅈ, 또는 약자 자', g: '약자 운', gh: '모음 ㅏ', ṅ: '모음 ㅛ',
  c: '첫소리 ㄴ, 또는 약자 나', ch: '약자 연', j: '첫소리 ㅎ, 또는 약자 하', jh: '받침 ㅎ, 그리고 로마자표', ñ: '받침 ㄴ',
  ṭ: '약자 언', ṭh: '모음 ㅢ', ḍ: '약자 가', ḍh: '약자 옹', ṇ: '수표(숫자 앞에 쓰는 표)',
  t: '약자 얼', th: '약자 억', d: '첫소리 ㅍ, 또는 약자 파', dh: '약자 을', n: '모음 ㅔ',
  p: '모음 ㅝ', ph: '받침 ㅋ', b: '받침 ㅂ', bh: '첫소리 ㅂ, 또는 약자 바', m: '모음 ㅜ',
  y: '모음 ㅚ', r: '모음 ㅐ', l: '약자 사', v: '모음 ㅘ', s: '모음 ㅓ', h: '첫소리 ㅌ, 또는 약자 타', ḷ: '약자 것의 첫 칸', ṃ: '첫소리 ㅊ',
  cap: '첫소리 ㅅ, 그리고 된소리표', '’': '받침 ㅅ', ',': '받침 ㄹ', ';': '받침 ㅊ', '.': '받침 ㅍ, 한글 마침표, 그리고 로마자 종료표',
}

/** 영어 점자 — 글자가 같은 21자는 same */
const SAME = 'abcdeghijklmnoprstuvy'
export const EN: Record<string, { say: string; same?: boolean }> = {
  ...Object.fromEntries([...SAME].map(ch => [ch, { say: `영어 ${ch.toUpperCase()}와 같은 글자`, same: true }])),
  ā: { say: '약자 ar' }, ī: { say: '약자 in' }, ū: { say: '약자 ou' }, ṅ: { say: '약자 ing' },
  kh: { say: '다른 칸 앞에 붙는 앞 기호' }, gh: { say: '약자 gh, 뜻도 같음', same: true }, ch: { say: '약자 ch, 뜻도 같음', same: true },
  jh: { say: '닫는 큰따옴표' }, ñ: { say: '쌍점(콜론)' },
  ṭ: { say: '약자 with' }, ṭh: { say: '알파벳 W' }, ḍ: { say: '약자 ed' }, ḍh: { say: '약자 for' }, ṇ: { say: '수표' },
  th: { say: '약자 th, 뜻도 같음', same: true }, dh: { say: '약자 the' },
  ph: { say: '느낌표' }, bh: { say: '다른 칸 앞에 붙는 앞 기호' }, ḷ: { say: '다른 칸 앞에 붙는 앞 기호' }, ṃ: { say: '다른 칸 앞에 붙는 앞 기호' },
  cap: { say: '대문자표, 뜻도 같음', same: true }, '’': { say: '아포스트로피, 뜻도 같음', same: true },
  ',': { say: '쉼표, 뜻도 같음', same: true }, ';': { say: '쌍반점, 뜻도 같음', same: true }, '.': { say: '마침표, 뜻도 같음', same: true },
}

const get = (k: string): string | null => { try { return localStorage.getItem(k) } catch { return null } }
const put = (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch { /* 무시 */ } }
const K_KO = 'palistudy-simple-braille-ko'
const K_EN = 'palistudy-simple-braille-en'
export const koOn = (): boolean => get(K_KO) === '1'
export const enOn = (): boolean => get(K_EN) === '1'
/** 한글 비교를 꺼도 늘 알려 주는 글자 — 한글 점자의 기호(수표·로마자표·종료표·된소리표)와 같은 칸이라 헷갈리기 쉬움(운영자 결정 2026-12-13) */
const KO_ALWAYS = new Set(['ṇ', 'jh', '.', 'cap'])
export const koShow = (key: string): boolean => !!KO[key] && (koOn() || KO_ALWAYS.has(key))
export const setKo = (on: boolean): void => put(K_KO, on ? '1' : null)
export const setEn = (on: boolean): void => put(K_EN, on ? '1' : null)

/** 글자 하나의 비교 줄 글(켠 것만) — 조사가 어긋나지 않게 '…, 같은 칸'으로 씀 */
export function compareSay(key: string): string[] {
  const out: string[] = []
  if (koShow(key)) out.push(`한글 점자로 읽으면: ${KO[key]}, 같은 칸입니다. 빠알리어에서는 다른 글자이니 헷갈리지 마세요.`)
  const en = EN[key]
  if (enOn() && en) out.push(en.same ? `영어 점자: ${en.say}. 영어 점자를 아시면 그대로 쓰면 됩니다.` : `영어 점자로 읽으면: ${en.say}, 같은 칸입니다.`)
  return out
}
