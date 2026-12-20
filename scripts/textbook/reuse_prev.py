#!/usr/bin/env python3
"""교재가 바뀌지 않았으면 지금 사이트의 교재 파일을 다시 쓰기 (배포 시간 줄이기, 2026-12-20)

교재 PDF 만들기는 배포에서 가장 오래 걸린다(경전 교재 40분 넘게). 그래서
교재를 만드는 재료(앱에서 뽑은 자료 JSON + 교재 만드는 프로그램 폴더)의 '지문'을 비교해
같으면 새로 만들지 않고 사이트(palistudy.dhammadana.kr)에 올라가 있는 파일을 내려받아 쓴다.

  python3 reuse_prev.py fetch <폴더> <재료...>   # 0 = 다시 씀(끝), 1 = 새로 만들어야 함
  python3 reuse_prev.py stamp <폴더> <재료...>   # 새로 만든 뒤: 지문·파일 목록을 폴더에 적음

<폴더>는 site/ 아래 교재 폴더(예: site/primer/textbook) — 사이트 주소도 여기서 정한다.
<재료>는 파일이나 폴더. 폴더는 안의 파일을 모두(이름 순) 지문에 넣는다.
지문·파일 목록은 <폴더>/build-stamp.json. 파일마다 sha256을 적어 두어, 내려받은 것이
하나라도 없거나 다르면 다시 쓰지 않고 새로 만든다(반쪽짜리 교재가 올라가지 않게).
"""
import hashlib, json, os, shutil, sys, tempfile, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

# 시험할 때는 TEXTBOOK_SITE 로 다른 주소를 줄 수 있음
SITE = os.environ.get('TEXTBOOK_SITE', 'https://palistudy.dhammadana.kr')
STAMP = 'build-stamp.json'
# 재료가 같아도 교재를 모두 새로 만들고 싶으면 이 값을 바꿔 올린다
# (예: 배포 컴퓨터의 글꼴·weasyprint 판을 바꿨을 때)
REV = '1'


def walk(path):
    """재료 하나 → (지문에 넣을 이름, 실제 경로) 목록. 폴더는 이름 순"""
    if os.path.isfile(path):
        return [(path, path)]
    out = []
    for root, dirs, files in os.walk(path):
        dirs[:] = sorted(d for d in dirs if d != '__pycache__')
        for f in sorted(files):
            if f.endswith('.pyc'):
                continue
            p = os.path.join(root, f)
            out.append((p.replace(os.sep, '/'), p))
    return out


def fingerprint(inputs):
    h = hashlib.sha256(f'rev {REV}\n'.encode())
    for item in inputs:
        if not os.path.exists(item):
            sys.exit(f'재료가 없음: {item}')
        for name, p in walk(item):
            h.update(name.encode() + b'\0')
            with open(p, 'rb') as fp:
                h.update(hashlib.sha256(fp.read()).digest())
    return h.hexdigest()


def sha_file(p):
    h = hashlib.sha256()
    with open(p, 'rb') as fp:
        for chunk in iter(lambda: fp.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def site_url(folder, rel):
    """site/primer/textbook + index.json → https://…/primer/textbook/index.json"""
    sub = os.path.relpath(folder, 'site').replace(os.sep, '/')
    return f'{SITE}/{sub}/{rel}'


def get(url, dest=None, tries=3):
    """내려받기. 주소 끝 ?v= 는 중간 저장소(Cloudflare)의 옛 파일을 피하려는 것"""
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'palistudy-deploy'})
            with urllib.request.urlopen(req, timeout=120) as r:
                if dest is None:
                    return r.read()
                with open(dest, 'wb') as fp:
                    shutil.copyfileobj(r, fp)
                return True
        except Exception as e:  # 잠깐 끊긴 것일 수 있으니 몇 번 더
            last = e
            time.sleep(3 * (i + 1))
    raise RuntimeError(f'{url}: {last}')


def fetch(folder, inputs):
    fp = fingerprint(inputs)
    print(f'재료 지문: {fp[:16]}…')
    try:
        raw = get(site_url(folder, f'{STAMP}?v={fp}'))
        old = json.loads(raw)
    except Exception as e:
        print(f'사이트에 지문 기록이 없음 → 새로 만듦 ({e})')
        return 1
    if old.get('fingerprint') != fp:
        print(f'재료가 바뀜(사이트 {str(old.get("fingerprint"))[:16]}…) → 새로 만듦')
        return 1
    files = old.get('files') or {}
    if not files:
        print('사이트 파일 목록이 비어 있음 → 새로 만듦')
        return 1
    # 임시 폴더에 다 받아 확인한 뒤에야 옮김 — 중간에 실패해도 반쪽 폴더가 남지 않게
    tmp = tempfile.mkdtemp(prefix='reuse-')

    def one(item):
        rel, sha = item
        dest = os.path.join(tmp, rel)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        get(site_url(folder, f'{rel}?v={sha[:12]}'), dest)
        if sha_file(dest) != sha:
            raise RuntimeError(f'{rel}: 받은 파일이 기록과 다름')
        return os.path.getsize(dest)

    t0 = time.time()
    try:
        with ThreadPoolExecutor(8) as ex:
            total = sum(ex.map(one, sorted(files.items())))
    except Exception as e:
        print(f'사이트 파일을 받지 못함 → 새로 만듦 ({e})')
        shutil.rmtree(tmp, ignore_errors=True)
        return 1
    with open(os.path.join(tmp, STAMP), 'wb') as f:  # 받은 그대로
        f.write(raw)
    os.makedirs(folder, exist_ok=True)
    shutil.copytree(tmp, folder, dirs_exist_ok=True)
    shutil.rmtree(tmp, ignore_errors=True)
    print(f'바뀌지 않음 → 사이트 교재 다시 씀: 파일 {len(files)}개, '
          f'{total / 1e6:.1f}MB, {time.time() - t0:.0f}초')
    return 0


def stamp(folder, inputs):
    files = {}
    for root, _, names in os.walk(folder):
        for n in names:
            p = os.path.join(root, n)
            rel = os.path.relpath(p, folder).replace(os.sep, '/')
            if rel != STAMP:
                files[rel] = sha_file(p)
    fp = fingerprint(inputs)
    with open(os.path.join(folder, STAMP), 'w', encoding='utf-8') as f:
        json.dump({'fingerprint': fp, 'files': dict(sorted(files.items()))},
                  f, ensure_ascii=False, indent=0)
    print(f'지문 기록: {fp[:16]}…, 파일 {len(files)}개')
    return 0


if __name__ == '__main__':
    if len(sys.argv) < 4 or sys.argv[1] not in ('fetch', 'stamp'):
        sys.exit(__doc__)
    cmd, folder, inputs = sys.argv[1], sys.argv[2], sys.argv[3:]
    sys.exit(fetch(folder, inputs) if cmd == 'fetch' else stamp(folder, inputs))
