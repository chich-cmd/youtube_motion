"""rp22 timeline: 단어장 외워도 해석 못하는 이유."""
import json, re, wave, difflib
TR = json.load(open('tr_v.json'))['v']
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
KEY = ['해석 못 합니다', '누보쌤', '열심히 외우는데', '해석 안 되죠', 'present', '선물, 현재', '문장은요', 'serious challenge', '심각한 도전', '이상하죠', '볼게요', '감사하다', '표현을', 'importance of sleep', '감사하라는', '아니죠', '가치를 제대로 안다', '제대로 인식하다', '외워도', '실력이 안 늡니다', '세 개만', '20문장씩', '표시하기', '문맥상', '뉘앙스도', '해석을 하는 겁니다', '1등급 로드맵', '팔로우']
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
RED = '#E0473E'
sg = lambda t: dict(k='p', t=t); bx = lambda t, s: dict(k='b', t=t, s=s)
add(s=0.0, e=4.3, clean=True, k='m_big', y=420, size=90, instant=True, emoji=dict(n='books', s=0.0, z=190), lines=[{'s': 0.0, 'text': '고등 노베이스'}, {'s': 0.0, 'text': '단어장 {아무리 외워도}', 'c': RED}, {'s': 0.0, 'text': '해석 못 합니다', 'hl': {'s': 3.0, 'd': 0.6}}])
add(s=4.3, e=7.5, k='igshot', y=620, avatar='nouve_avatar.png', txt=dict(name='nou.ve', title='누보영어과외 | 수능영어, 고등영어, 노베이스 전문', stats=[['게시물', '62'], ['팔로워', '10.2만'], ['팔로우', '107']]))
add(s=7.5, e=14.6, clean=True, k='m_big', y=470, size=90, emoji=dict(n='study', s=7.6, z=200, seq=[dict(n='study', s=7.6, z=300), dict(n='persevere', s=13.18)]), lines=[{'s': 9.1, 'text': '단어장은 외웠는데'}, {'s': 11.5, 'text': '아는 단어인데도'}, {'s': 13.1, 'text': '해석 안 되죠?', 'hl': {'s': 13.4, 'd': 0.5}}])
add(s=14.6, e=19.1, clean=True, k='m_tr', y=Y + 40, word=dict(s=14.75, t='present'), emoji=dict(n='thinking', s=15.42), memo=[dict(s=17.38, t='선물'), dict(s=17.68, t='현재')])
add(s=19.1, e=28.35, clean=True, k='m_tr', y=Y + 40, ss=21.1, segs=[sg('This '), bx('presents', 21.34), sg(' a serious challenge.')], wrong=dict(s=23.06, t='이것은 선물.. 현재..(?)|심각한 도전을?', x=27.18), right=dict(s=27.5, pre='present = ', key='제기하다'), emoji=dict(n='eyebrow', s=27.18, z=130))
add(s=28.35, e=34.2, clean=True, k='m_tr', y=Y + 40, word=dict(s=29.36, t='appreciate'), emoji=dict(n='monocle', s=31.78), memo=[dict(s=30.42, t='감사하다')])
add(s=34.2, e=48.3, clean=True, k='m_tr', y=Y + 40, ss=34.25, fs=54, segs=[bx('Appreciate', 34.28), sg(' the importance of sleep.')], wrong=dict(s=36.56, t='수면의 중요성에|감사하라?', x=39.74), note=dict(s=40.62, t='appreciate = {가치를 제대로 알다}'), right=dict(s=44.44, pre='수면의 중요성을 ', key='제대로 인식하다', h=46.44), emoji=dict(n='bulb', s=40.62, z=120))
add(s=48.3, e=55.0, clean=True, k='m_big', y=470, size=90, emoji=dict(n='okhand', s=54.5, z=170), lines=[{'s': 49.38, 'text': '단어만 외우면 ✕'}, {'s': 51.42, 'text': '시험지 속 {쓰임}을'}, {'s': 52.78, 'text': '봐야 실력이 늡니다', 'hl': {'s': 54.5, 'd': 0.5}}])
add(s=55.0, e=71.3, clean=True, k='m_list', y=Y + 20, title='딱 {3개}만 바꾸세요', fs=56, items=[dict(s=57.6, ck=60.44, text='매일 기출 20문장 해석'), dict(s=60.98, ck=64.28, text='어색하면 표시하기'), dict(s=64.86, ck=70.82, text='문맥 뜻 · 뉘앙스 알아두기')])
add(s=71.3, e=75.4, clean=True, k='m_big', y=470, size=96, emoji=dict(n='sparkles', s=74.4, z=180), lines=[{'s': 72.2, 'text': '단어 암기'}, {'s': 74.4, 'text': '= 해석', 'hl': {'s': 74.4, 'd': 0.5}}])
add(s=75.4, e=79.7, clean=True, k='m_big', y=470, size=90, emoji=dict(n='fire', s=77.82, z=170), lines=[{'s': 75.4, 'text': '다음 편'}, {'s': 76.78, 'text': '겨울방학 영어'}, {'s': 77.82, 'text': '1등급 로드맵', 'hl': {'s': 78.36, 'd': 0.5}}])
add(s=79.7, k='follow', y=520, tap=80.68, avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
json.dump({'total': TOT, 'els': E, 'lines': out, 'heads': [{'s': 0, 'head': ''}]}, open('../motion/src/tip/rp22.json', 'w'), ensure_ascii=False)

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
    if e['k'] == 'm_sheet': ev += [['ding', m['s']] for m in e.get('stamps', [])]
    P = []
    if e['k'] == 'm_list': P += [it['ck'] for it in e['items']]
    if e['k'] == 'm_sig': P += [g['rule']['s'] for g in e['groups']]
    if e['k'] == 'm_tr': P += [x['s'] for x in [e.get('wrong'), e.get('note'), e.get('right')] if x] + [m['s'] for m in e.get('memo', [])] + [g['s'] for g in e.get('segs', []) if g['k'] == 'b']
    if e['k'] == 'm_psg': P += [c['s'] for c in e.get('chips', [])] + [r['s'] for r in e.get('rules', [])] + ([g['s'] for g in e['segs'] if g['k'] == 'b'] if not e.get('chips') else [])
    if e['k'] == 'm_big': P += [ln['s'] for ln in e['lines'][1:] if ln['s'] > e['s'] + 0.05 and 'hl' not in ln]
    if e.get('emoji'): P += [q['s'] for q in e['emoji'].get('seq', [e['emoji']]) if q['s'] > e['s'] + 0.05]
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
    if dd and x[1] - dd[-1][1] < (0.35 if x[0] == 'pop' else 0.12): continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp22_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT, len(out), len(E))
