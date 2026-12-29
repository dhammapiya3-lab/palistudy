# 경전으로 배우는 한국어 (빠알리어를 아는 미얀마인용 교재)

「경전으로 배우기」 13개 과로 한국어를 배우는 PDF 교재. 사이트에 올릴 때마다(`.github/workflows/deploy.yml`) 저절로 다시 만들어진다 — 단 앱 자료(`textbook-suttalog.json`)·이 폴더·`scripts/textbook/fonts/`가 그대로면 새로 만들지 않고 사이트의 파일을 다시 쓴다(`scripts/textbook/reuse_prev.py`, 2026-12-20).

## 받는 곳 (사이트 `/suttalog/kmbook/`)

| 판 | PDF | TXT |
|---|---|---|
| 전체 13과 | `korean-myanmar-full.pdf` | `korean-myanmar-full.txt` · `.docx` |
| 독송문 8과 | `korean-myanmar-chant.pdf` | `korean-myanmar-chant.txt` · `.docx` |
| 경전 읽기 5과 | `korean-myanmar-read.pdf` | `korean-myanmar-read.txt` · `.docx` |
| 경전 읽기 4과 (대념처경 제외) | `korean-myanmar-read-no-mn10.pdf` | `korean-myanmar-read-no-mn10.txt` · `.docx` |

- **번역 하나만 실은 PDF 판**(운영자 요청 2026-12-20 — 도서관 /my/learn/ '미얀마어 번역' 고르기 A안): 판 4개마다 `<판>-easy.pdf`(쉬운 미얀마어 번역만 — 구절 상자의 종교성 줄·일러두기 종교성 설명·만든 이 줄·라이선스 종교성 문장을 뺌)·`<판>-pitaka.pdf`(종교성 번역만 — 구절 상자의 쉬운 번역 줄·일러두기 쉬운 번역 항목을 뺌). 처음엔 PDF 만이었으나(사이트 용량 — 사이트가 이미 766MB, GitHub 한도 1GB) **Word·TXT 도 번역별로**(운영자 요청 2026-12-21 — 판 4개·과마다 모두 `<판>-easy.docx|txt`·`korean-myanmar-lesson-NN-easy.docx|txt` 등, `kmbook_variant.word_txt`, index.json `variants.easy|pitaka` 에 `txt`·`docx` 칸, 도서관 my.js 가 Word·TXT 단추 주소도 바꿈; Word·TXT 판의 일러두기·표지·만든 이 줄도 var_front 로 고침). 두 번역 함께 판 TXT(`korean-myanmar-full.txt`)는 도서관 과 화면이 읽으므로 그대로 둔다. **과마다 PDF 도 번역별로**(운영자 요청 2026-12-20 — 도서관 위쪽 고르기 하나로 판·과마다 받기가 함께 바뀜): `korean-myanmar-lesson-NN-easy.pdf`·`-pitaka.pdf`(머리에 판 이름), 과마다 PDF 만들기는 본판과 함께 `kmbook_solo.py` solo_pdfs, index.json `lessons[].variants.easy|pitaka` — 두 판 합쳐 약 46MB 늘어남. 문장마다 풀이(대역·낱말·문법·문장 미얀마어)는 두 판 모두 그대로(운영자 결정). `make_kmbook.py --variant=easy|pitaka`(`kmbook_variant.py`, 판 이름·안내 줄·일러두기 고치기는 `make_kmbook.py` VARIANTS·var_front — 일러두기 글(mm/_front.json·NOTES·LICENSE)을 바꾸면 var_front 가 찾는 글도 맞출 것, 못 찾으면 멈춤) → `variant-*.json` → `make_kmbook.py --merge <폴더>` 가 index.json 판마다 `variants.easy|pitaka {pdf, pages, bytes, txt, docx}` 로 합침. 배포 때 본판과 두 판을 동시에 돌림(deploy.yml).
- 대념처경 제외판(운영자 요청 2026-12-20): `EDITIONS` 다섯째 칸에 뺄 과 id(`mn10`)를 적는다. 도서관 /my/learn/ 받기 칸은 dhammadana 저장소 `tools/my_site.mjs` `kmbook()`에서 판 목록을 그린다(포함 관계: 전체 ⊃ 독송문·경전 읽기 ⊃ 대념처경 제외).

