# 공용 코드 (두 앱이 함께 씀)

이 폴더의 파일은 **경전으로 배우기(suttalog)** 와 **빠알리 프라이머(primer)** 가 함께 씁니다.

- 빌드·개발 서버를 켤 때 `scripts/sync-shared.mjs` 가 이 폴더를 각 앱의 `src/shared/` 로 복사합니다.
- `src/shared/` 는 복사본이라 git에 올리지 않습니다. **고칠 때는 언제나 여기(/shared)를 고치세요.**
- 앱마다 다른 것(저장 이름, 소리 재생, 과 이름)은 각 앱이 넘겨줍니다.

| 파일 | 하는 일 |
|---|---|
| `pali-hangul.ts` | 빠알리 로마자 → 한글 발음 (scripts/pali_hangul.py 와 같은 규칙) |
| `pali-voice.ts` | 기기 목소리로 읽을 때의 목소리 고르기·글자 변환 (녹음 mp3와 같은 규칙) |
| `cloud-voice.ts` | 녹음이 없는 글(내 서재 등)을 녹음과 같은 목소리로 받아 옴 — 서버는 `supabase/functions/pali-tts` (Azure 무료 F0, 열쇠는 Supabase 비밀 값 AZURE_SPEECH_KEY) |
| `library-store.ts` | 내 서재 저장소 (책갈피·붙여넣은 글) |
| `memo-keyring.ts` | 피드백 메모 열쇠 모음 (로그인하면 내 다른 기기에서 쓴 피드백 메모도 '내 메모') |
| `Library.tsx` | 내 서재 화면 |
| `library-account.ts` | 법보시 도서관(dhammadana.kr) 회원 로그인·학습 기록 저장 (프라이머 ps-primer, 경전 ps-sutta 칸) |
| `LibraryLogin.tsx` | 설정 화면의 '법보시 도서관 아이디로 로그인' 칸 (회원 가입은 도서관으로 보냄) |
| `search/` | 찾기 화면(첫 화면 돋보기 단추 → `/search`) — 낱말 카드·구절·문법을 두 앱에서 찾음. 자료는 빌드 때 `build-index.ts`로 만든 `search-index.json` |
| `lazy-screen.ts` | 화면 나눠 받기 — `lazy()` 대신 `lazyScreen()`을 씀. 한가할 때 모든 화면 파일을 미리 받아 두고(`preloadScreens()`), 받기에 실패하면 한 번 새로고침 → 그래도 안 되면 '다시 시도' 안내 |
