---
name: "palistudy-sutta-content"
description: palistudy(빠알리 프라이머·경전으로 배우기)의 경전 구절·낱말 카드·한글 발음·문법 설명을 새로 넣거나 고치거나 검수할 때 사용. 정해 둔 원문·용어·표기 원칙과 원문 대조 검사 도구 포함.
---

# palistudy 경전 데이터 원칙과 검사

저장소: `dhammapiya3-lab/palistudy`
- 경전으로 배우기: `suttalog/src/features/lessons/lesson-data-<과 id>.ts`, 원문 파일 `suttalog/text/제N과. ….txt`
- 빠알리 프라이머: `primer/src/features/grammar/lesson-*.ts`
- **단순 화면(시각장애인용, `suttalog/simple/`·`src/simple/`)도 이 지침을 그대로 따른다.** 단순 화면은 일반 화면의 과·카드 데이터를 그대로 읽어 쓰고, 따로 글을 베껴 두지 않는다. 단순 화면에만 새로 쓰는 글(문법 설명·소리 내는 법·문제 보기·낭독기 안내)도 아래 용어·격 이름·성→수→격 순서·뜻/문법 칸 구분·한글 표기 원칙을 똑같이 지킨다. 다른 점은 낭독기에 넘기는 글의 장음 읽기 하나뿐이다(계획 문서 참고).
- 카드 한 장 = 한 줄 JSON. `verse`(구절), `speak`(따라 읽기), `teach`(낱말). 이루는 낱말 카드는 `label`이 '이루는 낱말 · …'로 시작하는 카드(🧩 그림으로 가리지 않는다)

## 1. 원문

- **VRI 6차 결집본과 100% 일치.** 중략(pe)은 모두 풀어 넣는다. 원문 파일에서 줄인 첫머리(예: sāvatthinidānaṃ)도 펼친다.
- 원문 파일 철자와 앱이 다르면 원문 파일이 아니라 **VRI가 기준**이다. 확인할 때는 `pali-burmese-toolkit` 스킬로 실제 VRI 원문을 본다. 기억으로 정하지 않는다.
- 저본을 따로 정한 경
  - 보배경: **Khp 6**. 출처 'Khp 6', 독법 Sakkāyadiṭṭhī·abhabba, 게송 수 18(VRI 기준)
    - Ye puggalā aṭṭha sataṃ pasatthā: 경문은 띄어 쓴 aṭṭha sataṃ('여덟', '선한 이들에 의해')으로 읽고, KhpA 0.152의 aṭṭhasataṃ '108' 풀이(예류 3·일래 3 ×네 닦음 = 24, 불환 24, 아라한 2, 도에 든 이 4 = 54, 믿음·지혜 앞세움으로 ×2)는 aṭṭha 카드 '【두 가지 읽기】'와 해설에 넣음(2026-12-13)
  - 자애경: **Khp 9** 판본 그대로, 출처는 'Khp 9'(Snp 1.8 아님)
    - 6차 결집본 Khp 9는 yantasantaṃ(붙여 씀), Snp 1.8은 yanta santaṃ(띄어 씀). 앱은 배우기 쉽게 띄어 쓴 채 둠(운영자 결정 2026-12-13). yanta 카드 '문법 더 보기'에는 두 가지 읽기·표기 설명을 넣지 않음(운영자가 지움) — 주석서의 읽기 차이는 '뜻 깊이 이해하기'에만 둠
  - 대념처경: **DN 22**(사성제 긴 해설 포함). 과 id `mn10`은 진도·책갈피 연결 때문에 바꾸지 않는다. 화면과 출처 표기는 모두 'DN 22'
  - 불타오름 경(제13과, 과 id `sn35-28`, 대념처경 다음): 저본은 VRI 상윳따 「육처 상윳따」 Ādittasuttaṃ(s0304m, 단락 28). 원문의 …pe…(귀·코·몸, 염오 부분)는 율장 『마하왁가』 단락 54의 같은 설법 꼴대로 풀어 넣음. 해설은 SA(3.2·3.5·3.6·3.9), SṬ, 율장 복주석서 사랏타디빠니(3.208~212, 이 설법 해설)를 씀.
  - 오계의 Kāmesu micchācārā는 VRI(붙여 씀)와 달라도 배우기 쉽게 띄어 쓴 채 둔다
  - 팔계(과 id `atthasila`, 제4과): 운영자가 준 전통 독송 계문 8줄이 기준(원문 파일 `제4과. 팔계.txt`). 출처 'Khp 2 · AN 8.41' — 8줄 그대로는 삼장에 없고, Khp 2 십학처(7번째 줄 = 십학처 7·8번 합침)와 AN 8.41이 같은 내용. 7번째 계는 배우기 쉽게 `…visūkadassana mālā…`로 띄어 쓴다. 1·2·4·5번째 계 카드는 오계 과 것을 그대로 쓴다. abrahmacariyā(셋째 계) 카드·구절은 팔계 과에만 둔다 — 오계 과에는 다섯 계만(운영자 결정 2026-12-11: 예전에 오계 과에 참고로 넣었던 abrahmacariyā 세 단계를 뺌)
  - 과 번호를 바꾸면(과 추가 등) 카드 설명 속 "N과 DN22"처럼 다른 과를 가리키는 번호도 함께 고친다. `4과(果)`·`4과 중`처럼 과(果)를 뜻하는 말과 `sn56-11과`(조사 '과')는 건드리지 않는다. `scripts/glosses_existing.json`은 예전 생성용 자료라 그대로 둔다
- '뜻 깊이 이해하기'(주석서 해설)에는 **VRI 주석서·복주석서 내용만** 넣는다. 마하시 사야도, 초기불전연구원, 전재성, 빅쿠 보디 등 VRI 밖 해설은 넣지 않는다.
- 핵심 낱말은 주석서가 여러 풀이를 든다(예: Arahaṃ — 청정도론 다섯 + 대복주석서 다섯, Bhagavā — 청정도론 두 갈래 + 마하닛데사 + 대복주석서 일곱). 하나만 적지 말고 주석서·복주석서의 풀이를 빠짐없이 찾아 번호를 붙여 넣는다(운영자 결정 2026-12-13, 삼보 공덕 과에서 청정도론 7장·대복주석서(e0103n)·마하닛데사로 보충). 주석서가 직접 인용한 니까야 주석 문헌(마하닛데사 = 출처 약어 `Nidd1`)도 쓸 수 있다. 출처 약어를 새로 쓰면 `src/features/lessons/commentary-src.ts`의 이름표에 넣는다. 예전 해설은 지우지 말고 뒤에 더한다.
- **'뜻 깊이 이해하기'에는 빠알리 원문을 붙이지 않고 한국어로 풀어서만 쓴다**(운영자 결정 2026-12-13). 〔원문〕으로 시작하는 줄은 넣지 않는다(예전 것도 모두 뺌, 2026-12-13). 해설 문장 안의 괄호 원문(예: '완전히 이르러(abhisamāgantvā)')은 빼지 않는다. 우리말 보충 설명 〔풀이〕와 〔이 낱말이 들어 있는 '…'에 대한 해설〕 머리는 그대로 쓴다. 근거가 되는 짧은 원문은 '문법 더 보기'(formNote)의 '주석서 풀이: …' 줄에만 적는다.
- **해석이 갈리는 구절**(운영자 요청 2026-12-13): 주석서가 여러 풀이를 들거나 판본 표기·문법 읽기가 갈리면, '문법 더 보기'에 '【두 가지 읽기】 ① … ② … → 이 앱의 읽기가 이것'으로 근거(책·쪽·단락)와 함께 적고, 주석서 원문은 '뜻 깊이 이해하기'에 풀어서 넣는다. 지금 넣은 곳: 초전법륜경 yampicchaṃ, 오계·팔계 veramaṇī(KhpA 'veramaṇī eva sikkhāpadaṃ' 복합어 ↔ 위방가 띄어 씀·VibhA 0.365, 6차 결집본 쿳다까빠타는 veramaṇī-sikkhāpadaṃ 붙임표), 삼보 공덕 Anuttaro(청정도론 1.201 'Atha vā … ekamevidaṃ atthapadaṃ' — 두 덕/한 덕), 대념처경 ekāyano(DA 2.335~336 '가르침의 방식만 다름'·'단 한 번 가는 길' 풀이 거부), sabbakāyapaṭisaṃvedī(DA 2.354가 청정도론으로 넘김 → Vism 1.265·VismṬ 1.321 '들숨날숨이라는 몸 전체'), 자애경 yāvatāssa vitamiddho(KhpA 0.213~214 두 풀이)·jātu(SnA 2.81 ekaṃsavacana '결단코'), 보배경 ānantarika(KhpA 0.151~152 ṭhitakappī). 보배경 aṭṭha sataṃ은 KhpA 0.152가 '108'(aṭṭhasataṃ) 풀이도 든다 — 아직 카드에 넣지 않음.
- 기초 다지기 '경전 독해'(`basics-data/reading*.ts`)도 구절(segment)에 `cmt: [{ text, src }]`를 넣으면 번역 아래 '📖 뜻 깊이 이해하기'가 나온다(예: DN 16 appamādena sampādetha — DA 2.185, SA 1.204). 이쪽은 `inject-commentary.py`를 거치지 않고 파일에 바로 적는다.
  - 예외: 경 본문 안에 그 낱말을 직접 풀이한 부분(niddesa)이 있으면 그 본문 번역도 넣을 수 있다. 출처는 'DN 22 (대념처경 본문) · 디가 니까야 2권 245쪽'처럼 본문임을 밝힌다(초전법륜경 yampicchaṃ 카드, 운영자 결정 2026-12-13)
  - 같은 낱말이 다른 경에 나오는 **경의 쓰임**(VRI 6차 결집본 경 원문)도 넣을 수 있다. 문장 앞에 '[경의 쓰임]'을 붙이고, 출처는 경 번호(예: 'Snp 3.3 · SN 8.5', 'AN 5.198'), 그 경의 주석·복주석 풀이는 따로 항목으로 적는다. 원문을 그대로 붙이지 않고 우리말로 풀어 쓴다. 예: 축복경 subhāsitā vācā — KhpA + 「잘 말해진 것 경」과 SnA·SA·SṬ + 「말 경」(2026-12-12)

## 1-2. 과 첫머리 '경 제목' 배우기 (운영자 결정 2026-12-13)

