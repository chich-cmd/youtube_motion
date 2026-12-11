"""rp14 timeline: 문답 암기법 (study tip) — motion pieces timed to the words."""
import json, re, wave, difflib
TR = json.load(open('tr_v.json'))['v']
W = [[round(w[0], 3), round(w[1], 3), w[2].strip()] for s in TR for w in s['w']]
_w = wave.open('voice.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
def at(sub, k=0, after=0.0):
    c = [w[0] for w in W if sub in w[2] and w[0] >= after]; return round(c[k], 2)
# ---- captions (user lines aligned to whisper words)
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
KEY = ['꺼내 쓰는 힘', '문답 암기법', '공부 먼저', '반으로 딱', '질문', '익숙한 느낌만', '직접 꺼내는', '문장이랑 같이', '말로 뱉으면서', '1, 3, 7', '장기 기억', '꺼내는 연습', '시험용 암기법', '\'암기법\'', '따로', '기억 안 났다면', '접는']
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
# 1 hook
P1 = at('열심히')
add(s=0.0, e=P1, k='m_big', y=430, size=104, lines=[{'s': 0.0, 'text': '진짜 오래가는'}, {'s': at('시험용'), 'text': '{시험용 암기법}'}, {'s': at('따로'), 'text': '따로 있다!', 'c': '#E0473E', 'size': 88}],
    emoji={'s': at('알아'), 'n': 'starstruck', 'z': 190})
# 2 problem: blank exam -> gauge (암기력 ok / 꺼내 쓰는 힘 low)
P2 = at('암기력')
add(s=P1, e=P2, k='m_exam', y=Y + 60, sc=1.25, q='춘향전의 주제는?', blank=at('기억'), emoji={'s': at('났다면'), 'n': 'persevere'})
P3 = at('쌤이')
add(s=P2, e=P3, k='m_gauge', y=Y + 120, sc=1.1, rows=[{'s': P2, 'label': '암기력 (넣는 힘)', 'v': 0.9}, {'s': at('꺼내'), 'label': '꺼내 쓰는 힘', 'v': 0.18, 'c': 'red'}],
    marks=[{'s': at('아니라'), 'i': 0, 'type': 'x'}, {'s': at('부족해서', after=8), 'i': 1, 'type': 'check'}])
# 3 subjects burst + title stamp
P4 = at('먼저')
add(s=P3, e=P4, k='m_burst', y=Y + 10, title={'s': at('문답'), 'text': '문답 암기법'},
    items=[{'s': at('모든') + 0.12 * j, 'text': x} for j, x in enumerate(['국어', '영어', '수학', '사회', '과학', '한국사'])])
# 4 principle: 공부 먼저 -> 암기
P5 = at('자,')
add(s=P4, e=P5, k='m_big', y=Y + 20, size=84, lines=[{'s': P4, 'text': '원칙 {하나}', 'c': '#E0473E'}])
add(s=at('공부', after=P4), e=P5, k='m_steps', y=Y + 180, sc=1.15, items=[{'s': at('공부', after=P4), 'text': '공부 (이해)'}, {'s': at('큰'), 'text': '큰 틀 잡기'}, {'s': at('외울'), 'text': '외울 범위 정하기'}],
    last={'s': at('정하는'), 'text': '그다음 암기!'})
# 5 notebook
P6 = at('그냥')
add(s=P5, e=P6, k='m_note', y=Y + 30, h=620, w=1000, fs=84, qh='질문', ah='답', rows=[{'q': '춘향전 주제?', 'qs': at('춘향전'), 'qd': 0.9, 'a': '사랑과 신의,\n신분 질서 비판', 'as': at('사랑과'), 'ad': 2.8}],
    fold=at('딱'), flip=at('반대로'),
    bubbles=[{'s': at('답을', after=37), 'text': '"사랑과 신의, 신분 질서 비판!"', 'c': 'a'}, {'s': at('질문을', after=40), 'text': '"춘향전 주제!"', 'c': 'q'}])
# header pills inside note appear with 질문/답 words: handled by typing; add small arrows via text
# 6 eye vs retrieval
P7 = at('영어')
add(s=P6, e=P7, k='m_vs', y=Y + 40, cols=[{'s': P6, 'vs': at('익숙한'), 'emoji': 'monocle', 'title': '눈으로\n{읽기만}', 'verdict': '익숙한 느낌만'},
    {'s': at('핵심은'), 'vs': at('꺼내는', after=46), 'emoji': 'exploding', 'title': '머릿속에서\n{직접 꺼내기}', 'verdict': '진짜 기억!', 'good': True}])
# 7 vocab flashcards -> sentence
P8 = at('다만'); P9 = at('처음엔')
add(s=P7, e=P8, k='m_flash', y=Y + 110, sc=1.12, cards=[{'s': at('단어', after=51), 'flip': at('뜻'), 'tag': '단어 → 뜻', 'front': 'abandon', 'back': '버리다', 'backSerif': False},
    {'s': at('뜻', after=53), 'flip': at('단어', after=53.5), 'tag': '뜻 → 단어', 'front': '버리다', 'back': 'abandon', 'backSerif': True}])
add(s=P7, e=P8, k='m_big', y=Y + 0, size=60, lines=[{'s': P7, 'text': '영어 단어도 {똑같이}'}])
add(s=P8, e=P9, k='sent', y=Y + 150, size=66, label='모르는 단어는 문장째로', text='She refused to [abandon] her dream.', hls=[{'s': at('문장이랑'), 'd': 0.6}],
    gloss=[{'s': at('외우는'), 'text': '단어 + 문장 = {같이 외우기}'}])
# 8 speed
P10 = at('그리고')
add(s=P9, e=P10, k='m_speed', y=Y + 80, sc=1.3, fast=at('말로'))
# 9 1-3-7
P11 = at('묻고')
add(s=P10, e=P11, k='m_cal', y=Y + 40, big=at('복습'), hits=[{'d': 1, 's': at('1,'), 'label': '첫날\n끝낼 때', 'c': 'end'}, {'d': 3, 's': at('3,'), 'label': '3일째\n시작 전'}, {'d': 7, 's': at('7.'), 'label': '7일째\n시작 전'}],
    ltm=at('장기'))
# 10 summary
P12 = at('더')
add(s=P11, e=P12, k='m_steps', y=Y + 60, sc=1.15, items=[{'s': P11, 'text': '묻고'}, {'s': at('답하고'), 'text': '답하고'}, {'s': at('꺼내는', after=78), 'text': '꺼내기'}],
    last={'s': at('이게', after=79), 'text': '진짜 시험용 암기법'})
# 11 follow + comment
add(s=P12, k='follow', y=Y + 40, tap=at('팔로우하고'), avatar='nouve_avatar.svg', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
add(s=at('댓글에') - 0.2, k='m_comment', y=Y + 640, text='암기법', ts=at('암기법', after=85))
json.dump({'total': TOT, 'lines': out, 'heads': [{'s': 0, 'head': ''}], 'els': E}, open('../motion/src/tip/rp14.json', 'w'), ensure_ascii=False)
# ---- sfx
ev = [['whoosh', x - 0.15] for x in (P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12)]
for e in E:
    k = e['k']
    if k == 'm_big': ev += [['pop', l['s']] for l in e['lines']] + ([['pop', e['emoji']['s']]] if e.get('emoji') else [])
    elif k == 'm_exam': ev += [['tick', e['blank']], ['pop', e['emoji']['s']]]
    elif k == 'm_gauge': ev += [['swipe', r['s']] for r in e['rows']] + [['tick' if q['type'] == 'x' else 'ding', q['s']] for q in e['marks']]
    elif k == 'm_burst': ev += [['pop', x['s']] for x in e['items'][::2]] + [['ding', e['title']['s']]]
    elif k == 'm_steps': ev += [['pop', x['s']] for x in e['items']] + ([['ding', e['last']['s']]] if e.get('last') else [])
    elif k == 'm_note': ev += [['whoosh', e['fold']], ['swipe', e['flip']]] + [['pop', b['s']] for b in e['bubbles']] + [['swipe', e['rows'][0]['qs']], ['swipe', e['rows'][0]['as']]]
    elif k == 'm_vs': ev += [x for c in e['cols'] for x in (['pop', c['s']], ['tick' if not c.get('good') else 'ding', c['vs']])]
    elif k == 'm_flash': ev += [x for c in e['cards'] for x in (['pop', c['s']], ['swipe', c['flip']])]
    elif k == 'sent': ev += [['whoosh', e['s'] - 0.1]] + [['swipe', h['s']] for h in e['hls']] + [['pop', g['s']] for g in e['gloss']]
    elif k == 'm_speed': ev += [['whoosh', e['fast']]]
    elif k == 'm_cal': ev += [['pop', e['big']]] + [['tick', h['s']] for h in e['hits']] + [['ding', e['ltm']]]
    elif k == 'follow': ev += [['pop', e['s']], ['tick', e['tap']]]
    elif k == 'm_comment': ev += [['pop', e['s']], ['tick', e['ts'] + 0.8]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp14_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT); print([(e['k'], e['s']) for e in E])
