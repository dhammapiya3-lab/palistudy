---
name: "palistudy-textbook-pdf"
description: "palistudy 앱 내용(과·낱말·문법·경전 구절·확인 문제)으로 PDF 교재를 만들거나, 교재 모양·차례를 고치거나, 앱의 '교재 PDF' 받기 화면을 고치거나, 경전으로 배우기 교재를 새로 만들 때 사용."
---

# palistudy 교재 PDF 만들기

앱 내용을 그대로 읽어 PDF 교재로 엮는다. 사이트에 올릴 때마다 자동으로 새로 만들어지고, 앱에서 받는다.
두 앱 모두 있다 — **빠알리 프라이머**(2026-12-13 공개), **경전으로 배우기**(경전 13과, 2026-12-13 공개). 사용자는 컴퓨터 작업을 잘 모른다 — 설명은 쉬운 우리말로.

## 1. 정해 둔 것 (운영자 결정 2026-12-13)

- 빠알리 프라이머는 **해설 본문판** 하나만 올린다: 낱말의 문법·원형·꼴·뜻풀이를 낱말 바로 아래 회색 상자에.
  - 각주판(해설을 쪽 아래 각주로)도 시안으로 비교한 뒤 본문판으로 정했다. 각주판은 `--footnote`로 시험만 할 수 있다.
  - 과 맨 앞의 큰 문법 설명(teach-grammar)은 어느 판이든 본문에 둔다. 각주로 보내면 본문에 남는 것이 거의 없다.
  - **전체 교재 간략판**(운영자 결정 2026-12-19): 문법 설명의 '자세히 알아보기'(`detail`)를 뺀 한 권 `primer-brief.pdf`(`--app=primerbrief`, `Book.brief`, 약 300쪽 — 전체 약 360쪽). 과별 파일은 만들지 않음(과마다 받기는 그대로 — 자세히 알아보기 포함). primer 다음에 돌려 index.json `brief` 칸에 더함. 받기 화면은 '📕 전체 교재' 카드 안 점선 아래 '간략판 (문법의 자세히 알아보기 제외)' 줄, 저장 이름 '빠알리 프라이머 - 전체 교재 (간략판).pdf'. 단순 화면은 '전체 교재 받기' 다음 줄 '전체 교재 중 문법의 자세히 알아보기를 뺀 간략판 받기'.