- **판마다 PDF와 TXT를 한 쌍으로 만든다**(운영자 결정 2026-12-17). PDF에서 글을 뽑으면 미얀마 글자가 깨지므로, 미얀마어가 바른 TXT를 늘 함께 둔다.
- **Word(.docx) 판도 만든다**(운영자 결정 2026-12-19, `kmbook_docx.py`, python-docx). Word에서는 미얀마 글자를 깨지지 않게 복사·고칠 수 있어 검토 받기에도 쓴다. **미얀마어 글꼴 Noto Sans Myanmar(보통·굵게, `fonts/`, OFL)를 docx 안에 넣는다** — 처음(이름만 Pyidaungsu)에는 운영자 컴퓨터 Word에서 미얀마 글자가 깨졌음(2026-12-19). 한국어 Malgun Gothic, 빠알리·로마자 Times New Roman은 이름만. **한워드(한컴오피스)는 미얀마 글자를 깨뜨림**(운영자 확인 2026-12-19 — 글꼴 세 가지 모두 깨짐, 프로그램 한계) → docx 첫 쪽(일러두기 위)에 'MS Word나 WordCraft(getartcraft.com/apps/wordcraft)를 쓰라'는 미얀마어·한국어 안내 상자(`DOCX_NOTE_MM`·`DOCX_NOTE_KO`), 도서관 /my/learn/ 받기 칸에도 같은 글. docx가 실패해도 PDF·TXT는 그대로 만들고, `index.json` 판마다 `docx` 칸은 만들어졌을 때만 있다.
  - 이 작업 공간(클라우드)에서 손으로 만들 때는 미얀마 글꼴이 없으면 PDF 미얀마 글자가 깨진다(2026-12-19 그런 파일을 운영자께 드린 일이 있음). 먼저 Noto Sans Myanmar를 깔고(`fc-list | grep -i myanmar`로 확인) 만든다. docx 확인은 LibreOffice로 PDF로 바꿔 보되 fontconfig에서 Pyidaungsu → Noto Sans Myanmar로 바꿔 보이게 한다.
- **이용 조건 CC BY-NC-SA 4.0**(운영자 요청 2026-12-20): 표지 끝 줄 '이용 조건 · အသုံးပြုခွင့်: CC BY-NC-SA 4.0 (주소)'(`CREDIT`)과 일러두기 마지막 두 줄(`LICENSE_MM`·`LICENSE_KO` — 미얀마어·한국어, 종교성 번역은 그 번역의 저작권을 따른다는 줄 포함)이 PDF·TXT·DOCX 모두에 들어간다. TXT 일러두기 줄은 도서관 /my/learn/ 일러두기에도 그대로 보인다.
- `check.txt`: 앱이 바뀌어 미얀마어를 확인해야 하는 곳(낱말 뜻이 바뀜·새 낱말·새 구절·한국어 번역이 바뀜). 배포 기록에도 찍힌다.
- `index.json`: 판 이름·쪽 수·크기·만든 날. 판마다 `variants`(번역 하나만 실은 PDF — 아래).

## 쪽 나누기·표 모양 (2026-12-19)

- 구절 상자(`.verse`)는 쪽에서 나눠도 된다(`orphans/widows: 2`, 빠알리 줄 뒤만 붙임). 예전에는 상자 전체를 `page-break-inside: avoid`로 두어, 대념처경처럼 긴 구절이 통째로 다음 쪽으로 밀리고 앞쪽에 제목만 남은 빈 면이 55곳 생겼다(경전 읽기판 331 → 276쪽).
- 낱말 표는 칸 너비를 고정한다(`table.w`·`table.v`·`table.c`, `table-layout: fixed`). 고정하지 않으면 미얀마어 뜻이 띄어쓰기 없이 길 때 한국어 칸이 글자 하나 폭으로 줄었다.

## 문장마다 풀이 (2026-12-20)

구절 아래 한국어 문장마다 대역·로마자·처음 나온 낱말·문법·☆ 외울 문장 (dhammadana.kr/my/talk/ 방식). 자료 `sent/`, 그리기 PDF `kmbook_sent_html.py` · Word `kmbook_sent_docx.py`(쪽 번호 대신 누르면 가는 '↗' 링크), 쓰기 `tools/sent_import.py`, 검사·남은 문장 `tools/sent_todo.py`. TXT 의 '문장마다 풀이 — 제N과' 덩어리는 도서관 /my/learn/ 과 화면(dhammadana `public/assets/kmbook.js`)이 읽어 구절 아래 접힌 칸으로 보임 — 덩어리 모양을 바꾸면 그쪽도 고친다. 자세한 것은 스킬 palistudy-textbook-pdf.

## 무엇을 어디서 가져오나

| 내용 | 어디서 | 고치는 곳 |
|---|---|---|
| 빠알리 원문 · 한국어 번역 · 낱말 한국어 뜻 | 앱 과 자료(`suttalog/src/features/lessons/lesson-data-*.ts`) | 앱을 고치면 교재도 따라 바뀜 |
| 쉬운 미얀마어 · 종교성 번역 · 낱말 미얀마어 뜻 · 한국어 낱말 표 · 어순 비교 · 한국어 문법 | `mm/<과 id>.json` | 이 파일을 직접 고침 |
| 일러두기 미얀마어 · 격 대조표 | `mm/_front.json` | 이 파일을 직접 고침 |