- **모든 과(13개)는 첫 intro(단계 0) 바로 뒤에서 제목부터 배운다.** 순서: 제목 카드(`label: '경 제목'`) → 이루는 낱말 카드(`label: '이루는 낱말 · <제목>'`, `formInVerse: <제목>`) → 제목 구절(`{"type": "verse", …, "isTitle": true}`). 낱말 카드의 verseLine은 제목, verseLineKo는 제목 구절 번역과 같게.
- 제목 꼴은 **6차 결집본 제목 그대로**(첫 글자 대문자): Maṅgalasuttaṃ(Khp 5)·Ratanasuttaṃ(Khp 6)·Mettasuttaṃ(Khp 9)·Saraṇattayaṃ(Khp 1)·Anattalakkhaṇasuttaṃ(SN 22.59)·Ādittasuttaṃ(SN 35.28)·Vibhaṅgasuttaṃ(SN 45.8)·Dhammacakkappavattanasuttaṃ(SN 56.11)·Mahāsatipaṭṭhānasuttaṃ(DN 22). 결집본에 제목이 없는 과는 주석서에 쓰인 이름: Pañcasīlaṃ·Aṭṭhasīlaṃ(담마상가니 주석서 202쪽 'Pañcasīlaṃ aṭṭhasīlaṃ dasasīlaṃ'), Ratanattayaguṇā(삼보 공덕, 위방가 주석서 271쪽 ratanattayaguṇānussaraṇena), Namakkāro(나모 땃사, 장로게 주석서 1권 246쪽 'namoti namakkāro').
- `isTitle` 구절은 독송문 외우기·전체 경전 보기(`recite-lines.ts`)에서 뺀다(전체 보기 머리에 제목이 이미 있음).
- 해설: 경 이름은 '경(sutta)' 풀이(디가 니까야 주석서 1권 18쪽 sūcana 등 여섯 뜻)를 suttaṃ 카드와 제목 카드에, 앞말 풀이(maṅgala·ratana·mettā·satipaṭṭhāna·dhammacakka 등)와 주석서가 밝힌 설법 까닭(무아상경 SA 2.256·SṬ 2.227, 불타오름 경 SA 3.9, 도 분별경 SA 3.160, 전법륜경 SA 3.327, 대념처경 DA 2.333~334, 축복경 KhpA 0.75, 삼귀의 KhpA 0.13)을 제목 카드에.
- 과 끝 '…suttaṃ niṭṭhitaṃ'의 제목 카드는 반복 카드가 되므로 이루는 낱말 카드를 빼고, 제목 카드와 같은 해설을 넣는다(축복경·보배경·자애경·대념처경).
- 책갈피로 과를 열 때는 `?step=번호&w=빠알리`로 열고, 카드가 더해져 번호가 밀렸으면 `heal-step.ts`가 가까운 같은 카드를 찾아 연다. 메모(`과:번호`)는 빠알리가 없어 바로잡지 못한다.

## 1-1. 경 번역은 한 곳에서만 (운영자 결정 2026-12-12)

- **과 끝의 '경 전체 번역'과 복습 '독송문 외우기'의 번역은 반드시 같아야 한다.** 둘 다 구절(`verse`) 카드의 `translation` 하나에서 만든다(`suttalog/src/features/recite/recite-lines.ts`의 `buildFull`·`buildLines`). 외우기·전체 보기용 번역을 따로 적어 두지 않는다.
- 그래서 번역을 고칠 때는 **구절 카드의 `translation`을 고친다.** 그 구절의 낱말 카드들이 보여 주는 '경전 속 문장' 번역(`verseLineKo`)도 같은 글로 함께 고친다(구절 전체를 보여 주는 카드라면 글자 하나까지 같게).
- 고친 뒤 `python3 <이 스킬>/scripts/ko_check.py <저장소>/suttalog` → '어긋난 카드 0'이어야 한다.
- 예: 자애경 6게송 '화나게 함이나 적의의 인식으로' → '(몸과 말로) 화나게 하거나 적의의 마음으로'(2026-12-12). 이때 보배경·초전법륜경에서 낱말 카드 쪽 번역이 구절 번역과 어긋난 26장도 구절 번역에 맞췄다.

## 2. 낱말 카드

