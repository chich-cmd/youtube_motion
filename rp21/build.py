"""rp21 timeline: 감풀이 해결 선지 분석법 (24번 제목 문제)."""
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
KEY = ['정답입니다', '등급이 오를', '역접과 통념', '진짜고', '뒤집힙니다', '결과와 요약', '핵심이에요', '강조와 예시', '꼭 읽고', '앞 문장', '명령문과 의무', '보이면', '필자의 주장', '중요 형용사와 어감', '뱉거나', '체크하세요', '추가 팁 세 가지', '앞 내용 정리', '답이', '강조 표현', '인근에 집중']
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
C = lambda s, t, ko=False: dict(s=s, text=t, ko=ko)
d = lambda t: dict(k='d', t=t); p = lambda t: dict(k='p', t=t); bx = lambda t, s, c='b': dict(k='b', t=t, s=s, c=c); h = lambda t, s: dict(k='h', t=t, s=s)
R_ = lambda s, pre, key, fs=None: dict(s=s, pre=pre, key=key, **({'fs': fs} if fs else {}))
PY = Y - 10
add(s=0.0, e=3.15, clean=True, k='m_big', y=460, size=90, lines=[{'s': 0.0, 'text': '수능 영어'}, {'s': 0.0, 'text': '{다 안 읽어도}', 'c': '#E0473E'}, {'s': 0.0, 'text': '이거 알면 맞힙니다', 'hl': {'s': 2.1, 'd': 0.6}}])
add(s=3.15, e=7.6, clean=True, k='m_big', y=470, size=96, lines=[{'s': 3.2, 'text': '저장만 말고'}, {'s': 3.2, 'text': '지금 한 번'}, {'s': 3.2, 'text': '등급이 오릅니다', 'hl': {'s': 6.6, 'd': 0.6}}])
add(s=7.6, e=13.9, clean=True, k='m_psg', y=PY, n=1, title='역접 · 통념', segs=[d('Many people believe that talent decides success. '), bx('However,', 9.6), p(' '), h('steady practice matters far more.', 13.0)], chips=[C(9.6, 'However'), C(10.6, 'But'), C(11.4, 'Yet')], rules=[R_(13.3, '→ 뒤가 ', '진짜')])
add(s=13.9, e=18.3, clean=True, k='m_psg', y=PY, n=1, title='역접 · 통념', segs=[bx('Many people believe', 14.0, 'r'), d(' that talent decides success. '), p('However, '), h('steady practice matters far more.', 16.7)], chips=[C(14.0, 'Many people believe')], rules=[R_(17.2, '통념은 → ', '뒤집힘')])
add(s=18.3, e=25.3, clean=True, k='m_psg', y=PY, n=2, title='결과 · 요약', segs=[d('Sleep repairs the body. It also stores new memories. '), bx('In short,', 22.0), p(' '), h('sleep is part of learning.', 23.8)], chips=[C(20.1, 'Therefore'), C(21.0, 'In other words'), C(22.0, 'In short')], rules=[R_(24.4, '앞 내용 묶음 = ', '핵심')])
add(s=25.3, e=29.4, clean=True, k='m_psg', y=PY, n=3, title='강조 · 예시', segs=[d('Some think breakfast is optional. '), bx('In fact,', 27.5), p(' '), h('it shapes your focus all morning.', 28.4)], chips=[C(27.5, 'In fact')], rules=[R_(28.7, '→ 뒤는 ', '꼭 읽기')])
add(s=29.4, e=33.9, clean=True, k='m_psg', y=PY, n=3, title='강조 · 예시', segs=[h('Small habits change lives.', 32.5), p(' '), bx('For example,', 29.5), d(' a student in '), bx('Busan', 30.6), d(' read '), bx('10', 31.1), d(' pages a day.')], chips=[C(29.5, 'For example'), C(30.6, '지명', True), C(31.1, '숫자', True)], rules=[R_(33.0, '예시 앞 = ', '중요 문장')])
add(s=33.9, e=41.4, clean=True, k='m_psg', y=PY, n=4, title='명령문 · 의무', segs=[d('Many students cram before exams. '), bx('Review', 36.2), h(' a little every day.', 40.2), p(' '), bx('You should', 38.6), h(' start tonight.', 40.4)], chips=[C(36.2, '동사원형 ~', True), C(38.1, 'must'), C(38.6, 'should'), C(39.1, 'have to')], rules=[R_(40.9, '= ', '필자의 주장')], warn=dict(s=37.2, en='Imagine · Consider · Think about', ko='명령문이어도 → 주장 ✕ 예시 시작 ○'))
add(s=41.4, e=54.0, clean=True, k='m_psg', y=PY, n=5, title='중요 형용사 · 어감', segs=[bx('It is essential', 44.8), p(' '), h('to rest your eyes.', 47.2), d(' Long screen time can '), bx('frustrate', 50.3, 'r'), d(' even patient learners.')], chips=[C(44.0, 'It is important'), C(45.2, 'essential'), C(46.1, 'clear'), dict(C(49.3, 'better'), br=True, tag='+', bg='#FFD3E4'), dict(C(50.3, 'frustrate'), tag='-', bg='#CDEBFF')], rules=[R_(51.5, '중요 · 강한 어감 → ', '체크')])
add(s=54.0, e=66.5, clean=True, k='m_psg', y=PY, title='+ 추가 팁 {3}', segs=[h('Talent helps, but effort wins.', 58.0), p(' '), bx('This', 55.9), d(' is why we practice. '), bx('Is talent enough?', 59.5), p(' '), h('No, effort matters more.', 61.8), p(' '), bx('Never have I', 63.6), d(' seen a lazy winner.')], rules=[R_(58.4, '대명사 시작 = ', '앞 내용 정리', 58), R_(62.2, '질문 뒤 = ', '필자의 답', 58), R_(65.7, '이중 부정 · 도치 = ', '강조', 58)])
add(s=66.5, e=71.0, clean=True, k='m_big', y=470, size=96, lines=[{'s': 66.6, 'text': '헷갈릴수록'}, {'s': 68.2, 'text': '신호 근처에'}, {'s': 69.9, 'text': '집중', 'hl': {'s': 70.4, 'd': 0.5}}])
add(s=71.0, k='follow', y=520, tap=74.34, avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
json.dump({'total': TOT, 'els': E, 'lines': out, 'heads': [{'s': 0, 'head': ''}]}, open('../motion/src/tip/rp21.json', 'w'), ensure_ascii=False)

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
    if e['k'] == 'm_psg': P += [c['s'] for c in e.get('chips', [])] + [r['s'] for r in e.get('rules', [])] + ([g['s'] for g in e['segs'] if g['k'] == 'b'] if not e.get('chips') else [])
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
    if dd and x[1] - dd[-1][1] < (0.35 if x[0] == 'pop' else 0.12): continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp21_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT, len(out), len(E))
