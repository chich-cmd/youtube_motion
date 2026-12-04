"""rp12 timeline (AI voice, no gap edits): captions + scenes."""
import json, re, wave
tr = json.load(open('tr.json'))['v1']
W = [[w[0], w[1], w[2].strip(), 'v1'] for s in tr for w in s['w']]
_w = wave.open('voice_ln.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
FIX = {'개많이': '개많이', '누구쌤,': '누보쌤', 'surges.': 'suggest.', 'fierce.': 'obvious.'}
for w in W: w[2] = FIX.get(w[2], w[2])
W = [w for w in W if w[2] not in ("입장',",)]
def at(sub, k=0):
    c = [w[0] for w in W if sub in w[2]]; return round(c[k], 2)
# captions: per whisper segment, balanced <= 16 chars
lines = []
for seg in tr:
    ws = [w for w in W if seg['s'] - 0.01 <= w[0] <= seg['e']]
    if not ws: continue
    chunks = [ws]
    tx = lambda c: re.sub(r'[.,]+$', '', ' '.join(x[2] for x in c))
    while any(len(tx(c)) > 16 and len(c) > 1 for c in chunks):
        nc = []
        for c in chunks:
            L = len(tx(c))
            if L <= 16 or len(c) < 2: nc.append(c); continue
            i = min(range(1, len(c)), key=lambda i: abs(len(' '.join(x[2] for x in c[:i])) - L / 2)); nc += [c[:i], c[i:]]
        chunks = nc
    lines += chunks
out = []
for j, c in enumerate(lines):
    t = re.sub(r'[.,]+$', '', ' '.join(x[2] for x in c)).replace('뭐뭐', '~')
    nxt = lines[j + 1][0][0] if j + 1 < len(lines) else TOT
    out.append({'s': round(c[0][0], 3), 'e': round(nxt if nxt - c[-1][1] < 0.6 else c[-1][1] + 0.35, 3), 'text': t})
heads = [{'s': 0, 'head': ''}]
E = []
def add(**k): E.append(k)
D1 = at('첫')
add(s=0.0, e=D1, k='hlcard', y=430, chunks=[{'s': at('It'), 'd': 1.1, 'text': 'It is no wonder that ~', 'gloss': ''}])
add(s=at('그것은'), e=D1, k='text', x=0, y=720, text='그것은 궁금하지 않다…\nthat 이하가?', size=72, center=True, color='#8A93A6')
add(s=at('영어'), e=D1, k='tick', x=540, y=790, size=260, type='x')
add(s=at('도입부'), e=D1, k='text', x=0, y=1010, text='시험 단골 {도입부}\n쉽게 해석하는 법!', size=84, center=True)
json.dump({'total': TOT, 'lines': out, 'heads': heads, 'els': E, 'zooms': []}, open('../motion/src/tip/rp12.json', 'w'), ensure_ascii=False)
ev = []
for e in E:
    if e['k'] == 'hlcard': ev += [['swipe', c['s']] for c in e['chunks']]
    elif e['k'] == 'tick': ev.append(['tick', e['s']])
    elif e['k'] in ('circle', 'text'): ev.append(['pop', e['s']])
json.dump(sorted(ev, key=lambda x: x[1]), open('sfx.json', 'w'))
for l in out[:8]: print(f"{l['s']:6.2f} {l['text']}")
