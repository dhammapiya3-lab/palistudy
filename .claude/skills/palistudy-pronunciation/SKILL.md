---
name: "palistudy-pronunciation"
description: "palistudy 앱의 빠알리어 발음 목소리 규칙(텔루구어 TTS)을 고치거나, 빠알리 글을 바꾼 뒤 발음 mp3 녹음을 새로 만들어 사이트에 올릴 때 사용."
---

# palistudy 발음 목소리와 녹음

## 1. 목소리 규칙 (정해진 것)

- 빠알리 전용 목소리가 없어서 **텔루구어 목소리**를 쓴다. 힌디어는 낱말 끝 a를 빼고 읽어서 쓰지 않는다.
- 순서: 로마자 → 데바나가리 → 텔루구 문자 → 고쳐 적기 → edge-tts로 30% 느리게 읽힘
- 목소리
  - 남성 `te-IN-MohanNeural`: 기본
  - 여성 `te-IN-ShrutiNeural`: 설정에서 고름. 내 서재의 목소리 버튼은 내 서재 안에서만 적용된다.
- 고쳐 적는 것
  - ñ → ny (ñāṇa → ny-āṇa, puñña → pun-nya). ñc·ñj는 n으로 충분하다.
  - **ñh는 n+h** (pañha '빤하')
  - ph는 f가 아니라 p+h(ㅍ에 숨소리)
- 속도는 모두 30% 느리게(`RATE`). 아주 긴 낱말 때문에 다른 녹음보다 빨리 들리는 글만 `generate.py`의 `SLOW_TEXTS`에 넣어 더 느리게 만든다(지금: 팔계 7번째 계와 그 긴 낱말, -38%). 넣은 뒤에는 두 manifest(audio·audio-f)에서 그 글과 mp3를 지워야 새로 녹음된다.
- **한 음절 낱말이 숨소리처럼 나올 때 고치는 법**(운영자가 들어 보고 고른 방법, 2026-12): 남성은 그 음절로 끝나는 다른 낱말 녹음(예: keci)에서 끝 음절만 잘라 낸다(소리 크기 그래프에서 자음 앞의 낮은 곳을 찾아 자름). 여성은 '--- చి ... చి ... చి ... ---'처럼 여러 번 이어 읽혀 가운데 하나만 잘라 낸다. 칸나다어 목소리는 ci를 '치'처럼 내서 쓰지 않았다. 이렇게 손으로 만든 녹음은 파일이 있으면 자동 녹음이 건너뛰므로 지우지 않는다(`generate.py` 주석에 목록).
- **첫 r이 '떠'처럼 들릴 때**(2026-12-11, rakkhati): 텔루구어 목소리는 낱말 첫 r을 혀를 한 번 튕겨 내서 '떠락카띠'처럼 들릴 수 있다. 후보(옛 r 글자 ఱ·칸나다·힌디)를 `tts/probe-*` 가지로 만들어 운영자가 들어 보고 고른다. rakkhati는 남성만 ఱ(ఱక్ఖతి)로 바꿈(`fix_rakkhati.mp3`), 여성은 그대로. 다른 r 낱말은 운영자가 괜찮다고 해 그대로 둠. 녹음을 바꿀 때는 휴대폰 소리 저장(캐시)이 파일 이름으로 남으므로 **새 파일 이름**으로 넣고 manifest를 고친다.
- 텔루구어 목소리는 글자 하나나 아주 짧은 한 음절 낱말(ci)을 숨소리처럼만 낸다. 이런 낱말은 `generate.py`의 `KN_WORDS`에 넣어 낱글자처럼 칸나다어 목소리(남 kn, 여 kn_f)로 만든다. 녹음 뒤에는 소리 크기를 확인한다(ffmpeg volumedetect로 max_volume이 너무 낮거나 파일이 아주 작은 것 찾기).
- '자모와 발음 2'의 글자 소리는 글자마다 다른 언어 목소리를 골라 쓴다(이 과 글자 단계에만). 경전으로 배우기의 '알파벳·발음'은 그 글자별 목소리를 그대로 쓴다.
- 규칙이 있는 곳
  - 앱: `shared/pali-voice.ts`
  - 녹음 만들기: `primer/scripts/tts/generate.py`, `sutta.py`, `female.py`
  - **공개본**: `share/pali-tts/`(pali_tts.py, pali-voice.js, README, MIT 라이선스). 앱 규칙을 고치면 공개본도 같이 고친다. main에 올리면 `Share sync (pali-tts)` 작업이 두 규칙이 같은지 확인한다. 다르면 실패한다.

