"""2단계: 띄어 쓴 구절 카드의 '이루는 낱말'(🧩)을 경전 속 실제 꼴로.
형식은 surface-parts-sandhi.py의 P와 같음: (과, 구절 카드 낱말, [(실제 꼴, 뜻, 문법, 원형 설명 또는 None)])
※ 원형 설명은 옛 낱말 카드의 낱말로 시작해야 그 카드(해설 등)를 이어받음
※ 낱말 카드가 이미 모두 실제 꼴인 구절은 넣지 않음 (그대로 둠)
※ 복합어 안에서는 앞 낱말은 어간 그대로, 끝 낱말만 실제 꼴"""
NA = ('na', '아니다, ~않다', '부정 불변화사', None)
JH = lambda lid, ordw, ordm, ordb: (lid, f'{ordw} jhānaṃ', [(ordw, ordm, '서수, 중성 단수 목적격', ordb), ('jhānaṃ', '선(禪)을', '중성명사, 단수 목적격', 'jhāna (선정)')])
VASSA = ('vassāni', '해(年) 동안', '명사, 복수 목적격 (동안을 나타냄)', 'vassa (해, 年)')
KALENA = ('kālena', '때에 맞추어', '남성명사, 단수 도구격 (부사로 쓰임)', 'kāla (때)')
DHAMMA_F = ('dhamma', '법', '남성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)', None)
UDAPADI = ('udapādi', '생겨났다', '동사, 아오리스트 3인칭 단수', 'uppajjati (생겨나다) = ud(위로) + √pad(가다)')
ANUTTARAM = ('anuttaraṃ', '위없는', '형용사, 중성 단수 주격', 'anuttara (위가 없는, 최상인)')
BHANTE = ('bhante', '세존이시여, 존자시여', '남성명사, 호격', None)
EVAM = ('evaṃ', '이와 같이', '부사', None)
ETAM = ('etaṃ', '이것은', '지시대명사, 중성 단수 주격', 'eta (이것)')
pisuna = lambda lid: (lid, 'pisuṇāya vācāya', [('pisuṇāya', '이간하는', '형용사, 여성 단수 탈격', 'pisuṇa (이간하는)'), ('vācāya', '말에서', '여성명사, 단수 탈격', 'vācā (말)')])
pharusa = lambda lid: (lid, 'pharusāya vācāya', [('pharusāya', '거친', '형용사, 여성 단수 탈격', 'pharusa (거친)')])
FPP = lambda a, am, ab, b, bm, bb: ('sn56-11', f'{a} / {b}', [(a, am, '미래수동분사(의무분사), 중성 단수 주격', ab), (b, bm, '과거분사, 중성 단수 주격', bb)])