- 모든 낱말을 빠짐없이 카드로 만든다. 꼴이 다른 같은 낱말(dukkhaṃ/dukkhā/dukkho)도 격·수 설명과 함께 따로 만든다.
- **앞 구절에서 배운 낱말도 구절마다 다시 카드를 넣는다**(후렴 idampi … suvatthi hotu, 보배경 끝 세 게송의 Yānīdha … 등). 이미 배운 낱말을 빼는 것은 설정 '한 번 학습한 단어는 건너뛰기'가 할 일이다. 같은 낱말이라도 구절마다 뜻·쓰임이 다르면(보배경 tathāgataṃ: 붓다=동격, 담마·상가=꾸밈말) 그 자리에 맞는 뜻·문법·주석 해설을 따로 적는다.
  - 점검: `python3 <이 스킬>/scripts/missing_check.py <저장소>/suttalog [과 id]` → 구절마다 빠진 낱말. 채우기: `python3 <이 스킬>/scripts/fill_missing.py <저장소>/suttalog 과id …` (같은 과의 같은 꼴 카드를 옮겨 와 낱말 순서 자리에 끼우고, 해설 json 단계 번호를 밀어 맞춤). **반복 낱말 카드에는 이루는 낱말 카드를 붙이지 않는다** — 이루는 낱말 카드는 그 복합어·연성어가 처음 나온 자리에만 둔다(운영자 결정 2026-12-12: 채우면서 넣었던 이루는 낱말 1,118장을 다시 뺌. 그 전부터 손으로 넣어 두었던 반복 카드 뒤 이루는 낱말 78장(보배경 후렴 idampi·suvatthi 등 74, 대념처경 panassa 2, 도 분별경 sammāsati 2)도 뺌). 점검: `python3 <이 스킬>/scripts/repeat_parts_check.py <저장소>/suttalog` → 합계 0. 반복 카드라도 문맥에 따라 주석서 풀이가 다르면 그 자리 해설은 머리 카드(commentary json)에 따로 넣는다(보배경 끝 세 게송의 Tathāgataṃ: 붓다·담마·상가마다 KhpA·UdA 풀이가 다름). 보배경 붓다 게송 Tathāgataṃ의 이루는 낱말은 tathā · āgataṃ(오신) · gataṃ(가신) 세 장 — 주석서(KhpA 0.164)가 두 뜻으로 모두 풀이하기 때문(2026-12-12). 채우기는 낱말(teach) 카드만 넣고 문제 카드는 넣지 않는다. 앱이 낱말 카드 8장마다·구절 뒤에 저절로 만드는 확인 문제는 **과 안에서 그 낱말(같은 꼴)이 처음 나온 카드로만** 묻는다 — 반복 낱말 카드나 '건너뛰기'로 화면에 안 나온 카드는 묻지 않는다(`learn-extras.ts`의 `firstOccurrenceAllow`, 운영자 결정 2026-12-12). 8장째 뒤에 남은 낱말 카드가 3장보다 적으면 중간 문제를 넣지 않고 구절 끝에서 함께 묻는다(오계 다섯째 계 samādiyāmi 한 장만 남던 문제, `midCheckpoints`의 `MIN_TAIL`, 2026-12-12). 돌린 뒤 옮겨 온 카드의 뜻·격이 그 구절 문맥에 맞는지 눈으로 보고, 맞지 않는 낱말은 스크립트의 `SPECIAL`에 그 과용 카드를 따로 적는다.
  - 예: 축복경 후렴 maṅgalamuttamaṃ은 첫 질문 게송(brūhi …)에서만 목적격이고, 1~10게송의 'etaṃ maṅgalamuttamaṃ'에서는 etaṃ의 서술어라 **주격**으로 따로 씀(2026-12-12)
  - 예: 불타오름 경 ādittaṃ·ādittā·āditto는 주어 성·수에 따라 꼴이 바뀌므로, 옮겨 온 카드의 설명 줄(누구의 서술어인지)과 ādittā의 성(saddā·gandhā·dhammā 남성 복수, rūpā·phoṭṭhabbā 중성 복수, jivhā 여성 단수)을 구절마다 고쳐 씀(2026-12-12)
  - 예(2026-12-12 긴 경): 옮겨 온 카드는 '구절마다 맞는지' 꼭 본다 — ayaṃ vuccati … X의 ayaṃ은 X의 성(sammādiṭṭhi·sammāvācā·jāti·jarā 여성, 나머지 남성), katamo/katamā 설명의 묻는 명사, santaṃ·asantaṃ·anuppannassa·uppannassa·pahīnassa는 뒤 명사의 성(thinamiddha·uddhaccakukkucca·saṃyojana 중성, vicikicchā 여성), ime cattāro satipaṭṭhāne … bhāveyya는 목적격, 'Tiṭṭhantu, bhikkhave, X'의 X는 주어(주격)이고 뒤 bhāveyya X는 '동안'(목적격), 끝맺음 bhikkhū … abhinanduṃ은 주격, bhagavato bhāsitaṃ의 bhagavato는 소유격, 경 첫머리가 아닌 viharati는 '머문다'(현재 뜻), dukkhaṃ은 vedanaṃ을 꾸미는 자리 말고는 명사(tampi dukkhaṃ은 서술어 형용사), Ye keci saṅkhārā 구절의 꾸밈말은 남성 복수
  - fill_missing.py는 머리 카드가 없으면 그 낱말이 원문에 이어서 나오는 구절 카드를 옮기고, 이미 넣은 카드가 덮는 낱말은 건너뛴다. 옮긴 이루는 낱말 카드의 머리 카드가 없으면 홀로 선 카드로 바꾸고(label·formInVerse·'안에 들어 있어요' 줄 지움), formInVerse가 그 구절에 없으면 지우거나 머리 카드 낱말로 맞춘다
  - 진행: 2026-12-12 모든 경 과 완료 — 짧은 과 6개 135장, 불타오름 경 125장, 도 분별경 135장, 무아상경 211장, 초전법륜경 604장, 대념처경 2,198장. 새 경 과를 만들 때도 missing_check.py가 0이어야 한다
  - 반복 카드 자리 해설 보충 진행(주석서가 그 자리에서 따로 풀이한 것만 넣고, '앞과 같다(vuttanayeneva·sesaṃ vuttanayameva)'뿐인 자리는 비워 둠): 2026-12-12 보배경 Tathāgataṃ, 짧은 과 끝 — 축복경 1~10게송 etaṃ(그 게송 축복들을 묶어 가리킴)·maṅgalamuttamaṃ(KhpA가 게송마다 센 축복 수와 이름), 자애경 yeva·ye(diṭṭhā vā ye va adiṭṭhā 둘씩 세 쌍)·sabbasattā(KhpA 0.209: 앞 게송 끝 말을 모든 묶음에 이어 읽음)·끝 게송 aparimāṇaṃ(KhpA 0.212), 삼보 공덕 'esa Bhagavato sāvakasaṅgho'(Vism 1.212). 삼귀의·오계·팔계의 반복 낱말은 주석서가 '같은 방법'이라고만 해 넣지 않았으나, 오계·팔계 둘째 계부터의 samādiyāmi 카드(오계 4장·팔계 7장)에는 운영자 결정(2026-12-13: 뜻이 같은 반복 카드는 첫 카드와 똑같은 해설)으로 첫 카드의 KhpA 0.15 해설을 그대로 넣음. 보배경(29장): 4~15게송 후렴 idampi마다 KhpA가 그 게송에서 '이것'이 가리키는 덕(evaṃ … guṇaṃ nissāya saccavacanaṃ payuñjati)과 13·14·15게송의 이어 읽기(kevalaṃ pana … evaṃ yojetabbaṃ), 5게송 dhamme(도의 법), 13·14게송 buddhe(buddhādhiṭṭhāna), 그 밖에 KhpA가 그 자리에서 다시 푼 va·paṇītaṃ·kiñci(2곳)·tena·Ye(2곳)·Te/te(3곳)·amataṃ·Kiñcāpi·Tathūpamaṃ·dhammavaraṃ. 후렴의 ratanaṃ·paṇītaṃ·etena·saccena·hotu·saṅghe, 9게송 ariyasaccāni(KhpA 'vuttanayameva'), 끝 세 게송(Sakka, 'sesaṃ vuttanayameva')은 비워 둠. 무아상경(17장, 2026-12-12): SA(2.256)는 'sesaṃ sabbattha vuttānusāreneva', 율장 복주(사랏타디빠니 3.183~190)는 'vedanādīsupi eseva nayo'라 느낌·인식·형성·의식 대목의 반복(attā abhavissa…, Taṃ kiṃ maññatha…)은 비워 둠. 넣은 곳: 물질 대목 attā(행위자·느끼는 자·스스로 지배하는 자아)·Yasmā ca kho 문장의 anattā(드러난 병듦으로 무아를 밝힘)·rūpe(지배력이 미치지 않음, Sārattha 3.183), Tasmātiha의 Rūpaṃ(범위 한정, Vism 2.102), Yā kāci vedanā 대목(느낌은 흐름·순간으로 과거 등, 안·밖은 자기·남, 거칢·미세함은 종류·성품·사람·세간 네 기준, 저열=거침, 멂·가까움은 성질의 같고 다름, Vism 2.104~106), Ye keci saṅkhārā의 saṅkhārā(느낌 풀이를 따름, Vism 2.106 saññādīnampi evameva), 끝맺음 Attamanā·bhagavato(범천의 목소리)·abhinanduṃ(따라 기뻐함·받아들임, Sārattha 3.190). 처음 나온 카드라도 해설이 비어 있던 그 대목 카드(attā·느낌 대목·Attamanā·abhinanduṃ)를 함께 채움. 도 분별경(62항목, 2026-12-12): SA(3.160~164)·SṬ(2.399~402)가 설법 첫머리 이후 '앞과 같다'뿐인 반복(Katamo ca·ayaṃ vuccati·정진 네 대목의 chandaṃ janeti … padahati, 선정 뒤쪽 viharati 등)은 비워 둠. 넣은 곳: 'Katamā ca … sammādiṭṭhi?'(다른 방식으로 다시 나눔), 사성제 앎(일어남=네 가지, 소멸·도=명상 없이 세 가지, 깊어서 보기 어려움 비유), abyāpāda·avihiṃsāsaṅkappo(SṬ가 '같은 방법'을 옮겨 적은 풀이), 선법 anuppannānaṃ(아직 얻지 못한)·uppannānaṃ(이미 얻은 — 불선법 uppannānaṃ 카드에 섞여 있던 것을 옮김), 끝맺음 sammāvāyāmo·sammāsati(도의 순간 하나, pāripūriyā에 붙어 있던 것을 옮김)·sammāsamādhīti(앞은 세간·뒤는 출세간), 느낌·마음·법 대목 loke(MA 1.251: 몸에서 버린 이는 다른 데서도 버렸지만 사람·마음 순간마다 다르기에 거듭 말함), citte·cittānupassī·dhammesu·dhammānupassī(MA 1.250~251), 선정 정형구 vivicca·akusalehi·dhammehi·savitakkaṃ·savicāraṃ(vitakka·vicāra 정의)·초선 viharati·dutiyaṃ/tatiyaṃ/catutthaṃ jhānaṃ·cetaso·ekodibhāvaṃ·avicāraṃ·제3선 sampajāno·yaṃ·taṃ·satimā·ācikkhanti·sukhavihārīti·제4선 Sukhassa·dukkhassa·pubbeva·atthaṅgamā(Vism 1.136~163). 불타오름 경(12장, 2026-12-12): SA(3.9 'sesaṃ vuttanayameva')·율장 복주(사랏타디빠니 3.210 'Sotaviññāṇādīsupi eseva nayo', 3.212 'Sesamettha vuttanayameva')라 처음엔 귀·코·혀·몸 대목의 반복을 비워 두었으나, 운영자 요청(2026-12-13)으로 경의 모든 ādittaṃ·ādittā·āditto 카드(Kena ādittaṃ의 āditta’nti 포함)에 '앞과 같다' 근거 + 열한 가지 불 목록(경 본문, 상윳따 니까야 2권 251쪽) + 왜 불인가(Sārattha 3.211~212)를 넣음. 염오 대목 nibbindati 반복 6장·Nibbindaṃ·vimuccati·vimuttasmiṃ·vimuttaṃ에도 무아상경 해설(율장 복주석서 Sārattha 3.189: 염오=나오게 하는 위빳사나, 빛바램=네 가지 도, 해탈=네 가지 과, 해탈했다는 앎=반조의 지혜)을 '이 경 주석서는 앞과 같다고만 함'이라는 근거와 함께 옮겨 넣음. 끝맺음 bhagavā·bhikkhū는 비워 둠. 넣은 곳: 눈 대목 ādittaṃ(감성의 눈을 들어 말씀하심, 열한 가지 불로 하나의 불길)·ādittā·āditto(Sārattha 3.210), 눈 대목 vedayitaṃ(받아들임·조사·결정·속행의 느낌, 함께 생김·강한 의지 조건, SA 3.5·Sārattha 3.210), 마노 대목 dhammā(법이라는 대상)·vedayitaṃ(전향과 함께하는 속행의 느낌, 또는 전향과 함께한 바왕가로 보는 다른 풀이, SA 3.5·Sārattha 3.210), jarāya·maraṇena(태어남 등 셋은 괴로움의 토대로 태움)·paridevehi·dukkhehi·domanassehi·upāyāsehi(슬픔 등이 태움은 분명함, Sārattha 3.212). 초전법륜경(2026-12-13, 해설 원본 78항목): SA(3.327~329)는 짧고 'Sesamettha … heṭṭhā tattha tattha vuttameva'라 율장 복주석서 사랏타디빠니(3.168~183, 이 경 해설)를 주로 씀. 비워 둔 곳: Katamā ca sā·Ayaṃ kho sā 대목의 cakkhukaraṇī~saṃvattati 반복, 열두 모습 대목의 Taṃ·kho·panidaṃ·me·pubbe·ananussutesu·cakkhuṃ udapādi 등 반복, 신들의 외침 대목(땅의 신~범천)의 반복 전부, 끝맺음 bhagavā·bhikkhū. 넣은 곳: 반복 카드 — sā(Ayaṃ kho sā: 네 출세간 도를 묶은 길, 3.170), 네 진리 첫머리 Idaṃ 셋(일어남·소멸·길의 진리를 보이시려고, 3.176~178), dukkho(싫은 것과 만남·좋아하는 것과 헤어짐이 괴로움의 토대, 3.174~175), tampi dukkhaṃ(얻을 수 없는 바람, 3.175), pañcupādānakkhandhā dukkhā(처음·중간·끝 괴로움, 바닷물 한 방울, 3.175~176), seyyathidaṃ(갈애 셋으로 나눔, 3.176), Yo(원인의 소멸로 말씀하신 까닭·사자와 개 비유, 3.177), 넷째 진리 ariyasaccaṃ(진리의 뜻, 3.178~179), 넷째 진리 sammāvāyāmo·sati·samādhi('vuttanayameva'라 중도 대목 풀이 옮김), 열두 모습 Idaṃ(진리에 대한 앎), 깨달음 공언 paccaññāsiṃ(3.180). 비어 있던 처음 카드 — paṭipadā·ñāṇakaraṇī·Katamā·Ayaṃ·sammāvāyāmo·sammāsati·sammāsamādhi·Idaṃ(네 진리 시작)·dukkhaṃ(du+khaṃ)·ariyasaccaṃ·byādhipi(위방가에 없음)·sampayogo·vippayogo·dukkhasamudayaṃ(saṃ+u+aya)·taṇhā(왜 갈애만)·dukkhanirodhaṃ(ni+rodha)·dukkhanirodhagāminī·pariññeyyaṃ 등 할 일에 대한 앎 넷·pariññātaṃ 등 해 마침에 대한 앎 넷(SA 3.328)·Yāvakīvañca·Ñāṇañca(반조의 지혜)·veyyākaraṇasmiṃ·bhaññamāne·yaṃ kiñci samudayadhammaṃ…·Pavattite(SṬ 2.541)·khaṇena(SṬ 2.541). 덧붙인 곳: upasamāya·nibbānāya(남음 있는·남음 없는 열반), maraṇampi(근심 등이 이 경에 없음), dhammesu(이 경에서는 네 진리의 법), anuttaraṃ sammāsambodhiṃ(제자의 아라한도는 위없는 깨달음이 아님), virajaṃ vītamalaṃ. 대념처경(2026-12-13, 해설 원본 285항목 추가): 디가 니까야 주석서(DA 2.351~395)를 기준으로 썼고, 「싫은 이들과 만남·사랑하는 이들과 헤어짐」은 DA에 풀이가 없어 위방가 주석서(VibhA 0.100~101), 선정 정형구는 도 분별경과 같은 청정도론 풀이를 옮김. 넣은 곳: 각 장 끝 '…pabbaṃ' 카드(그 장을 파악하는 마음챙김 = 괴로움의 진리 … 벗어나는 문, DA가 장마다 따로 적음), 느낌·마음·장애 후렴의 ajjhattaṃ·bahiddhā·samudaya/vaya(장마다 파악 대상과 일어남의 원인이 다름), 선반공·자루·소 잡는 이 비유 맞추기(evameva 등), 자세 장 pajānāti(수레 비유)·서고 앉고 누움, 묘지 2~9장 evaṃbhāvī(DA: 장마다 그 모습에 맞추어 적용), 손뼈 풀이를 옮긴 발뼈~두개골, 느낌(찟딸라 산 장로·다른 앎의 방식), 장애 다섯마다 uppādo·pahānaṃ(여섯 가지)·anuppādo(어느 도로), 감각장소 열 가지 족쇄가 일어나는 모습·어느 도로 끊기는지, 깨달음의 요소 일곱마다 uppādo(SN 46.51 + 4·7·11·11·7·11·5 가지 원인)·pāripūrī(아라한도), 깨달음의 요소에서 santaṃ(얻어서 있는, 장애의 santaṃ과 다름), 괴로움의 진리 낱말 풀이(태어남~절망), 갈애가 일어나는 곳(눈 등을 보석 창 등으로 여김)·소멸(쓴 박·도둑 비유), 도의 진리(앞 단계에선 여럿, 도의 순간엔 하나), 스물한 가지 명상주제·tiṭṭhantu·끝 ekāyano. 비워 둔 곳: 반복 정형구(puna caparaṃ, idha bhikkhu, kāye kāyānupassī …), 후렴의 '앞과 같다' 부분(atthi … panassa 이하), 몸 장 후렴(낱말 카드 없음), 장애·감각장소·깨달음의 요소 둘째 이후의 공통 낱말, 서른두 가지 부분·네 요소의 비유 속 반복, 갈애 장의 viññāṇa~vicāra 대목, 소멸의 진리 반복 대목, 일곱 해~보름 반복. 모든 경 과 끝. 해설 없는 반복 카드 목록은 `lesson-data-*.ts`에서 같은 과 앞에 이미 나온 낱말(이루는 낱말 제외) 중 `cmt`가 없는 카드
