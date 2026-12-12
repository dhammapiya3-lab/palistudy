# palistudy

테라와다불교 빠알리어 공부 법보시 앱 모음

사이트: https://palistudy.dhammadana.kr/

| 폴더 | 주소 | 내용 |
|---|---|---|
| `portal/` | `/` | 대문 — 앱 고르는 첫 화면 |
| `primer/` | `/primer/` | 빠알리 프라이머 — De Silva의 Pali Primer 기반 문법 학습 (구 SuttaLog2) |
| `suttalog/` | `/suttalog/` | 경전으로 배우기 — 삼귀의·오계에서 시작해 주요 경전을 빠알리 원문으로 (SuttaLog) |
| `memos/` | — | 앱에서 올린 교정 메모 (자동 생성) |

## 배포

`main` 브랜치에 올리면 `.github/workflows/deploy.yml`이 두 앱을 빌드하고 대문과 합쳐서 GitHub Pages에 자동 배포합니다.

## 각 앱 따로 실행 (개발)

```bash
cd primer   && npm install && npm run dev   # http://localhost:3023/primer/
cd suttalog && npm install && npm run dev   # http://localhost:3022/suttalog/
```

## 새 앱 추가하기

1. 새 폴더를 만들고 `vite.config.ts`의 `base`를 `/<폴더이름>/`으로 설정
2. `deploy.yml`에 빌드 단계와 `cp -r <폴더>/dist site/<폴더>` 추가
3. `portal/index.html`에 버튼 추가
4. 캐시·저장소 이름이 다른 앱과 겹치지 않게 고유한 접두어 사용 (`pali-`, `suttalog-` 등)

## 이용 조건 (라이선스)

- 두 앱(빠알리 프라이머·경전으로 배우기)과 이 저장소에서 새로 만든 내용(앱 코드, 한국어 설명·풀이, 새로 더한 단원 등)은
  **CC BY-NC-SA 4.0 (저작자표시-비영리-동일조건변경허락)** 으로 공개합니다.
  https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko
  — 이 저장소로 두 앱을 똑같이 만들 수 있습니다.
- 예외: `share/pali-tts/`(빠알리어 발음 규칙)는 그 폴더의 LICENSE 대로 MIT 입니다.
- 바탕 자료의 저작권은 각 저작권자에게 있습니다.
  - 빠알리 프라이머: 원저 Lily de Silva, 『Pali Primer』(위빳사나 연구소 VRI 펴냄, 2008년 무료 전자책판)을 바탕으로 백도수 편역 『빠알리 프라이머』(2024, 고요한소리)를 참고하여 법보시 학습용으로 엮음 (경전 읽기 문법은 새로 더한 내용)
    — 바탕으로 삼은 두 교재 PDF(2024년 백도수 편역판·2008년 판): [`primer/source/`](primer/source/)
  - 경전으로 배우기: 빠알리 원문은 미얀마 제6차 결집본(VRI)

## 작업 스킬

Claude가 이 앱을 만들고 고칠 때 따르는 작업 방법은 [.claude/skills](.claude/skills/README.md)에 있습니다. 기능을 바꿀 때 함께 고치며, 목록은 자동으로 갱신됩니다.