P2 = [
 # ── 축복경
 ('mangala','abhikkantāya rattiyā',[('rattiyā','밤이 (깊었을 때)','여성명사, 단수 처소격 (절대 처소격)','ratti (밤)')]),
 ('mangala','vinayo susikkhito',[('vinayo','율이','남성명사, 단수 주격','vinaya (율)'),('susikkhito','잘 익힌','과거분사, 남성 단수 주격','susikkhita (잘 익힌) = su(잘) + sikkhita(익힌)')]),
 ('mangala','subhāsitā vācā',[('subhāsitā','잘 말해진','과거분사, 여성 단수 주격','subhāsita (잘 말해진) = su(잘) + bhāsita(말해진)'),('vācā','말','여성명사, 단수 주격',None)]),
 ('mangala','mātāpitu upaṭṭhānaṃ',[('mātā','어머니','여성명사 (복합어 mātāpitu의 앞 낱말)',None),('pitu','아버지','남성명사 (어간 꼴로 쓰여 mātāpitu = 부모의)','pitar (아버지)'),('upaṭṭhānaṃ','봉양','중성명사, 단수 주격','upaṭṭhāna (봉양, 시중듦)')]),
 ('mangala','puttadārassa saṅgaho',[('putta','자식','남성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('dārassa','아내의','남성명사, 단수 소유격 (복합어 puttadāra의 끝 낱말)','dāra (아내)'),('saṅgaho','돌봄','남성명사, 단수 주격','saṅgaha (돌봄)')]),
 ('mangala','anākulā kammantā',[('anākulā','혼란 없는','형용사, 남성 복수 주격','ākula (혼란한) 앞에 an(아님)'),('kammantā','일들','남성명사, 복수 주격','kammanta (일, 행위)')]),
 ('mangala','ñātakānaṃ saṅgaho',[('ñātakānaṃ','친족들의','남성명사, 복수 소유격','ñātaka (친족)'),('saṅgaho','돌봄','남성명사, 단수 주격','saṅgaha (돌봄, 섭수)')]),
 ('mangala','anavajjāni kammāni',[('anavajjāni','비난받을 것 없는','형용사, 중성 복수 주격','avajja (비난받을) 앞에 an(아님)'),('kammāni','행위들','중성명사, 복수 주격','kamma (업, 행위)')]),
 ('mangala','majjapānā saṃyamo',[('majja','술, 취하게 하는 것','중성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('pānā','마심에서','중성명사, 단수 탈격 (복합어 majjapāna의 끝 낱말)','pāna (마심)'),('saṃyamo','절제','남성명사, 단수 주격','saṃyama (절제)')]),
 ('mangala','appamādo dhammesu',[('appamādo','방일하지 않음','남성명사, 단수 주격','appamāda (불방일)'),('dhammesu','법들에 대해','남성명사, 복수 처소격','dhamma (법)')]),
 ('mangala','kālena dhammassavanaṃ',[KALENA,DHAMMA_F,('savanaṃ','들음','중성명사, 단수 주격 (복합어 dhammassavana의 끝 낱말)','savana (들음)')]),
 ('mangala','samaṇānaṃ dassanaṃ',[('samaṇānaṃ','사문들의','남성명사, 복수 소유격','samaṇa (사문)'),('dassanaṃ','친견, 봄','중성명사, 단수 주격','dassana (봄)')]),
 ('mangala','kālena dhammasākacchā',[KALENA,DHAMMA_F,('sākacchā','담론','여성명사, 단수 주격 (복합어 dhammasākacchā의 끝 낱말)',None)]),
 ('mangala','ariyasaccāna dassanaṃ',[('ariyasaccāna','성스러운 진리들의','중성명사(복합어), 복수 소유격 — 운율 때문에 ariyasaccānaṃ의 ṃ이 빠짐','ariyasacca (성스러운 진리)'),('dassanaṃ','봄','중성명사, 단수 주격','dassana (봄)')]),
 ('mangala','asokaṃ virajaṃ khemaṃ',[('asokaṃ','슬픔 없는','형용사, 중성 단수 주격 (cittaṃ을 꾸밈)','asoka (슬픔 없는)'),('virajaṃ','티끌 없는','형용사, 중성 단수 주격','viraja (티끌 없는)'),('khemaṃ','안온한','형용사, 중성 단수 주격','khema (안온한)')]),
 ('mangala','sotthiṃ gacchanti',[('sotthiṃ','안녕으로, 행복으로','여성명사, 단수 목적격','sotthi (안녕, 행복)'),('gacchanti','간다','동사, 현재 3인칭 복수','gacchati (가다)')]),
 # ── 자애경
 ('metta','santaṃ padaṃ',[('santaṃ','고요한','과거분사, 중성 단수 목적격','santa (고요한)'),('padaṃ','경지를','중성명사, 단수 목적격','pada (경지, 자리)')]),
 ('metta','viññū pare upavadeyyuṃ',[('viññū','지혜로운, 지혜로운 이들이','형용사(명사처럼 쓰임), 남성 복수 주격',None),('pare','다른 (이들이)','형용사, 남성 복수 주격','para (다른, 남)'),('upavadeyyuṃ','비난할 것이다','동사, 원망형 3인칭 복수','upavadati (비난하다)')]),
 ('metta','na paro paraṃ nikubbetha',[('nikubbetha','속이기를 (na와 함께: 속이지 말기를)','동사, 원망형 3인칭 단수 (중간태)','nikubbeti (속이다)')]),
 ('metta','byārosanā paṭighasaññā',[('byārosanā','화나게 함으로, 화를 자극함으로','여성명사, 단수 도구격 — 운율 때문에 byārosanāya가 줄어든 꼴','byārosanā (화나게 함, 화를 자극함)'),('paṭighasaññā','적의의 인식으로','여성명사(복합어), 단수 도구격 — 운율 때문에 줄어든 꼴',None)]),
 ('metta','nāññamaññassa dukkhamiccheyya',[NA,('aññamaññassa','서로에게','대명사(복합어), 단수 여격','aññamañña (서로)'),('dukkhaṃ','괴로움을','중성명사, 단수 목적격','dukkha (괴로움)'),('iccheyya','바라기를','동사, 원망형 3인칭 단수','icchati (바라다)')]),
 ('metta','mānasaṃ bhāvaye',[('mānasaṃ','마음을','중성명사, 단수 목적격','mānasa (마음)'),('bhāvaye','닦아야 한다, 닦기를','동사, 원망형 3인칭 단수','bhāveti (닦다, 계발하다)')]),
 ('metta','yāvatāssa vitamiddho',[('yāvatā','~하는 한','부사',None),('assa','~일 것이다','동사, 원망형 3인칭 단수','atthi (있다, √as)'),('vitamiddho','혼침이 없는','형용사(복합어), 남성 단수 주격','vitamiddha (혼침이 없는) = vīta(떠난) + middha(혼침)')]),
 ('metta','etaṃ satiṃ adhiṭṭheyya',[('satiṃ','마음챙김을','여성명사, 단수 목적격','sati (마음챙김)'),('adhiṭṭheyya','확립해야 한다','동사, 원망형 3인칭 단수','adhiṭṭhāti (확립하다)')]),
 ('metta','diṭṭhiṃ anupaggamma',[('diṭṭhiṃ','견해를','여성명사, 단수 목적격','diṭṭhi (견해)'),('anupaggamma','따르지 않고, 다가가지 않고','절대분사 (앞에 an: 아님)','upagacchati (다가가다) 앞에 an(아님)')]),
 ('metta','sīlavā dassanena sampanno',[('sīlavā','계를 지닌','형용사, 남성 단수 주격','sīlavant (계를 지닌)'),('dassanena','봄을 (갖춘)','중성명사, 단수 도구격','dassana (봄)'),('sampanno','갖춘','과거분사, 남성 단수 주격','sampanna (갖춘)')]),
 ('metta','kāmesu vinaya gedhaṃ',[('kāmesu','감각 욕망들에 대한','남성명사, 복수 처소격','kāma (감각적 욕망)'),('vinaya','다스리고','절대분사 (vineyya가 줄어든 꼴)','vineti (제거하다, 다스리다)'),('gedhaṃ','탐착을','남성명사, 단수 목적격','gedha (탐착)')]),
 # ── 대념처경
 ('mn10','appiyehi sampayogo',[('appiyehi','사랑하지 않는, 사랑하지 않는 이들과','형용사(명사처럼 쓰임), 복수 도구격','piya (사랑하는) 앞에 a(아님)')]),
 ('mn10','piyehi vippayogo',[('vippayogo','헤어짐','남성명사, 단수 주격','vippayoga (이별) = vi(떨어져) + payoga(결합)')]),
 ('mn10','yampicchaṃ na labhati',[('yaṃ','~인 것을','관계대명사, 중성 단수 목적격','ya (~인 것)'),('pi','~도','불변화사 (api의 줄임꼴)','api (~도)'),('icchaṃ','원하면서','현재분사, 남성 단수 주격','icchati (원하다)'),NA,('labhati','얻는다','동사, 현재 3인칭 단수',None)]),
 ('mn10','samphassajā vedanā',[('samphassajā','감각접촉에서 생긴','형용사(복합어), 여성 단수 주격','samphassaja (접촉에서 생긴)'),('vedanā','느낌','여성명사, 단수 주격',None)]),
 pisuna('mn10'), pharusa('mn10'),
 JH('mn10','paṭhamaṃ','첫 번째','paṭhama (첫째)'), JH('mn10','dutiyaṃ','두 번째','dutiya (둘째)'),
 JH('mn10','tatiyaṃ','세 번째','tatiya (셋째)'), JH('mn10','catutthaṃ','네 번째','catuttha (넷째)'),
 ('mn10','sukhassa pahānā',[('sukhassa','즐거움을','중성명사, 단수 소유격 (pahāna의 대상)','sukha (행복, 즐거움)'),('pahānā','버림으로','중성명사, 단수 탈격','pahāna (버림)')]),
 ('mn10','dukkhassa pahānā',[('dukkhassa','괴로움을','중성명사, 단수 소유격 (pahāna의 대상)','dukkha (괴로움)')]),
 ('mn10','diṭṭheva dhamme',[('diṭṭhe','보이는 (지금 여기의)','과거분사, 남성 단수 처소격','diṭṭha (본)'),('eva','바로','강조 불변화사',None),('dhamme','법에서 (현생에서)','남성명사, 단수 처소격','dhamma (법)')]),
 ('mn10','cha vassāni',[('cha','여섯','수사',None),VASSA]),
 ('mn10','tīṇi vassāni',[('tīṇi','셋','수사, 중성 복수 목적격',None),VASSA]),
 ('mn10','dve vassāni',[('dve','둘','수사, 목적격',None),VASSA]),
 ('mn10','ekaṃ vassaṃ',[('ekaṃ','한','수사, 중성 단수 목적격','eka (하나)'),('vassaṃ','해(年) 동안','명사, 단수 목적격 (동안을 나타냄)','vassa (해, 年)')]),
 ('mn10','satta māsāni',[('māsāni','달(月) 동안','명사, 복수 목적격 (동안을 나타냄)','māsa (달)')]),
 ('mn10','te bhikkhū',[('te','그','지시대명사, 남성 복수 주격','ta (그)'),('bhikkhū','비구들이','남성명사, 복수 주격','bhikkhu (비구)')]),
 # ── 보배경
 ('ratana','tayassu dhammā',[('tayo','세 가지','수사, 남성 복수 주격 (뒤의 assu와 이어져 tay-)',None),('assu','실로','강조 불변화사',None),('dhammā','법들이','남성명사, 복수 주격','dhamma (법)')]),
 ('ratana','kamma karoti pāpakaṃ',[('kamma','업을','중성명사, 단수 목적격 — 운율 때문에 끝의 ṃ이 빠짐',None),('karoti','짓는다','동사, 현재 3인칭 단수',None),('pāpakaṃ','악한','형용사, 중성 단수 목적격','pāpaka (악한)')]),
 ('ratana','kāyena vācā uda cetasā',[('cetasā','마음으로','중성명사, 단수 도구격','ceto (마음)')]),
 ('ratana','paṭhamasmiṃ gimhe',[('paṭhamasmiṃ','첫','서수, 남성 단수 처소격','paṭhama (첫 번째)'),('gimhe','여름에','남성명사, 단수 처소격','gimha (여름)')]),
 ('ratana','paramaṃ hitāya',[('paramaṃ','최상의','형용사, 중성 단수 목적격 (부사처럼 쓰임)','parama (최상인)'),('hitāya','이익을 위해','중성명사, 단수 여격','hita (이익)')]),
 ('ratana','Khīṇaṃ purāṇaṃ',[('khīṇaṃ','다하였다','과거분사, 중성 단수 주격','khīṇa (다한)'),('purāṇaṃ','옛 (업)은','형용사, 중성 단수 주격','purāṇa (옛)')]),
 ('ratana','natthi sambhavaṃ',[NA,('atthi','있다','동사, 현재 3인칭 단수',None),('sambhavaṃ','생겨남이','남성명사, 단수 주격 — 운율 때문에 -o 대신 -aṃ','sambhava (생겨남)')]),
 ('ratana','āyatike bhavasmiṃ',[('āyatike','미래의','형용사, 남성 단수 처소격','āyatika (미래의)'),('bhavasmiṃ','존재에','남성명사, 단수 처소격','bhava (존재)')]),
 # ── 무아의 특징 경
 ('sn22-59','Evaṃ me sutaṃ',[EVAM,('me','나에 의해','대명사, 1인칭 단수 도구격 (단축형)','ahaṃ (나)'),('sutaṃ','들었다, 들은 것','과거분사, 중성 단수 주격','suta (들은)')]),
 ('sn22-59','ābādhāya saṃvatteyya',[('ābādhāya','병고로','남성명사, 단수 여격','ābādha (병고)'),('saṃvatteyya','이끌 것이다','동사, 원망형 3인칭 단수','saṃvattati (이끌다)')]),
 ('sn22-59','evaṃ me rūpaṃ hotu',[EVAM,('me','나의','대명사, 1인칭 단수 소유격 (단축형)','ahaṃ (나)'),('rūpaṃ','물질은','중성명사, 단수 주격','rūpa (물질)'),('hotu','~이기를','동사, 명령형 3인칭 단수','bhavati (있다, 되다) — hoti와 같음')]),
 ('sn22-59','mā ahosī',[('ahosī','~이지 (mā와 함께: ~이지 말기를)','동사, 아오리스트 3인칭 단수 — mā와 함께 금지, 운율 때문에 끝 모음이 길어짐','ahosi (hoti의 아오리스트)')]),
 ('sn22-59','taṃ kiṃ maññatha',[('taṃ','그것을','지시대명사, 중성 단수 목적격','ta (그것)'),('kiṃ','어떻게','의문대명사, 중성 단수 목적격','ka (무엇)'),('maññatha','생각하는가','동사, 현재 2인칭 복수','maññati (생각하다)')]),
 ('sn22-59','niccaṃ vā aniccaṃ vā',[('niccaṃ','영원한','형용사, 중성 단수 주격','nicca (영원한)'),('aniccaṃ','무상한','형용사, 중성 단수 주격','anicca (무상한)')]),
 ('sn22-59','kallaṃ nu taṃ',[('kallaṃ','옳은, 적절한','형용사, 중성 단수 주격','kalla (적합한)'),('nu','~인가','의문 불변화사',None),('taṃ','그것이','지시대명사, 중성 단수 주격','ta (그것)')]),
 ('sn22-59','No hetaṃ bhante',[('hi','참으로','강조 불변화사 (no와 이어져 h-)',None),ETAM,BHANTE]),
 ('sn22-59','ajjhattaṃ vā bahiddhā vā',[('ajjhattaṃ','안에 있는','형용사, 중성 단수 주격','ajjhatta (내적인)'),('bahiddhā','밖에 있는','부사',None)]),
 ('sn22-59','oḷārikaṃ vā sukhumaṃ vā',[('oḷārikaṃ','거친','형용사, 중성 단수 주격','oḷārika (거친)'),('sukhumaṃ','미세한','형용사, 중성 단수 주격','sukhuma (미세한)')]),
 ('sn22-59','hīnaṃ vā paṇītaṃ vā',[('hīnaṃ','저열한','과거분사(형용사로 쓰임), 중성 단수 주격','hīna (저열한)'),('paṇītaṃ','뛰어난','과거분사(형용사로 쓰임), 중성 단수 주격','paṇīta (뛰어난)')]),
 ('sn22-59','dūre santike vā',[('dūre','먼 곳에 있는','형용사, 중성 단수 처소격 (부사처럼 쓰임)','dūra (먼)'),('santike','가까운 곳에 있는','형용사, 중성 단수 처소격 (부사처럼 쓰임)','santika (가까운)')]),
 ('sn22-59','netaṃ mama, nesohamasmi, na meso attā',[NA,ETAM,('eso','이것은','지시대명사, 남성 단수 주격','eta (이것)'),('ahaṃ','나','대명사, 1인칭 단수 주격',None),('me','나의','대명사, 1인칭 단수 소유격 (단축형)','ahaṃ (나)'),('attā','자아','남성명사, 단수 주격',None)]),
 ('sn22-59','yathābhūtaṃ sammappaññāya daṭṭhabbaṃ',[('yathābhūtaṃ','있는 그대로','형용사(복합어), 중성 단수 목적격 (부사로 쓰임)','yathābhūta (있는 그대로)'),('sammappaññāya','바른 지혜로','여성명사(복합어), 단수 도구격','sammappaññā (바른 지혜)')]),
 ('sn22-59','sutavā ariyasāvako',[('sutavā','배운','형용사, 남성 단수 주격','sutavant (배운 이)'),('ariya','성스러운','형용사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('sāvako','제자','남성명사, 단수 주격 (복합어 ariyasāvaka의 끝 낱말)','sāvaka (제자)')]),
 ('sn22-59','virāgā vimuccati',[('virāgā','탐욕이 빛바램으로','남성명사, 단수 탈격','virāga (빛바램)')]),
 ('sn22-59','vimuttamiti ñāṇaṃ',[('vimuttaṃ','해탈하였다','과거분사, 중성 단수 주격','vimutta (해탈한)'),('iti','~라고','인용 불변화사',None),('ñāṇaṃ','지혜가','중성명사, 단수 주격','ñāṇa (앎, 지혜)')]),
 ('sn22-59','khīṇā jāti',[('khīṇā','다하였다','과거분사, 여성 단수 주격','khīṇa (다한)'),('jāti','태어남은','여성명사, 단수 주격',None)]),
 ('sn22-59','vusitaṃ brahmacariyaṃ',[('vusitaṃ','완성되었다','과거분사, 중성 단수 주격','vusita (완성된)'),('brahmacariyaṃ','청정범행은','중성명사(복합어), 단수 주격','brahmacariya (범행)')]),
 ('sn22-59','kataṃ karaṇīyaṃ',[('kataṃ','행해졌다','과거분사, 중성 단수 주격','kata (행해진)'),('karaṇīyaṃ','해야 할 일은','미래수동분사(의무분사), 중성 단수 주격 (명사처럼 쓰임)','karaṇīya (해야 할)')]),
 ('sn22-59','nāparaṃ itthattāya',[NA,('aparaṃ','더 이상','부사, 단수 목적격',None),('itthattāya','이러한 상태를 위해','중성명사, 단수 여격','itthatta (이러한 상태)')]),
 ('sn22-59','anupādāya āsavehi cittāni vimucciṃsu',[('anupādāya','취착 없이','절대분사 (앞에 an: 아님)',None),('āsavehi','번뇌들로부터','남성명사, 복수 탈격','āsava (번뇌)'),('cittāni','마음들이','중성명사, 복수 주격','citta (마음)'),('vimucciṃsu','해탈하였다','동사, 아오리스트 3인칭 복수','vimuccati (해탈하다)')]),
 # ── 분석경(팔정도)
 ('sn45-8','manasi karotha',[('karotha','하라 (manasi와 함께: 마음에 새기라)','동사, 명령형 2인칭 복수','karoti (하다)')]),
 ('sn45-8','dukkhanirodhagāminiyā paṭipadāya',[('dukkhanirodhagāminiyā','괴로움의 소멸로 이끄는','형용사(복합어), 여성 단수 처소격','dukkhanirodhagāminī (괴로움의 소멸로 이끄는)'),('paṭipadāya','길에 대한','여성명사, 단수 처소격','paṭipadā (수행의 길)')]),
 pisuna('sn45-8'), pharusa('sn45-8'),
 ('sn45-8','jīvitaṃ kappeti',[('jīvitaṃ','생계를','중성명사, 단수 목적격','jīvita (생계, 삶)'),('kappeti','영위한다','동사, 현재 3인칭 단수',None)]),
 ('sn45-8','pāpakānaṃ akusalānaṃ',[('pāpakānaṃ','악한','형용사, 남성 복수 소유격','pāpaka (악한)'),('akusalānaṃ','해로운','형용사, 남성 복수 소유격','akusala (불선한)')]),
 ('sn45-8','chandaṃ janeti',[('chandaṃ','열의를','남성명사, 단수 목적격','chanda (열의)'),('janeti','일으킨다','동사, 현재 3인칭 단수',None)]),
 JH('sn45-8','paṭhamaṃ','첫 번째','paṭhama (첫 번째)'), JH('sn45-8','dutiyaṃ','두 번째','dutiya (둘째의)'),
 JH('sn45-8','tatiyaṃ','세 번째','tatiya (셋째의)'), JH('sn45-8','catutthaṃ','네 번째','catuttha (네 번째)'),
 # ── 초전법륜경
 ('sn56-11','hīno gammo pothujjaniko anariyo anatthasaṃhito',[('hīno','저열한','과거분사(형용사로 쓰임), 남성 단수 주격','hīna (저열한)'),('gammo','촌스러운','형용사, 남성 단수 주격','gamma (촌스러운)'),('pothujjaniko','범부다운','형용사, 남성 단수 주격','pothujjanika (범부다운)'),('anariyo','성스럽지 못한','형용사, 남성 단수 주격','anariya (성스럽지 못한)'),('anatthasaṃhito','이익과 무관한','형용사(복합어), 남성 단수 주격','anatthasaṃhita (무익한)')]),
 ('sn56-11','cakkhuṃ udapādi',[('cakkhuṃ','눈이','중성명사, 단수 주격','cakkhu (눈)'),UDAPADI]),
 ('sn56-11','ñāṇaṃ udapādi',[('ñāṇaṃ','앎이','중성명사, 단수 주격','ñāṇa (앎, 지혜)')]),
 ('sn56-11','āloko udapādi',[('āloko','광명이','남성명사, 단수 주격','āloka (광명)'),UDAPADI]),
 FPP('pariññeyyaṃ','두루 알아야 할 것','pariññeyya (두루 알아야 할)','pariññātaṃ','두루 알았다','pariññāta (두루 알아진)'),
 FPP('pahātabbaṃ','버려야 할 것','pahātabba (버려야 할)','pahīnaṃ','버렸다','pahīna (버려진)'),
 FPP('sacchikātabbaṃ','실현해야 할 것','sacchikātabba (실현해야 할)','sacchikataṃ','실현했다','sacchikata (실현된)'),
 FPP('bhāvetabbaṃ','닦아야 할 것','bhāvetabba (닦아야 할)','bhāvitaṃ','닦았다','bhāvita (닦아진)'),
 ('sn56-11','tiparivaṭṭaṃ dvādasākāraṃ',[('ti','셋','수사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('parivaṭṭaṃ','굴림을 가진','남성명사가 소유복합어 끝 낱말로 쓰임, 중성 단수 주격','parivaṭṭa (굴림)'),('dvādasa','열둘','수사 (복합어의 앞 낱말)',None),('ākāraṃ','모양을 가진','남성명사가 소유복합어 끝 낱말로 쓰임, 중성 단수 주격','ākāra (모양)')]),
 ('sn56-11','yathābhūtaṃ ñāṇadassanaṃ',[('yathābhūtaṃ','있는 그대로의','형용사(복합어), 중성 단수 주격','yathābhūta (있는 그대로)'),('ñāṇa','앎, 지혜','중성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('dassanaṃ','봄','중성명사, 단수 주격 (복합어 ñāṇadassana의 끝 낱말)','dassana (봄)')]),
 ('sn56-11','anuttaraṃ sammāsambodhiṃ',[('anuttaraṃ','위없는','형용사, 여성 단수 목적격','anuttara (위가 없는, 최상인)'),('sammāsambodhiṃ','바르고 완전한 깨달음을','여성명사(복합어), 단수 목적격','sammāsambodhi (바르고 완전한 깨달음)')]),
 ('sn56-11','akuppā me vimutti',[('akuppā','흔들리지 않는','미래수동분사(형용사로 쓰임), 여성 단수 주격','akuppa (흔들리지 않는)'),('vimutti','해탈은','여성명사, 단수 주격',None)]),
 ('sn56-11','natthidāni punabbhavo',[('natthi','없다','동사, 현재 3인칭 단수 (na + atthi)',None),('idāni','이제','부사',None),('punabbhavo','다시 태어남이','남성명사(복합어), 단수 주격','punabbhava (재생)')]),
 ('sn56-11','virajaṃ vītamalaṃ dhammacakkhuṃ',[('virajaṃ','티끌 없는','형용사, 중성 단수 주격','viraja (티끌 없는)'),('vītamalaṃ','때 없는','형용사(복합어), 중성 단수 주격','vītamala (때가 없는)'),('dhammacakkhuṃ','법의 눈이','중성명사(복합어), 단수 주격','dhammacakkhu (법의 눈)')]),
 ('sn56-11','yaṃ kiñci samudayadhammaṃ sabbaṃ taṃ nirodhadhammaṃ',[('samudaya','일어남','남성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('dhammaṃ','성질을 가진 (것)','남성명사가 소유복합어 끝 낱말로 쓰임, 중성 단수 주격','dhamma (법, 성질)'),('nirodha','소멸','남성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None)]),
 ('sn56-11','bhummā devā saddamanussāvesuṃ',[('bhummā','땅에 사는','형용사, 남성 복수 주격','bhumma (땅에 사는)'),('devā','신들이','남성명사, 복수 주격','deva (신)'),('saddaṃ','소리를','남성명사, 단수 목적격','sadda (소리)'),('anussāvesuṃ','외쳐 알렸다','동사(사역), 아오리스트 3인칭 복수',None)]),
 ('sn56-11','anuttaraṃ dhammacakkaṃ pavattitaṃ',[ANUTTARAM,('dhammacakkaṃ','법의 바퀴가','중성명사(복합어), 단수 주격','dhammacakka (법의 바퀴)'),('pavattitaṃ','굴려졌다','과거분사, 중성 단수 주격','pavattita (굴려진)')]),
 # ── 삼보의 덕
 ('tisarana-guna','Itipi so',[('iti','이러하므로','불변화사',None),('pi','~도','불변화사 (api의 줄임꼴)','api (~도)'),('so','그분은','지시대명사, 남성 단수 주격',None)]),
 ('tisarana-guna','cattāri purisayugāni',[('cattāri','넷','수사, 중성 복수 주격',None),('purisa','사람','남성명사 (복합어의 앞 낱말이라 어간 꼴 그대로)',None),('yugāni','쌍들','중성명사, 복수 주격 (복합어 purisayuga의 끝 낱말)','yuga (쌍)')]),
 ('tisarana-guna','aṭṭha purisapuggalā',[('aṭṭha','여덟','수사',None),('puggalā','사람들','남성명사, 복수 주격 (복합어 purisapuggala의 끝 낱말)','puggala (개인)')]),
]