- 구절 화면에서 낱말을 누르면 아래에 뜻 쪽지가 뜬다. 쪽지는 **그 낱말 자체 카드 → 같은 낱말의 이루는 낱말 카드 → 그 낱말 안에 든 카드(formInVerse)** 순서로 찾는다(`learn-extras.ts`의 `findTeach`). 그래서 dosagginā를 누르면 끝 낱말 agginā가 아니라 dosagginā 카드가 나온다. 색칠(highlight)되지 않은 낱말(ādittaṃ 등)도 누르면 소리와 쪽지가 나온다(운영자 결정 2026-12-13).
- 복합어·연성어·구절 카드 뒤에는 그것을 이루는 낱말 카드가 빠짐없이 있어야 한다.
  - 이루는 낱말 카드는 **경전 속 실제 꼴**로 쓴다(ekaputtamanurakkhe → ekaputtaṃ, anurakkhe). 원형은 '문법 더 보기'에서 설명한다.
  - 소유 복합어의 끝 낱말을 경전 속 꼴로 보여 줄 때(sumanā → manā)는 명사라도 형용사처럼 '~을 지닌'으로 푼다(manā 마음을 지닌, vaco 말을 지닌).
  - 의역한 뜻 뒤에 직역을 함께 적는다. 앞말이 과거분사인 소유 복합어는 '~을 지닌' 직역: diṭṭhapadassa '[열반의] 경지를 본 자의 (직역: 보여진 경지를 지닌 이의)', 끝 낱말 카드는 경전 속 꼴 padassa '경지를 지닌 이의'; khīṇabījā '종자 다한 (직역: 다한 종자를 지닌 이들)', vītarāgo '탐욕이 사라진 (이) (직역: 사라진 탐욕을 지닌 이)'. 과거분사가 든 격한정 복합어는 수동 직역: adinnādānā '도둑질로부터 (직역: 주어지지 않은 것을 가짐으로부터)', kataññutā '은혜 앎 (직역: 행해진 것을 앎)'. 이루는 낱말의 타동사 과거분사는 수동으로 쓴다(adinna 주어지지 않은).
  - 단 끝소리 ṃ이 뒤 자음 때문에 ñ·ṅ 등으로 바뀐 꼴(kiñci의 kiñ)은 카드에 **원래 꼴 kiṃ(낑)**으로 쓰고, 바뀐 까닭은 '문법 더 보기'에서 설명한다(운영자 결정, 2026-12).
  - 긴 구절 뒤 낱말 카드는 원문 순서대로 둔다. 같은 낱말 카드가 겹치면 뒤의 것을 없앤다.
  - 단 여러 줄짜리 구절 안에서 같은 낱말이 줄마다 되풀이되면(삼귀의 'Dutiyampi Buddhaṃ/Dhammaṃ/Saṅghaṃ saraṇaṃ gacchāmi'의 Dutiyampi·saraṇaṃ·gacchāmi) 나오는 자리마다 카드를 넣는다. 둘째 줄부터는 반복 카드라 이루는 낱말 카드를 붙이지 않는다(운영자 결정 2026-12-13). `lesson_check.py`는 구절에 나온 횟수까지는 겹침으로 보지 않는다.
- **카드 위 그림(`icon`)은 낱말 뜻에 맞는 그림 문자**로 한다(dhīvara 어부 🎣, kesa 머리카락 💇, gīvā 목 🦒). 운영자 결정(2026-12-08)
  - 이루는 낱말 카드도 🧩 대신 뜻 그림을 넣는다(운영자가 🧩를 뜻 표시로 알아보지 못하고 나뭇잎처럼 보였다고 함). 같은 낱말이 다른 카드에 이미 있으면 그 그림을 그대로 쓴다.
  - 과 끝에 이루는 낱말을 원형으로 한 번 더 모은 '복합어 분해' 같은 묶음은 두지 않는다(이루는 낱말 카드와 겹침). 원형 설명·주석서 해설은 앞의 이루는 낱말 카드로 옮긴다. 오계 과에서 이렇게 정리함(2026-12-11)
  - 문법 낱말(그리고·또는·~라고 등)은 가까운 뜻 그림(🔗 ➕ 🔀 💬)을 쓴다. 숫자는 1️⃣~🔟, 여덟 번째는 8️⃣처럼 숫자를 맞춘다.
  - 팔정도 낱말은 ①~⑧ 번호 대신 그림: 견해 👓·사유 💭·말 💬·행위 🤲·생계 🌾·정진 💪·마음챙김 🧘·삼매 🎯
  - 📍는 장소 낱말(idha·bārāṇasiyaṃ·처소격 문법)에만 쓴다. ṭhāna(원인·토대)는 🧱. 같은 낱말은 꼴이 달라도 같은 그림(atipāta 🔪, ādāna 🤲, ācāra 🚶, vāda 💬, kāma 💋)
  - 경전 앱 문법 카드(`teach-grammar`)도 `"icon"`으로 내용에 맞는 그림을 넣는다(계의 구조 🙏, 목적격 🎯, 처소격 📍, 도구격 🛠️, 귀의문 💎, 원망형 🌠, 진실 서원 ✨). 없으면 📐가 나온다(운영자 결정 2026-12-08)
  - 빠알리 프라이머 문법 카드(`teach-grammar`, `primer/src/features/grammar/lesson-*.ts`)도 108장 모두 `icon`을 넣었다(주격 🙋·목적격 🎯·도구격 🛠️·여격 🎁·탈격 ↩️·소유격 🔑·처소격 📍·호격 📣, 미래형 🔮·과거형 ⏪·명령형 📢, 연성 탈락 ✂️·변화 🔄, 자음은 발음 자리 그림). 새 문법 카드를 넣을 때도 `icon`을 함께 넣는다
  - 빠알리 프라이머 문법 카드의 설명이 길면 `explanation`에는 핵심만 짧게 쓰고, 전체 설명은 줄이거나 지우지 말고 `detail`에 그대로 둔다. 카드에 '자세히 알아보기' 단추가 생겨 누르면 펼쳐진다. 단순 화면에서는 핵심 다음에 전체 설명을 이어서 읽는다(운영자 결정 2026-12-12, 첫 적용: 19과 과거분사 카드 3장)
