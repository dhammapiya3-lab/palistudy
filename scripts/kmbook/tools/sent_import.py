# 문장마다 풀이 — 짧은 글 꼴로 쓴 것을 sent/ JSON 에 넣기
# 사용: python3 sent_import.py <글 파일>   (파일 안 '=== 과 id' 줄로 과를 나눔)
# 글 꼴 (줄마다):
#   @V 기본형 | 품사 | 미얀마어 뜻 | 풀이          → sent/_vocab.json (같은 낱말은 책 전체에서 하나 — 이미 있으면 바꿈)
#   @G 이름 | 미얀마어 설명 | 보기                → sent/_grammar.json (같은 이름 = 같은 설명)
#   # 한국어 문장                                  → 새 문장 시작
#   P: 빠알리   M: 쉬운 미얀마어   T: 메모(미얀마어)   *  (외울 문장)
#   N: 조각=미얀마어 | 조각=미얀마어 …            (대역 — 조각을 이으면 문장과 같아야 함)
#   V: 기본형=문장 속 꼴 ; 기본형=꼴 !! 이 문장 풀이 …
#   G: 이름 ; 이름=보기 …
import json, os, sys
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SD = os.path.join(HERE, 'sent')


def rd(p, d):
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else d


def wr(p, o):
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(o, f, ensure_ascii=False, indent=1)
        f.write('\n')


def parse(text):
    V, G, S, cur = {}, {}, [], None
    for raw in text.split('\n'):
        l = raw.strip()
        if not l:
            continue
        if l.startswith('@V '):
            b, pos, mean, ex = [x.strip() for x in l[3:].split('|', 3)]; V[b] = [pos, mean, ex]
        elif l.startswith('@G '):
            n, my, ex = [x.strip() for x in l[3:].split('|', 2)]; G[n] = [my, ex]
        elif l.startswith('# '):
            cur = {'ko': l[2:].strip(), 'nis': [], 'v': [], 'g': []}; S.append(cur)
        elif l == '*':
            cur['star'] = True
        elif l[:2] in ('P:', 'M:', 'T:', 'N:', 'V:', 'G:'):
            k, val = l[0], l[2:].strip()
            if k == 'P': cur['pali'] = val
            elif k == 'M': cur['mm'] = val
            elif k == 'T': cur['note'] = val
            elif k == 'N': cur['nis'] += [[a.strip(), b.strip()] for a, b in (x.split('=', 1) for x in val.split(' | '))]
            elif k == 'V': cur['v'] += [[a.strip()] + [y.strip() for y in b.split(' !! ')] for a, b in (x.split('=', 1) for x in val.split(' ; '))]
            elif k == 'G': cur['g'] += [(x.split('=', 1) if '=' in x else x) for x in (y.strip() for y in val.split(' ; '))]
        else:
            raise SystemExit(f'모르는 줄: {raw}')
    for s in S:
        s['g'] = [g if isinstance(g, str) else [g[0].strip(), g[1].strip()] for g in s['g']]
        for k in ('v', 'g'):
            if not s[k]: del s[k]
    return V, G, S


def put(lid, text):
    V, G, S = parse(text)
    vv, gg = rd(os.path.join(SD, '_vocab.json'), {}), rd(os.path.join(SD, '_grammar.json'), {})
    vv.update(V); gg.update(G)
    wr(os.path.join(SD, '_vocab.json'), dict(sorted(vv.items()))); wr(os.path.join(SD, '_grammar.json'), dict(sorted(gg.items())))
    p = os.path.join(SD, lid + '.json')
    cur = rd(p, {'sents': []})
    keys = {s['ko'].replace(' ', ''): i for i, s in enumerate(cur['sents'])}
    for s in S:
        k = s['ko'].replace(' ', '')
        if k in keys: cur['sents'][keys[k]] = s
        else: cur['sents'].append(s)
    wr(p, cur)
    print(f'{lid}: 문장 {len(S)}개 넣음 (모두 {len(cur["sents"])}개) · 낱말 +{len(V)} · 문법 +{len(G)}')


if __name__ == '__main__':
    import re
    for part in re.split(r'^=== ', open(sys.argv[1], encoding='utf-8').read(), flags=re.M)[1:]:
        lid, _, body = part.partition('\n')
        put(lid.strip(), body)
