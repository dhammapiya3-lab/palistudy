"""뜻 깊이 이해하기 원문 찾기 도우미 — 해설 출처('KhpA 0.143')의 6차 결집본 쪽을 VRI 원문으로 보여 줌
쪽 안의 단락 번호를 [¶3]처럼, 앞 쪽에서 이어지는 단락은 [¶3 이어짐]으로 표시.
원문은 이 도구가 보여 준 글을 그대로 옮겨 적는다(기억으로 쓰거나 고치지 않음).

준비: VRI tipitaka-xml 저장소의 romn 폴더(pali-burmese-toolkit 스킬 setup이 /tmp/pbt/tx/romn 에 받음)
실행: python3 scripts/cmt-orig-page.py "KhpA 0.143" [--romn /tmp/pbt/tx/romn] [--find ratiṃ]
      출처가 'Vism 1.203–204'처럼 여러 쪽이면 그 쪽들을 모두 보여 줌. --find 는 그 낱말이 든 문장만."""
import argparse, html, re, sys
from pathlib import Path

# 출처 약어 → VRI 파일 (commentary-src.ts 의 약어와 같음). 권 번호로 파일을 고름
FILES = {
    'KhpA': ['s0501a.att'], 'ItA': ['s0504a.att'], 'AbhavṬ': ['abh08t.nrf'], 'SnA': ['s0505a.att'], 'UdA': ['s0503a.att'], 'ThagA': ['s0508a1.att', 's0508a2.att'],
    'DA': ['s0101a.att', 's0102a.att', 's0103a.att'], 'DṬ': ['s0101t.tik', 's0102t.tik', 's0103t.tik'],
    'MA': ['s0201a.att', 's0202a.att', 's0203a.att'], 'MṬ': ['s0201t.tik', 's0202t.tik', 's0203t.tik'],
    'SA': ['s0301a.att', 's0302a.att', 's0303a.att', 's0304a.att', 's0305a.att'],
    'SṬ': ['s0301t.tik', 's0302t.tik', 's0303t.tik', 's0304t.tik', 's0305t.tik'],
    'AA': ['s0401a.att', 's0402a.att', 's0403a.att', 's0404a.att', 's0405a.att', 's0406a.att', 's0407a.att', 's0408a.att', 's0409a.att', 's0410a.att', 's0411a.att'],
    'DhsA': ['abh01a.att'], 'DhsAnuṬ': ['abh04t.nrf'], 'VibhA': ['abh02a.att'], 'VibhṬ': ['abh02t.tik'], 'VibhAnuṬ': ['abh02t.tik'], 'Mohavicchedanī': ['abh09t.nrf'],
    'Vism': ['e0101n.mul', 'e0102n.mul'], 'VismṬ': ['e0103n.att', 'e0104n.att'],
    'VinA': ['vin01a.att', 'vin02a1.att', 'vin02a2.att', 'vin02a3.att', 'vin02a4.att'],
    'Sārattha': ['vin01t1.tik', 'vin01t2.tik', 'vin02t.tik'], 'Vimati': ['vin07t.nrf'], 'Vajira': ['vin06t.nrf'], 'KkvAbhṬ': ['vin09t.nrf'],
    'DṬn': ['s0104t.nrf', 's0105t.nrf'],
    'PsA': ['s0517a.att'], 'Nidd1': ['s0515m.mul'], 'Nidd1A': ['s0515a.att'], 'PugA': ['abh03a.att'],
    'JA': ['s0513a1.att', 's0513a2.att', 's0513a3.att', 's0513a4.att', 's0514a1.att', 's0514a2.att', 's0514a3.att'],
    # 경 본문(삼장)을 근거로 든 해설 — spans 에서만 쓰는 약어(화면 출처에는 나오지 않음)
    'DNm': ['s0101m.mul', 's0102m.mul', 's0103m.mul'],
    'SNm': ['s0301m.mul', 's0302m.mul', 's0303m.mul', 's0304m.mul', 's0305m.mul'],
    'ANm': ['s0401m.mul', 's0402m1.mul', 's0402m2.mul', 's0402m3.mul', 's0403m1.mul', 's0403m2.mul', 's0403m3.mul',
            's0404m1.mul', 's0404m2.mul', 's0404m3.mul', 's0404m4.mul'],
    'Itm': ['s0504m.mul'], 'Snpm': ['s0505m.mul'],
}
TAG = re.compile(r'<[^>]+>')


def load(romn: Path, f: str) -> str:
    raw = (romn / f'{f}.xml').read_bytes()
    return raw.decode('utf-16') if raw[:2] in (b'\xff\xfe', b'\xfe\xff') else raw.decode('utf-8', 'replace')