## 2. 빠알리 글을 고친 뒤 녹음 맞추기

녹음 목록(`public/audio/manifest.json`, 여성은 `audio-f/`)에 없는 글은 기기 목소리로 읽혀 소리가 달라진다. 글을 고치면 반드시 녹음도 새로 만든다.

### 경전으로 배우기

- 단순 화면(시각장애인용)의 '음절 나눠 듣기' 녹음(음절 사이 쉼표: `pā, ṇā, ti, pā, tā`), 확인 문제 속 빠알리(`shared/simple/pron.ts`의 `quizPali`), 짝 소리 낱말(pati 등)도 `tts-texts.mts`가 **모든 경전 과와 기초 다지기 과**(2026-12-13 — 기초 다지기 낱말 음절·문법 확인 문제 속 빠알리 426개 더함)에서 함께 뽑는다(`pron.ts`의 음절 나누기, `shared/simple/sounds.ts`의 PAIRS). 낱말을 고치거나 과를 더하면 다시 실행.

1. `cd suttalog && npx tsx scripts/tts-texts.mts` → `scripts/tts-texts.json` 갱신
2. 낱말 쪽지 색인 `src/features/lessons/gloss-index.generated.ts`에도 바뀐 낱말이 맞게 들어갔는지 본다(만드는 법은 `scripts/gen-gloss.py` 머리말).
3. 커밋 → `git push origin main`
4. `git push origin main:tts/sutta` (**fast-forward로만, -f 금지**). 막히면 `git fetch origin tts/sutta` 후 `git merge-base --is-ancestor FETCH_HEAD HEAD`로 확인한다.
5. `Generate Pali TTS` 작업이 남성(sutta.py)·여성(female.py) 녹음을 만들어 tts/sutta 가지에 올린다(보통 1분 안쪽).
6. `git fetch origin tts/sutta && git merge --ff-only FETCH_HEAD` → 새 mp3와 manifest에 바뀐 글이 들어갔는지 grep으로 확인
7. `git push origin main` → 배포 확인(`palistudy-work-routine` 스킬)

### 빠알리 프라이머

1. 새로 녹음할 글을 `primer/scripts/tts/extra-texts.json`에 넣는다.
   - 단순 화면(시각장애인용)에 필요한 녹음(낱말 음절 글 `bud, dho`·확인 문제 속 빠알리 문장·짝 소리 낱말)은 `cd primer && npx tsx scripts/tts/simple-texts.mts`가 녹음이 없는 것만 골라 이 파일 끝에 더한다(47개 과 전부, 2026-12-12 기준 740개 더함). 과 글이나 음절 나누기(`shared/simple/pron.ts`)·문제 빠알리 찾기(`shared/simple/pron.ts`의 `quizPali`)를 바꾸면 다시 실행한다.
2. main에 올린 뒤 `git push origin main:tts/add-te` → `generate.py add te`가 녹음이 없는 것만 만들고 여성 녹음도 맞춘다.
3. 위 6~7번과 같이 가져와서 배포한다.

## 3. 사용자에게 알릴 것

- 남성·여성 녹음을 모두 새로 만들었는지 말한다.
- 소리 규칙을 바꿨다면 공개본(share/pali-tts)에도 반영했는지 말한다.