- **격은 문맥에 맞게 하나만 적는다.** 중성 -aṃ처럼 주격·목적격 꼴이 같아도 '주격·목적격'을 함께 쓰지 않고, 그 문장에서의 격 하나를 고른다(예: Na ca khuddamācare kiñci의 kiṃ은 khuddaṃ과 같은 자리라 목적격). 문법 칸에 고른 격, 설명 칸에 왜 그 격인지 한 줄을 적는다. 다른 격(여격·소유격, 도구격·소유격 등)도 같다. 실제로 두 가지로 읽히는 경우만 두 격을 쓰고 '(두 가지로 읽음)'과 각각의 풀이를 적는다(예: Evaṃ me sutaṃ의 me, 대념처경 aññena hatthaṭṭhikaṃ…의 뼈 이름). 복합어 앞말처럼 격이 없는 것은 격을 적지 않는다. 빠알리 프라이머의 격변화 표는 문맥이 없으니 그대로 둔다(운영자 결정, 2026-12).
- **꼴은 처소격인데 주격으로 쓰인 -e(남성 -a 명사 주격 -o 대신 -e)**는 문법 칸에 꼴대로 '처소격 (주격으로 쓰임)'을 적고, 뜻 칸에 꼴의 뜻과 실제 뜻을 함께 적는다: 보배경 Vanappagumbe '숲 덤불에서 (=> 숲 덤불이)', 이루는 낱말 pagumbe '덤불에 (=> 덤불이)', 꾸밈말 phussitagge도 같은 격. '문법 더 보기'에 주격으로 읽는 근거를 적는다 — 『목갈라나 문법』 2.110 Kvace vā 풀이(94쪽, 이 구절이 예문), 『삿다니띠』 빠다말라 166쪽(처소격 견해 반박), 쿳다까빠타 주석서 160~161쪽(vanappagumbo를 vanappagumbe라 말함), 장로게 주석서 1권 84쪽·빠띠삼비다막가 주석서 1권 13쪽(paccatte bhummavacanaṃ). 운영자 결정 2026-12-12
- **경전 속 꼴로 나온 낱말은 문법 칸에 격·수를 반드시 적는다**(운영자 결정 2026-12-12). 예: maraṇaṃ → '중성명사, 단수 주격', apāyehi → '남성명사, 복수 탈격', jātipi의 jāti → '여성명사, 단수 주격', 대명사가 붙은 꼴도 etadavoca → '대명사 (etaṃ, 중성 단수 목적격) + 동사'. 격은 문맥에 따라 하나만 고르고, 해석이 정말 갈릴 때만 둘을 쓴다. 복합어 앞자리(어간 꼴, kāya·dhamma 등)는 격이 없으니 적지 않는다.
- 뜻 칸과 문법 칸을 나눈다. 뜻 칸에 문법 설명을 중복해 넣지 않는다.
- **문법 칸(grammar)에는 품사·성·수·격 같은 짧은 문법 이름만 적는다**(운영자 결정 2026-12-13). 능동·수동의 까닭, 주석서 풀이, 문법서·주석서·경 번호 같은 **문헌 출처는 문법 칸에 넣지 않고 '문법 더 보기'(formNote, 화면의 'ⓘ 문법 설명 보기')로 보낸다.** 예: sampanno → 문법 칸 '과거분사, 남성 단수 주격', 문법 더 보기 '· 자동사라 능동 뜻으로 읽어요 (근거: 목갈라나 문법 5.59)'. 점검: `python3 <이 스킬>/scripts/grammar_field_check.py <저장소>` → 0장이어야 한다.
  - 'X의 끝 낱말', 'bhavaṃ 수식', '술어'처럼 **문헌 출처가 없는 짧은 설명은 문법 칸에 둬도 된다**(운영자 결정 2026-12-13).
  - **예외: 기초 다지기 카드(`suttalog/src/features/lessons/basics-data/`)**는 따로 문법 설명 칸이 없으므로 문법 칸의 설명·출처를 그대로 둔다(운영자 결정 2026-12-13). 형용사 뜻은 '~의' 대신 '~인'(sumanā 기쁜 마음인).
- **형용사 뜻은 명사처럼 보이지 않게 쓴다**(운영자 결정 2026-12-12). 문법 칸이 형용사(대명형용사·-in 형용사 포함)이면 뜻 칸 맨 앞은 꾸미는 꼴(~인·~한·~는·~ㄴ)로 쓴다: seṭṭho '최고'(X) → '최고인, 가장 뛰어난', vara '최고, 뛰어난 것'(X) → '최고인, 뛰어난', varaṃ '최고인, 뛰어난'. 경전에서 명사처럼 쓰인 자리면 꾸미는 꼴을 먼저 적고 그 뒤에 쓰인 뜻을 잇는다: anuttaro '위없는, 위없는 분', kāyānupassī '몸을 관찰하는, 몸을 관찰하는 자', viññū '지혜로운, 지혜로운 이들이', sabbaṃ '모든, 모든 것'. 부사처럼 쓰인 자리(avidūre 멀지 않은 곳에, yathābhūtaṃ 있는 그대로)와 서수(첫 번째)는 그대로 둔다. 형용사가 아닌 낱말(jaṅgha 정강이 등)에 '형용사'가 잘못 붙어 있으면 문법 칸을 고친다.
- **형용사·분사 뜻은 동사처럼 쓰지 않고 형용사처럼 쓴다**(운영자 결정 2026-12-13, 두 앱·모든 과). 문법 칸이 형용사·과거분사·현재분사·미래수동분사이면 뜻 칸은 꾸미는 꼴로 쓴다: 과거분사 '닦아진·버려진·간·다한'(닦아졌다·버려졌다·끝났다 X), 현재분사 '불타는·머무는'(불타오르고 있다 X), 미래수동분사 '닦여야 할'. 문장에서 서술어로 쓰인 자리(Khīṇā jāti, bhāvitaṃ, '…suttaṃ niṭṭhitaṃ' 등)라도 뜻 칸은 꾸미는 꼴만 적는다: '다한', '끝난', '닦아진' — '(=> 다했다)'를 덧붙이지 않는다. 문장 속 뜻은 아래 경전 구절 번역이 보여 주기 때문이다(운영자 결정 2026-12-13). 대신 그 카드의 '문법 더 보기'(formNote)에 왜 동사처럼 옮기는지 한 줄을 넣는다(운영자 결정 2026-12-13): '· 여기서는 문장을 끝맺는 말(서술어)로 쓰였어요. 빠알리어는 ‘~이다’(hoti·atthi)를 흔히 생략해서, 과거분사가 주어 jāti(여성 단수)와 성·수·격을 맞춘 채 문장을 끝맺어요. ‘태어남은 다한 (것이다)’를 번역에서는 ‘태어남은 다했다’로 옮겨요.' — 주어·성·수와 번역을 그 구절에 맞게 바꾸고, 능동 근거 줄(· 자동사라 …)은 그 아래 끝 줄에 둔다. 명사로 쓰인 것(과거분사에서 온 명사, 행위명사)과 절대분사는 이 규칙 밖이다. 점검: `python3 <이 스킬>/scripts/adjective_meaning_check.py <저장소>` → 0장이어야 한다.
- **목적어로 쓰이는 소유격**(운영자 결정 2026-12-12, 두 앱·모든 과): 행위를 나타내는 명사가 받는 소유격이 그 행위의 대상이면 뜻 칸에 목적어 풀이를 함께 적는다 — '어리석은 자들의 (=> 어리석은 자들을)'. 문법 칸은 '소유격' 그대로, 받침에 따라 을/를. gloss-extra.ts의 같은 꼴(ñātakānañca 등)도 똑같이.
  - 해당: asevanā ca bālānaṃ·paṇḍitānañca sevanā·pūjā ca pūjaneyyānaṃ·puttadārassa saṅgaho·ñātakānañca saṅgaho·samaṇānañca dassanaṃ·ariyasaccāna dassanaṃ(축복경), sokaparidevānaṃ samatikkamāya·ñāyassa adhigamāya·nibbānassa sacchikiriyāya·āyatanānaṃ paṭilābho·kaḷevarassa nikkhepo·uppannassa … pahānaṃ·uppannānaṃ … dhammānaṃ pahānāya·sukhassa/dukkhassa pahānā(대념처경·도 분별경), devamanussānaṃ satthā(삼보 공덕, '=> 신과 인간들을 [가르치는]').
  - 해당 아님(소유격이 주어 쪽): sattānaṃ visuddhiyā, dukkhadomanassānaṃ atthaṅgamāya, anuppannassa … uppādo, pahīnassa … anuppādo, khandhānaṃ pātubhāvo·bhedo, āyuno saṃhāni, vitakkavicārānaṃ vūpasamā, pītiyā virāgā, rūpassa samudayo. 이런 곳은 고치지 않는다.
  - 한 카드의 문장에 두 쓰임이 섞이면 어디서 목적어인지 적는다: kāmacchandassa '감각적 욕망의 (버림 앞에서는 => 감각적 욕망을)'(uppādo·anuppādo 앞에서는 주어 쪽), taṇhāya '갈애의 (버림·놓아 버림 앞에서는 => 갈애를)'(virāganirodho 앞에서는 주어 쪽). 소유격이 도구격과 갈리는 자리(… sambojjhaṅgassa bhāvanāya pāripūrī)는 두지 않는다.
  - 꾸밈말 소유격(uppannānaṃ '일어난', pāpakānaṃ '악한')은 '~의'가 없는 뜻이라 붙이지 않고, 꾸밈받는 명사(dhammānaṃ)에만 붙인다.
