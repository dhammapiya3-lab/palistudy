# 경전으로 배우는 한국어 (빠알리어를 아는 미얀마인용 교재)

「경전으로 배우기」 13개 과로 한국어를 배우는 PDF 교재. 사이트에 올릴 때마다(`.github/workflows/deploy.yml`) 저절로 다시 만들어진다.

## 받는 곳 (사이트 `/suttalog/kmbook/`)

| 판 | PDF | TXT |
|---|---|---|
| 전체 13과 | `korean-myanmar-full.pdf` | `korean-myanmar-full.txt` |
| 독송문 8과 | `korean-myanmar-chant.pdf` | `korean-myanmar-chant.txt` |
| 경전 읽기 5과 | `korean-myanmar-read.pdf` | `korean-myanmar-read.txt` |

- **판마다 PDF와 TXT를 한 쌍으로 만든다**(운영자 결정 2026-12-17). PDF에서 글을 뽑으면 미얀마 글자가 깨지므로, 미얀마어가 바른 TXT를 늘 함께 둔다.
- `check.txt`: 앱이 바뀌어 미얀마어를 확인해야 하는 곳(낱말 뜻이 바뀜·새 낱말·새 구절·한국어 번역이 바뀜). 배포 기록에도 찍힌다.
- `index.json`: 판 이름·쪽 수·크기·만든 날.

## 무엇을 어디서 가져오나

| 내용 | 어디서 | 고치는 곳 |
|---|---|---|
| 빠알리 원문 · 한국어 번역 · 낱말 한국어 뜻 | 앱 과 자료(`suttalog/src/features/lessons/lesson-data-*.ts`) | 앱을 고치면 교재도 따라 바뀜 |
| 쉬운 미얀마어 · 종교부 번역 · 낱말 미얀마어 뜻 · 한국어 낱말 표 · 어순 비교 · 한국어 문법 | `mm/<과 id>.json` | 이 파일을 직접 고침 |
| 일러두기 미얀마어 · 격 대조표 | `mm/_front.json` | 이 파일을 직접 고침 |

- 낱말 미얀마어 뜻은 (빠알리 낱말, 한국어 뜻)이 같은 것을 찾아 붙인다. 앱에서 한국어 뜻만 바뀌면 예전 미얀마어 뜻을 쓰고 '(확인 필요)'를 붙인다. 아예 없으면 '—'.
- 구절은 빠알리 원문(띄어쓰기 무시)으로 짝짓는다. 앱에서 구절을 새로 넣거나 원문을 바꾸면 '(미얀마어 번역 없음 · 확인 필요)'가 나온다 → `mm/<과 id>.json`의 `verses`에 넣는다.
- 낱말 표에는 그 과에서 처음 나오는 (낱말, 뜻)만 싣는다.

## 손으로 만들어 보기

```bash
pip install --break-system-packages weasyprint==70.0 pypdf==6.17.0
sudo apt install fonts-noto-cjk fonts-noto-core     # 한국어·미얀마어 글꼴
(cd suttalog && npx tsx scripts/export-textbook-data.mts /tmp/textbook-suttalog.json)
python3 scripts/kmbook/make_kmbook.py /tmp/textbook-suttalog.json /tmp/kmout             # 세 판 (2분쯤)
python3 scripts/kmbook/make_kmbook.py /tmp/textbook-suttalog.json /tmp/kmout --only=chant  # 한 판만
```

## 내력

- 2026-12-17 첫판 PDF를 만든 작업 폴더가 없어져, 그 PDF에서 글자를 되살린 txt로 미얀마어를 다시 뽑았다(`tools/parse_restored_txt.py`, 한 번 쓰는 도구).
  깨진 글자(◌) 7곳은 손으로 고쳤다. PDF 줄바꿈 때문에 낱말 사이 띄어쓰기가 빠진 곳이 남아 있을 수 있다.
- 2026-12-17 AI 검수: 낱말 2,689개·문법·일러두기 전부와 대념처경 밖 12과 구절을 읽고, 뜻이 틀린 낱말(dantā '이'→ဤ, yakanaṃ '간'→ကြွသော 등 PDF 되살리기 때 생긴 것)·check.txt 8곳·용어 통일을 고침. 대념처경 구절은 일부만 봄.
- 2026-12-17 대념처경 구절 158개 쉬운 미얀마어 검수 마침: saṅghāṭi를 ဒုကုဋ်으로(«သင်္ကန်း» 두 번 겹쳤던 것), 심념처 anuttara 인용을 앞말과 같게. PDF 줄바꿈으로 붙은 낱말 176곳 띄움(같은 경에서 띄어 쓴 꼴이 훨씬 많은 것만, 글자는 그대로). 종교부 번역(`tr`)은 손대지 않음.
- 쉬운 미얀마어 번역, 낱말 미얀마어 뜻, 문법 설명은 **AI 번역 · 검토 전**. 배포 전 미얀마 스님·신도 검토 필요.
- 한국어 발음을 미얀마 글자로 적는 칸은 검토 결과를 받은 뒤 넣는다(아직 없음).
  - 2026-12-17 변환 코드 `kpron.py`를 저장소에 다시 만듦(옛 작업 폴더가 없어져서). 소리 나는 대로(연음·비음화·경음화·격음화·구개음화·유음화), 음절마다 '-', 받침 7개(က် တ် ပ် န် မ် င် လ်)는 따로(빨간 글자).
    자음 ㄱㄲㅋ=ဂကခ, ㄷㄸㅌ=ဒတထ, ㅂㅃㅍ=ဗပဖ, ㅈㅉㅊ=ဂျ ကျ ချ, ㅅ=ဆ(이·y 앞 ရှ), ㅆ=စ, ㄹ=လ, ㅎ=ဟ. 모음 ㅏ ာ/ါ, ㅓ ော/ေါ, ㅗ ို, ㅜ ူ, ㅡ ု, ㅣ ီ, ㅔ ေ, ㅐ ဲ.
    y 모음: ㅇ→ယ, ㄴ→ည, ㅅ→ရှ, ㄱㄲㅋ→ဂြ ကြ ခြ(ㅈ 계열과 겹치지 않게 — 검토 질문 4), 그 밖 ျ. w 모음: ㅇ→ဝ, 그 밖 ွ. '의': 둘째 음절 뒤는 이, 낱말 끝(조사)은 에(귀의·정의 같은 명사 빼고).
  - 검토 견본: `python3 tools/kpron_sample.py <출력 폴더>` → 「한국어 발음 미얀마 글자 표기 견본」 PDF+TXT.
  - 로마자 견본(두 방식 견주기용, 2026-12-17): `python3 tools/kpron_sample.py <출력 폴더> --roman` → 「한국어 발음 로마자 표기 견본」. `kpron.roman_plain`·`roman_html` — 국어의 로마자 표기법 글자, 소리 나는 대로(된소리 kk·tt·pp·ss·jj도 적음, 표준 표기와 다름), ㄹㄹ=l-l. 질문 5는 미얀마 글자 견본과 견주기.
