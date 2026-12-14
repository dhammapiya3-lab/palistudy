// 단순 화면 목록의 모양 — 줄(Line)·화면(View)·소리(Sound)·책갈피 자리(Mark)
import type { FormSpec } from './form'

/** 소리 낼 빠알리 글 — 단축키(다시 듣기·천천히·음절·철자)가 이것을 씀 */
export type Sound = { pali: string; ko?: string }

export type Line = {
  /** 낭독기가 읽을 글(이름) */
  label: string
  /** 화면에 보일 글(HTML) — 없으면 label을 그대로 보임 */
  html?: string
  /** Enter를 누르면 할 일 */
  act?: () => void
  /** 이 줄을 골랐을 때 단축키가 쓸 소리 */
  item?: Sound
  /** 이 줄의 책갈피(Alt+Shift+B) */
  mark?: Mark
  cls?: string
  /** Enter로 아래 목록(하위 화면)이 열리는 줄 — 낭독기에 ', 하위 목록'을 붙여 설명 줄과 구분(2026-12-14 이용자 시험) */
  folder?: boolean
}

export type View = {
  title: string
  /** 낭독기가 읽을 제목(로마자·기호가 든 제목) — 없으면 title */
  titleSr?: string
  /** 제목 아래 작은 안내(화면에만 보이고 낭독기는 목록 이름으로 제목만 읽음) */
  sub?: string
  lines: Line[]
  /** 이 화면 전체의 소리(낱말 화면 등) */
  item?: Sound
  /** 처음 고를 줄 번호 */
  start?: number
  /** 숫자 키 1~9로 그 번째 보기로 옮김(확인 문제) — 보기 첫 줄의 번호 */
  numberFrom?: number
  /** 목록 위 입력 칸(로그인) — 있으면 커서를 첫 칸에 */
  form?: FormSpec
  /** 이 화면의 책갈피(Alt+Shift+B) — 고른 줄에 mark가 없으면 이것 */
  mark?: Mark
  /** 앞·다음 구절이나 낱말로(Alt+Shift+← →) — 같은 목록의 이웃 화면으로 바꿔 그림 */
  sib?: { prev?: () => void; next?: () => void }
}

/** 책갈피할 구절·낱말 — 일반 화면 책갈피와 같은 칸(과 id, 단계 번호) */
export type Mark = { lessonId: string; raw: number; pali: string; pronKo?: string; translation?: string }

/** 로그인 연결 — 앱마다 일반 화면과 같은 로그인(동기화)을 넘김 */
export type Account = {
  /** 로그인한 이름(아이디·이메일), 안 했으면 null */
  user(): string | null
  /** 구글 계정으로 로그인(새 창) — 되면 true */
  google(): Promise<boolean>
  /** 법보시 도서관 아이디로 로그인 — 성공하면 null, 실패하면 알려 줄 말 */
  library(id: string, pw: string): Promise<string | null>
  logout(): Promise<void>
}
