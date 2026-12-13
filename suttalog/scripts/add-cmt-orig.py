"""뜻 깊이 이해하기 해설에 빠알리 원문(orig)·VRI 단락 번호(para) 넣기 (운영자 결정 2026-12-13)
scripts/commentary/orig/<과>.json 의 항목마다 VRI 6차 결집본에서 원문을 그대로 잘라
scripts/commentary/ 의 모든 과(·_shared.json)의 같은 해설(출처 src + 해설 속 key 글이 같음)에 넣음.
  항목: {"src": 해설 출처, "key": 해설 글 일부, "spans": [[쪽, 시작 글, 끝 글], …]}
  · 여러 토막은 ' … '로 이음(긴 요약 해설은 핵심 문장만)  · 단락 번호는 첫 토막의 것
  · 토막마다 원문이 실제로 있는 쪽(시작~끝 쪽 모두)이 출처 쪽수(범위)에 없으면 알려 줌 → 출처를 6차 결집본 실제 쪽으로 고친다(운영자 지침 2026-12-13)
실행: python3 scripts/add-cmt-orig.py [과 …] → 그다음 python3 scripts/inject-commentary.py
준비: VRI romn 폴더(/tmp/pbt/tx/romn, pali-burmese-toolkit 스킬 setup)"""
import importlib.util, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('cop', HERE / 'cmt-orig-page.py')
cop = importlib.util.module_from_spec(spec); spec.loader.exec_module(cop)  # type: ignore
ROMN = Path('/tmp/pbt/tx/romn')
CMT = HERE / 'commentary'


def src_pages(src: str) -> set:
    """출처에 적힌 (약어, 권, 쪽) 모두 — 'KhpA 0.19–21 · MA 1.202' → 범위 안 쪽 전부"""
    out = set()
    ab = ''
    for part in src.split(' · '):
        m = re.match(r'(?:(\S+)\s+)?(\d+)\.(\d+)(?:[–-](\d+))?$', part.strip())
        if not m:
            continue
        ab = m.group(1) or ab  # 'VismṬ 1.249 · 1.264' — 약어 없는 토막은 앞 약어
        vol, a, b = m.group(2), m.group(3), m.group(4)
        for p in range(int(a), int(b or a) + 1):
            out.add((ab, vol, p))
    return out


def main() -> None:
    lids = sys.argv[1:] or sorted(p.stem for p in (CMT / 'orig').glob('*.json'))
    for lid in lids:
        specs = json.loads((CMT / 'orig' / f'{lid}.json').read_text(encoding='utf-8'))
        done = []
        for sp in specs:
            parts = [cop.span(s, a, b, ROMN) for s, a, b in sp['spans']]
            sp['_v'] = {'orig': ' … '.join(p['orig'] for p in parts), 'para': parts[0]['para']}
            # 토막마다 원문이 실제로 있는 쪽이 출처에 적힌 쪽(범위)에 드는지
            want = src_pages(sp['src'])
            for (s, _, _), p in zip(sp['spans'], parts):
                ab, vol = re.match(r'(\S+)\s+(\d+)\.', s).groups()
                for pg in range(p['page'], p['page_end'] + 1):  # 토막이 지나는 쪽 모두
                    if (ab, vol, pg) not in want:
                        rng = f'{p["page"]}' if p['page'] == p['page_end'] else f'{p["page"]}–{p["page_end"]}'
                        print(f'  ⚠ 쪽수 다름: {sp["src"]} 「{sp["key"]}」 → 원문은 {ab} {vol}.{rng}쪽')
                        break
        # 다른 과에 같은 해설(출처·글)이 있으면 그곳에도 함께 넣음
        for f in sorted(CMT.glob('*.json')):
            data = json.loads(f.read_text(encoding='utf-8'))
            n = 0
            for e in data:
                for c in e.get('cmt', []):
                    for sp in specs:
                        if c['src'] == sp['src'] and sp['key'] in c['text']:
                            c.update(sp['_v']); n += 1; done.append(sp['key'])
            if n:
                # 한 항목 한 줄 모양 유지
                body = ',\n'.join(json.dumps(e, ensure_ascii=False) for e in data)
                f.write_text(f'[\n{body}\n]\n', encoding='utf-8')
                print(f'{lid}: {f.name} 해설 {n}개에 원문')
        miss = [sp['key'] for sp in specs if sp['key'] not in done]
        if miss:
            raise SystemExit(f'{lid}: 맞는 해설을 못 찾음 {miss}')


if __name__ == '__main__':
    main()
