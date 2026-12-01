"""rp11 timeline: captions + scenes (explanation circles, highlighter sentence cards) timed to the voice."""
import json, re, wave
W = json.load(open('words.json'))
_w = wave.open('voice_raw.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
FIX = {'투부정사나': 'to부정사나', '형사인지': '형용사인지', '투부정사든': 'to부정사든', '누보쌈': '누보쌤', '빨로': '팔로우!', '뭐뭐': '~', '한방에': '한 방에'}
for w in W: w[2] = FIX.get(w[2], w[2])
# '투 부정사가' -> 'to부정사가', '자막 없이 영어 본다는' -> '영화'
for j, w in enumerate(W):
    if w[2] == '투' and j + 1 < len(W) and W[j + 1][2].startswith('부정사'): w[2] = 'to' + W[j + 1][2]; w[1] = W[j + 1][1]; W[j + 1][2] = ''
    if w[2] == '영어' and j + 1 < len(W) and W[j + 1][2] == '본다는': w[2] = '영화'
W = [w for w in W if w[2]]
def at(sub, clip, k=0):
    c = [w[0] for w in W if w[3] == clip and sub in w[2]]
    return round(c[k], 2)
def st(clip): return [w[0] for w in W if w[3] == clip][0]
# ---- captions: sentence -> balanced chunks <= 16 chars
KEY = ['to부정사', 'ing', '문법 없이', '한 방에', '이을 준비', '덩어리', '결심했다고', '이해가', '이어지는', '답변하듯이', '핵심은', '연결하기', '노베이스', '끊기 기준', '팔로우!']
sents, cur = [], []
for w in W:
    if cur and (w[3] != cur[-1][3] or w[0] - cur[-1][1] > 0.5): sents.append(cur); cur = []
    cur.append(w)
    if re.search(r'[.?!]$', w[2]): sents.append(cur); cur = []
if cur: sents.append(cur)
txt = lambda c: re.sub(r'[.,]', '', ' '.join(x[2] for x in c)).strip()
MAXC = 16; lines = []
for c0 in sents:
    chunks = [c0]
    while any(len(txt(c)) > MAXC and len(c) > 1 for c in chunks):
        nc = []
        for c in chunks:
            L = len(txt(c))
            if L <= MAXC or len(c) < 2: nc.append(c); continue
            i = min(range(1, len(c)), key=lambda i: abs(len(' '.join(x[2] for x in c[:i])) - L / 2)); nc += [c[:i], c[i:]]
        chunks = nc
    lines += chunks
out = []
for j, c in enumerate(lines):
    t = txt(c).replace(' ~ ', ' ~').replace('~ ', '~')
    for k in KEY:
        if k in t: t = t.replace(k, '{' + k + '}', 1); break
    nxt = lines[j + 1][0][0] if j + 1 < len(lines) else TOT
    out.append({'s': round(c[0][0], 3), 'e': round(nxt if nxt - c[-1][1] < 0.6 else c[-1][1] + 0.35, 3), 'text': t})
# ---- scenes
v2, v3, v4, v6, v7, v8, v9 = [st(k) for k in ['v2', 'v3', 'v4', 'v6', 'v7', 'v8', 'v9']]
heads = [{'s': 0, 'head': ''}, {'s': v2, 'step': '#맨 앞에 나올 때', 'head': ''}, {'s': v6, 'step': '#중간에 나올 때', 'head': ''},
         {'s': v7, 'step': '#한 번에 정리', 'head': ''}, {'s': at('단', 'v8'), 'head': ''}]
E = []; Z = []
def add(**k): E.append(k)
# hook
add(s=at('to부정사나', 'v1'), e=v2, k='text', x=0, y=400, text='to.v · ing 나오면', size=84, center=True)
add(s=at('명사인지', 'v1'), e=v2, k='circle', x=210, y=740, r=135, text='명사?', c='gray')
add(s=at('형용사인지', 'v1'), e=v2, k='circle', x=540, y=740, r=135, text='형용사?', c='gray')
add(s=at('부사인지', 'v1'), e=v2, k='circle', x=870, y=740, r=135, text='부사?', c='gray')
for n, x in enumerate([210, 540, 870]): add(s=round(at('문법', 'v1') + n * 0.15, 2), e=v2, k='tick', x=x, y=740, size=200, type='x')
add(s=at('뚫는', 'v1'), e=v2, k='text', x=0, y=960, text='{덩어리}째 받아들이기!', size=88, center=True)
Z.append({'s': at('뚫는', 'v1'), 'e': v2 - 0.2, 'z': 1.08, 'x': 540, 'y': 900})
# front rule
EX1 = at('무슨', 'v2')
add(s=at('뒤에랑', 'v2'), e=EX1, k='text', x=0, y=440, text='뒤에랑 {이을 준비}만!', size=88, center=True)
add(s=at('하는구나', 'v2'), e=EX1, k='circle', x=205, y=800, r=150, text='~하는\n구나', c='blue')
add(s=at('건데', 'v2'), e=EX1, k='circle', x=540, y=800, r=150, text='~할\n건데', c='blue')
add(s=at('하는데', 'v2'), e=EX1, k='circle', x=875, y=800, r=150, text='~하는데', c='blue')
# example 1
ch = lambda a, b, text, gloss: {'s': a, 'd': round(max(0.5, min(1.6, b - a - 0.1)), 2), 'text': text, 'gloss': gloss}
a1, a2, a3, a4 = at('새로운', 'v3'), at('아', 'v3'), at('영화를', 'v3'), at('자막', 'v3')
add(s=EX1, e=v4, k='hlcard', y=430, chunks=[ch(a1, a2, 'To learn a new language,', '새로운 언어를 배울 건데…'), ch(a2, a3, 'I decided', '아, 결심했다고'),
    ch(a3, a4, 'to watch movies', '영화를 보기로'), ch(a4, a4 + 1.0, 'without subtitles.', '자막 없이')])
add(s=at('이해가', 'v3'), e=at('문법대로', 'v3'), k='emoji', name='bulb', x=540, y=880, size=150)
add(s=at('문법대로', 'v3'), e=v4, k='text', x=0, y=900, text='뚝뚝 끊지 말고\n{이어지는 느낌}으로', size=76, center=True)
# example 2
b1, b2, b3, b4 = at('강을', 'v4'), at('매일', 'v4'), at('아', 'v4'), at('favorite', 'v4')
add(s=at('자', 'v4'), e=v6, k='hlcard', y=430, chunks=[ch(b1, b2, 'Walking along the river', '강을 따라 걷는데…'), ch(b2, b3, 'every morning,', '매일 아침'),
    ch(b3, b4, 'she enjoys listening', '아, 그녀는 듣는 거 좋아한다고'), ch(b4, b4 + 1.2, 'to her favorite music.', '좋아하는 음악을')])
add(s=at('이해가', 'v4'), e=v6, k='emoji', name='bulb', x=540, y=1010, size=150)
# middle rule
EX3 = at('자,', 'v6')
add(s=at('답변하듯이', 'v6'), e=EX3, k='text', x=0, y=440, text='앞말에 {답변하듯이}!', size=88, center=True)
add(s=at('하는', 'v6'), e=EX3, k='circle', x=290, y=800, r=170, text='아~\n하는 걸', c='red')
add(s=at('한다고', 'v6'), e=EX3, k='circle', x=790, y=800, r=170, text='아~\n한다고', c='red', spot=[at('한다고', 'v6'), EX3 - 0.3])
# example 3
c1, c2, c3 = at('많은', 'v6'), at('어렵다고', 'v6'), at('아,', 'v6', 2)
add(s=EX3, e=v7, k='hlcard', y=430, chunks=[ch(c1, c2, 'Many students', '많은 학생들이'), ch(c2, c3, 'find it difficult', '어렵다고 생각하는데'),
    ch(c3, c3 + 1.6, 'to understand long sentences.', '아, 긴 문장 이해하는 거를')])
# summary
add(s=at('핵심은', 'v7'), e=at('단', 'v8'), k='text', x=0, y=420, text='핵심 = {덩어리} 받아들이기', size=76, center=True)
add(s=at('앞에', 'v7'), e=at('단', 'v8'), k='circle', x=230, y=760, r=150, text='맨 앞', c='blue')
add(s=at('하는구나', 'v7'), e=at('단', 'v8'), k='text', x=420, y=680, text='~하는구나\n~하는데\n~할 건데', size=60, color='#2352E8')
add(s=at('중간에', 'v7'), e=at('단', 'v8'), k='circle', x=230, y=1080, r=150, text='중간', c='red')
add(s=at('하는걸', 'v7'), e=at('단', 'v8'), k='text', x=420, y=1020, text='아~ 하는 걸\n아~ 한다고', size=64, color='#E0473E')
# next-video teaser
add(s=at('노베이스는', 'v8'), e=v9, k='text', x=0, y=560, text='완전 {노베이스}라면?', size=88, center=True)
add(s=at('끊기', 'v8'), e=v9, k='text', x=0, y=760, text='{덩어리 끊기 기준}\n다음 영상에서!', size=80, center=True)
# outro
add(s=v9, k='text', x=0, y=520, text='고등 영어 잘하고 싶으면', size=72, center=True)
add(s=v9, k='follow', y=660, tap=at('팔로우!', 'v9'), avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
json.dump({'total': TOT, 'lines': out, 'heads': heads, 'els': E, 'zooms': Z}, open('../motion/src/tip/rp11.json', 'w'), ensure_ascii=False)
# ---- unified SFX: chapter whoosh, highlighter swipe, soft pop for shapes/text, tick for marks, ding for the aha bulb
ev = [['whoosh', h['s'] - 0.15] for h in heads[1:]]
for e in E:
    if e['k'] == 'hlcard': ev += [['swipe', c['s']] for c in e['chunks']]
    elif e['k'] == 'tick': ev.append(['tick', e['s']])
    elif e['k'] == 'emoji': ev.append(['ding', e['s']])
    elif e['k'] in ('circle', 'text'): ev.append(['pop', e['s']])
    elif e['k'] == 'follow': ev += [['pop', e['s']], ['tick', e['tap']]]
json.dump(sorted(ev, key=lambda x: x[1]), open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp11_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
for l in out: print(f"{l['s']:6.2f} {l['text']}")