- 책의 짜임: 표지 → 일러두기(바탕 교재·이용 조건 CC BY-NC-SA 4.0·의견 메일) → 차례(쪽 번호) → 과 → **정답과 풀이**(책 끝).
- 과 안의 차례는 앱과 같다. 확인 문제는 과 끝에 모으고, 정답·풀이는 책 끝(과별 파일은 그 과 끝).
- 앱의 '더 알아보기'(단계의 `more`)는 테두리 상자 '더 알아보기 · (이름)'.
- 크기 B5, 쪽 위에 과 이름, 쪽 아래 쪽 번호. 과별 파일: 프라이머는 쪽 번호 없음, **경전 교재(기초 다지기 포함)는 과 첫 쪽이 1쪽** (2026-12-19, `SuttaBook.solo_pages` — 과마다 `.solo-unit`(이름 붙은 쪽 `solo`)으로 감싸고 `@page :nth(1 of solo) { counter-reset: page 1 }`로 한 번에 그림. 요소에 `counter-reset: page`는 듣지 않음).
- 표지·앱 화면에 만든 날 '2026년 12월 13일 판'(한국 시각).
- 앱에서 받는 곳: 일반 화면 **복습 → '📕 교재 PDF'** 카드(전체 교재 + 과마다 — 프라이머는 복습 도구 아래, 경전으로 배우기는 복습 화면 맨 위(시안 A)), 단순 화면 첫 화면 **'교재 PDF 받기, 전체 또는 과마다'**(점자 배우기 줄 바로 아래, 두 앱). 저장 이름 '<앱 이름> - <과 제목>.pdf'(예: '빠알리 프라이머 - 2과 목적격.pdf').
- **경전으로 배우기도 해설 본문판.** 한 과 안에서 같은 낱말이 다시 나오면(삼귀의 gacchāmi 등) 한 줄(낱말·발음·뜻·'앞에서 배움 (N쪽)' — 처음 카드 쪽, 2026-12-19)로 줄이고 문법·뜻 해설('뜻 깊이 이해하기' 포함)은 처음 카드에만. **다만 다시 나온 카드에만 있는 새 '뜻 깊이 이해하기' 해설(같은 과 앞에 안 나온 글)은 그 한 줄 아래에 붙인다**(운영자 결정 2027-01-02 — 전에는 약 470가지가 교재에서 빠졌음. 앞에 나온 글은 참고 줄 없이 생략). **'같은 낱말'은 모양·뜻·문법 칸이 모두 같을 때만** 줄인다(2026-12-19) — 모양이 같아도 뜻이나 문법(성·수·격 등)이 다르면 줄이지 않고 전부 쓴다. 다른 과에서는 줄이지 않고 다시 전부. '뜻 깊이 이해하기'는 해설 상자 아래 줄 상자, 이루는 낱말은 들여 쓰고 '이루는 낱말 · ○○'. 이루는 낱말 카드의 '뜻 깊이 이해하기' 해설 중 바로 앞 복합어 카드에 같은 글이 있는 것은 뺌(2026-12-17 — 복합어가 반복 한 줄이면 빼지 않음), 그 밖에 같은 과 앞 카드에 이미 나온 뜻 해설은 '→ 앞 ○○ 해설 (N개) 참고 (N쪽)' 한 줄로(2026-12-19, `split_seen`, 같은 글인지는 앞머리 '〔이 낱말이 들어 있는 …에 대한 해설〕'을 떼고 견줌 `ckey` 2026-12-29 — 쪽수는 CSS `target-counter`로 그릴 때 자동, 내용이 바뀌어도 손댈 것 없음), 구절이 바뀔 때 '이 구절의 낱말' 머리줄.
- 교재를 만드는 배포 컴퓨터는 `ubuntu-24.04`로 고정(2026-12-30). 26.04에서 만들면 보이는 글자는 같아도 빠알리 글자가 복사·찾기에서 깨지고 검사에 '글자 깨짐'이 나옴. 버전을 올리기 전에 교재를 만들어 '잘못 0'을 확인한다.
- 경전 과 첫머리의 경 제목(제목 카드 + 이루는 낱말 + `isTitle` 구절)은 '경 제목' 소단원으로, 제목 구절 상자에 '제목' 표시. 이루는 낱말 위 '이 구절의 낱말' 머리줄은 생략.
- 경전으로 배우기 전체 교재는 경전 13과만(약 1,180쪽, 대념처경이 절반 넘음). 너무 커서 **둘로 나눈 판**도 함께 낸다(운영자 결정 2026-12-13): 학습맵 묶음대로 '독송문 교재'(`suttalog-chant.pdf`, 8과·약 300쪽, `--app=chant`)와 '경전 읽기 교재'(`suttalog-read.pdf`, 5과·약 880쪽, `--app=read`). 같은 JSON에서 묶음(`group`)으로 골라 한 권씩 만들고 과별 파일은 따로 만들지 않음(전체 교재 것을 씀), 과 번호는 앱과 같게. index.json `chant`·`read` 칸, 받기 화면은 '전체 교재' 아래 🙏·📜 카드, 단순 화면은 '전체 교재 받기' 다음 줄. **경전 읽기에서 대념처경(mn10)만 뺀 판**도 낸다(운영자 결정 2026-12-13, `suttalog-read-short.pdf`, 4과·약 370쪽, `--app=readshort`, `skip='mn10'`, index.json `readShort` 칸). 받기 화면은 따로 카드가 아니라 **📜 경전 읽기 카드 안 점선 아래 '대념처경 제외' 줄(B안)**, 저장 이름 '경전 읽기 교재 (대념처경 제외)'. 단순 화면은 '경전 읽기 교재 받기' 다음 줄 '경전 읽기 교재 중 대념처경을 뺀 판 받기'. **기초 다지기는 별도의 PDF 한 권**(`suttalog-basics.pdf`, 130과·약 330쪽)과 과마다 파일(`basics-<종류>-<과>.pdf`, 묶음 쪽 없이)로 낸다(운영자 결정 2026-12-13). 묶음(알파벳·발음 → 기초 단어 → 경전 독해 → 문장 구조 → 격변화 → 동사 활용)마다 묶음 쪽, 차례에 묶음 이름 줄. 과마다 경전 구절 → 낱말(낱말 과는 '어근', 알파벳 과는 '보기' 칸)·문법 설명(예문은 첫 구절 상자에 한 번) → 확인 문제. 독해 구절의 주석서 해설은 구절 아래 '뜻 깊이 이해하기'. 받기 화면에서는 '전체 교재' 아래 '📗 기초 다지기 교재' 카드, 경전 '과마다 받기' 아래 '기초 다지기 과마다 받기'(묶음마다 접었다 펴기). 단순 화면은 '전체 교재 받기' 다음에 '기초 다지기 교재 받기'·'기초 다지기 과마다 받기, 130개 과' 줄. 목록은 index.json `basics{file,pages,bytes,count,lessons[{…,group}]}`.
- 경전으로 배우기 받기 화면의 전체 교재 묶음(B안, 운영자 결정 2026-12-13): '📕 전체 교재' 카드 제목 아랫줄에 작고 연한 글씨로 '(기초다지기 미포함)'(index.json에 `basics`가 있을 때만 — 프라이머엔 안 나옴). 그 아래 왼쪽 세로줄로 들여 쓴 가지에 '전체 교재를 둘로 나눈 판 (내용은 같아요)' 머리줄과 🙏 독송문·📜 경전 읽기 카드(`FullBookGroup`). 단순 화면은 '전체 교재 (기초다지기 미포함) 받기', '전체 교재를 둘로 나눈 판 중 독송문 교재 받기' 식으로 읽는다.
- 받기 화면 카드·과 줄 배치(A안, 운영자 결정 2026-12-13): 제목이 맨 위 한 줄 전체, 아래 줄 왼쪽에 쪽수·크기, 오른쪽에 '받기' 글자 단추. 표지 제목이 길면 `cover`로 두 줄로 나눠 낱말 중간에서 끊기지 않게. 제목이 세 줄이면(대념처경 제외) `.cover.tall`로 아래 간격을 줄여 한 쪽에 들어가게(2026-12-29).
- 교재 만들기가 실패해도 앱 업데이트는 그대로 올라간다.

새로 정하는 것이 있으면 이 절과 프로젝트 문서 「palistudy 교재 PDF」에 함께 적는다.

## 2. 파일과 흐름