def pages_of(xml: str, vol: str, first: int, last: int) -> str:
    """vol.first ~ vol.last 쪽 글. 단락 시작에 [¶N] 표시"""
    xml = re.sub(r'<note>.*?</note>', '', xml, flags=re.S)
    # 새 장(경) 제목은 [§]로 표시 — 단락 번호는 장마다 새로 시작하므로 앞 장의 번호를 잇지 않게 함
    xml = re.sub(r'<p rend="chapter"[^>]*>', '\n[§] ', xml)
    xml = re.sub(r'<p rend="[^"]*" n="(\d+)"[^>]*>', r'\n[¶\1] ', xml)
    xml = re.sub(r'</p>|<head[^>]*>', '\n', xml)
    start = xml.find(f'<pb ed="M" n="{vol}.{first:04d}"')
    if start < 0:
        return ''
    end = xml.find(f'<pb ed="M" n="{vol}.{last + 1:04d}"', start)
    # 쪽 첫머리가 어느 단락 안인지(앞 쪽에서 이어짐)
    prev = re.findall(r'\[¶(\d+)\]|\[§\]', xml[:start])
    body = xml[start:end if end > 0 else None]
    body = re.sub(r'<pb ed="M" n="\d+\.(\d+)"\s*/>', r' ⟨\1쪽⟩ ', body)
    text = html.unescape(TAG.sub('', body))
    text = '\n'.join(re.sub(r'[ \t]+', ' ', ln).strip() for ln in text.split('\n'))
    head = f'[¶{prev[-1]} 이어짐] ' if prev and prev[-1] else ''
    return head + re.sub(r'\n{2,}', '\n', text).strip()


def page_text(src: str, romn: Path) -> tuple[str, int]:
    """'Vism 1.203-204' → (그 쪽들의 글, 첫 쪽)"""
    m = re.match(r'(\S+)\s+(\d+)\.(\d+)(?:[–-](\d+))?$', src.strip())
    if not m or m.group(1) not in FILES:
        raise SystemExit(f'{src}: 약어를 모름')
    ab, vol, p1 = m.group(1), m.group(2), int(m.group(3))
    p2 = int(m.group(4) or p1)
    for f in FILES[ab]:
        if (romn / f'{f}.xml').exists():
            t = pages_of(load(romn, f), vol, p1, p2)
            if t:
                return t, p1
    raise SystemExit(f'{src}: 그 쪽을 찾지 못함')


def span(src: str, start: str, end: str, romn: Path) -> dict:
    """그 쪽들에서 start~end 글을 그대로 잘라 {'orig','para','page'} — 못 찾으면 멈춤"""
    t, p1 = page_text(src, romn)
    i = t.find(start)
    j = t.find(end, i + len(start) - len(end) if start == end else i)
    if i < 0 or j < 0:
        raise SystemExit(f'{src}: 시작 글 「{start}」 또는 끝 글 「{end}」을 못 찾음')
    piece = re.sub(r'\s*⟨\d+쪽⟩\s*', ' ', t[i:j + len(end)])
    piece = re.sub(r'\n?(\[¶\d+[^\]]*\]|\[§\]) ?(\d+\. )?', '\n', piece)
    piece = '\n'.join(re.sub(r' +', ' ', ln).strip() for ln in piece.split('\n') if ln.strip())
    paras = re.findall(r'\[¶(\d+)|\[§\]', t[:i + 1])  # 마지막이 [§](새 장)이면 단락 번호 없음
    pg = re.findall(r'⟨(\d+)쪽⟩', t[:i + 1])
    pg_end = re.findall(r'⟨(\d+)쪽⟩', t[:j + len(end)])  # 토막이 끝나는 쪽(쪽을 넘어가면 범위로 적음)
    return {'orig': piece, 'para': paras[-1] if paras else '', 'page': int(pg[-1]) if pg else p1,
            'page_end': int(pg_end[-1]) if pg_end else p1}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('--romn', default='/tmp/pbt/tx/romn')
    ap.add_argument('--find', default='')
    ap.add_argument('--span', default='')
    a = ap.parse_args()
    romn = Path(a.romn)
    for part in a.src.split(' · '):
        m = re.match(r'(\S+)\s+(\d+)\.(\d+)(?:[–-](\d+))?$', part.strip())
        if not m or m.group(1) not in FILES:
            print(f'## {part}: 약어를 모름 — FILES에 더하거나 직접 찾기', file=sys.stderr)
            continue
        ab, vol, p1 = m.group(1), m.group(2), int(m.group(3))
        p2 = int(m.group(4) or p1)
        for f in FILES[ab]:
            if not (romn / f'{f}.xml').exists():
                continue
            t = pages_of(load(romn, f), vol, p1, p2)
            if not t:
                continue
            print(f'## {part} — {f}')
            if a.span:
                import json
                st, en = a.span.split('…')
                print(json.dumps(span(part, st, en, romn), ensure_ascii=False))
                break
            if a.find:
                for s in re.split(r'(?<=[.;?!])\s+', t):
                    if a.find.lower() in s.lower():
                        print('…', s)
            else:
                print(t)
            break
        else:
            print(f'## {part}: 그 쪽을 찾지 못함', file=sys.stderr)


if __name__ == '__main__':
    main()