- 낱말 미얀마어 뜻은 (빠알리 낱말, 한국어 뜻)이 같은 것을 찾아 붙인다. 앱에서 한국어 뜻만 바뀌면 예전 미얀마어 뜻을 쓰고 '(확인 필요)'를 붙인다. 아예 없으면 '—'.
- 구절은 빠알리 원문(띄어쓰기 무시)으로 짝짓는다. 앱에서 구절을 새로 넣거나 원문을 바꾸면 '(미얀마어 번역 없음 · 확인 필요)'가 나온다 → `mm/<과 id>.json`의 `verses`에 넣는다.
- 낱말 표에는 그 과에서 처음 나오는 (낱말, 뜻)만 싣는다.

## 앱을 고친 뒤 검사 (2026-12-29)

`python3 scripts/kmbook/tools/sync_check.py --since <고치기 전 커밋>` — 구절·낱말 짝, 문장 대역, 문법 예문·낱말 풀이에 남은 옛말, 단순 화면에 베껴 둔 뜻까지 한 번에 본다. '고칠 곳 0'까지 고치고 '눈으로 볼 곳'을 읽는다.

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
- 2026-12-17 대념처경 구절 158개 쉬운 미얀마어 검수 마침: saṅghāṭi를 ဒုကုဋ်으로(«သင်္ကန်း» 두 번 겹쳤던 것), 심념처 anuttara 인용을 앞말과 같게. PDF 줄바꿈으로 붙은 낱말 176곳 띄움(같은 경에서 띄어 쓴 꼴이 훨씬 많은 것만, 글자는 그대로). 종교성 번역(`tr`)은 손대지 않음.
- 2026-12-17 발음 칸 밖 전체 재검수(고칠 곳 0까지 3회): 문법 예문을 앱 번역과 맞춤(불타오름 경 ④ -(으)면 → -(으)면서, 자애경·축복경·무아상경 예문), 나모 ① 머리말의 한국어 “그” → “ထို”, cakka «စက်ဘီး»(자전거) → «ဘီး», 성자 여덟 «ရှစ်ယောက်» → «ရှစ်ပါး», 낱말 뜻 12곳, 앱에서 바뀐 yathā·idha 뜻 넣음.
  종교성 번역 칸에 PDF 되살리기 때 섞여 든 한국어·한자 마디 이름 9곳(③ 코, 해탈 4단계, 道聖諦 …)을 지움(번역 글은 그대로, 원본 sayadawtejinda/tipitaka와 대조).
  마디 이름 정리: 한두 개만 있던 것(축복경·자애경·보배경 게송, 삼귀의 '단어 분해')은 지우고, 사성제(초전법륜경·대념처경 고성제·도성제)·불타오름 경 ③~⑥·무아상경은 빠짐없이, 한자 이름은 한글로.
  대념처경에서 말씀이 다음 마디로 이어지는 곳은 한국어처럼 닫는 따옴표를 뺌(20곳).
- 쉬운 미얀마어 번역, 낱말 미얀마어 뜻, 문법 설명은 **AI 번역 · 검토 전**. 배포 전 미얀마 스님·신도 검토 필요.
- 2026-12-17 **한국어 발음은 로마자로 넣음**(운영자 결정, 미얀마 글자 표기 대신). ~~구절의 한국어 줄 아래 'အသံထွက်' 줄~~(2026-12-20 운영자 요청으로 뺌 — 문장마다 풀이에 문장마다 로마자가 있음)과 「이 과의 한국어 낱말」 표의 발음 칸에 `kpron.roman_html`(받침 빨간 글자). 구절 아래 낱말 표·문법 예문에는 넣지 않음. 일러두기에 읽는 법(한국어·미얀마어) 두 줄. 같은 날 '의' 조사 고침: 앞 받침이 넘어온 '의'도 에(괴로움의 → goe-ro-u-me).
- (옛 계획) 한국어 발음을 미얀마 글자로 적는 칸 — 쓰지 않기로 함. 코드는 남겨 둠.
  - 2026-12-17 변환 코드 `kpron.py`를 저장소에 다시 만듦(옛 작업 폴더가 없어져서). 소리 나는 대로(연음·비음화·경음화·격음화·구개음화·유음화), 음절마다 '-', 받침 7개(က် တ် ပ် န် မ် င် လ်)는 따로(빨간 글자).
    자음 ㄱㄲㅋ=ဂကခ, ㄷㄸㅌ=ဒတထ, ㅂㅃㅍ=ဗပဖ, ㅈㅉㅊ=ဂျ ကျ ချ, ㅅ=ဆ(이·y 앞 ရှ), ㅆ=စ, ㄹ=လ, ㅎ=ဟ. 모음 ㅏ ာ/ါ, ㅓ ော/ေါ, ㅗ ို, ㅜ ူ, ㅡ ု, ㅣ ီ, ㅔ ေ, ㅐ ဲ.
    y 모음: ㅇ→ယ, ㄴ→ည, ㅅ→ရှ, ㄱㄲㅋ→ဂြ ကြ ခြ(ㅈ 계열과 겹치지 않게 — 검토 질문 4), 그 밖 ျ. w 모음: ㅇ→ဝ, 그 밖 ွ. '의': 둘째 음절 뒤는 이, 낱말 끝(조사)은 에(귀의·정의 같은 명사 빼고).
  - 검토 견본: `python3 tools/kpron_sample.py <출력 폴더>` → 「한국어 발음 미얀마 글자 표기 견본」 PDF+TXT.
  - 로마자 견본(두 방식 견주기용, 2026-12-17): `python3 tools/kpron_sample.py <출력 폴더> --roman` → 「한국어 발음 로마자 표기 견본」. `kpron.roman_plain`·`roman_html` — 국어의 로마자 표기법 글자, 소리 나는 대로(된소리 kk·tt·pp·ss·jj도 적음, 표준 표기와 다름), ㄹㄹ=l-l. 질문 5는 미얀마 글자 견본과 견주기.