- 현재형 동사가 지난 일을 말할 때(경 첫머리 'Ekaṃ samayaṃ bhagavā … viharati' 등)는 뜻 칸을 '머무신다 (=> 머무셨다)'처럼 적고, 문법 더 보기에 과거의 뜻으로 쓴 현재형(주석서 atītatthe vattamānavacanaṃ, SA 3.165 / 『삿다니띠』 kālavipallāsa)임을 밝히고, 산스끄리뜨 viharati sma와 비교하는 참고 줄을 단다(sma가 생략됐다고 단정하지 않음). 문법 칸은 '현재' 그대로. 현재의 뜻으로 쓰인 같은 동사(kāye kāyānupassī viharati 등)는 바꾸지 않는다(운영자 결정, 2026-12-12)
- Namo tassa … 는 동사가 없는 문장: Namo 카드 문법 더 보기에 atthu(있기를) 생략 풀이와 근거(DN 32 'Vipassissa ca namatthu' 디가 니까야 3권 159쪽, 장로게 주석서 1권 246쪽 'namo atthu, taṃ namāmi')를 적는다. bhavatu·hotu는 6차 결집본에서 namo와 함께 쓰인 예를 찾지 못했음. '있기를'이 바람이 아니라 바치는 말투라는 설명(Khp 7 Idaṃ vo ñātīnaṃ hotu, 장로게 주석서 taṃ namāmīti attho)도 함께 둔다(운영자 결정 2026-12-13)
- 현재형 동사가 다짐·권유로 쓰일 때(삼귀의 gacchāmi, 오계·팔계 samādiyāmi '받들겠습니다', yassadāni tvaṃ … kālaṃ maññasi)도 문법 칸은 꼴대로 '현재'. 문법 더 보기에 ① 1인칭 단수 -mi는 명령형 어미와 꼴이 같지만(『깟짜야나 문법』 423·424) 주석서가 현재형으로 풀이함(KhpA 0.10 gacchāmi bhajāmi…, KhpA 0.15 sammā ādiyāmi) ② 말하는 그때 이루어지는 일(귀의 = 그렇게 일어나는 마음, KhpA 0.7) ③ 현재에 가까운 일도 현재(『빠요가싯디』 6편 74 규칙 풀이 Vattamānasamīpañca vattamānanti vuccati, 미얀마판 215~216쪽)를 적는다. maññasi는 2인칭 단수 현재(명령형이면 -hi), 주석서 upacāravacana·karohi 풀이(디가 니까야 주석서 1권 135쪽). 삼귀의 과 문법 카드 '현재형으로 하는 다짐·권유'에 전체 설명이 있다(운영자 결정 2026-12-13)
- **형용사도 꾸미는 명사에 맞춰 성을 적는다**(운영자 결정 2026-12-12). 형용사·분사·수사·지시/관계/의문/부정대명사처럼 꾸미는 명사에 따라 꼴이 바뀌는 낱말은 문법 칸에 성·격·수를 함께 적는다. 성은 경전 문장에서 그 낱말이 꾸미는 명사(또는 가리키는 것)를 찾아 정한다. 예: 자애경 thāvarā → pāṇabhūtā를 꾸미니 '형용사, 남성 복수 주격', asambādhaṃ → 주석서(KhpA: taṃ mānasaṃ … asapattanti vuccati)대로 mānasaṃ을 꾸미니 '중성 단수 목적격', sāmisaṃ → vedanaṃ을 꾸미니 '여성 단수 목적격'. 사람을 가리키면 남성(sakko·suvaco 등 자애경 덕목), evaṃ vutte·abhikkante처럼 꾸밀 명사 없이 쓰인 절대 처소격·부사적 꼴은 중성. 1·2인칭 대명사(ahaṃ·tvaṃ·me·te)는 성이 없으니 적지 않는다. 꼴이 성에 따라 안 바뀌는 수사(pañca·cha·satta·aṭṭha)도 꾸미는 명사의 성을 적고 '(성에 따라 꼴이 바뀌지 않음)'을 붙인다. 문맥이 없는 프라이머 수사·대명사 카드는 '(남성·여성·중성 꼴이 같음)'처럼 적는다.
- **성이 두 가지인 명사는 그 구절에서 쓰인 성을 적는다**(운영자 결정 2026-12-12). mana(s)는 빠알리어에서 남성·중성으로 모두 쓰인다. 불타오름 경 'Mano āditto'는 서술어 āditto(중성이면 ādittaṃ)로 보아 남성: '남성명사 (manas, -as 어간), 단수 주격'. '-o로 끝나서 남성처럼 맞췄다'처럼 끝소리 모양으로 일치를 설명하지 않는다(서술어는 주어의 성에 맞춤). 성을 가릴 근거가 없는 자리(대념처경 'mano loke piyarūpaṃ'처럼 서술어가 명사인 곳, 복합어 앞자리)는 그대로 둔다.
  - **확고한 근거가 없으면 두 성을 함께 적는다**(운영자 결정 2026-12-12). 예: 축복경 Tapo → '남성/중성명사 (tapas, -as 어간), 단수 주격'. 설명 칸에 양쪽 근거를 함께 적는다 — 남성: 『삿다니띠』 빠다말라가 manogaṇa(mano·vaco·tejo·tapo…)를 '-o 남성명사'로 둠(156·134쪽), 중성: 법구경 184 'khantī paramaṃ tapo'·디가 주석서 2권 69쪽 'uttamaṃ tapo'의 중성 형용사, 『삿다니띠』도 이 무리가 중성 형용사와 쓰이는 예를 인정(149쪽). 그 구절에 성을 드러내는 꾸밈말이 없다는 것도 밝힌다.
- **운율 때문에 길어지거나 짧아진 꼴**(sakyamunī ← muni, yatha ← yathā)은 격·수는 본래 꼴 그대로 적고, 설명 칸에 '게송의 운율 때문에 길어짐/짧아짐'과 근거 『목갈라나 문법』 1.33 'Byañjane dīgharassā'(자음 앞에서 장단이 바뀜, 예 munī care·sammadeva·mālabhārī, 목갈라나 문법 60쪽), 주석서가 본래 꼴로 푼 구절(Sakyamunīti … sakyo eva muni sakyamuni / Yathāti upamāvacanaṃ)을 적는다.
- **연성으로 붙은 두 낱말**(yathāyaṃ = yathā + ayaṃ)은 문법 칸에 두 낱말의 품사·성·수·격을, 설명 칸에 빠진 소리와 근거(『목갈라나 문법』 1.26 Saro lopo sare / 1.27 Paro kvaci, 59쪽)와 주석서 풀이(Yathāyaṃ padīpoti ayaṃ padīpo viya)를 적는다. 설명 칸이 비어 있는 카드를 두지 않는다.
- **-ānaṃ처럼 다른 격과 헷갈리는 꼴**(축복경 sotthānaṃ: 복수 소유격처럼 보이지만 sotthāna의 단수 목적격)은 주석서 풀이말의 격(Sotthānanti sotthibhāvaṃ)을 근거로 적는다.
- **병렬 복합어를 한 덩어리로 묶은 꼴(집합, samāhāra)**은 문법 칸을 '병렬 복합어(집합), 중성 단수 ○격'으로 쓰고, 설명 칸에 '한 덩어리로 묶으면 중성 단수'와 근거 『목갈라나 문법』 3.20 'Samāhāre napuṃsakaṃ'(128쪽), 주석서·논장 풀이(thinañca middhañca thinamiddhaṃ, uddhaccañca kukkuccañca uddhaccakukkuccaṃ — 맛지마 주석서 2권 120쪽, 위방가 202쪽 ayañca abhijjhā idañca domanassaṃ → abhijjhādomanassaṃ)를 적는다. 같은 낱말의 다른 꼴(-assa·-nti) 카드에는 한 줄로 짧게 적고 앞 카드를 가리킨다. 예: 축복경 dārassa(puttadārassa), DN 22 abhijjhādomanassaṃ·thinamiddhaṃ·uddhaccakukkuccaṃ(2026-12-12).
- **뜻과 문법 성이 다른 낱말은 까닭을 적는다**(운영자 요청 2026-12-12). 예: 축복경 dārassa — dāra(아내)는 『삿다니띠』 빠다말라 131쪽대로 '여성을 가리키지만 늘 남성'(mātugāma·orodha도 같음)이고, puttadārassa는 주석서 'puttā ca dārā ca puttadāraṃ'(KhpA 116쪽)과 『삿다니띠』 132쪽('Puttadārassa saṅgaho', 집합 복합어는 중성 단수)대로 **집합 병렬 복합어라 중성 단수 소유격**. 축복경 뜻: mātāpitu upaṭṭhānaṃ '부모님을 봉양함', upaṭṭhānaṃ '봉양함, 시중듦', puttadārassa saṅgaho '처자식을 돌봄, 아내와 자식을 보살핌'. dhammacariyā 해설에는 KhpA가 근거로 든 MN 41 「살레야까 경」의 열 가지 선업의 길(몸 3·말 4·마음 3)을 [경의 쓰임]으로 풀어 넣음.
- attā(자아)의 원형 칸은 **atta**로 쓰고, 문법 칸에 'attan(-an 어간)'을 밝힌다(예: 남성명사 (attan, -an 어간), 단수 주격).
- upekkhāsatipārisuddhiṃ(4선 정형구, mn10·sn45-8)은 **여성명사**(끝 낱말 pārisuddhi)로 적는다. 선정(jhānaṃ)을 꾸미는 소유 복합어로 읽을 근거는 주석서에 없다: 위방가 597(sati … parisuddhā … tena vuccati), 청정도론(upekkhāya janitasatiyā pārisuddhiṃ, 1권 162쪽), 대복주석서(purimapade uttarapadalopena … / ayameva sati … vuttā, 1권 192쪽)가 모두 '마음챙김의 청정'이라는 명사로 푼다. 카드 설명에 세 근거를 함께 적는다(운영자 결정 2026-12-12).
- anattā는 원형 anatta. 주어가 중성(Rūpaṃ)·여성(Vedanā)·복수(Saṅkhārā)일 때 '무아'라는 추상명사로 보아 **남성 단수 주격**로 적는다(형용사라면 rūpaṃ anattaṃ이어야 하는데 그런 꼴은 결집본에 없다; 형용사 anicca는 rūpaṃ aniccaṃ처럼 바뀜). 단 **Sabbe dhammā anattā(Dhp 279)는 복수 주격**로 적는다 — 법구경 주석서(제2권 256쪽)가 anattā를 복수 attasuññā·assāmikā·anissarā로 풀이한 것을 근거로 함께 밝힌다(운영자 결정 2026-12-12).
- **dhamma는 문맥에 따라 뜻이 여러 가지다.** 주석서가 그 자리에서 풀이한 뜻은 그 문맥의 카드에만 적고, dhamma 일반 뜻으로 옮겨 쓰지 않는다. 예: Sabbe dhammā anattā(Dhp 279)의 dhammā는 법구경 주석서 'sabbe dhammāti pañcakkhandhā eva adhippetā'(제2권 256쪽)에 따라 '다섯 무더기'로 적고, 그 까닭(이 게송은 위빳사나를 말하므로 dhammā는 위빳사나의 대상이 되는 법들만 뜻함)을 분명히 적는다(예전 '형성된 것과 형성되지 않은 것 모두'는 주석서와 달라 고침, 운영자 결정 2026-12-12).
- **문법 설명(원형·복합어 풀이·격 관계)은 VRI 주석서·복주석서 근거로 쓴다.** 낱말 풀이 원문(예: bodhiyā aṅgo)을 `pali-burmese-toolkit`으로 찾아 '주석서 풀이: … (책 이름 권·쪽)'으로 적는다. 기억이나 사전(DPD)만으로 정하지 않는다.
  - 원형 칸의 격과 복합어 종류(소유격 관계·여격 관계 등)가 서로 맞아야 한다. 주석서 풀이의 격이 두 가지로 읽히는 꼴(-iyā, -ssa)이면 복주석서 설명으로 정한다.
  - 예: sambojjhaṅga = saṃ(훌륭한) + bojjhaṅga, bojjhaṅga = bodhiyā aṅgo(소유격 관계, 전체와 부분). sambodhi(완전한 깨달음)로 풀지 않는다. 주석서가 다른 풀이(예: bodhāya saṃvattantīti, 여격·원인)를 함께 들면 그것도 '다른 풀이'로 근거와 함께 적는다.
  - 주석서가 낱말을 따로 풀지 않고 '앞에서 말한 방법대로'(vuttanayeneva, esa nayo …)라고만 하면, 앞 낱말의 풀이(다른 풀이 포함)를 그대로 옮겨 적고, 그 '같은 방법' 문장을 근거로 함께 적는다. 카드에는 "주석서가 낱말마다 따로 적지 않아 앞 풀이를 옮겨 적었다"고 밝힌다. 예: vedanā·citta·dhammānupassī ← kāyānupassī 풀이(디가 니까야 주석서 2권 351쪽 kāyānupassanāyaṃ vuttanayeneva). 운영자 결정(2026-12-11)
  - 같은 자리를 주석서마다 다르게 적으면(예: 디가 니까야 주석서 kāye anupassanasīlo / 맛지마·상윳따·위방가 주석서 kāyaṃ anupassanasīlo) 그 차이도 카드에 적는다.
  - 근거를 찾는 방법: `--type att`·`--type tik`로 '낱말ti'(예: kāyānupassīti), 'X eva Y'(sati eva/satiyeva), 'X-pabba' 등으로 찾고, 대념처경은 디가 니까야 주석서(s0102a)·복주석서(s0102t)를 먼저, 다음 맛지마(s0201a·t)·청정도론 대복주석서(e0103n·e0104n)를 본다.
