# 2026-12-17 첫판 PDF에서 글자를 되살린 txt 두 개(독송문·경전 읽기)에서 미얀마어를 뽑아 과마다 JSON으로 만든다.
# 한 번 쓰고 끝나는 도구(기록용). 이후 미얀마어는 scripts/kmbook/mm/<과 id>.json 을 직접 고친다.
# 사용: python3 parse_restored_txt.py <독송문.txt> <경전읽기.txt> <출력 폴더>
import json, os, re, sys

ORDER = ['namo', 'trisarana', 'pancasila', 'atthasila', 'tisarana-guna', 'metta', 'mangala', 'ratana',
         'sn45-8', 'sn56-11', 'sn22-59', 'mn10', 'sn35-28']
MM = re.compile(r'[က-႟ꩠ-ꩿꧠ-꧿]')
HANGUL = re.compile(r'[가-힣ㄱ-ㆎ]')
LATIN = re.compile(r'[A-Za-zÀ-ɏḀ-ỿ]')
TABLE_HEAD = 'ပါဠိ\t한국어\tမြန်မာ'
TR = 'ပိဋကတ် မြန်မာပြန် '


def tidy(lines):
    """줄바꿈으로 끊긴 글을 한 줄로 잇고, PDF에서 빠진 띄어쓰기 가운데 분명한 것만 되살림"""
    s = ''
    for ln in lines:
        ln = ln.strip()
        if not ln:
            continue
        if not s or ln[0] in ')]”’,.:;!?၊။' or s[-1] in '([“‘':
            s += ln
        else:
            s += ' ' + ln
    s = re.sub(r'([၊။])(?=[^\s\d)\]”’"\'—\-])', r'\1 ', s)
    s = re.sub(r'\s+([၊။)\]])', r'\1', s)
    s = re.sub(r'([(\[])\s+', r'\1', s)
    return re.sub(r'\s{2,}', ' ', s).strip()


def split_mm(rest):
    """'한국어 뜻 + 미얀마어 뜻'이 붙은 칸을 나눔: 첫 미얀마 글자(앞의 여는 괄호·따옴표 포함)부터가 미얀마어"""
    m = MM.search(rest)
    if not m:
        return rest.strip(), ''
    i = m.start()
    while i > 0 and rest[i - 1] in '([“‘':
        i -= 1
    return rest[:i].strip(), rest[i:].strip()


def split_pali(row):
    """탭이 없는 줄: 첫 한글(앞의 괄호·따옴표·물결 포함)부터가 한국어"""
    m = HANGUL.search(row)
    if not m:
        return row.strip(), ''
    i = m.start()
    while i > 0 and row[i - 1] in '([“"‘\'~ ':
        i -= 1
    return row[:i].strip(), row[i:].strip()


def parse_row(text):
    parts = text.split('\t')
    if len(parts) >= 3:
        pali, ko, mm = parts[0], parts[1], '\t'.join(parts[2:])
        if not MM.search(mm):  # 칸이 어긋난 줄
            ko, mm = split_mm(parts[1] + ' ' + mm)
    elif len(parts) == 2:
        pali = parts[0]
        ko, mm = split_mm(parts[1])
        if not HANGUL.search(pali) and not ko:  # '빠알리 한국어\t미얀마어' 꼴
            pali, ko = split_pali(parts[0]); mm = parts[1]
        elif HANGUL.search(pali):
            pali, ko0 = split_pali(pali); ko = (ko0 + ' ' + ko).strip()
    else:
        pali, rest = split_pali(text)
        ko, mm = split_mm(rest)
    return {'pali': pali.strip(), 'ko': ko.strip(), 'mm': tidy([mm])}


def clean_pages(text):
    """쪽 표시와 쪽 아래 머리글(과 이름 + 쪽 번호)을 지움"""
    lines = text.split('\n')
    out = []
    for i, ln in enumerate(lines):
        if re.match(r'^===== \d+쪽 =====$', ln.strip()):
            continue
        if re.match(r'^\d+$', ln.strip()):
            continue
        if re.match(r'^제\d+과 .+ · .+$', ln.strip()) and i + 1 < len(lines) and re.match(r'^\d+$', lines[i + 1].strip()):
            continue
        out.append(ln.rstrip('\n'))
    return out


def parse_grammar(lines):
    items, cur = [], None
    for ln in lines:
        s = ln.strip()
        if not s:
            continue
        if re.match(r'^[①-⑳]', s):
            cur = {'head': s, 'body': [], 'ex': []}
            items.append(cur)
        elif cur is None:
            continue
        elif s.startswith('예 · ဥပမာ'):
            cur['ex'].append(s)
        elif cur['ex']:
            cur['ex'].append(s)
        else:
            cur['body'].append(s)
    res = []
    for it in items:
        head = it['head']
        m = re.match(r'^([①-⑳])\s*(.*?)\s+—\s+(.*)$', head)
        res.append({'no': m.group(1) if m else head[0],
                    'title': (m.group(2) if m else head[1:]).strip(),
                    'mm': (m.group(3) if m else '').strip(),
                    'body': tidy(it['body']),
                    'example': re.sub(r'^예 · ဥပမာ\s*—\s*', '', tidy(it['ex']))})
    return res


