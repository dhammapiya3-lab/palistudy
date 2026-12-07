---
name: "palistudy-work-routine"
description: "palistudy(빠알리 프라이머·경전으로 배우기) 저장소에서 기능을 고치거나 화면을 바꾸고 사이트에 올릴 때 사용. 받기·공용 코드·빌드·화면 확인·배포·사용자 안내 순서."
---

# palistudy 작업 순서

- 저장소: `dhammapiya3-lab/palistudy`, 사이트 palistudy.dhammadana.kr (GitHub Pages)
- 폴더: `primer/`(빠알리 프라이머), `suttalog/`(경전으로 배우기), `shared/`(두 앱 공용 코드), `portal/`(대문), `share/pali-tts/`(공개 발음 규칙)
- 법보시 도서관 저장소 `dhammapiya3-lab/dhammadana`의 `functions/api/account.js`가 도서관 아이디 로그인·동기화 서버
- 사용자는 컴퓨터 작업을 잘 모른다. 설명은 쉬운 우리말로, 전문 용어 없이 한다.

## 1. 시작

1. 받기: 세션에 저장소를 붙이고(add_repo, push 권한) 받은 뒤 `git pull --ff-only`. 다른 대화에서 바뀐 것이 있을 수 있으니 매번 최신으로 시작한다.
2. 저장소 `CLAUDE.md` 규칙을 지킨다: 코드 주석은 한국어, 파일 200줄 안쪽, 진도 잠금 없음, 포트 3023 고정.
3. 프로젝트 문서 "palistudy 로그인·동기화 구조"에 동기화 관련 구조가 있다.

## 2. 고칠 때 원칙