- 탈격 낱말 뜻은 '~에서'가 아니라 '~으로부터'(받침 없거나 ㄹ 받침이면 '~로부터')로 쓴다(bhojanā 먹음으로부터, vādā 말로부터). 처소격(Kāmesu 감각적 욕망들에서)은 '~에서' 그대로. **두 앱 공통**: 프라이머의 낱말 뜻·문제 힌트 풀이(hatthamhā=손으로부터), 괄호 풀이(yogasmā(속박으로부터))도 같다. 사람에게서 받는 '~에게서'(naramhā 사람에게서)와 문장 번역(계단에서 떨어진다)은 자연스러운 우리말로 둔다. 문법 설명의 탈격 뜻은 '~로부터, ~때문에, ~보다(비교)'.

- 프라이머 문법 설명 칸(explanation): 줄 첫머리가 '•' 또는 '- '(뒤에 빈칸)일 때만 목록 점이 된다. '-nta형'처럼 어미로 시작하는 줄은 그대로 보인다.
- 현재분사의 능동·수동은 어미(-nta·-māna, 여성 -ntī·-mānā)가 아니라 동사의 태가 정한다. 수동태 동사에서 만든 -nta형(vuccanta, vuccantī)도 수동이다.

## 3. 용어(두 앱 공통)

- 격 이름: 주격·목적격·도구격·여격·탈격·소유격·처소격·호격 (구격·대격·속격·처격 쓰지 않음)
  - **낱말 카드에는 격 번호를 붙이지 않는다**(운영자 결정 2026-12-13, 두 앱·모든 과·단순 화면). 문법 칸(grammar)과 '문법 더 보기'(formNote)에 '처소격(7격)'·'호격(8격)'처럼 쓰지 않고 '처소격'·'호격' 이름만 쓴다. 경전 과 안의 문법 설명 카드(teach-grammar) 제목도 같다('처소격 -e / -iyaṃ', '도구격 -ena / …'). 예전에 번호가 붙어 있던 경전 앱 SN 56.11·SN 22.59·SN 45.8 낱말 카드 74곳과 SN 56.11 문법 설명 카드 제목 2곳을 이름만 남겼다. 격 번호는 격을 처음 배우는 자리에만 둔다: 프라이머 '명사의 8격 개요'(1. 주격 … 8. 호격), 경전 앱 기초 다지기 격변화 표의 '격' 칸(1격~8격), 문법 이름을 누르면 나오는 한 줄 설명(`suttalog/src/utils/primer-links.ts`의 '처소격(7격)' 등). '8격'(격이 여덟 개라는 뜻)이라는 말은 그대로 써도 된다. 점검: `grep -rnE '"(grammar|formNote|title)": "[^"]*\([1-8]격\)' primer/src suttalog/src` → 0줄.
- 문법 칸의 성·수·격은 **성 → 수 → 격** 순서로 쓴다: '남성 복수 주격', '중성 단수 목적격', 성이 없으면 '단수 처소격'. ('주격 남성 복수'·'남성 주격 복수' 쓰지 않음, 두 앱 공통)
- -tabba/-anīya: '미래수동분사(의무분사)'
- 원망형의 attanopada 어미(-etha 등: nikubbetha, atimaññetha, labhetha)는 '중간태'가 아니라 **'반조태'**로 쓴다(문법 칸 '원망형 3인칭 단수 (반조태)', 두 앱 모두, 운영자 결정 2026-12-11). -māna·-āna 현재분사(vedayamāno, sayāno 등)는 '중간태'라 하지 않고 **'현재분사 (-māna형)'**으로 쓴다(운영자 결정 2026-12-11). 두 앱 어디에도 '중간태'라는 말은 쓰지 않는다.
- **분사의 수동·능동(운영자 결정 2026-12-08)**: 뜻 칸에 직역으로 적는다.
  - 과거분사: 타동사 → 수동 '~된, ~해진'(bhāvitaṃ 닦아진, pahīnaṃ 버려진, sutaṃ 들려진 것 — 뜻 칸은 형용사처럼, 위 '형용사·분사 뜻' 규칙). 자동사(가다·오다·서다·앉다·생기다·죽다 등)와 움직임 동사만 능동 '~한'(gata 간, nisinna 앉은, uppanna 일어난). 근거는 아래 '능동 과거분사의 근거'.
  - 관례상 능동으로 읽는 예외는 그대로 둔다: buddha·sambuddha 깨달은 (분), sata 마음챙긴, patta 얻은/이른, suppayutta 잘 몰두한.
  - 움직임 동사(gacchati처럼)는 목적어를 받아도 과거분사가 보통 능동이다(수동으로도 쓰임: ayaṃ tehi yāto patho, 문맥으로 가림). 순수 자동사(nisinna·sutta 등)는 주어와 쓰이면 늘 능동이고, 그 밖엔 비인칭(pasuttaṃ bhavatā)·동작 명사(gate ṭhite nisinne)로만 쓰인다(운영자 결정 2026-12-12). 예: tiṇṇa 건넌(tarati), patta 이른, upagata 다가간. 이런 카드에는 까닭을 한 마디 적는다(SN 1.1 tiṇṇaṃ: 'tarati는 gacchati처럼 움직임을 나타내는 동사라 과거분사도 능동 ‘건넌’으로 씀. 여기서도 visattikaṃ(집착을)을 목적어로 받음', 운영자 결정 2026-12-12).
  - **능동 과거분사의 근거(운영자 결정 2026-12-12)**: 『목갈라나 문법』 5.57~5.59(6차 결집본 e0801n, M 187~188쪽) — 5.58 자세·머묾·생겨남 동사(ṭhā·ās·vas·silis·sī·ruh·jar·jan: ṭhita·jāta), 5.59 움직임 동사(목적어를 받아도 능동: gata·atīta·tiṇṇa·patta)와 자동사(nisinna·sutta·uppanna·mata·khīṇa·āditta·parinibbuta·pabbajita·pasanna·paduṭṭha·vimutta·santa·pamatta·sampanna·paṭipanna), 5.57 일이 시작될 때(pasutta). buddha는 청정도론 대복주(bujjhitā saccānīti buddho suddhakattuvasena), sata·suppayutta는 관례. 능동 과거분사 카드는 근거를 **문법 칸이 아니라 '문법 더 보기'(formNote) 끝 줄**에 적는다: '· 자동사라 능동 뜻으로 읽어요 (근거: 목갈라나 문법 5.59)', '· 움직임 동사라 …(5.59)', '· 자세·생겨남 동사라 …(5.58)', '· 관례상 능동 뜻으로 읽어요'. 문법 칸은 '과거분사, 남성 단수 주격'까지만(운영자 결정 2026-12-13, 예전에 문법 칸 끝에 붙였던 179장을 모두 옮김). 프라이머 19과(lesson-18)의 '능동으로 쓰이는 과거분사 — 문법서의 근거' 카드에 같은 설명이 있다.
  - **능동·수동 둘 다 되는 과거분사(운영자 결정 2026-12-12)**: 5.57~5.59 규칙에는 모두 'yathāpattañca'(본래의 수동 뜻으로도)가 붙어 있어, 이 동사들의 과거분사는 문맥에 따라 수동도 된다(문법서 예문: upaṭṭhito guruṃ bhavaṃ / upaṭṭhito guru bhotā, āruḷho rukkhaṃ / āruḷho rukkho bhotā, adhissito khaṭopikaṃ / adhissitā khaṭopikā bhotā, iha te yātā / ayaṃ tehi yāto patho). 확인한 예: patta 능동 arahattaṃ patto(AN 5.56) / 수동 patto me āsavakkhayo(Thag 116, 주석 mayā patto adhigato); nissita 능동 anissito ca viharati(DN 22, DA: taṇhānissayadiṭṭhinissayānaṃ vasena anissito) / 수동 attano phalena nissito(빳타나 복주·청정도론 대복주). 뜻 칸에는 그 문맥의 뜻 하나만 적고(nissito '의지한'), '문법 더 보기' 끝 줄에 '· 문맥에 따라 능동·수동 모두 쓰이는 과거분사, 여기서는 능동 뜻으로 읽어요 (근거: 목갈라나 문법 5.58 yathāpattañca …)'처럼 밝힌다(문법 칸에는 넣지 않음). 가리는 법: 목적격 목적어를 받거나 주어가 동작을 한 이면 능동, 행위자가 도구격(mayā)·me로 나오고 주어가 동작을 받은 것이면 수동. 프라이머 19과 '능동도 수동도 되는 과거분사 — 문맥으로 가리기' 카드에 같은 설명이 있다.
  - 미래수동분사: 타동사 → '~되어야 할'(bhāvetabbaṃ 닦여야 할 것, karaṇīyaṃ 행해져야 할 일), 자동사 → '~해야 할'(gantabba 가야 할).
  - 현재분사: 능동태 동사로 만들면 능동 '~하는', 수동태 동사(-ya-)로 만들면 수동 '~되는'(khajjamāna 먹히는, vuccanta·vuccamāna 불리는). 어미(-nta/-māna)가 아니라 동사의 태가 정한다 — 능동태 동사의 -māna형도 능동(pacamāna 요리하는), 수동태 동사의 -nta형도 수동.
  - 중성 과거분사가 행위명사로 쓰인 것(대념처경 asite·pīte·bhāsite 등)은 바탕꼴 풀이를 '먹음·마심·말함'으로 적는다.
  - 프라이머 설명: 19과(과거분사)·22과(미래수동분사)·10-11과·21과(현재분사)·수동태 과(수동 현재분사)에 이 구분이 있다.