| 하는 일 | 파일 |
|---|---|
| 앱 과 내용 → JSON | `primer/scripts/export-textbook-data.mts` (`lesson-sources.ts`의 모든 과를 열어 단계 목록 그대로), `suttalog/scripts/export-textbook-data.mts` (경전 13과, 학습맵 순서), `suttalog/scripts/export-basics-textbook-data.mts` (기초 다지기, 단계 모양을 경전 과와 같게) |
| 단계 → 책 HTML | `scripts/textbook/book.py` (`Book` 클래스: `lesson`·`teach`·`verse`·`grammar`·`speak`·`exercise`·`answer_part`, 설명 글 `fmt`), `scripts/textbook/sutta_book.py` (`SuttaBook` — 경 제목·소단원·뜻 깊이·이루는 낱말·반복 낱말 한 줄·낱말 순서 맞추기 문제), `scripts/textbook/basics_book.py` (`BasicsBook` — 묶음 쪽·예문 한 번·칸 이름 바꾸기) |
| 모양 | `scripts/textbook/textbook.css` (B5, 색·글꼴·상자·각주) |
| HTML → PDF, 나누기, 목록 | `scripts/textbook/make_textbook.py --app=primer|primerbrief|suttalog|chant|read|readshort|basics`(basics는 한 권 + 과별 파일을 만들어 이미 있는 index.json의 `basics` 칸에 더함 — 경전 단계 다음에 돌림) (`full_doc` 전체 책, `solo_doc` 과별; 시안용 `--only=과id,…`·`--no-solo`) |
| 빠알리 글꼴 | `scripts/textbook/fonts/` Noto Serif latin·latin-ext woff2 (OFL, `LICENSE-NotoSerif.txt`) |
| 배포 때 실행 | `.github/workflows/deploy.yml` '빠알리 프라이머 교재 PDF 만들기'·'경전으로 배우기 교재 PDF 만들기' (둘 다 `continue-on-error: true`) — 바뀌지 않은 교재는 `scripts/textbook/reuse_prev.py`로 사이트 파일을 다시 씀(6절) |
| 앱 받기 화면 | 본체 `shared/TextbookScreen.tsx`(두 앱 공용, 앱 이름·머리를 받음). 프라이머 `primer/src/features/review/Textbook.tsx`(`#/review/textbook`)·카드 `ReviewTools.tsx`; 경전 `suttalog/src/features/review/Textbook.tsx`(`/review/textbook`)·카드 `TextbookCard.tsx`(복습 `Review.tsx` 맨 위) |
| 단순 화면 짝 | `shared/simple/views-textbook.ts`(`textbookView(appName)`), 두 앱이 `startSimple`에 `textbook: true` |

결과(사이트 `/primer/textbook/`·`/suttalog/textbook/`): `primer-full.pdf`·`suttalog-full.pdf`, 과마다 `<과 id>.pdf`(예: `lesson-02.pdf`, `metta.pdf`), `index.json`
(`edition`·`full{file,pages,bytes}`·`lessons[{id,title,file,pages,bytes}]` — 두 받기 화면이 이것을 읽음).
서비스워커(`primer/public/sw.js`·`suttalog/public/sw.js`)는 `/<앱>/textbook/`을 저장하지 않는다(크고 배포마다 바뀜).

## 3. 단계 종류 → 책에 넣는 방법

- `intro` → 과 제목 아래 연한 상자(설명)
- `teach-grammar` → '문법' 아래 제목·예문 상자·설명. `detail`(자세히 알아보기)은 본문판에서 줄 상자, 각주판에서 각주
- `teach` → '낱말' 아래: **빠알리(굵게)·한글 발음·뜻** 한 줄 + 해설 상자(문법·원형·꼴·뜻풀이 = `grammar`·`baseForm`·`formNote`·`buddhism`) + 경전 속 문장(`verseLine`·`verseLineKo`)
- `verse` → '경전 구절' 상자(빠알리 — `highlight` 낱말 굵게 · 발음 · 번역), `note`는 구절 아래 점선 밑
- `speak` → '소리 내어 읽기' 상자
- `quiz`·`match-listen`·`match-reverse`·`writing` → 과 끝 '확인 문제'(보기 ①②③④). 문제 글 앞의 '1.' 같은 번호는 뗀다. 정답 칸에는 `explain`, 없으면 `hint`
- 설명 글(`fmt`): 줄바꿈 그대로, '•' 줄은 목록, ' | '가 든 줄이 이어지면 표(첫 줄이 머리칸), 그림 글자(이모지)는 뺀다
- **`types.ts`에 새 단계 종류를 만들면 `book.py`에도 넣는다.** 넣지 않으면 그 단계는 책에서 조용히 빠진다.

## 4. 손으로 만들어 보기 (고친 뒤 꼭)

```bash
pip install --break-system-packages weasyprint==70.0 pypdf==6.17.0   # 배포와 같은 판
cd primer && npm ci && npx tsx scripts/export-textbook-data.mts /tmp/tb.json
cd .. && python3 scripts/textbook/make_textbook.py /tmp/tb.json /tmp/tbout          # 본문판 (1분 30초쯤)
(cd suttalog && npm ci && npx tsx scripts/export-textbook-data.mts /tmp/st.json)
python3 scripts/textbook/make_textbook.py /tmp/st.json /tmp/stout --app=suttalog    # 경전 (몇 분 걸림)
python3 scripts/textbook/make_textbook.py /tmp/st.json /tmp/sv --app=suttalog --only=pancasila,metta --no-solo  # 시안 빨리
python3 scripts/textbook/make_textbook.py /tmp/tb.json /tmp/tbfn --footnote          # 각주판 시험
```