- 2026-12-20 **문장마다 모든 낱말·연습 문제·과마다 파일·풀이 한자 빼기**(운영자 요청): `tools/sent_repeat.py --write`(문장마다 앞에서 나온 낱말 va — sent/*.json 을 고치면 다시 돌림), `kmbook_ex.py`(과 끝 연습 문제 — 낱말 뜻·조사·대역 맞추기, 문제+정답), `make_kmbook.py solo_files`(korean-myanmar-lesson-NN.pdf·docx·txt + index.json lessons). 낱말 풀이의 한자는 빼고 빠알리·음절 뜻(미얀마어)으로. 자세한 것은 스킬 palistudy-textbook-pdf.
- 2026-12-20 **대념처경 마디**(운영자 결정 — 과 번호·주소·파일 이름은 그대로, 과 안을 마디 18개(경의 소제목마다 — 운영자 요청)로, 마디별 PDF 는 만들지 않음): `mm/<과>.json` 의 `parts` [{at: 마디가 시작하는 소제목(label) 글, ko, mm}] → `kmbook_data.py` 가 블록에 {'part'} 를 끼우고 `split_parts`. PDF·Word 는 마디 시작에 갈색 띠 제목(오른쪽 'N / M'), 마디 끝에 그 마디 연습 문제 + 정답(`kmbook_ex.make_parts` — 뜻 고르기는 앞 마디에서 나온 낱말을 뺌), 차례에 마디 줄; 과 끝 연습 문제는 없음. TXT 는 '【마디 N/M · 한국어 · အပိုင်း …】' 줄과 '연습 문제 — 제N과 … · 마디 N/M …' 덩어리 — 도서관 kmbook.js 가 읽음(모양을 바꾸면 그쪽도). 마디 이름 미얀마어는 Claude 초안(검토 전). 마디 경계는 경의 소제목(서문·몸 관찰 6·느낌·마음·법 관찰 8·수행의 결실)마다. 짧은 마디는 대역 맞추기에 맞는 문장이 없으면 그 문제만 빠짐.
- 2026-12-30 **흑백 인쇄에서도 잘 보이게**(운영자 결정): 로마자 발음의 받침은 색 없이 **밑줄만**(`.rom .coda`, Word 는 `add(underline=True)` — 예전 빨간 글자는 흑백에서 옆 글자와 구별되지 않았음). 흐린 회색 글자(#8a7f74·#a89a8c → #5f564e·#6b625a)와 옅은 선(→ #b0a08e)을 진하게. 일러두기에 받침 읽는 법 두 줄(한국어·미얀마어, AI 초안). 도서관 /my/learn/ 화면도 같은 밑줄(dhammadana `my.css` `b.cd`).
- 2026-12-30 연습 문제 '대역 맞추기' 제목만 앞쪽 끝에 남던 것: 제목과 문제 사이에 빈 `<ol>` 이 끼어 '제목 뒤에서 나누지 않기'가 듣지 않았음(`kmbook_ex.html_`) — 빈 목록을 넣지 않는다.
- 2026-12-30 낱말 풀이(`table.vc .ex`)·문법 예문(`.gram .ex`)에 연습 문제(`.ex`)의 큰 테두리·여백이 씌워져 있던 것을 뺌(운영자 결정, 전체 13과 1,254 → 1,137쪽). 연습 문제 모양은 `.ex` 로 두므로 새 부품 이름을 `ex` 로 짓지 않는다.
- 2026-12-30 연습 문제 정답 번호를 문제 제목 번호와 같게(1과는 조사 문제가 없어 대역 맞추기가 [2]인데 정답은 [3]이던 것 — `kmbook_ex.answers`).
