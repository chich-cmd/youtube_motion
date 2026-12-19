"""rp17 timeline: 예비 고3 겨울방학 영어 두 등급 올리는 법."""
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
KEY = ['13년차', '최소 두 등급', '고등 베이직', '영일만 보카', '숙어집', '80개', '체크해서', '체크 안 된 것만', '누적 총복습', '5회독', '다섯 번', '덩어리 끊기', '주어와 동사', '덩어리를 나눈', '패턴대로', '이렇게요', '2등급 이상', '번역하지 말고', '바로 이해', '뇌를 쉬게', '제일 중요', '문단', '두 가지', '같은 말', '핵심 어구', '캡션', '정복 순서', '기초 유형', '대의 파악', '어법', '망하는 지름길', '빈칸', '하나씩', '제대로', '팔로우', '단어', '해석', '독해', '문풀', '수능']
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
MAP = lambda s: [{'s': s + 0.12 * i, 'text': x} for i, x in enumerate(['단어', '해석', '독해', '문풀'])]
add(s=0.0, e=5.0, k='m_big', y=430, size=118, lines=[{'s': 0.0, 'text': '13년차 영어쌤', 'pill': B, 'size': 58}, {'s': 0.0, 'text': '예비 고3'}, {'s': 0.0, 'text': '영어 {최소 두 등급}', 'c': R}, {'s': 0.0, 'text': '올리는 방법'}])
add(s=5.0, e=6.2, k='m_map', y=Y + 250, items=MAP(5.0), head={'s': 5.0, 'text': '{4단계}로 다 알려줌'})
add(s=6.2, e=8.0, k='m_map', y=Y + 250, items=MAP(6.2), on=0, head={'s': 6.2, 'text': '첫 번째'})
add(s=8.0, e=12.9, k='m_duo', y=Y + 20, cols=[{'s': 8.0, 'is': 8.9, 'pill': '4등급 이하', 'c': 'r', 'img': 'books/wm_basic.jpg', 'w': 400, 'name': '워드마스터\n{고등 Basic}'},
    {'s': 10.8, 'is': 11.7, 'pill': '3등급 이상', 'img': 'books/wm_suneung.jpg', 'w': 400, 'name': '워드마스터\n{수능 2000}'}])
add(s=12.9, e=20.4, k='m_duo', y=Y + 20, cols=[{'s': 12.9, 'is': 14.9, 'pill': '이해하며 외우기', 'c': 'k', 'img': 'books/voca.jpg', 'name': '{영일만} VOCA'},
    {'s': 16.3, 'is': 17.8, 'pill': '단어 자신 있다면', 'c': 'k', 'img': 'books/undisputed.jpg', 'name': '{Undisputed} 숙어집'}])
add(s=20.4, e=23.3, k='m_num', y=Y + 120, head='외우는 방법', parts=[{'s': 21.2, 'pre': '하루', 'n': 80, 'unit': '개'}, {'s': 22.2, 'pre': '주', 'n': 5, 'unit': '일', 'c': 'r'}])
add(s=23.3, e=28.3, k='m_check', y=Y + 40, head='뜻이 {바로} 떠오르면 ✓', words=[{'w': 'abandon', 'm': '버리다', 'ck': 24.6}, {'w': 'crucial', 'm': '중요한'}, {'w': 'decline', 'm': '감소하다', 'ck': 24.8},
    {'w': 'vivid', 'm': '생생한'}, {'w': 'adopt', 'm': '채택하다', 'ck': 25.0}], next={'s': 25.6}, rev=26.6, fresh={'s': 27.5, 'words': [{'w': 'enhance', 'm': '향상시키다'}, {'w': 'ignore', 'm': '무시하다'}, {'w': 'reveal', 'm': '드러내다'}]})
add(s=28.3, e=30.7, k='m_week', y=Y + 200, wk={'s': 29.3, 'text': '주말엔 {누적 총복습}'})
add(s=30.7, e=35.8, k='m_grad', y=Y + 60, head={'s': 31.2, 'text': '{5회독} 이상 돌리기'}, word='abandon', mean='버리다', ticks=[32.6, 32.85, 33.1, 33.4, 33.7], stamp={'s': 34.3, 'text': '졸업!'}, fly=35.0)
add(s=35.8, e=37.2, k='m_map', y=Y + 250, items=MAP(35.8), on=1, head={'s': 35.8, 'text': '두 번째'})
SENT = lambda: [{'t': 'Reading books'}, {'t': 'before bed'}, {'t': 'helps'}, {'t': 'your brain'}, {'t': 'relax.'}]
ch = SENT()
for c, (lab, col, ls) in zip(ch, [('주어 (동명사구)', 'k', 41.1), ('전명구', 'b', 42.4), ('동사', 'r', 41.5), ('목적어', 'k', 41.9), ('준동사 (원형)', 'b', 43.5)]): c.update(lab=lab, c=col, ls=ls)
add(s=37.2, e=52.6, k='m_chunk', y=Y + 20, head={'s': 37.2, 'pill': '3등급 이하', 'c': 'r', 'text': '{덩어리 끊기} + 직독직해'}, chunks=ch, slash=45.0,
    ko=[{'s': 48.4, 't': '책 읽는 것은, /'}, {'s': 49.2, 't': '자기 전에, /'}, {'s': 50.1, 't': '뇌가 쉬도록 /'}, {'s': 51.1, 't': '{도와준다.}'}])