- 팔정도: 바른 견해·바른 사유·바른 말·바른 행위·바른 생계·바른 정진·바른 마음챙김·바른 삼매
- sammāsambuddha 완전하게 스스로 깨달은 분(이루는 낱말: sammā 바르게, 완전하게 · sambuddho 스스로 깨달은 분), Bhagavā 세존, 세상에서 가장 존귀하신 분, 복덕을 완전히 구족하신 분, Arahaṃ 아라한, 번뇌가 다한 분, 공양받아 마땅하신 분, vijjā 명지, 밝은 지혜, purisa 남성, 사람, damma 길들여야 하는, 길들일 만한, sārathi 조련사, 마부, Buddho 깨달은 분, 부처님, upekkhā 평온, chanda 열의, saṃyojana 족쇄, virāga 빛바램, nibbidā 염오, virati 삼감
- Maṅgala Sutta는 '축복경'(행복경 아님)
- 복합어 종류 이름: bahubbīhi는 '소유 복합어(bahubbīhi)'로 쓴다('유재석' 쓰지 않음 — 사람 이름으로 오해할 수 있음)
- 용어 통일(두 앱, 운영자 결정 2026-12-13): tappurisa는 '격한정 복합어'('의존 복합어' 쓰지 않음), aorist는 '과거형'('아오리스트' 쓰지 않음 — 문법 칸·설명·문제 모두), 세존의 어간은 'bhagavant'(프라이머의 'Bhagavantu' 쓰지 않음. 다른 -vantu 낱말 이름은 그대로)
- 확인 문제(두 앱의 quiz·check)도 이 원칙을 그대로 따른다: 탈격 '~으로부터', 타동사 미래수동분사 '~되어야 할'(닦여야 할), 현재분사 '~하는, ~하면서', 격은 문맥에 맞는 하나만, 오답 보기에도 '중간(태)'·잘못된 규칙 이름을 쓰지 않는다, 비교하는 문제는 무엇과 비교하는지 문제 글에 적는다. 같은 어간을 두 앱이 다르게 적으면(satthar/satthu) 한쪽을 오답 보기로 쓰지 않는다(2026-12-13 문제 778개 검수)
- **앱이 낱말 카드로 저절로 만드는 확인 문제**(일반 화면 `learn-extras.ts`의 `buildCheckStep`, 단순 화면 `shared/simple/quiz.ts`의 '듣고 고르기')는 **정답과 뜻이 겹치는 낱말을 오답 보기로 쓰지 않고, 오답끼리도 겹치지 않게** 고른다 — `shared/same-sense.ts`의 `sameSense`(괄호·직역·'=>'·따옴표를 빼고 쉼표·가운뎃점으로 나눈 말에서 끝 조사를 떼어, 같거나 두 글자 이상 앞부분이 같으면 겹침. 예: '예경, 경배'↔'경배, 예경', '이것이'↔'이것은', '길, 실천도'↔'길', '귀에 대해서도'↔'귀에 대해'). 단순 화면 듣고 고르기도 과 안에서 그 낱말(같은 꼴)이 처음 나온 카드로만 묻는다(예전엔 삼귀의 saraṇaṃ을 다섯 문제 중 네 번 물었음). 문제 글의 낱말·뜻에 이미 따옴표가 있으면(vutta”nti, ‘…’라고) 바깥 따옴표를 「 」로 쓴다(`quoted`). 운영자 결정 2026-12-13(자동 문제 1,529개·단순 화면 65개 검수)

## 4. 한글 발음 표기 (pronKo)

- 장음은 '-'(물결 ~ 안 씀). ā·ī·ū와 e·o도 장음 표시(나모-). 단 겹자음 앞 e·o는 표시 안 함(멧따-).
- 받침은 ㄱ·ㄴ·ㄹ·ㅁ·ㅂ·ㅅ·ㅇ 일곱 가지만 쓴다.
  - 겹자음은 앞 자음만 받침: kk·gg→ㄱ, tt·dd·cc·jj·ṭṭ·ss→ㅅ, pp·bb→ㅂ, nn·ññ·ṇṇ→ㄴ, mm→ㅁ, ll→ㄹ
  - ṅ·ṃ+자음→ㅇ
  - 모음 사이 l은 장모음 뒤에도 ㄹ 받침(실-라)
- k·c는 된소리(까·짜). 자음+y는 한 음절(사꺄), vy는 '위야'(vyākaroti 위야-까로-띠). v는 ㅇ으로 적고, vo는 '오-'.
- 그 밖의 모음 없는 자음은 '으'(katvā 까뜨와-, brahmā 브라흐마).
- 자동 변환기: 저장소 `scripts/pali_hangul.py`. 손으로 고친 뒤에는 이 규칙에 어긋나지 않는지 다시 본다.

## 5. 고친 뒤 할 일

1. **원문 대조 검사**: `python3 <이 스킬>/scripts/compare_source.py <저장소>/suttalog`
   - '원문에만' 있는 글자는 빠진 곳 후보다. 경 이름·작은 제목·niṭṭhitaṃ 줄·pe 표시만 나와야 정상이다.
   - '앱에만' 있는 글자는 중략 복원과 전체 읽기 카드다.
   - 새 과를 넣으면 스크립트 맨 위 `M`에 과 id와 원문 파일 번호를 추가한다.
2. **격 검사**: `python3 <이 스킬>/scripts/case_check.py <저장소>/suttalog` — 격이 빠진 후보가 0장이어야 한다. 나오면 문맥을 보고 격을 채운다.
   - **형용사·분사 뜻 검사**: `python3 <이 스킬>/scripts/adjective_meaning_check.py <저장소>` — 뜻 칸이 '~다'로 끝나는 형용사·분사 카드가 0장이어야 한다. 나오면 꾸미는 꼴로만 고친다('(=> ~다)'를 붙이지 않음).
   - **성 검사**: `python3 <이 스킬>/scripts/gender_check.py <저장소>` — 두 앱(기초 다지기 포함)의 형용사류 카드 중 성이 빠진 후보가 0장이어야 한다. 나오면 꾸미는 명사를 찾아 성을 채운다.
   - **성·수 전체 검사**: `python3 <이 스킬>/scripts/gender_number_check.py <저장소>` — 두 앱의 낱말 하나짜리 카드(명사·복합어·대명사 포함)와 기초 다지기 풀이에서 격이 있는데 성이나 수가 빠진 곳이 0곳이어야 한다(운영자 결정 2026-12-12). 복합어의 성은 끝 낱말의 성, 소유 복합어는 꾸미는 명사의 성. 1·2인칭 대명사·굳은 부사·띄어 쓴 구절 카드는 뺀다.
   - **반복 카드 검사**: `python3 <이 스킬>/scripts/repeat_parts_check.py <저장소>/suttalog` — 반복 낱말 카드 뒤 이루는 낱말이 0장이어야 한다.
2-1. **번역 일치 검사**: `python3 <이 스킬>/scripts/ko_check.py <저장소>/suttalog` — '어긋난 카드 0'이어야 한다(1-1 참고).
3. **카드 검사**: `python3 <이 스킬>/scripts/lesson_check.py <저장소>/suttalog [과 id]`
   - 낱말 카드는 **자기 구절 바로 앞**에 두고, '경전 속 문장'(verseLine)은 그 구절 원문 그대로(또는 그 안의 한 마디) 쓴다. 요약 줄·두 구절을 합친 문장·따옴표만 다른 문장은 예전 방식이라 고친다.
   - 경에 없는 낱말 카드(교리 분류, 본문을 풀어 쓴 뒤 남은 pe 등)는 뺀다. 설명은 소제목(intro)에 둔다.
   - 한 낱말을 두 가지로 나눈 카드(samādhimānantarikaṃ / samādhimānantarikaññamāhu)는 원문 꼴 카드 하나로 합치고, 해설은 남는 카드로 옮긴다.
   - 문제·쓰기·따라 읽기 묶음은 과의 맨 끝에 둔다.
   - 끝에 '해당 없음'(기초 과의 문법 묶음, 자애경 첫 카드처럼 일부러 둔 것)만 남으면 된다.
4. **해설 원본 맞추기**: `suttalog/scripts/commentary/<과>.json`(한 줄에 한 항목)은 카드의 **단계 번호(raw)**로 해설을 붙인다. 카드를 넣거나 빼거나 옮기면 번호를 다시 맞춘다. 그다음 `cd suttalog && python3 scripts/inject-commentary.py`를 돌려 `git diff`에 해설 변화가 없어야 한다(앱에만 있는 해설이 있으면 원본 json에 넣는다).
5. 빠알리 글자가 바뀌었거나 카드를 더하거나 뺐으면 낱말 쪽지 색인과 발음 녹음도 맞춘다 → `palistudy-pronunciation` 스킬
6. 올리는 순서 → `palistudy-work-routine` 스킬

## 6. 낱말 색인 다시 만들기

낱말 뜻을 고치면 두 앱의 `gloss-index.generated.ts`(문장 낱말 풀이)를 다시 만든다. 경전 쪽을 먼저, 프라이머가 그것을 가져다 쓴다.
- 경전: `/tmp/dump.mts`에 `LESSON_IDS`·`loadLesson`(src/features/lessons/lesson-registry)으로 모든 과를 JSON으로 찍는 스크립트를 만들고 `cd suttalog && npx tsx /tmp/dump.mts > /tmp/lessons.json && python3 scripts/gen-gloss.py /tmp/lessons.json`
- 프라이머: `/tmp/pdump2.mts`에 `LESSON_SOURCES`(src/features/grammar/lesson-sources)의 `load()`로 찍고 `cd primer && npx tsx /tmp/pdump2.mts > /tmp/primer_all.json && python3 scripts/gen-gloss.py /tmp/primer_all.json`
- 아무것도 안 고친 상태에서 돌려 diff가 없으면 스크립트가 맞다. 프라이머 색인은 경전 쪽을 고친 뒤 안 맞춰 두면 옛 뜻이 남는다.