def parse_vocab(lines):
    rows = []
    for ln in lines:
        if not ln.strip() or ln.strip().startswith('한국어\tမြန်မာ'):
            continue
        p = ln.split('\t')
        if len(p) >= 3:
            rows.append({'ko': p[0].strip(), 'mm': tidy([p[1]]), 'pali': p[2].strip()})
        elif rows:  # 앞 줄에 이어지는 줄
            rows[-1]['mm'] = tidy([rows[-1]['mm'], ln])
    return rows


def parse_lesson(lines):
    head = lines[0].strip()
    m = re.match(r'^제(\d+)과 (.+?) · (.+)$', head)
    les = {'no': int(m.group(1)), 'title_ko': m.group(2), 'title_mm': m.group(3).strip(),
           'source_line': lines[1].strip(), 'verses': [], 'vocab': [], 'grammar': [], 'word_order': None}
    sec = {'1': [], '2': [], 'order': [], 'gram': []}
    cur = '1'
    for ln in lines[2:]:
        s = ln.strip()
        if s.startswith('1. 경전 구절과 낱말'):
            cur = '1'; continue
        if s.startswith('2. 이 과의 한국어 낱말'):
            cur = '2'; continue
        if re.match(r'^\d\. 어순 비교', s):
            cur = 'order'; continue
        if re.match(r'^\d\. 한국어 문법', s):
            cur = 'gram'; continue
        sec[cur].append(ln)
    les['vocab'] = parse_vocab(sec['2'])
    les['grammar'] = parse_grammar(sec['gram'])
    les['word_order_raw'] = [l for l in sec['order'] if l.strip()]
    # 1절: 구절 · 낱말 표
    L = sec['1']
    i, v, mode, rows = 0, None, None, []

    def flush_rows():
        if v is not None and rows:
            v['words'] = [parse_row(r) for r in rows]

    buf = {'pali': [], 'ko': [], 'mm': [], 'tr': []}
    while i < len(L):
        s = L[i].strip()
        nxt = next((L[j].strip() for j in range(i + 1, len(L)) if L[j].strip()), '')
        if not s:
            i += 1; continue
        if s.startswith('ပါဠိ ') and not s.startswith(TABLE_HEAD):
            flush_rows(); rows = []
            v = {'pali': '', 'ko': '', 'mm': '', 'tr': '', 'words': []}
            les['verses'].append(v)
            buf = {'pali': [s[5:]], 'ko': [], 'mm': [], 'tr': []}; mode = 'pali'
        elif s.startswith('한국어 ') and mode == 'pali':
            buf['ko'].append(s[4:]); mode = 'ko'
        elif s.startswith('မြန်မာ ') and mode == 'ko':
            buf['mm'].append(s[len('မြန်မာ '):]); mode = 'mm'
        elif s.startswith(TR.strip()) and mode == 'mm':
            buf['tr'].append(s[len(TR):] if s.startswith(TR) else s[len(TR.strip()):]); mode = 'tr'
        elif s.startswith(TABLE_HEAD.split('\t')[0] + '\t'):
            mode = 'table'
        elif mode == 'table' and not MM.search(s) and '\t' not in s and nxt.startswith('ပါဠိ '):
            flush_rows()
            nl = {'label': s}
            v = None; rows = []; mode = 'label'
            les['verses'].append(nl)
        elif mode == 'table':
            if LATIN.match(s) or (s[0] in '“"' and '\t' in s):
                rows.append(s)
            elif rows:
                rows[-1] += ('' if s[0] in ')]' else ' ') + s
        elif mode in ('pali', 'ko', 'mm', 'tr'):
            buf[mode].append(s)
        if v is not None and mode in ('pali', 'ko', 'mm', 'tr', 'table'):
            v['pali'] = ' '.join(x.strip() for x in buf['pali'])
            v['ko'] = ' '.join(x.strip() for x in buf['ko'])
            v['mm'] = tidy(buf['mm'])
            v['tr'] = tidy(buf['tr'])
        i += 1
    flush_rows()
    return les


def parse_file(path):
    lines = clean_pages(open(path, encoding='utf-8').read())
    # 머리말(일러두기) — 첫 과 앞
    starts = [i for i, l in enumerate(lines) if re.match(r'^제\d+과 .+ · .+$', l.strip())
              and i + 1 < len(lines) and ('ပိဋကတ်' in lines[i + 1] or '전통' in lines[i + 1])]
    front = lines[:starts[0]]
    lessons = []
    for k, st in enumerate(starts):
        en = starts[k + 1] if k + 1 < len(starts) else len(lines)
        lessons.append(parse_lesson(lines[st:en]))
    return front, lessons


def main():
    a, b, out = sys.argv[1:4]
    os.makedirs(out, exist_ok=True)
    front, les1 = parse_file(a)
    _, les2 = parse_file(b)
    for les in les1 + les2:
        les['id'] = ORDER[les['no'] - 1]
        with open(os.path.join(out, les['id'] + '.json'), 'w', encoding='utf-8') as f:
            json.dump(les, f, ensure_ascii=False, indent=1)
        nv = sum(1 for v in les['verses'] if 'pali' in v)
        nw = sum(len(v.get('words', [])) for v in les['verses'])
        print(les['no'], les['id'], '구절', nv, '낱말', nw, '한국어 낱말', len(les['vocab']), '문법', len(les['grammar']))
    with open(os.path.join(out, '_front_raw.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(front))


if __name__ == '__main__':
    main()
