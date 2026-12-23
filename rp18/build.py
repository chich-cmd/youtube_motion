"""rp18 timeline: 5등급→1등급 문답 암기법 (녹음)."""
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
KEY = ['5등급', '시험에 통하는', '까먹는', '암기력이 부족', '꺼내 쓸 줄', '이렇게 해보자', '질문', '춘향전 주제', '사랑과 신의', '반으로 접어', '답을 말해', '반대로', '착각', '직접 꺼내는', '똑같이', '단어 보고 뜻', '훨씬 잘', '기억 오래가게', '첫날', '3일째랑 일주일째', '장기 기억', '꺼내는 연습', '써먹을', '자료', '팔로우']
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
add(s=0.0, e=5.6, k='m_big', y=400, size=110, lines=[{'s': 0.0, 'text': '5등급 → 1등급', 'pill': R, 'size': 72}, {'s': 0.0, 'text': '시험에 통하는', 'size': 150}, {'s': 0.0, 'text': '진짜 {암기법}', 'size': 150, 'c': R}])
add(s=5.6, e=8.4, k='m_exam', y=Y + 60, sc=1.32, q='춘향전의 주제는?', blank=7.7, emoji={'s': 8.2, 'n': 'persevere'})
add(s=8.4, e=12.1, k='m_gauge', y=Y + 100, sc=1.15, rows=[{'s': 8.4, 'label': '암기력 (넣는 힘)', 'v': 0.9}, {'s': 9.9, 'label': '꺼내 쓰는 힘', 'v': 0.18, 'c': 'red'}],
    marks=[{'s': 9.7, 'i': 0, 'type': 'x'}, {'s': 11.0, 'i': 1, 'type': 'check'}])
add(s=12.1, e=13.5, k='m_big', y=Y + 220, size=80, lines=[{'s': 12.1, 'text': '앞으로 이렇게!'}, {'s': 12.4, 'text': '문답 암기법', 'pill': B, 'size': 120}])
add(s=13.5, e=30.8, k='m_note', y=Y + 30, h=620, w=1000, fs=84, qh='질문', ah='답', rows=[{'q': '춘향전 주제?', 'qs': 17.8, 'qd': 0.9, 'a': '사랑과 신의,\n신분 질서 비판', 'as': 19.7, 'ad': 2.6}],
    fold=24.0, flip=28.2, bubbles=[{'s': 26.7, 'text': '"사랑과 신의, 신분 질서 비판!"', 'c': 'a'}, {'s': 29.4, 'text': '"춘향전 주제!"', 'c': 'q'}])
add(s=30.8, e=39.5, k='m_vs', y=Y + 40, cols=[{'s': 30.8, 'vs': 33.3, 'emoji': 'monocle', 'title': '눈으로\n{읽기만}', 'verdict': '아는 줄 착각…'},
    {'s': 34.4, 'vs': 37.6, 'emoji': 'exploding', 'title': '머릿속에서\n{직접 꺼내기}', 'verdict': '착각 없음!', 'good': True}])
add(s=39.5, e=44.2, k='m_big', y=Y + 0, size=60, lines=[{'s': 39.5, 'text': '영어 단어도 {똑같이}'}])
add(s=39.5, e=44.2, k='m_flash', y=Y + 110, sc=1.12, cards=[{'s': 41.0, 'flip': 41.4, 'tag': '단어 → 뜻', 'front': 'abandon', 'back': '버리다', 'backSerif': False},
    {'s': 41.7, 'flip': 42.1, 'tag': '뜻 → 단어', 'front': '버리다', 'back': 'abandon', 'backSerif': True}])
add(s=44.2, e=55.3, k='m_cal', y=Y + 40, big=45.8, hits=[{'d': 1, 's': 46.4, 'label': '첫날\n끝날 때', 'c': 'end'}, {'d': 3, 's': 49.0, 'label': '3일째\n시작 전'}, {'d': 7, 's': 49.7, 'label': '7일째\n시작 전'}], ltm=53.6)
add(s=55.3, e=60.0, k='m_steps', y=Y + 60, sc=1.15, items=[{'s': 55.3, 'text': '묻고'}, {'s': 55.9, 'text': '답하고'}, {'s': 56.5, 'text': '꺼내기'}], last={'s': 58.0, 'text': '진짜 시험 때 써먹기!'})
add(s=60.0, e=63.1, k='m_pdf', y=Y - 10, w=540, head='{암기법} 정리 자료', pages=[f'rp18pdf/p{i}.jpg' for i in range(1, 8)], flip=60.9, gap=0.27, badge={'s': 62.6, 'text': '댓글 "암기법" → 받기'})
add(s=63.1, k='follow', y=Y + 40, tap=63.8, avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
add(s=64.2, k='m_comment', y=Y + 640, text='암기법', ts=65.0)
for e in E:
    if 'as_' in e: e['as'] = e.pop('as_')
json.dump({'total': TOT, 'lines': out, 'heads': [{'s': 0, 'head': ''}], 'els': E}, open('../motion/src/tip/rp18.json', 'w'), ensure_ascii=False)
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
    ev += [['pop', x] for x in acc if x > e['s'] + 0.05]
    if e['k'] == 'm_pdf': ev += [['swipe', e['flip'] + i * e['gap']] for i in range(len(e['pages']) - 1)]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if x[1] < 0: continue
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp18_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT, len(out), len(E))
