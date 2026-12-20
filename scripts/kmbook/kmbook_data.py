# 「경전으로 배우는 한국어」(미얀마인용) 교재 자료 엮기
# 앱 내용(빠알리 원문·한국어 번역·낱말 한국어 뜻, export-textbook-data.mts가 만든 JSON)
# + 미얀마어(scripts/kmbook/mm/<과 id>.json: 쉬운 미얀마어·종교부 번역·낱말 미얀마어 뜻·한국어 낱말·문법)
# → 과마다 '구절 + 그 구절에서 처음 나오는 낱말' 묶음. 앱에서 바뀌어 미얀마어가 맞지 않는 곳은 check 목록에 모음.
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
MMDIR = os.path.join(HERE, 'mm')


def ns(s):
    return re.sub(r'\s+', '', s or '')


def load_mm(lid):
    with open(os.path.join(MMDIR, lid + '.json'), encoding='utf-8') as f:
        return json.load(f)


def front():
    with open(os.path.join(MMDIR, '_front.json'), encoding='utf-8') as f:
        return json.load(f)


def build_lesson(app_lesson, check):
    """앱 과 하나 + 미얀마어 → 책에 넣을 과"""
    lid = app_lesson['id']
    mm = load_mm(lid)
    verses, labels, words, by_word = {}, {}, {}, {}
    pending_label = None
    for v in mm['verses']:
        if 'pali' not in v:  # 마디 이름 줄(예: '1게송: …')
            pending_label = v['label']
            continue
        k = ns(v['pali'])
        verses[k] = v
        if pending_label:
            labels[k] = pending_label
            pending_label = None
        for w in v.get('words', []):
            words.setdefault(ns(w['pali']) + '|' + ns(w['ko']), w['mm'])
            by_word.setdefault(ns(w['pali']), w['mm'])
    title = re.sub(r'^제\d+과\s*', '', app_lesson['title'])
    out = {'id': lid, 'no': app_lesson['no'], 'title_ko': title, 'title_mm': mm['title_mm'],
           'source_line': mm['source_line'], 'blocks': [], 'vocab': mm['vocab'],
           'word_order': mm.get('word_order'), 'grammar': mm['grammar']}
    where = f"제{app_lesson['no']}과 {title}"
    # 마디 (운영자 결정 2026-12-20 — 대념처경처럼 긴 과를 과 번호는 그대로 두고 과 안에서 마디로 나눔, 마디마다 연습 문제. 마디별 PDF 는 만들지 않음)
    parts = {p['at']: p for p in mm.get('parts', [])}
    out['parts'] = [{'n': i + 1, 'of': len(parts), 'ko': p['ko'], 'mm': p['mm']} for i, p in enumerate(mm.get('parts', []))]
    seen, pend = set(), []
    for s in app_lesson['steps']:
        if s.get('type') == 'teach' and s.get('word'):
            key = ns(s['word']) + '|' + ns(s.get('meaning'))
            if key in seen:
                continue
            seen.add(key)
            m, flag = words.get(key), ''
            if m is None:
                m = by_word.get(ns(s['word']))
                if m is not None:
                    flag = '뜻 바뀜'
                    check.append(f"{where} · 낱말 {s['word']} — 앱의 한국어 뜻이 바뀜({s.get('meaning')}). 미얀마어 뜻은 예전 것({m}) — 확인 필요")
                else:
                    m, flag = '', '없음'
                    check.append(f"{where} · 낱말 {s['word']} ({s.get('meaning')}) — 미얀마어 뜻 없음")
            pend.append({'pali': s['word'], 'ko': s.get('meaning', ''), 'mm': m, 'flag': flag})
        elif s.get('type') == 'verse':
            k = ns(s['pali'])
            v = verses.get(k)
            if v is None:
                check.append(f"{where} · 구절 「{s['pali'][:50]}…」 — 미얀마어 번역 없음 (앱에서 새로 넣었거나 바뀐 구절)")
                v = {'mm': '', 'tr': ''}
            elif ns(v.get('ko')) != ns(s.get('translation')):
                check.append(f"{where} · 구절 「{s['pali'][:50]}…」 — 앱의 한국어 번역이 바뀜. 쉬운 미얀마어가 새 번역과 맞는지 확인 필요")
            if k in labels:
                if labels[k] in parts:
                    out['blocks'].append({'part': out['parts'][list(parts).index(labels[k])]})
                out['blocks'].append({'label': labels[k]})
            out['blocks'].append({'verse': {'pali': s['pali'], 'ko': s.get('translation', ''),
                                            'mm': v['mm'], 'tr': v['tr']}, 'words': pend})
            pend = []
    if parts and sum('part' in b for b in out['blocks']) != len(parts):
        check.append(f"{where} · 마디 {len(parts)}개 중 일부의 시작 소제목을 못 찾음 — mm/{lid}.json parts 의 at 확인 필요")
    return out


def split_parts(L):
    """마디가 있는 과 → [(마디, 그 마디의 블록들)]. 첫 마디 앞의 블록(경 제목)은 첫 마디에 붙임. 마디가 없으면 [(None, 모든 블록)]"""
    if not L.get('parts'):
        return [(None, L['blocks'])]
    res, head = [], []
    for b in L['blocks']:
        if 'part' in b:
            res.append((b['part'], head + [])); head = []
            continue
        (res[-1][1] if res else head).append(b)
    return res


def build_all(app_json):
    with open(app_json, encoding='utf-8') as f:
        app = json.load(f)
    check = []
    lessons = [build_lesson(l, check) for l in app if os.path.exists(os.path.join(MMDIR, l['id'] + '.json'))]
    return lessons, check
