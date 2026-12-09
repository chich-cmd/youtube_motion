"""rp13 timeline: exam capture (2020.10 고3 21번) with eye-flow focus, captions from the teacher's lines."""
import json, re, wave, difflib
M = json.load(open('segs_f.json')); TR = json.load(open('tr_f.json'))
W = []
for k, a, bb, o in M:
    for s in TR[k]:
        for w in s['w']:
            if a - 0.05 <= w[0] < bb - 0.05 and not (k == 'r2' and (89.9 < w[0] < 106.3 or 5.7 < w[0] < 23.3)): W.append([round(w[0] - a + o, 3), round(w[1] - a + o, 3), w[2].strip(), k])
W.sort(key=lambda w: w[0])
_w = wave.open('voice_f.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
def at(sub, k=0, after=0.0):
    c = [w[0] for w in W if sub in w[2] and w[0] >= after]; return round(c[k], 2)
def ex(sub, after=0.0):
    c = [w[0] for w in W if re.sub(r'[^가-힣A-Za-z0-9]', '', w[2]) == sub and w[0] >= after]; return round(c[0], 2)
def end(sub, k=0, after=0.0):
    c = [w[1] for w in W if sub in w[2] and w[0] >= after]; return round(c[k], 2)
# ---- captions
norm = lambda x: re.sub(r'[^0-9A-Za-z가-힣]', '', x).lower()
cs, ci = '', []
for j, w in enumerate(W):
    n = norm(w[2]); cs += n; ci += [j] * len(n)
UL = []
for l in (l.strip() for l in open('user_lines_f.txt') if l.strip()):
    for p in ([p for p in re.split(r'(?<=[.?!])\s+(?=\S)', l) if p] if len(l) > 24 else [l]):
        cm = [i for i, c in enumerate(p) if c == ','] if len(p) > 32 else []
        if cm: i = min(cm, key=lambda i: abs(i - len(p) / 2)); UL += [p[:i + 1], p[i + 2:]]
        else: UL.append(p)
us = ''.join(norm(l) for l in UL)
m = {}
for blk in difflib.SequenceMatcher(None, us, cs, autojunk=False).get_matching_blocks():
    for q in range(blk.size): m[blk.a + q] = blk.b + q
starts, pos = [], 0
for l in UL:
    q = pos
    while q not in m and q < len(us): q += 1
    starts.append(W[ci[m[q]]][0]); pos += len(norm(l))
KEY = ['초반부만', '열심히', '전환표현', '새로운 내용', '딱 하나', '똑같은 힘', '역접', '메인만 강하게', '힘줘서', '힘 빼지', '재진술', '부정적', '밑줄', '2번', '4번', '뇌피셜', '부정으로', '강하게', '팔로우']
out = []
for j, l in enumerate(UL):
    s0 = starts[j]; nxt = starts[j + 1] if j + 1 < len(UL) else TOT
    last = [w for w in W if s0 <= w[0] < nxt]
    e = nxt if last and nxt - last[-1][1] < 0.6 else (last[-1][1] + 0.35 if last else nxt)
    t = l
    if len(t) > 20 and ' ' in t:
        sp = [i for i, c in enumerate(t) if c == ' ']
        i = min(sp, key=lambda i: abs(i - len(t) / 2)); t = t[:i] + '\n' + t[i + 1:]
    for k in KEY:
        if k in t: t = t.replace(k, '{' + k + '}', 1); break
    out.append({'s': round(s0, 3), 'e': round(e, 3), 'text': t})
HOOK_E = at('해석')
out = [l for l in out if l['s'] >= HOOK_E - 0.1]   # hook: big centered text instead of captions
# ---- passage geometry (capture px)
LY = [(204, 245), (271, 312), (338, 379), (404, 445), (471, 512), (538, 578), (604, 645), (671, 712), (737, 778), (804, 845), (871, 912), (937, 978), (1004, 1045), (1071, 1112), (1137, 1178), (1204, 1245), (1272, 1312)]
R = lambda li, x0=113, x1=1372: [x0, LY[li][0], x1, LY[li][1]]
CROP = [100, 185, 1390, 1328]; PW = 1040; SC = PW / (CROP[2] - CROP[0]); PY = 320
ly = lambda li: round((LY[li][1] - CROP[1]) * SC + 26)        # note y just under a line (local px)
SENT = {1: [R(0, 153), R(1, 113, 1022)], 2: [R(1, 1047), R(2), R(3, 113, 1145)], 3: [R(3, 1171), R(4), R(5), R(6, 113, 857)],
        4: [R(6, 892), R(7), R(8), R(9, 113, 630)], 5: [R(9, 654), R(10)]}
MAIN, SUB = 'rgba(255,222,0,0.6)', 'rgba(150,200,255,0.5)'
E = []
def add(**k): E.append(k)
# hook
add(s=0.0, e=HOOK_E - 0.05, k='hltext', y=620, size=72, lines=[
    {'s': 0.0, 'd': round(at('결국') - 0.1, 2), 'text': '영어 지문 열심히 읽었는데도'},
    {'s': at('결국'), 'd': round(at('주목') - at('결국'), 2), 'text': '결국 {단어로 찍는} 친구들 주목'}])
# concept
P0 = at('실전으로')
Q2, Q3 = at('무슨'), at('영어는')
add(s=HOOK_E, e=Q2, k='text', x=0, y=470, text='해석 다 하고도\n틀리는 이유?', size=80, center=True)
add(s=at('열심히', after=HOOK_E), e=Q2, k='text', x=0, y=760, text='다 {열심히} 읽어서!', size=92, center=True)
add(s=Q2, e=Q3, k='text', x=0, y=430, text='다 {힘줘서} 읽으면?', size=80, center=True)
add(s=at('힘줘서'), e=Q3, k='bars', y=640, items=[{'s': at('모든') + 0.25 * n, 'label': f'문장{n + 1}', 'strong': True} for n in range(5)])
add(s=at('기억이'), e=Q3, k='text', x=0, y=1060, text='전부 새 내용 → 기억 ✕', size=64, center=True, color='#E0473E')
add(s=Q3, e=P0, k='text', x=0, y=430, text='전환표현 전까지\n= {같은 말 반복}', size=76, center=True)
add(s=Q3, e=P0, k='bars', y=700, items=[
    {'s': Q3, 'label': '초반부', 'strong': True}, {'s': at('같은', after=Q3), 'label': '재진술'},
    {'s': at('표현만', after=Q3), 'label': '재진술'}, {'s': at('반복', after=Q3), 'label': '재진술'}, {'s': at('반복', after=Q3) + 0.6, 'label': '전환표현', 'but': True}])
# passage: whole capture stays faint underneath; the sentence being read pops out of it as a big card
OP = at('답은')
S1 = at('첫', after=P0); S2 = ex('두', after=P0); S3 = ex('세', after=S2 + 2); S4 = ex('네', after=S3 + 2); S5 = at('드디어')
PW2 = 960; SC2 = PW2 / (CROP[2] - CROP[0]); PY2 = 330
def src(n):   # on-screen centre-x / top of sentence n inside the passage
    r = SENT[n]; return [540, round(PY2 + (r[0][1] - CROP[1]) * SC2)]
F = lambda n, s, e=None: {'s': s, 'e': e, 'r': SENT[n]}
add(s=P0, e=OP, k='psg', y=PY2, w=PW2, src='rp13/q21.png', crop=CROP, dimAll=True, dim=0.28,
    focus=[F(1, S1, S2), F(2, S2, S3), F(3, S3, S4), F(4, S4, S5), F(5, S5)],
    hls=[{'s': S2, 'd': 0.01, 'r': SENT[1], 'c': MAIN, 'keep': True}, {'s': S3, 'd': 0.01, 'r': [R(3, 503, 1145)], 'c': SUB, 'keep': True},
         {'s': S4, 'd': 0.01, 'r': [R(4, 786), R(5), R(6, 113, 364)], 'c': SUB, 'keep': True}, {'s': S5, 'd': 0.01, 'r': [R(9, 157, 630)], 'c': SUB, 'keep': True}])
LOW, HIGH = 770, 330
add(s=S1, e=S2, k='sent', y=LOW, from_=None, size=54, text='[Under-slept employees] are [not going to drive your business forward] with productive innovation.',
    hls=[{'s': at('잠', after=P0), 'd': 1.0}, {'s': at('잠', after=P0) + 1.2, 'd': 1.5}],
    badge={'s': at('힘줘서', after=S1), 'text': '강\n메인', 'strong': True}, gloss=[{'s': at('오케이'), 'text': '잠 부족 → {일 못한다}'}])
add(s=S2, e=S3, k='sent', y=LOW, size=46, text='Like a group of people riding stationary exercise bikes, everyone looks like they are pedaling, [but the scenery never changes.]',
    hls=[{'s': at('페달만'), 'd': 1.6, 'c': SUB}], badge={'s': at('빼지'), 'text': '약\n재진술'}, gloss=[{'s': at('제자리'), 'text': '제자리걸음 = {부정}'}])
add(s=S3, e=S4, k='sent', y=LOW, size=44, text='The irony that employees miss is that [when you are not getting enough sleep], you [work less productively] and thus need to [work longer] to accomplish a goal.',
    hls=[{'s': at('잠', after=S3), 'd': 0.8, 'c': SUB}, {'s': at('잠', after=S3) + 0.9, 'd': 0.8, 'c': SUB}, {'s': at('잠', after=S3) + 1.8, 'd': 0.6, 'c': SUB}],
    badge={'s': at('부정적이고') + 0.5, 'text': '약\n재진술'}, gloss=[{'s': at('부정적이고'), 'text': '효율↓ 오래 일함 = {재진술}'}])
add(s=S4, e=S5, k='sent', y=HIGH, size=42, text='This means you often must work longer and later into the evening, arrive home later, go to bed later, and need to wake up earlier, creating [a negative feedback loop.]',
    hls=[{'s': at('악순환') - 0.3, 'd': 0.8, 'c': SUB}], badge={'s': at('똑같죠', after=S4), 'text': '약\n재진술'},
    gloss=[{'s': at('똑같죠', after=S4), 'text': '악순환 = {또 같은 말}'}, {'s': at('이게', after=S4), 'text': '지루하다 = {잘 읽고 있다!}'}])
add(s=S5, e=OP, k='sent', y=HIGH, size=54, text='Why try to [boil a pot of water on medium heat] when you could do so [in half the time on high?]', ul=0,
    hls=[{'s': at('비효율적으로'), 'd': 1.2}, {'s': at('센'), 'd': 1.4, 'c': SUB}], box={'s': at('밑줄', after=S5), 'e': at('비효율적으로'), 'i': 0},
    gloss=[{'s': at('역접', after=S5), 'text': '역접 X → 앞이랑 {같은 말}'}, {'s': at('비효율적으로'), 'text': '= {비효율적으로 오래 일한다}'}, {'s': at('느리고'), 'text': '느리고 {비효율} → 답 ②'}])
n = 0
for e in E:
    if e['k'] == 'sent':
        n += 1; e.pop('from_', None); e['from'] = src(n)
# options
OUT = at('메인은')
add(s=OP, e=OUT, k='text', x=0, y=380, text='밑줄 의미 = ?', size=64, center=True, color='#8A93A6')
add(s=OP, e=OUT, k='opts', y=490, items=['multitask beyond your limits', 'work inefficiently for longer hours', 'give up your passion in your career', 'keep a healthy work-and-life balance', 'compare your accomplishments with others'],
    ring={'s': at('2번', after=85), 'i': 1}, hl={'s': at('비효율적으로', after=at('2번', after=85)), 'd': 1.4, 'i': 1}, x={'s': at('4번', after=90), 'i': 3})
add(s=at('글이', after=90), e=at('그건', after=90), k='text', x=0, y=1010, text='처음부터 끝까지 {부정}', size=60, center=True)
add(s=at('그건', after=90), e=at('흐름이', after=99), k='text', x=0, y=1010, text='④ 긍정 = 뇌피셜 ✕', size=60, center=True, color='#E0473E')
add(s=at('흐름이', after=99), e=OUT, k='text', x=0, y=1010, text='흐름 부정 → 답도 {부정}', size=60, center=True)
# outro
FO = at('내심부터')
add(s=OUT, e=FO, k='hltext', y=520, size=92, lines=[{'s': OUT, 'd': 0.8, 'text': '메인은 {강하게},'}, {'s': at('재진술은'), 'd': 0.9, 'text': '재진술은 약하게!'}])
add(s=at('주제'), e=FO, k='text', x=0, y=820, text='주제 · 빈칸 · 함축 의미\n{다 통한다!}', size=64, center=True)
add(s=FO, k='follow', y=640, tap=at('팔로우', after=FO), avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
heads = [{'s': 0, 'head': ''}]
json.dump({'total': TOT, 'lines': out, 'heads': heads, 'els': E}, open('../motion/src/tip/rp13v2.json', 'w'), ensure_ascii=False)
ev = [['whoosh', x - 0.15] for x in (HOOK_E, P0, OP, OUT, FO)]
for e in E:
    if e['k'] == 'hltext': ev += [['swipe', ln['s']] for ln in e['lines']]
    elif e['k'] == 'bars': ev += [['pop', b['s']] for b in e['items']]
    elif e['k'] == 'psg':
        ev += [['swipe', h['s']] for h in e.get('hls', [])] + [['pop', n['s']] for n in e.get('notes', [])] + [['pop', b['s']] for b in e.get('boxes', [])[:1]]
        ev += [['ding' if q['kind'] == 'ring' else 'tick', q['s']] for q in e.get('marks', [])]
    elif e['k'] == 'text': ev.append(['pop', e['s']])
    elif e['k'] == 'sent':
        ev += [['whoosh', e['s'] - 0.1]] + [['swipe', h['s']] for h in e.get('hls', [])] + [['pop', g['s']] for g in e.get('gloss', [])]
        if e.get('badge'): ev.append(['tick', e['badge']['s']])
        if e.get('box'): ev.append(['pop', e['box']['s']])
    elif e['k'] == 'opts':
        ev += [['ding', e['ring']['s']], ['swipe', e['hl']['s']], ['tick', e['x']['s']]]
    elif e['k'] == 'follow': ev += [['pop', e['s']], ['tick', e['tap']]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx_v2.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp13v2_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
for l in out: print(f"{l['s']:6.2f}-{l['e']:6.2f} {l['text']!r}")