- 한국어 글꼴은 작업 컴퓨터의 Noto Serif/Sans CJK KR을 쓴다(배포 컴퓨터는 `apt install fonts-noto-cjk`).
- 확인: `pymupdf`로 몇 쪽을 그림으로 떠서 직접 본다(표지·차례·과 첫 쪽·낱말 쪽·정답 쪽). 쪽 수, 빈 쪽이 없는지, 빠알리 글자(ā ṃ ṅ ñ ṭ ḍ ṇ ḷ)가 네모로 깨지지 않는지, 각주 번호가 과마다 1부터인지.
- 앱 화면까지 보려면 `npm run build` 뒤 `cp -r /tmp/tbout primer/dist/textbook`, `npx vite preview --port 3023`로 띄워 복습 → 교재 PDF와 `/primer/simple/` 첫 화면 줄을 눌러 본다(Playwright `expect_download`).
- 사용자에게 시안을 보일 때는 PDF를 파일로 보내고, 무엇이 본문·각주에 갔는지 한두 줄로 알린다.

## 5. 느려지지 않게 — 꼭 지킬 것

- WeasyPrint는 **PDF를 저장할 때마다** 한국어 글꼴 처리에 10초쯤 걸린다. 과마다 따로 그려 저장하면 47과에 10분이 넘는다.
- 그래서 과별 파일은 **모든 과(과 + 그 과 정답)를 한 문서로 한 번 그려 한 번 저장**한 뒤, 과가 시작하는 쪽(앵커 `S{번호}`)에서 pypdf로 잘라 만든다. `Document.copy(pages).write_pdf()`도 저장마다 느리므로 쓰지 않는다.
- 각주 번호는 쪽마다가 아니라 과마다 다시 1(`.lesson { counter-reset: footnote }` — `@page`의 counter-reset은 듣지 않음).
- 해설 상자 줄(`.nr` 이름표·글)에 **flex를 쓰지 않는다** — WeasyPrint는 flex 줄을 쪽에서 나누지 못해, 긴 '꼴' 해설이 통째로 다음 쪽으로 넘어가며 반쪽 넘게 빈 상자가 생겼다(나모 과 등, 2026-12-17 고침: 이름표는 float, 글은 들여쓰기 → 경전 전체 교재 1,785 → 1,717쪽). '뜻 깊이 이해하기' 이름표(`.cmtl`)는 `page-break-after: avoid`로 쪽 끝에 홀로 남지 않게.
- 과별 파일은 전체 책 글꼴 조각을 함께 가져 한 파일 900KB쯤이다(괜찮음).

## 6. 올리기

- 배포 작업이 자동으로 만든다. 올린 뒤 `gh run view <번호> --log | grep -E "교재 자료|전체 교재|과별 교재"`로 '전체 교재: N쪽', '과별 교재: 47개'를 확인한다. 다른 대화가 곧이어 올리면 앞 배포는 cancelled — 마지막 배포만 보면 된다.
- **바뀐 교재만 새로 만든다**(운영자 요청 2026-12-20, `scripts/textbook/reuse_prev.py`). 세 묶음 — 프라이머 교재(`textbook-primer.json` + `scripts/textbook/`), 경전 교재(`textbook-suttalog.json`·`textbook-basics.json` + `scripts/textbook/`, 원문 각주판 `orig/` 포함), 미얀마인용 교재(`textbook-suttalog.json` + `scripts/kmbook/` + `scripts/textbook/fonts/`) — 마다 재료의 지문을 계산해, 사이트 `<폴더>/build-stamp.json`의 지문과 같으면 새로 만들지 않고 사이트 파일을 내려받아 그대로 쓴다(파일마다 sha256 대조, 하나라도 못 받거나 다르면 새로 만듦). 새로 만든 뒤 `stamp`로 지문·파일 목록을 적는다(경전 교재는 본문판·원문 각주판이 둘 다 성공했을 때만). 글꼴·프로그램 설치는 새로 만들 때만(`scripts/textbook/install_tools.sh`, `km`이면 미얀마 글꼴·python-docx까지).
  - 앱 자료 JSON은 같은 내용이면 늘 똑같이 나온다(2026-12-20 확인) — **export 스크립트에 만든 시각 같은 값을 넣지 않는다.** 넣으면 매번 새로 만들게 된다.
  - 다시 쓴 교재의 표지·index.json '○월 ○일 판'은 처음 만든 날 그대로(내용이 그날 것이므로).
  - 재료가 같아도 모두 새로 만들고 싶으면(배포 컴퓨터 글꼴·weasyprint 판을 바꿨을 때 등) `reuse_prev.py`의 `REV` 값을 바꿔 올린다. `scripts/textbook/` 안 파일(이 스크립트 포함)을 고치면 프라이머·경전 교재는 저절로 새로 만들어진다.
  - 배포 기록에서 '바뀌지 않음 → 사이트 교재 다시 씀' / '재료가 바뀜 → 새로 만듦'으로 어느 쪽인지 본다.
- **교재를 새로 만들면 배포는 50분 안팎 걸린다**(교재 PDF 여러 벌을 함께 만들기 때문, 앱 내용이 바뀐 경우). 앱 화면만 고쳤으면 교재를 다시 쓰므로 훨씬 빠르다. 사용자에게 미리 알리고, 끝날 때까지 기다려 결과를 확인한다.
- **배포하기 전에 '앞에서 배움 (N쪽)'·'→ 앞 ○○ 해설 참고 (N쪽)'의 참고 쪽수가 맞는지 확인한다.** 손으로 만든 PDF(4절)에서 몇 곳을 골라 적힌 쪽에 정말 그 낱말·해설이 처음 나오는지 본다. 과별 파일은 과 첫 쪽이 1쪽이라 전체 교재와 쪽수가 다르다.
- 작업 공간에서는 사이트(palistudy.dhammadana.kr)에 들어갈 수 없다. 실제 휴대폰에서 받아지는지는 확인하지 못했다고 구분해 알린다.
- 앱 화면(카드·목록)을 바꿀 때는 먼저 시안을 보여 고르게 하고, 단순 화면 짝도 함께 맞춘다(palistudy-work-routine).

