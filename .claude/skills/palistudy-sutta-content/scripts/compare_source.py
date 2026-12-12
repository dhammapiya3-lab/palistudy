# 경전으로 배우기 구절 카드(verse)를 text/ 원문 파일과 글자 단위로 대조
# 사용: python3 compare_source.py <저장소>/suttalog
# 출력: 과마다 같음 비율, 원문에만 있는 글자(빠진 곳 후보), 앱에만 있는 글자(중략 복원 등)
# 새 과를 넣으면 아래 M(과 id → 원문 파일 번호)에 한 줄 추가
import json,re,sys,unicodedata,difflib,glob,os
os.chdir(sys.argv[1] if len(sys.argv) > 1 else 'suttalog')
M={'namo':'제1과','trisarana':'제2과','pancasila':'제3과','atthasila':'제4과','tisarana-guna':'제5과','sn45-8':'제6과','mangala':'제7과','sn56-11':'제8과','metta':'제9과','sn22-59':'제10과','ratana':'제11과','mn10':'제12과','sn35-28':'제13과'}
# 목록이 실제 파일과 어긋나면 먼저 알림 (과를 새로 넣어 번호가 밀린 경우 등)
_files=sorted(glob.glob('text/제*과.*')); _nums={re.match(r'text/(제\d+과)',f).group(1) for f in _files}
_lids={re.sub(r'.*lesson-data-(.*)\.ts',r'\1',f) for f in glob.glob('src/features/lessons/lesson-data-*.ts')}
for _n in sorted(_nums-set(M.values()),key=lambda x:int(x[1:-1])): print('!! 목록에 없는 원문 파일:',[f for f in _files if f.startswith(f'text/{_n}.')][0])
for _l in sorted(_lids-set(M)): print('!! 목록에 없는 과 id:',_l)
for _l,_n in M.items():
    if _n not in _nums: print('!! 원문 파일 없음:',_l,_n)
    if _l not in _lids: print('!! 과 파일 없음:',_l)
def norm(s):
    s=unicodedata.normalize('NFC',s.lower()).replace('ṁ','ṃ')
    return re.sub(r'[^a-zāīūṃṅñṭḍṇḷ]','',s)
for lid,num in M.items():
    src=open(glob.glob(f'text/{num}.*')[0],encoding='utf-8').read()
    verses=[]
    for line in open(f'src/features/lessons/lesson-data-{lid}.ts',encoding='utf-8'):
        line=line.strip().rstrip(',')
        if line.startswith('{"type": "verse"'):
            try: verses.append(json.loads(line)['pali'])
            except Exception as e: print('parse',lid,e)
    a=norm(src); b=norm(' '.join(verses))
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
    miss=[(i1,i2) for t,i1,i2,j1,j2 in sm.get_opcodes() if t in('delete','replace') and i2-i1>=1]
    extra=[(j1,j2) for t,i1,i2,j1,j2 in sm.get_opcodes() if t in('insert','replace') and j2-j1>=1]
    print(f'== {lid}: 원문 {len(a)}자 / 앱 구절 {len(verses)}개 {len(b)}자, 같음 {sm.ratio():.4f}, 원문에만 {sum(j-i for i,j in miss)}자, 앱에만 {sum(j-i for i,j in extra)}자')
    for i1,i2 in miss[:12]: print('   원문에만:', a[max(0,i1-15):i1]+'['+a[i1:i2]+']'+a[i2:i2+15])
    for j1,j2 in extra[:6]: print('   앱에만:', b[max(0,j1-15):j1]+'['+b[j1:j2]+']'+b[j2:j2+15])
