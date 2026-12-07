// 메모 창 열기 — 숨겨 둔 메모 버튼(MemoFab, data-memo-fab)을 대신 눌러 같은 메모 창을 엶
// 공부 화면에서는 떠 있는 메모 버튼을 숨기고, 책갈피 옆·머리줄 메모 단추가 이것을 씀
export function openMemo(): void {
  document.querySelector<HTMLButtonElement>('button[data-memo-fab]')?.click()
}

/** 떠 있는 메모 버튼 숨기기 (공부 화면 전체) */
export const MEMO_FAB_HIDE_CSS = 'button[data-memo-fab]{display:none!important}'