## 7. 경전으로 배우기 교재 (2026-12-13 공개)

- 해 온 순서: 자료 꺼내기 → 본문판·각주판 시안 → 본문판으로 결정 → 경 제목 카드 넣은 시안 → 받기 자리(복습 맨 위) → 단순 화면 짝 → 배포.
- 경전 앱은 과 자료 모양이 다르다(`suttalog/src` — 구절·낱말 카드·이루는 낱말·'뜻 깊이 이해하기'). 그래서 `sutta_book.py`의 `SuttaBook`이 `Book`을 물려받아 다른 부분만 고친다(같은 CSS, 파일 200줄 안쪽). 경전 앱에 새 단계 종류·칸을 만들면 여기에도 넣는다.
- 기초 다지기 자료(`basics-data/`)에 새 과 종류·칸을 만들면 `export-basics-textbook-data.mts`에도 넣는다. 넣지 않으면 그 과는 교재에서 빠진다(자료가 없는 과는 건너뜀).

## 원문 각주판 (운영자 결정 2026-12-16, 2026-12-16 공개)

- 경전으로 배우기 모든 판(전체+과마다·독송문·경전 읽기·대념처경 제외·기초 다지기)을 **한 벌 더** 만든다. 해설 본문판과 같고, '뜻 깊이 이해하기' 해설마다 출처 괄호 뒤 번호 → 쪽 아래 각주에 빠알리 원문(`orig`). 각주 머리는 앱의 '원문' 단추와 같은 한글 출처·쪽수(`srcKo`, 두 export 스크립트가 `commentarySource`로 넣음) + 'VRI 단락 N'(`para`). 원문 없는 해설은 각주 없음. 각주 번호는 과마다 1부터(기존 규칙).
- 만들기: `make_textbook.py … --orig` (`SuttaBook.orig_fn`). 표지 '해설 본문판 · 원문 각주', 일러두기 한 줄, 과별 파일 머리 '앱 교재 · 원문 각주판'.
- 결과 폴더 `/suttalog/textbook/orig/` — 파일 이름·`index.json` 모양은 본 폴더와 같다. 배포(`deploy.yml`)는 두 벌을 **동시에**(`make_set` 두 개를 `&`) 만들어 시간이 두 배로 늘지 않게 한다. 원문 각주판만 실패하면 `orig/index.json`을 지워 받기 화면에 줄이 나오지 않게 함.
- 받기 화면(방법 1 — 화면이 복잡해지지 않게, 운영자 결정): 맨 위 한 줄 '☐ 해설 빠알리 원문을 각주로 넣은 판으로 받기'(`shared/TextbookOrigToggle.tsx`). 켜면 아래 모든 받기 단추가 `orig/` 같은 파일을 받고 저장 이름 끝에 ' (원문 각주)'(`shared/textbook-orig.ts`의 `DownloadDir` 컨텍스트). `orig/index.json`이 없으면(빠알리 프라이머) 줄이 나오지 않음. 고른 것은 기기 기록 `palistudy-textbook-orig`='1'.
- 단순 화면: 교재 화면 첫 줄 '원문 각주판으로 받기, 지금 꺼짐/켜짐 … Enter로 켜기'(`shared/simple/views-textbook.ts`, 같은 기록).
- 같은 두 과로 견주면 쪽수가 약 27% 늘어난다(103 → 131쪽).

## 경전으로 배우는 한국어 — 빠알리어를 아는 미얀마인용 (2026-12-17)