ch2 = SENT()
for c, on in zip(ch2, [60.3, 61.4, 63.8, 64.0, 64.3]): c['on'] = on
add(s=52.6, e=66.7, k='m_chunk', y=Y + 20, flow=True, head={'s': 54.6, 'pill': '2등급 이상', 'text': '덩어리 의미만 {바로}'}, chunks=ch2, slash=57.6,
    chips=[{'s': 56.9, 't': '패턴 번역 ✕', 'c': 'r'}, {'s': 58.8, 't': '바로 이해 ○'}],
    bubble=[{'s': 60.3, 't': '책 읽는 거,'}, {'s': 61.4, 't': '자기 전에...'}, {'s': 63.1, 't': '아, 그게 뇌를 쉬게 해준다고?', 'c': 'b'}])
add(s=66.7, e=71.0, k='m_map', y=Y + 200, items=MAP(66.7), on=2, head={'s': 66.7, 'text': '세 번째'}, sub={'s': 68.2, 'text': '3등급 이상 {제일 중요!}'})
add(s=71.0, e=73.8, k='m_para', y=Y + 60, cols=[{'s': 71.0, 'a': '해석', 'b': '문장'}, {'s': 72.0, 'a': '독해', 'b': '문단'}])
PW = 'Many students feel stress before exams. This pressure hurts their sleep. However, reading before bed helps the brain relax. Therefore, students should read every night.'.split()
words = []
for i, w in enumerate(PW):
    d = {'t': w}
    if w == 'stress': d['link'] = 76.6
    if w == 'pressure': d['link'] = 77.6
    if w == 'However,': d['sig'] = {'s': 80.8, 'lab': '역접'}
    if w == 'Therefore,': d['sig'] = {'s': 81.5, 'lab': '결과'}
    if w == 'should': d['sig'] = {'s': 82.1, 'lab': '주장', 'c': 'b'}
    if i >= PW.index('However,'): d['ul'] = 1
    words.append(d)
add(s=73.8, e=85.2, k='m_read', y=Y + 40, words=words, h1={'s': 73.8, 'text': '핵심 ① 같은 말인지 {의식}'}, eq={'s': 78.2, 'text': 'stress = pressure 같은 말!'},
    p2=80.0, h2={'s': 80.0, 'text': '핵심 ② {핵심 어구}로 잡기'}, ul=83.6, key={'s': 84.0, 'text': '중요 문장!'})
add(s=85.2, e=88.9, k='m_big', y=Y + 200, size=100, lines=[{'s': 85.2, 'text': '핵심 어구 리스트', 'size': 80}, {'s': 86.5, 'text': '{캡션} 확인!', 'c': R}], emoji={'s': 87.7, 'n': 'point', 'z': 150})
add(s=88.9, e=93.1, k='m_map', y=Y + 200, items=MAP(88.9), on=3, head={'s': 88.9, 'text': '마지막'}, sub={'s': 91.4, 'text': '{정복 순서} 있다!'})
P = lambda s, xs: {'s': s, 'items': [{'s': a, 't': b} for a, b in xs]}
add(s=93.1, e=111.2, k='m_stairs', y=Y + 20, head={'s': 93.1, 'text': '문풀 {정복 순서}'}, parts=[P(93.1, [(93.9, '듣기'), (94.6, '기초 유형'), (95.4, '스토리 장문')]),
    P(96.3, [(97.3, '대의 파악'), (98.1, '무관한 문장'), (99.1, '요약')]), P(99.7, [(100.8, '어법'), (101.4, '어휘'), (101.9, '독서 장문')]),
    P(102.5, [(103.8, '순서'), (104.6, '삽입'), (105.1, '빈칸'), (105.7, '함축 의미')])], crash={'s': 108.0}, boom={'s': 109.4, 'text': '망하는 지름길'})
add(s=111.2, k='follow', y=Y + 60, tap=118.0, avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
add(s=111.7, k='tip', y=Y + 700, text='유형별 풀이법 {하나씩} 다 올려드림')
json.dump({'total': TOT, 'lines': out, 'heads': [{'s': 0, 'head': ''}], 'els': E}, open('../motion/src/tip/rp17.json', 'w'), ensure_ascii=False)
# sfx: whoosh on each scene, pop on nested timed keys
ev = []
def walk(o, acc):
    if isinstance(o, dict):
        for kk, v in o.items():
            if kk in ('s', 'is', 'ls', 'on', 'link') and isinstance(v, (int, float)): acc.append(v)
            elif kk in ('p2', 'slash', 'ul', 'tap', 'fly', 'rev') and isinstance(v, (int, float)): acc.append(v)
            else: walk(v, acc)
    elif isinstance(o, list):
        for v in o: walk(v, acc)
for e in E:
    ev.append(['whoosh', e['s'] - 0.12]); acc = []
    walk({k: v for k, v in e.items() if k not in ('s', 'e')}, acc)
    ev += [['pop', x] for x in acc if x > e['s'] + 0.05]
    if e['k'] == 'm_grad': ev += [['tick', x] for x in e['ticks']] + [['ding', e['stamp']['s']]]
    if e['k'] == 'm_stairs': ev += [['swipe', e['crash']['s']], ['ding', e['boom']['s']]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if x[1] < 0: continue
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp17_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT, len(out), len(E))