- **공용 부분은 두 앱에 함께 적용한다.** 내 서재, 책갈피, 로그인·동기화, 설정의 같은 항목이 해당된다. 공용 화면은 `shared/`에 두고 각 앱은 소리·과 이름만 넘긴다.
- `shared/`를 고치면 각 앱 `src/shared/`로 복사된다(`scripts/sync-shared.mjs`, `npm run build`·`dev` 때 자동).
- **새 화면을 추가할 때는 `lazy()` 대신 `shared/lazy-screen.ts`의 `lazyScreen()`을 쓴다.** 그래야 미리 받아 두기에 들어가 메뉴를 누르면 바로 넘어간다. 라우터에는 `unstable_useTransitions={false}`를 둔다(빼면 새 화면을 받는 동안 예전 화면이 멈춘 것처럼 남음 — 2026-12 '화면이 바로 안 넘어감' 원인).
- 기록 이름(localStorage 키)과 과 id는 바꾸지 않는다. 이미 공부한 사람들의 진도·책갈피가 끊긴다. 예: 대념처경 id `mn10`.
- **글씨 크기**는 두 앱 공용 단계표 `shared/font-scale.ts` 한 곳에서 정한다(작게 17·보통 19·크게 21·매우 크게 23px(기본)·아주 크게 26·가장 크게 29px, 설정·학습 화면 단추는 한 줄 3개씩, 설정 단추는 `shared/FontSizeButtons.tsx`). 빠알리 글자 크기(`--pali-fontsize`)는 rem이라 화면 글씨 크기를 따라 함께 커진다. 운영자 결정(2026-12-08): 처음 쓰는 사람의 기본 크기 = '매우 크게'(23px). 기본값은 `DEFAULT_FONT_KEY` 한 곳만 고치면 두 앱에 함께 적용된다(프라이머 저장소 기본값도 이것을 씀).
- **작은 글씨**: `text-[9px]`~`text-[15px]`처럼 px로 정한 글씨는 두 앱 `index.css` 맨 아래 '작은 글씨 키우기' 규칙이 rem으로 바꿔 설정을 따르고 조금 더 크게 보인다. 새 화면도 이 크기 이름만 쓰면 되고, 이보다 작게 하지 않는다. 운영자 결정(2026-12): 이미 큰 글씨는 그대로 두고 원래 작던 글씨(과 설명·분량·꼬리표·문법표)만 키움. 2026-12-07 한 번 더 키움: 같은 자리에서 Tailwind `text-xs`(0.8125rem)·`text-sm`(0.9375rem)도 키워, 기본 21px 화면에서 설명·안내 글이 17~20px, 꼬리표가 약 16px. 2026-12-08부터 `text-xs`·`text-sm`·`text-base`(경전 앱 `--fs-body`·`--fs-note`, 10·11px 꼬리표 포함)는 설정의 '한글 글자 크기'(`--note-n`)로 계산된다(아래).
- **설정 이름(2026-12-08 운영자 결정)**: 앱 전체를 키우는 6단계 설정의 화면 이름은 **'앱 전체 글씨 크기'**(예전 '화면 글씨 크기', 잠깐 '단어 카드·메뉴 글씨 크기'). 메인 화면·메뉴·단추·카드 글씨가 함께 커지기 때문. 코드 주석의 '화면 글씨 크기'는 같은 뜻이다.
- **글씨 기본값(운영자 결정 2026-12-08, 두 앱 같음)**: 화면 글씨 '매우 크게', **해설 글자 16px**, **빠알리 글자 16px**(예전 13px·15px, `DEFAULT_PALI_SIZE`와 두 `index.css`의 `--pali-fontsize`를 함께 바꿈). 설정 > 글씨 크기는 두 앱이 같은 모양(화면 글씨 크기 6단계 · 📝 한글 글자 크기 −/+ · 빠알리 글자 −/+, −/+ 칸은 `shared/SizeStepper.tsx`). 학습 화면 머리줄 '가가' 창(`shared/FontSizeQuick.tsx`) 아래에도 같은 칸(`shared/QuickTextSizes.tsx`)을 넣음 — 두 앱 모두 한글·빠알리 둘 다. 이 창은 화면 아래쪽에 낮게 뜨고 단추·조절 칸이 작은 모양(`compact`, 글자 px 고정)이라 위쪽 학습 카드를 보며 크기를 고를 수 있다(2026-12-08 운영자 요청: 휴대폰에서 창이 카드를 다 가렸음). '↑ 위로'·'↓ 아래로' 단추로 창 자리를 옮길 수 있고(기기 기록 `palistudy-fontquick-pos`), 창 밖을 눌러도 닫히지 않아 창을 띄운 채 화면을 밀어 볼 수 있다(닫기는 '닫기'·'가가'·Esc). 창을 다시 키우지 않는다. 프라이머 학습 카드의 빠알리 글씨도 '빠알리 글자 크기'를 따름(2026-12-08 운영자 결정 — `.pali-text`가 `--pali-fontsize`를 쓰고, 낱말 카드 큰 낱말은 `calc(var(--pali-fontsize) * 1.65)` — 두 앱 같은 배수(2026-12-08 운영자 결정: 경전으로 배우기 기준, 예전 프라이머 1.875), 복습 단어장(프라이머 WordBook)·낱말 복습(경전 앱 WordReview) 큰 낱말도 같은 ×1.65(2026-12-08 운영자 결정, 예전 프라이머 ×2·경전 앱 text-3xl 고정). 크기를 직접 적을 때도 px·rem 대신 `--pali-fontsize`에 곱해 적는다). 설정 숫자(px)는 '보통' 화면 기준이라 실제 글씨는 화면 글씨 크기만큼 더 크고, 두 앱 낱말 카드 큰 낱말은 그 1.65배. 한쪽 배수를 바꾸면 다른 앱도 함께 바꾼다.
- **한글 글자 크기(2026-12-08, 예전 '큰 글씨' 켜기/끄기를 바꿈)**: 한국어 뜻·설명·문법 해설 글자를 px로 조절(13~24, 보통 화면 16px 기준). `shared/note-size.ts`가 `<html>`에 `--note-n`을 넣고 두 `index.css`가 xs=n−2·sm=n·base=n+1·꼬리표=n−3으로 계산. 기본 16 = 예전 큰 글씨 켜짐, 예전에 큰 글씨를 끈 사람('false')은 15로 이어받음. 기록 이름: 프라이머 `primer-note-size`(utils/font-size.ts), 경전 앱 `suttalog-note-size`(utils/display-prefs.ts, 동기화됨). 쉬운 화면을 켜면 16 미만일 때만 16으로 올림. 예전 `*-large-text` 기록은 읽기만 하고 지우지 않음.
- **빠알리 글자 크기 이름(2026-12-08 운영자 요청: 무엇이 바뀌는지 분명히)**: 실제로 바뀌는 곳을 측정해 이름·설명을 붙였다. 경전 앱 '📜 빠알리 글자 크기' = 경전 공부 카드의 빠알리 낱말·경전 구절(`suttalog-fontsize`). 프라이머 '📜 빠알리 글자 크기' = 학습 카드의 빠알리 낱말·문장과 과 제목·경구(`primer-pali-size`, 2026-12-08부터 학습 카드도 따름). 이 설정을 쓰는 곳을 늘리거나 줄이면 설명 글도 고친다.
- **메모 두 가지(운영자 결정 2026-12-08, 두 앱 같음)**: 메모 창 '새 메모'에서 종류를 고른다 — 📒 **학습 메모**(나만 봄, 운영자도 못 봄) / 💬 **피드백 메모**(오류 수정·개선 의견, 나와 운영자가 봄, 예전 온라인 저장소 그대로). 처음엔 학습 메모, 그 뒤엔 마지막에 고른 종류(`palistudy-memo-kind`). 학습 메모는 사진 없이 글만, 기기에 저장하고 로그인하면 내 서재처럼 다른 기기와 합친다(`shared/library-store.ts`의 `addNote`·`mergeFrom`, 기록 이름 `suttalog-study-memos`·`primer-study-memos`와 각 `-removed`; 경전 앱 `utils/study-memo.ts`·`sync.ts`, 프라이머 `utils/study-memo.ts`·`sync.ts`의 SYNC_KEYS). 메모 창 탭은 새 메모 · 학습 메모 · 피드백 메모(관리자는 '전체 피드백'). 공용 화면 `shared/memo-kind.ts`·`MemoKindPicker.tsx`·`StudyMemoList.tsx`.
- **피드백 메모도 로그인하면 기기끼리 맞춤(2026-12-08)**: 피드백 메모는 기기마다 만든 비밀 열쇠(`palistudy-memo-key`)로 '내 메모'를 가린다. 로그인하면 각 앱 `sync.ts`가 열쇠 모음을 계정 기록 `memoKeys` 칸으로 나눠 가지고(`shared/memo-keyring.ts`, 기기 안 기록 `palistudy-memo-keys`), 각 앱 `utils/memo-store.ts`의 `listMemoRows`(열쇠마다 목록을 받아 합침)·`tryEachKey`(고치기·지우기)로 다른 기기에서 쓴 메모도 내 메모로 다룬다. Supabase 쪽은 바꾸지 않았다. 로그아웃하면 다른 기기 열쇠는 잊는다(`forgetMemoKeys`). 열쇠 이름은 바꾸지 않는다.
- **메모 단추 자리(2026-12-08)**: 공부 화면에서는 떠 있는 주황 메모 버튼을 쓰지 않는다. 책갈피가 있는 단계(낱말 카드·구절·따라 읽기)는 **책갈피 바로 오른쪽 '📝 메모'**, 그 밖의 단계는 머리줄 메모 아이콘. 쉬운 화면에서는 메모 단추 없음. 프라이머는 숨긴 메모 버튼(`data-memo-fab`)을 `utils/open-memo.ts`의 `openMemo()`로 대신 눌러 연다(라벨 글자로 찾지 않음). 책갈피 단추 `features/library/MarkButton.tsx`는 children을 오른쪽에 붙인다.
- **학습 화면 머리줄 '가가' 단추(2026-12-08)**: 머리 줄 오른쪽의 글씨 크기 단추(`shared/FontSizeQuick.tsx`). 누르면 작게~가장 크게 6단계를 바로 고르는 작은 창이 뜨고, 설정의 '화면 글씨 크기'와 같은 기록에 저장된다. 경전 앱 `ScriptureLearn.tsx`, 프라이머 `grammar/components/LearnHeader.tsx`에 있다. 낱말 카드의 소리는 두 앱 같은 방식: 큰 빠알리 낱말 바로 뒤에 작은 🔊, 낱말이나 🔊를 누르면 소리가 난다('🔊 발음' 단추 따로 두지 않음; 경전 앱 ScriptureLearn 낱말 카드·VocabLesson, 프라이머 TeachStep). 운영자는 낱말 카드 배치 시안(발음 버튼·책갈피·경전 속 문장 옮기기)을 본 뒤 지금 배치가 가장 깔끔하다고 해 그대로 두었다.
- **넘침 막기**: 빠알리 문장·예문·쪽지 글은 `fitWordSize(글, 기본크기)`로 가장 긴 낱말이 한 줄에 들어가게 한다(빠알리 글자를 크게 해도 화면 밖으로 안 나감). 가운데 정렬 세로 묶음(items-center) 안의 글에는 `max-w-full`, 가로 묶음(flex) 안의 긴 글에는 `min-w-0`을 준다. 두 앱 body에 `overflow-wrap: break-word`, 빠알리 글(`[lang="pi"]`)에는 `overflow-wrap: anywhere`(칸보다 긴 복합어만 낱말 안에서 줄바꿈). 문법 칩처럼 긴 빠알리 낱말이 든 둥근 칩은 `rounded-xl max-w-full`. 화면을 크게 바꾼 뒤에는 `scripts/overflow-audit.mjs`로 두 앱 전체 검사.
- **긴 낱말·화면 폭**: 큰 빠알리 낱말 카드는 `shared/fit-word.ts`의 `fitWordSize(낱말, 원래 크기)`로 크기를 정해 긴 낱말도 되도록 한 줄에 들어가게 한다. 단 원래 크기의 80%까지만 줄이고, 그래도 긴 낱말(팔계 7번째 계의 mālāgandha…ṭṭhānā 같은 40자 넘는 복합어)은 줄을 바꾼다 — 전체 글이 아주 작아지지 않게(운영자 결정 2026-12).
- **연꽃잎은 빠알리 프라이머에만(운영자 결정 2026-12-08)**: 경전으로 배우기는 문제 대부분이 '방금 배운 낱말 확인'이라 연꽃잎을 없앴다. 머리 줄 오른쪽에 🌱 이번에 익힌 낱말 수(세션 `seen`)와 🔁 마디 끝에 다시 풀 문제 수(있을 때만, `LearnWidgets.tsx`의 `LearnCounts`). 틀린 문제는 마디가 끝나면 마침 화면 전에 저절로 '🔁 틀린 문제 한 번 더'로 다시 나온다(`advanceFrom`). 설정의 연꽃 개수 칸도 뺐다. 프라이머 연꽃잎은 그대로.
- **문제 화면 한눈에 보기(운영자 결정 2026-12)**: 보기 칸은 `px-4 py-2.5`·최소 48px; 보기가 모두 10자 이하이고 짝수 개면 2칸×2줄(`shared/option-layout.ts`의 `twoColumnOptions`). 문제(퀴즈·배열) 화면에서는 오른쪽 아래 메모 버튼을 숨기고 머리 줄 목차(☰) 옆에 작은 메모 버튼. 경전으로 배우기: 마디 진도 글은 진도 막대 오른쪽에 '1/2마디 · 10/32', '보기를 하나 고른 뒤…' 안내는 처음 3번만(`shouldShowQuizHint`). 앱 폭은 `--app-max`(휴대폰 32rem, 컴퓨터 900px 이상 40rem — 컴퓨터는 휴대폰처럼 좁지 않게, 운영자 결정 2026-12); 화면 폭에는 `max-w-lg`를 쓰고 `max-w-[430px]` 같은 고정 폭은 쓰지 않는다.
- **경전으로 배우기 해설 칸**: '문법 더 보기'·'뜻 깊이 이해하기' 칸은 `note-large` 클래스로 한글 글자 크기를 따르되 16px(예전 큰 글씨)보다 작아지지 않음(운영자 결정 2026-12).
- **방문 통계 한 줄은 지우지 않는다** (운영자 요청, 2026-12-07): `portal/index.html`·`portal/404.html`·`primer/index.html`·`suttalog/index.html` 의 `</body>` 앞 `<script src="https://dhammadana.kr/assets/sbhit.js" defer></script>` — 법보시 도서관 통계 화면 '빠알리어 공부' 칸이 이것으로 셈. 새 HTML 쪽을 만들면 같은 줄을 넣는다. 관리자 기기 빼기는 그 기기에서 `/?dd-notrack=1` 을 한 번 연다.
- 경전 글·낱말 카드·한글 발음을 고칠 때는 `palistudy-sutta-content` 스킬을 따른다.