- 자세한 것: `scripts/kmbook/README.md`. 만들기 `scripts/kmbook/make_kmbook.py`(자료 엮기 `kmbook_data.py`, 모양 `kmbook.css` — 빠알리 글꼴은 `scripts/textbook/fonts/`를 같이 씀).
- 앱 자료(`textbook-suttalog.json`)의 빠알리·한국어 + `scripts/kmbook/mm/<과 id>.json`의 미얀마어 → 네 판(전체·독송문·경전 읽기·경전 읽기에서 대념처경 뺀 판 `korean-myanmar-read-no-mn10` — 운영자 요청 2026-12-20, `EDITIONS` 다섯째 칸 = 뺄 과 id). 배포 때 '경전으로 배우는 한국어(미얀마인용) 교재 만들기' 단계(`continue-on-error`)가 `/suttalog/kmbook/`에 만든다.
- **판마다 PDF와 TXT를 한 쌍으로 만든다**(운영자 결정 2026-12-17) — PDF에서 글을 뽑으면 미얀마 글자가 깨지므로 미얀마어가 바른 TXT를 함께 둔다. 새 판을 더할 때도 TXT를 빼지 않는다.
- **번역 하나만 실은 PDF 판**(운영자 요청 2026-12-20 — 도서관 /my/learn/ '미얀마어 번역' 고르기 A안): 판 4개마다 `<판>-easy.pdf`(쉬운 미얀마어 번역만 — 구절 상자의 종교성 줄·일러두기 종교성 설명·만든 이 줄·라이선스 종교성 문장을 뺌)·`<판>-pitaka.pdf`(종교성 번역만 — 구절 상자의 쉬운 번역 줄·일러두기 쉬운 번역 항목을 뺌). 처음엔 PDF 만이었으나(사이트 용량 — 사이트가 이미 766MB, GitHub 한도 1GB) **Word·TXT 도 번역별로**(운영자 요청 2026-12-21 — 판 4개·과마다 모두 `<판>-easy.docx|txt`·`korean-myanmar-lesson-NN-easy.docx|txt` 등, `kmbook_variant.word_txt`, index.json `variants.easy|pitaka` 에 `txt`·`docx` 칸, 도서관 my.js 가 Word·TXT 단추 주소도 바꿈; Word·TXT 판의 일러두기·표지·만든 이 줄도 var_front 로 고침). 두 번역 함께 판 TXT(`korean-myanmar-full.txt`)는 도서관 과 화면이 읽으므로 그대로 둔다. **과마다 PDF 도 번역별로**(운영자 요청 2026-12-20 — 도서관 위쪽 고르기 하나로 판·과마다 받기가 함께 바뀜): `korean-myanmar-lesson-NN-easy.pdf`·`-pitaka.pdf`(머리에 판 이름), 과마다 PDF 만들기는 본판과 함께 `kmbook_solo.py` solo_pdfs, index.json `lessons[].variants.easy|pitaka` — 두 판 합쳐 약 46MB 늘어남. 문장마다 풀이(대역·낱말·문법·문장 미얀마어)는 두 판 모두 그대로(운영자 결정). `make_kmbook.py --variant=easy|pitaka`(`kmbook_variant.py`, 판 이름·안내 줄·일러두기 고치기는 `make_kmbook.py` VARIANTS·var_front — 일러두기 글(mm/_front.json·NOTES·LICENSE)을 바꾸면 var_front 가 찾는 글도 맞출 것, 못 찾으면 멈춤) → `variant-*.json` → `make_kmbook.py --merge <폴더>` 가 index.json 판마다 `variants.easy|pitaka {pdf, pages, bytes, txt, docx}` 로 합침. 배포 때 본판과 두 판을 동시에 돌림(deploy.yml).
- **Word(.docx) 판도 함께 만든다**(운영자 결정 2026-12-19): `scripts/kmbook/kmbook_docx.py`(python-docx, 미얀마어 글꼴 Noto Sans Myanmar를 `scripts/kmbook/fonts/`에서 docx 안에 넣음 — 이름만 정하면 Word에서 깨짐). 배포 단계에서 `pip install python-docx`. 손으로 만들 때는 미얀마 글꼴부터 깔고 확인한다(없으면 PDF 미얀마 글자가 깨짐). 한워드(한컴오피스)는 docx 미얀마 글자를 어떤 글꼴로도 깨뜨리므로(프로그램 한계 — 2026-12-19 확인) docx 첫 쪽에 'MS Word·WordCraft를 쓰라'는 미얀마어·한국어 안내 상자를 둔다(`DOCX_NOTE_MM`·`DOCX_NOTE_KO`).
- **check.txt 0 만으로는 모자란다**(2026-12-29): 구절·낱말 짝만 보고 문법 예문·낱말표·낱말 풀이의 옛말은 못 잡는다. 앱을 고칠 때마다 `tools/sync_check.py --since <고치기 전 커밋>` 을 '고칠 곳 0'까지 돌린다(`palistudy-work-routine` 「네 곳에 함께 반영」).
- 앱의 구절·낱말 뜻이 바뀌어 미얀마어와 맞지 않으면 교재에 '(확인 필요)'가 나오고 `check.txt`와 배포 기록 '--- 미얀마어 확인 필요'에 목록이 찍힌다. 미얀마어는 `mm/*.json`을 고친다.
- **문장마다 풀이**(운영자 요청 2026-12-20 — dhammadana.kr/my/talk/ 방식, 13과 전체): 구절 아래에 한국어 문장마다 빠알리·한국어·로마자·쉬운 미얀마어 → ① 대역(한국어 조각 → 미얀마어) → ② 처음 나온 낱말(기본형·품사·문장 속 꼴·뜻·풀이) → ③ 문법(과에서 처음만 설명, 다음부터 '→ ○쪽') · ☆ 외울 문장(과 끝에 모음). 같은 문장이 과 안에서 다시 나오면 '앞 ○쪽과 같음', 구절 전체가 앞 구절과 같으면(대념처경 후렴) 구절을 줄여 보이고 '○쪽과 같음'(`kmbook_sent_html.py`, 쪽수는 CSS target-counter).
  - 자료 `scripts/kmbook/sent/<과 id>.json`(문장) + `sent/_vocab.json`(낱말 사전 — 같은 낱말은 책 전체에서 품사·뜻 하나, 소리 같고 뜻 다른 낱말은 '취하다¹·취하다²') + `sent/_grammar.json`(문법 — 같은 이름 = 같은 설명). 다른 과에 같은 문장이 있으면 그 자료를 함께 씀(오계 ↔ 팔계).
  - 쓰는 법: 짧은 글 꼴(`tools/sent_import.py` 머리 설명 — `=== 과 id`, `@V`, `@G`, `# 문장`, `P: M: N: V: G: T: *`)로 쓰고 `python3 tools/sent_import.py <글 파일>` → `python3 tools/sent_todo.py <textbook-suttalog.json> --check`(문제 0이어야 함; 대역 조각을 이으면 문장과 같은지·미얀마어 칸 한글·사전에 없는 낱말·문법) → `sent_todo.py <json> <과 id>`로 남은 문장 보기.
  - 미얀마어 말투는 교재 기존대로 문어체(…သည်). AI 초안·검토 전.
  - TXT에는 과마다 '문장마다 풀이 — 제N과 …' 덩어리를 따로 둠. 도서관 /my/learn/ 과 화면(dhammadana 저장소 `public/assets/kmbook.js` parseSents·verseSents)이 이 덩어리를 읽어 구절마다 접힌 '문장마다 풀이 (N)'로 보임(2026-12-20) — **이 덩어리 모양(줄 첫머리 `ပါဠိ\t`·`① `·`■ `·'(앞에서 설명)'·`☆ ` 등)을 바꾸면 kmbook.js 도 함께 고친다**.
  - Word(docx) 판에도 들어감(2026-12-20, `kmbook_sent_docx.py` — kmbook_docx.py 가 부름): 차례·줄이는 규칙은 PDF와 같고, Word는 쪽 번호를 미리 알 수 없어 '○쪽' 대신 누르면(Ctrl+클릭) 앞 자리로 가는 링크 '↗'(책갈피 `km_s…`·`km_g…`·`km_v…` + 안쪽 링크), 일러두기 끝에 그 안내 한 줄(`LINK_NOTE`). 대역은 2칸 표, 낱말은 2칸 표, ☆ 외울 문장은 과 끝 노란 상자. 검사: 책갈피 이름이 겹치지 않는지·링크마다 책갈피가 있는지·문장 수가 TXT와 같은지(2026-12-20 전체판 665 = 665, 링크 556개 모두 있음).
