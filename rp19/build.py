"""rp19 timeline: 감풀이 해결 선지 분석법 (24번 제목 문제)."""
import json, re, wave, difflib
TR = json.load(open('tr_m.json'))['m']
W = [[round(w[0], 3), round(w[1], 3), w[2].strip()] for s in TR for w in s['w']]
_w = wave.open('voice.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
def at(sub, k=0, after=0.0):
    c = [w[0] for w in W if sub in w[2] and w[0] >= after]; return round(c[k], 2)
norm = lambda x: re.sub(r'[^0-9A-Za-z가-힣]', '', x).lower()
cs, ci = '', []
for j, w in enumerate(W):
    n = norm(w[2]); cs += n; ci += [j] * len(n)
UL = [l.strip() for l in open('user_lines.txt') if l.strip()]
us = ''.join(norm(l) for l in UL); m = {}
for blk in difflib.SequenceMatcher(None, us, cs, autojunk=False).get_matching_blocks():
    for q in range(blk.size): m[blk.a + q] = blk.b + q
starts, pos = [], 0
for l in UL:
    q = pos
    while q not in m and q < len(us): q += 1
    starts.append(W[ci[m[q]]][0]); pos += len(norm(l))
KEY = ['주목', '감으로', '꼭 틀린다', '시간 날린다', '선지 이해', '감 풀이', '3단계', '예시 문제', '수명이 길고', '최신 기사의 맥락', '이해했다고', '비슷한 단어', '뭐가 나와야', '더 오래 가고', '길게 유지', '여러 맥락', '비교해', '더 오래 간다', '정답', '최신 콘텐츠로', '최신성', '미래', '끼워 맞춥니다', '최신적인 건가', '전망이겠지', '낚이는', '제대로', '매력적인 오답', '낚시라고', '근거로', '팔로우']
out = []
for j, l in enumerate(UL):
    s0 = starts[j]; nxt = starts[j + 1] if j + 1 < len(UL) else TOT
    last = [w for w in W if s0 <= w[0] < nxt]
    e = nxt if last and nxt - last[-1][1] < 0.6 else (last[-1][1] + 0.35 if last else nxt)
    t = l
    t = t.replace('|', '\n')
    for k in KEY:
        if k in t: t = t.replace(k, '{' + k + '}', 1); break
    out.append({'s': round(s0, 3), 'e': round(e, 3), 'text': t})
E = []
def add(**k): E.append(k)
Y = 360
R, B = '#E0473E', '#2352E8'
SH = dict(img='rp19_q.png', iw=1027, ih=1153, vh=980)
FULL = [0, 0, 1027, 1153]
SHELF, OLD, CUR = [395, 245, 738, 282], [150, 293, 925, 332], [55, 342, 325, 380]
PS = dict(box=[40, 232, 990, 392], f=[50, 240, 935, 384])
ROW1 = dict(box=[45, 898, 925, 962], f=[50, 906, 915, 954]); ROW2 = dict(box=[45, 948, 935, 1010], f=[50, 955, 932, 1002]); ROW5 = dict(box=[45, 1096, 850, 1152], f=[50, 1101, 845, 1146])
HL = [dict(s=0, type='hl', r=SHELF), dict(s=0, type='hl', r=OLD, c='b'), dict(s=0, type='hl', r=CUR, c='b')]
add(s=0.0, e=3.1, clean=True, k='m_big', y=430, size=92, lines=[{'s': 0.0, 'text': '영어 시험 볼 때'}, {'s': 0.0, 'text': '여기 해당되면'}, {'s': 0.0, 'text': '등급 안 오릅니다', 'hl': {'s': 0.6, 'd': 0.45}}])
add(s=3.1, e=13.0, clean=True, k='m_list', y=Y + 40, title='하나라도 해당되면 {주목!}', items=[{'s': 3.1, 'ck': 5.9, 'text': '감으로 푸는 것 같다'}, {'s': 6.6, 'ck': 8.8, 'text': '둘 중 하나 고르면 {꼭 틀린다}'}, {'s': 9.7, 'ck': 11.8, 'text': '답 고민하다 {시간 날린다}'}])
add(s=13.0, e=17.3, clean=True, k='m_big', y=Y + 180, size=92, lines=[{'s': 13.0, 'text': '하나라도 해당되면'}, {'s': 14.2, 'text': '{선지 이해}를'}, {'s': 15.2, 'text': '건너뛰는 중!', 'pill': R, 'size': 92}])
add(s=17.3, e=20.6, clean=True, k='m_big', y=Y + 180, size=92, lines=[{'s': 17.3, 'text': '쌤이 확실히'}, {'s': 18.9, 'text': '알려드릴게요'}, {'s': 17.7, 'text': '감풀이 해결법', 'pill': B, 'size': 92}])
add(s=20.6, e=26.9, clean=True, k='m_big', y=Y + 20, size=92, lines=[{'s': 20.6, 'text': '문제 풀이는 {딱 3단계}'}])
add(s=23.1, e=26.9, clean=True, k='m_steps', y=Y + 200, sc=1.2, items=[{'s': 23.1, 'text': '지문 이해'}, {'s': 24.5, 'text': '선지 이해'}, {'s': 25.8, 'text': '매칭'}])
add(s=26.9, e=35.6, clean=True, k='m_sheet', y=Y - 40, **SH, cams=[dict(s=26.9, box=FULL), dict(s=29.2, box=[360, 236, 770, 292], f=[388, 241, 745, 286]), dict(s=31.2, box=[40, 286, 990, 386], f=[50, 289, 935, 383]), dict(s=34.1, box=FULL)],
    marks=[dict(s=30.1, type='hl', r=SHELF), dict(s=31.7, type='hl', r=OLD, c='b'), dict(s=32.6, type='hl', r=CUR, c='b')],
    labels=[dict(s=30.6, e=31.2, text='= 수명이 길다', bg='y'), dict(s=33.1, e=34.1, text='= 예전 기사 → 최신 기사 맥락', bg='b')])
add(s=35.6, e=43.2, clean=True, k='m_big', y=Y + 120, size=92, lines=[{'s': 37.9, 'text': '비슷한 단어 찾기 ✕', 'c': R}, {'s': 39.4, 'text': '이게 답이 되려면'}, {'s': 40.9, 'text': '지문에 {뭐가}', 'c': R}, {'s': 41.6, 'text': '나와야 하지?'}])
add(s=43.2, e=83.2, clean=True, k='m_sheet', y=Y - 40, **SH, cams=[dict(s=43.2, **ROW1), dict(s=45.8, box=[385, 898, 925, 962], f=[395, 906, 915, 954]), dict(s=54.1, **PS), dict(s=63.9, box=[385, 898, 925, 962], f=[395, 906, 915, 954]), dict(s=65.5, **ROW2), dict(s=66.3, box=[45, 948, 600, 1010], f=[50, 955, 410, 1002]), dict(s=75.7, **ROW5), dict(s=77.6, box=[45, 1096, 560, 1152], f=[50, 1101, 370, 1146])],
    marks=HL + [dict(s=46.1, type='box', r=[405, 912, 592, 950], c='y'), dict(s=46.7, type='box', r=[640, 912, 908, 950]), dict(s=66.6, type='box', r=[100, 960, 398, 998], c='r'), dict(s=78.2, type='box', r=[100, 1104, 358, 1142], c='r')],
    labels=[dict(s=50.4, e=54.1, text='필요 ① {길게 유지}'), dict(s=52.1, e=54.1, text='필요 ② {여러 맥락}'),
            dict(s=57.4, e=63.9, text='수명이 길다 = {더 오래 간다} ✓', bg='y'), dict(s=62.7, e=63.9, text='예전↔최신 연결 = {여러 맥락} ✓', bg='b'),
            dict(s=71.4, e=75.7, text='필요: {최신성}', c='r'), dict(s=73.9, e=75.7, text='지문에 없음 ✕', c='r'),
            dict(s=80.1, e=83.2, text='필요: {미래 이야기}', c='r'), dict(s=81.3, e=83.2, text='지문에 없음 ✕', c='r')],
    stamps=[dict(s=64.1, e=65.5, text='① 정답'), dict(s=75.0, e=75.7, text='② 탈락', c='r'), dict(s=82.1, text='⑤ 탈락', c='r')])
add(s=83.2, e=96.1, clean=True, k='m_think', y=Y - 40, head='틀리는 친구들은\n꼭 {끼워 맞춘다}', bubbles=[{'s': 86.1, 'text': '길게 살아남으니까..\n{최신적인 건가? ②번?}'}, {'s': 90.3, 'text': '미래에도 있다는 거니까\n{전망이겠지? ⑤번}'}], stamp={'s': 95.5, 'text': '낚였다!'})
add(s=96.1, e=103.5, clean=True, k='m_big', y=Y + 140, size=92, lines=[{'s': 96.1, 'text': '선지 분석만'}, {'s': 97.6, 'text': '제대로 하면'}, {'s': 98.2, 'text': '{매력적인 오답}', 'c': R}, {'s': 99.4, 'text': '다 거른다!'}])
add(s=103.5, e=106.1, clean=True, k='m_big', y=Y + 260, size=92, lines=[{'s': 103.5, 'text': '"에이,'}, {'s': 104.2, 'text': '이걸 {낚시}라고~"'}])
add(s=106.1, k='follow', y=Y + 40, tap=109.5, avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
for e in E:
    if 'as_' in e: e['as'] = e.pop('as_')
json.dump({'total': TOT, 'lines': out, 'heads': [{'s': 0, 'head': ''}], 'els': E}, open('../motion/src/tip/rp19.json', 'w'), ensure_ascii=False)
# sfx: whoosh on each scene, pop on nested timed keys
ev = []
def walk(o, acc):
    if isinstance(o, dict):
        for kk, v in o.items():
            if kk in ('s', 'is', 'ls', 'on', 'link') and isinstance(v, (int, float)): acc.append(v)
            elif kk in ('p2', 'slash', 'ul', 'tap', 'fly', 'rev', 'blank', 'fold', 'flip', 'qs', 'as', 'big', 'ltm', 'vs', 'ts') and isinstance(v, (int, float)): acc.append(v)
            else: walk(v, acc)
    elif isinstance(o, list):
        for v in o: walk(v, acc)
for e in E:
    ev.append(['whoosh', e['s'] - 0.12]); acc = []
    walk({k: v for k, v in e.items() if k not in ('s', 'e')}, acc)
    if e['k'] == 'm_sheet': ev += [['ding', m['s']] for m in e.get('stamps', [])]
    P = []
    if e['k'] == 'm_list': P += [it['ck'] for it in e['items']]
    if e['k'] == 'm_big': P += [ln['s'] for ln in e['lines'][1:] if ln['s'] > e['s'] + 0.05 and 'hl' not in ln]
    if e['k'] == 'm_steps': P += [it['s'] for it in e['items'][1:]]
    if e['k'] == 'm_sheet': P += [m['s'] for m in e.get('marks', []) if m['s'] > 0]
    if e['k'] == 'm_think': P += [b['s'] for b in e['bubbles']]
    ev += [['pop', x] for x in P]
    if e['k'] == 'm_think' and e.get('stamp'): ev.append(['ding', e['stamp']['s']])
    for ln in e.get('lines', []):
        if 'hl' in ln: ev = [x for x in ev if not (x[0] == 'pop' and x[1] == ln['hl']['s'])] + [['swipe', ln['hl']['s']]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if x[1] < 0: continue
    if dd and x[1] - dd[-1][1] < (0.6 if x[0] == 'pop' else 0.12): continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp19_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT, len(out), len(E))