## 3. 검사

1. 두 앱 모두 `npm ci`(처음 한 번) → `npm run build`. 타입 오류가 하나라도 있으면 배포가 멈춘다.
2. 고친 파일만 `npx eslint <파일>`. 예전부터 있던 경고는 내 변경과 구분해서 본다(`git stash`로 비교).
3. **화면 확인**: `npx vite preview`로 띄우고 Playwright로 캡처해 직접 본다.
   - 주소는 `/primer/`, `/suttalog/`
   - 경전 앱은 `localStorage.setItem('suttalog-onboarded','true')`를 먼저 넣는다.
   - 책갈피 등 기록이 필요한 화면은 예시 데이터를 localStorage에 넣고 본다.
   - 끝나면 미리보기를 끈다(`pkill -f "vite preview"`).

## 4. 올리기

0. **스킬도 같이 고친다.** 작업 방법·규칙·파일 위치·운영자 결정이 바뀌었으면 같은 커밋에서 `.claude/skills/`의 해당 스킬(SKILL.md·scripts)도 고친다. 저장소의 스킬이 원본이다. 목록 `.claude/skills/README.md`는 올리면 자동으로 다시 만들어진다(`scripts/build-skills-index.mjs`). 목록에 '⚠️ 점검 필요'가 붙은 스킬이 있으면 그 스킬을 읽고 바뀐 코드와 맞춘다.
1. 커밋 메시지는 한국어로 무엇을 왜 바꿨는지 쓰고, 끝에 Claude 표기 줄을 붙인다.
2. `git push origin main` → `Deploy to GitHub Pages`가 자동 실행된다(1~2분). `gh run list -R dhammapiya3-lab/palistudy -L 1`로 결과를 확인한다.
3. "Deployment failed, try again later"는 GitHub 쪽 일시 오류다. `gh run rerun <번호>`로 다시 돌린다. 연달아 올려 앞 배포가 cancelled 된 것은 괜찮다.
4. **강제 push(-f)는 쓰지 않는다.** 다른 가지에 올릴 때도 fast-forward만 한다.

## 5. 사용자에게 알릴 것

- 무엇이 바뀌었는지 화면 기준으로 짧게 알린다(메뉴 이름, 버튼 이름).
- 내가 직접 확인한 것과 확인하지 못한 것을 구분해서 말한다.
- 항상 덧붙인다: "예전 화면이 보이면 '새 버전이 있어요' 띠를 누르거나, 앱을 완전히 닫았다 다시 여세요." 앱이 예전 판을 기기에 저장해 두기 때문이다.
- 대화가 길어지면 새 대화로 옮기자고 하고, 붙여 넣을 짧은 이어가기 요약(한 일, 남은 일)을 준다.