- **이용 조건**(운영자 요청 2026-12-20): 교재 자료는 CC BY-NC-SA 4.0 — 표지(`CREDIT`)와 일러두기(`LICENSE_MM`·`LICENSE_KO`)에 넣어 PDF·TXT·DOCX 모두에 들어감. 새 판을 만들 때도 빼지 않는다.
- 미얀마 글꼴: 배포 컴퓨터는 `fonts-noto-core`(Noto Sans Myanmar)를 깐다.
- 미얀마어 검수(2026-12-17): 낱말 표 전체·문법·13과 구절 전부(대념처경 포함)를 봄. 고칠 때 지킬 것 — nirodha(소멸)는 ချုပ်ခြင်း로 통일, 바람(-eyya·assāma)은 «…ပါစေ»(가정 «…လျှင်» 아님), yaṃ/kāci가 사물·느낌을 가리키면 «မည်သည့် … မဆို»(«မည်သူ» 아님), '~에 의해' 행위자는 «…က». 앱 한국어 뜻이 바뀌어 미얀마어를 고칠 때는 `mm/*.json`의 `ko`도 앱과 같게 바꿔야 다음 배포에서 다시 '확인 필요'가 안 뜬다.
- 쪽 나누기(2026-12-19): 구절 상자는 쪽에서 나눠도 되게 두고(통째로 avoid면 긴 구절 앞쪽이 빔), 낱말 표는 칸 너비 고정(미얀마어가 길면 한국어 칸이 글자 하나 폭으로 줄었음). 자세한 것 `scripts/kmbook/README.md`.
- 서비스워커: `/suttalog/kmbook/`도 저장하지 않는다(`suttalog/public/sw.js`).
- 앱 안 받기 화면은 아직 없다(주소로 직접 받음). 만들 때는 시안을 먼저 보이고 단순 화면 짝도 맞춘다.
- **문장마다 풀이는 문장마다 모든 낱말**(운영자 요청 2026-12-20 — dhammadana 「법문집으로 배우는 한국어」와 같은 방식): 손 풀이 `v` 는 그대로, 그 문장에 들어 있는 앞에서 나온 낱말은 `va` [[기본형, 문장 속 꼴]] — `python3 scripts/kmbook/tools/sent_repeat.py [--write]`(손 풀이 꼴 + kiwipiepy 원형, 잘못 잡힌 것은 도구 안 SKIP_FORM·SKIP_LESSON). **sent/*.json 문장·낱말을 고치면 늘 다시 돌림**(두 번 돌려도 같음). 그리는 차례는 `kmbook_sent.words(d)`(문장 속 자리), 과 안에서 처음 나온 낱말만 자세히: PDF 는 다시 나온 것을 한 줄 '뜻 · 꼴 (ရှေ့မှာ လေ့လာခဲ့ပြီး — N쪽)', Word 는 '↗' 링크, TXT 는 셋째 줄 `REP_TXT`('↩ …') — 사이트(kmbook.js)가 이 줄로 알아보고 처음 풀이로 가는 링크를 담. 머리 '② 낱말 (N)'.
- **과 끝 연습 문제**(운영자 요청 2026-12-20, `kmbook_ex.py`): [1] 낱말 뜻 고르기(그 과에서 처음 나온 내용어 5개) [2] 알맞은 조사 고르기(대역 조각 '낱말+조사', 받침에 맞는 보기, 서로 바꿔 써도 되는 무리는 함께 내지 않음 — FREE·NEAR) [3] 대역 맞추기(외울 문장 먼저). 과 id 로 섞어 늘 같은 문제. PDF·Word 는 문제 + 정답 상자, TXT 는 '연습 문제 — 제N과' 덩어리(Q·M·O·P 줄 — 사이트가 읽어 눌러 풀기·정답 확인). 미얀마어 문제 제목은 Claude 초안.
- **대념처경 마디**(2026-12-20)(운영자 결정 — 과 번호·주소·파일 이름은 그대로, 과 안을 마디 18개(경의 소제목마다 — 운영자 요청)로, 마디별 PDF 는 만들지 않음): `mm/<과>.json` 의 `parts` [{at: 마디가 시작하는 소제목(label) 글, ko, mm}] → `kmbook_data.py` 가 블록에 {'part'} 를 끼우고 `split_parts`. PDF·Word 는 마디 시작에 갈색 띠 제목(오른쪽 'N / M'), 마디 끝에 그 마디 연습 문제 + 정답(`kmbook_ex.make_parts` — 뜻 고르기는 앞 마디에서 나온 낱말을 뺌), 차례에 마디 줄; 과 끝 연습 문제는 없음. TXT 는 '【마디 N/M · 한국어 · အပိုင်း …】' 줄과 '연습 문제 — 제N과 … · 마디 N/M …' 덩어리 — 도서관 kmbook.js 가 읽음(모양을 바꾸면 그쪽도). 마디 이름 미얀마어는 Claude 초안(검토 전). 마디 경계는 경의 소제목(서문·몸 관찰 6·느낌·마음·법 관찰 8·수행의 결실)마다. 짧은 마디는 대역 맞추기에 맞는 문장이 없으면 그 문제만 빠짐.
- **과마다 따로 내려받기**(운영자 요청 2026-12-20): `korean-myanmar-lesson-NN.pdf·docx·txt` + index.json `lessons[{no,id,title_ko,title_my,pdf,docx,txt,pages,bytes}]` — PDF 는 모든 과를 한 문서로 한 번 그려(과마다 1쪽부터, `@page :nth(1 of solo)`) 과 첫 쪽에서 나눔(make_kmbook.py solo_files). 도서관 /my/learn/ 내려받기 칸 '과마다 내려받기'·과 화면 아래 '이 과 내려받기'(index.json 에 lessons 가 있을 때만 보임).
- **풀이에 한자를 쓰지 않는다**(운영자 결정 2026-12-20 — 미얀마인에게는 한자가 뜻을 주지 못함): 낱말 풀이·문장 note 는 빠알리 대응어와 음절 뜻(미얀마어, 예: 내 (အတွင်း) + 외 (အပြင်))으로. 경전 한국어 본문(앱 글)에 인쇄된 한자는 그대로.
- **받침은 색 없이 밑줄만, 글자·선은 흑백 인쇄에서도 보이게**(운영자 결정 2026-12-30): 발음의 받침 `.rom .coda`(PDF)·`add(underline=True)`(Word)·도서관 `b.cd`. 색만으로 뜻을 나타내지 않고, 글자는 #6b625a 보다 옅게, 표 선은 #b0a08e 보다 옅게 하지 않는다. 자세한 것 `scripts/kmbook/README.md`.
- **경전 구절 상자의 긴 'အသံထွက်' 줄은 없음**(운영자 요청 2026-12-20) — 발음은 문장마다 풀이와 낱말 표에.
- 한국어 발음 칸은 **로마자**로 넣었다(운영자 결정 2026-12-17): 과 낱말 표 발음 칸과 문장마다 풀이(문장마다 'အသံထွက်' 줄) — **경전 구절 상자의 긴 'အသံထွက်' 줄은 뺐다**(운영자 요청 2026-12-20, PDF·Word·TXT·도서관 화면 모두 — 문장마다 풀이와 겹침), `kpron.roman_html`/`roman_plain`. 아래 미얀마 글자 표기는 옛 초안(쓰지 않음):
- (옛 초안) 한국어 발음 칸(미얀마 글자): 변환 `scripts/kmbook/kpron.py`(`pron_plain`·`pron_html` 받침 `<span class="coda">`·`hangul_sound` 검토용 한글 소리), 검토 견본 `python3 scripts/kmbook/tools/kpron_sample.py <출력 폴더>`(대응표·1과·9과 첫 문장·질문 5개, PDF+TXT; `--roman`이면 로마자 견본 — `kpron.roman_plain`). 검토 답을 받으면 규칙을 고친 뒤 `make_kmbook.py`에 칸을 넣는다.

## 쪽수 검사 (운영자 요청 2026-12-29)

- 교재에 적힌 쪽수(차례, '앞에서 배움 (N쪽)', '→ 앞 ○○ 해설 참고 (N쪽)', 미얀마인용 교재의 '앞 N쪽과 같음'·'စာမျက်နှာ N')는 `scripts/textbook/pagerefs.py`가 채운다: 한 번 그려 쪽을 재고 → 숫자를 글자로 적어 다시 그리고 → 적은 숫자와 실제 쪽이 모두 같을 때까지 되풀이(배포 기록 '쪽수 맞추기 N회: 다른 곳 0'). **CSS `target-counter`로 되돌리지 않는다** — 각주가 많은 원문 각주판에서 쪽 나누기 계산이 덜 끝난 채 끝나 약 1만 1천 곳이 한두 쪽 어긋났었다(2026-12-29 찾음). 저절로 채워지므로, 과 차례나 내용을 바꾸면 모두 새 쪽수로 바뀐다. 손으로 고치는 쪽수는 없다.
- 완성된 PDF를 여는 검사: `python3 scripts/check_pdf_pages.py <교재 폴더>` → '잘못 0'이어야 한다(`pip install pymupdf`). 전체·과마다·나눈 판·index.json 의 쪽 수까지 본다.
- 교재를 새로 만든 배포에서는 저절로 돌고 결과 한 줄('교재 쪽수 검사')이 배포 기록에 남는다: `gh api repos/dhammapiya3-lab/palistudy/check-runs/<job id>/annotations`. 과 차례·교재 모양을 바꾼 뒤에는 이 줄을 꼭 본다.
- 이 도구는 교재 만드는 폴더(`scripts/textbook`·`scripts/kmbook`) 밖에 둔다 — 안에 두면 도구만 고쳐도 교재를 모두 다시 만든다.
