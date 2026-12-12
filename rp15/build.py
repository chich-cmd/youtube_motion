"""rp15 timeline: 초초초 노베이스 영어 공부법 (3 steps)."""
import json, re, wave, difflib
TR = json.load(open('tr_m.json'))['m']
W = [[round(w[0], 3), round(w[1], 3), w[2].strip()] for s in TR for w in s['w'] if w[0] < 78.0]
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
KEY = ['초초초 노베이스', '비추천', '적용이 안', '3단계', '500개', '구문 문제집', '좌우로 비교', '해설지를 먼저', '영어를 보면서', '이렇게 해석되네', '묶어서', '동사구나', '가볍게', '빠르게 여러 번', '3번', '스트레스만', '교차해서', '어순', '병행', '함께', '정확한 해석 실력', '팔로우', '꿀팁', '해석 아예', '단어를 모르니', '기초가 아예']
out = []
for j, l in enumerate(UL):
    s0 = starts[j]; nxt = starts[j + 1] if j + 1 < len(UL) else TOT
    last = [w for w in W if s0 <= w[0] < nxt]
    e = nxt if last and nxt - last[-1][1] < 0.6 else (last[-1][1] + 0.35 if last else nxt)
    t = l
    if len(t) > 20 and ' ' in t:
        sp = [i for i, c in enumerate(t) if c == ' ']; i = min(sp, key=lambda i: abs(i - len(t) / 2)); t = t[:i] + '\n' + t[i + 1:]
    for k in KEY:
        if k in t: t = t.replace(k, '{' + k + '}', 1); break
    out.append({'s': round(s0, 3), 'e': round(e, 3), 'text': t})
E = []
def add(**k): E.append(k)
Y = 360
# 1 hook — all at once
P1 = at('정말', after=6)
add(s=0.0, e=P1, k='m_big', y=470, size=112, lines=[{'s': 0.0, 'text': '해석 아예 안되는'}, {'s': 0.0, 'text': '{초초초 노베이스}', 'c': '#E0473E'}, {'s': 0.0, 'text': '영어 공부법'}],
    emoji={'s': at('오늘'), 'n': 'nerd', 'z': 170})
# 2 문법부터 ✕ -> fog sentence
P2 = at('눈에'); P3 = at('대신')
add(s=P1, e=P2, k='m_vs', y=Y + 60, cols=[{'s': P1, 'vs': at('비추천'), 'emoji': 'books', 'title': '{문법}부터\n시작', 'verdict': '비추천'},
    {'s': P1 + 0.6, 'vs': at('비추천') + 0.3, 'emoji': 'bulb', 'title': '{단어 + 문장구조}\n노출 먼저', 'verdict': '이게 먼저!', 'good': True}])
add(s=P2, e=P3, k='m_fog', y=Y + 80, label='단어를 모르면 이 문장도 막혀요', words=[{'t': 'The'}, {'t': 'results'},
    {'t': 'show', 'mark': True, 'q': {'s': at('동사'), 'text': '동사? 명사(쇼)?'}}, {'t': 'a'}, {'t': 'clear', 'mark': True, 'q': {'s': at('형용사'), 'text': '형용사?'}},
    {'t': 'increase', 'mark': True, 'q': {'s': at('모르니'), 'text': '동사? 명사?', 'c': 'r'}}, {'t': 'in'}, {'t': 'sales.'}],
    stamp={'s': at('적용이'), 'text': '문법 적용 ✕'})
# 3 three steps overview -> step1 count
S1 = at('먼저'); S2 = at('그', after=28.5)
add(s=P3, e=S1, k='m_big', y=Y + 220, size=120, lines=[{'s': P3, 'text': '딱 {3단계}만!'}], emoji={'s': at('따라해보세요'), 'n': 'point', 'z': 160})
add(s=S1, e=S2, k='m_big', y=Y, size=60, lines=[{'s': S1, 'text': '{STEP 1}  쉬운 문장 많이'}])
add(s=at('천일문'), e=S2, k='m_count', y=Y + 120, label='아주 쉬운 문장', n=500, unit='개', cs=at('500개') - 0.6, cd=1.0,
    book={'s': at('그냥', after=26), 'title': '쉬운\n{구문}\n문제집', 'tag': '1권이면 OK', 'text': '천일문 베이직\n수준이면 {충분}'})
