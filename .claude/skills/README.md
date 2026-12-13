# palistudy 작업 스킬

빠알리어 공부 앱(빠알리 프라이머·경전으로 배우기)을 만들고 고칠 때 Claude가 따르는 작업 방법입니다.
이 저장소를 붙인 Claude Code 세션에서는 이 폴더의 스킬이 자동으로 읽힙니다.

- 원본은 이 폴더입니다. 기능을 바꾸면 같은 커밋에서 관련 스킬도 고칩니다.
- 이 목록은 main에 올라올 때 자동으로 다시 만들어집니다(`scripts/build-skills-index.mjs`). 직접 고치지 마세요.
- '⚠️ 점검 필요'는 스킬이 설명하는 코드가 스킬보다 나중에 바뀌었다는 표시입니다.

| 스킬 | 언제 쓰나 | 스킬 고친 날 | 상태 |
|---|---|---|---|
| [palistudy-pronunciation](palistudy-pronunciation/SKILL.md) | palistudy 앱의 빠알리어 발음 목소리 규칙(텔루구어 TTS)을 고치거나, 빠알리 글을 바꾼 뒤 발음 mp3 녹음을 새로 만들어 사이트에 올릴 때 사용. | 2026-12-13 | ⚠️ 점검 필요 (관련 코드 2026-12-13 변경) |
| [palistudy-sutta-content](palistudy-sutta-content/SKILL.md) | palistudy(빠알리 프라이머·경전으로 배우기)의 경전 구절·낱말 카드·한글 발음·문법 설명을 새로 넣거나 고치거나 검수할 때 사용. 정해 둔 원문·용어·표기 원칙과 원문 대조 검사 도구 포함. | 2026-12-13 | ✅ |
| [palistudy-textbook-pdf](palistudy-textbook-pdf/SKILL.md) | palistudy 앱 내용(과·낱말·문법·경전 구절·확인 문제)으로 PDF 교재를 만들거나, 교재 모양·차례를 고치거나, 앱의 '교재 PDF' 받기 화면을 고치거나, 경전으로 배우기 교재를 새로 만들 때 사용. | 2026-12-13 | ⚠️ 점검 필요 (관련 코드 2026-12-13 변경) |
| [palistudy-work-routine](palistudy-work-routine/SKILL.md) | palistudy(빠알리 프라이머·경전으로 배우기) 저장소에서 기능을 고치거나 화면을 바꾸고 사이트에 올릴 때 사용. 받기·공용 코드·빌드·화면 확인·배포·사용자 안내 순서. | 2026-12-13 | ⚠️ 점검 필요 (관련 코드 2026-12-13 변경) |
| [pwa-home-screen-install](pwa-home-screen-install/SKILL.md) | palistudy·법보시 도서관·그림책 사이트 등에 '홈 화면에 추가'(앱처럼 설치) 안내 창·설정 칸을 만들거나 고치거나, 휴대폰에서 설치가 안 된다는 문의를 풀 때 사용. | 2026-12-07 | ✅ |