# 4 step2 cross
S2b = at('딱', after=42); S2c = at('완전')
add(s=S2, e=S2b, k='m_big', y=Y - 10, size=60, lines=[{'s': S2, 'text': '{STEP 2}  해설지랑 좌우 비교'}])
CH = [{'ko': '나는', 'en': 'I'}, {'ko': '찾았다', 'en': 'looked for'}, {'ko': '내 열쇠를', 'en': 'my key'}, {'ko': '침대 밑에서', 'en': 'under the bed.'}]
add(s=at('끊어'), e=S2b, k='m_cross', y=Y + 110, chunks=CH, right=at('영어를', after=36), thoughtY=690,
    order=[{'s': at('해설지를', after=34), 'text': '① 해설지 먼저'}, {'s': at('영어를', after=36), 'text': '② 영어 보기'}],
    thoughts=[{'s': at('단어가', after=37), 'i': [3], 'text': '이렇게 {해석되네?}'}, {'s': at('얘는'), 'i': [1], 'text': '{묶어서} 해석하네?'},
              {'s': at('이게', after=41), 'i': [1], 'text': '이게 {동사}구나!', 'c': 'r', 'emoji': 'bulb'}])
add(s=S2b, e=S2c, k='m_loop', y=Y + 40, tags=[{'s': at('가볍게'), 'text': '가볍게'}, {'s': at('빠르게'), 'text': '빠르게'}, {'s': at('여러'), 'text': '여러 번'}],
    laps=[at('최소'), at('3번') , at('3번') + 0.5], rps=1.0, sub={'s': at('하시면'), 'text': '최소 {3번}!'})
# 5 perfect analysis ✕ vs cross exposure ○
S3 = at('마지막으로')
add(s=S2c, e=S3, k='m_vs', y=Y + 40, cols=[{'s': S2c, 'vs': at('스트레스만'), 'emoji': 'steam', 'title': '한 문장씩\n{완벽 분석}', 'verdict': '스트레스만'},
    {'s': at('해석지'), 'vs': at('익숙해집니다'), 'emoji': 'sparkles', 'title': '해석지+영어\n{교차 노출}', 'verdict': '단어·어순\n익숙!', 'good': True}])
# 6 step3 merge
FO = at('고등')
add(s=S3, e=FO, k='m_big', y=Y - 10, size=60, lines=[{'s': S3, 'text': '{STEP 3}  문법 + 해석 같이'}])
add(s=at('그때'), e=FO, k='m_merge', y=Y + 150, a='문법', as_=at('문법과'), b='해석', bs=at('해석을', after=65), ab='문법 × 해석 병행', join=at('병행해주세요'),
    x={'s': at('따로', after=67), 'text': '따로 공부'}, res={'s': at('정확한'), 'text': '정확한 해석 실력'})
add(s=FO, k='follow', y=Y + 120, tap=at('팔로우하세요'), avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
add(s=at('공부법', after=75), k='tip', y=Y + 760, text='공부법 {꿀팁} 계속 올라와요!')
for e in E:
    if 'as_' in e: e['as'] = e.pop('as_')
json.dump({'total': TOT, 'lines': out, 'heads': [{'s': 0, 'head': ''}], 'els': E}, open('../motion/src/tip/rp15.json', 'w'), ensure_ascii=False)
ev = [['whoosh', x - 0.15] for x in (P1, P2, P3, S1, S2, S2b, S2c, S3, FO)]
for e in E:
    k = e['k']
    if k == 'm_big': ev += [['pop', e['lines'][0]['s']]] + ([['pop', e['emoji']['s']]] if e.get('emoji') else [])
    elif k == 'm_vs': ev += [x for c in e['cols'] for x in (['pop', c['s']], ['tick' if not c.get('good') else 'ding', c['vs']])]
    elif k == 'm_fog': ev += [['pop', w['q']['s']] for w in e['words'] if w.get('q')] + [['tick', e['stamp']['s']]]
    elif k == 'm_count': ev += [['swipe', e['cs']], ['ding', e['cs'] + e['cd']], ['pop', e['book']['s']]]
    elif k == 'm_cross': ev += [['pop', o['s']] for o in e['order']] + [['swipe', e['right']]] + [['pop', q['s']] for q in e['thoughts']]
    elif k == 'm_loop': ev += [['pop', g['s']] for g in e['tags']] + [['tick', l] for l in e['laps']] + [['ding', e['sub']['s']]]
    elif k == 'm_merge': ev += [['swipe', e['as']], ['swipe', e['bs']], ['ding', e['join']], ['tick', e['x']['s']], ['ding', e['res']['s']]]
    elif k == 'follow': ev += [['pop', e['s']], ['tick', e['tap']]]
    elif k == 'tip': ev += [['pop', e['s']]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp15_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT); print([(e['k'], e['s']) for e in E])
