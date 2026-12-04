"""rp12 timeline (AI voice, no gap edits): captions + scenes."""
import json, re, wave
tr = json.load(open('tr.json'))['v1']
M = json.load(open('segs.json'))
TR = json.load(open('tr.json'))
W = []
for k, a, bb, o in M:
    for s in TR[k]:
        for w in s['w']:
            if a - 0.02 <= w[0] < bb - 0.05: W.append([round(w[0] - a + o, 3), round(w[1] - a + o, 3), w[2].strip(), k])
W.sort(key=lambda w: w[0])
_w = wave.open('voice_ln.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
FIX = {'개많이': '개많이', '누구쌤,': '누보쌤', 'surges.': 'suggest.', 'fierce.': 'obvious.'}
for w in W: w[2] = FIX.get(w[2], w[2])
W = [w for w in W if w[2] not in ("입장',",)]
def at(sub, k=0, after=0.0):
    c = [w[0] for w in W if sub in w[2] and w[0] >= after]; return round(c[k], 2)
# ---- captions: teacher's line breaks aligned by characters
import difflib
norm = lambda x: re.sub(r'[^0-9A-Za-z가-힣]', '', x).lower()
cs, ci = '', []
for j, w in enumerate(W):
    n = norm(w[2]); cs += n; ci += [j] * len(n)
UL = [l.strip() for l in open('user_lines.txt') if l.strip()]
us = ''.join(norm(l) for l in UL)
m = {}
for blk in difflib.SequenceMatcher(None, us, cs, autojunk=False).get_matching_blocks():
    for q in range(blk.size): m[blk.a + q] = blk.b + q
starts, pos = [], 0
for l in UL:
    q = pos
    while q not in m and q < len(us): q += 1
    starts.append(W[ci[m[q]]][0] if q in m else None); pos += len(norm(l))
KEY = ['3등급', '당연히', '놀라움', '연구에 따르면', '분명', '흔히', '반박', '필자 주장', '팔로우']
out = []
for j, l in enumerate(UL):
    s0 = starts[j]; nxt = starts[j + 1] if j + 1 < len(UL) else TOT
    last = [w for w in W if s0 <= w[0] < nxt]
    e = nxt if last and nxt - last[-1][1] < 0.6 else (last[-1][1] + 0.35 if last else nxt)
    t = re.sub(r'\s*/\s*', '\n', l.rstrip())
    if '\n' not in t and len(t) > 20 and ' ' in t:   # long teacher line -> two lines in the same caption box
        sp = [i for i, c in enumerate(t) if c == ' ']
        i = min(sp, key=lambda i: abs(i - len(t) / 2)); t = t[:i] + '\n' + t[i + 1:]
    for k in KEY:
        if k in t: t = t.replace(k, '{' + k + '}', 1); break
    out.append({'s': round(s0, 3), 'e': round(e, 3), 'text': t})
out = [l for l in out if l['s'] >= at('It') - 0.1]   # first 3s: big centered hook instead of caption
# ---- scenes
S1, S2, S3, S4 = at('첫'), at('단골'), at('번째,', 1), at('마지막')
OUT = at('해석', after=98.7)
heads = [{'s': 0, 'head': ''}, {'s': S1, 'step': '#① 당연히', 'head': ''}, {'s': S2, 'step': '#② 연구', 'head': ''},
         {'s': S3, 'step': '#③ 분명', 'head': ''}, {'s': S4, 'step': '#④ 흔히', 'head': ''}, {'s': OUT, 'head': ''}]
E = []; Z = []
def add(**k): E.append(k)
ch = lambda a, b, text, gloss: {'s': a, 'd': round(max(0.5, min(1.4, b - a - 0.1)), 2), 'text': text, 'gloss': gloss}
# hook
# first 3s: big centered hook line
add(s=0.0, e=at('It') - 0.05, k='hltext', y=600, size=84, lines=[{'s': 0.0, 'd': round(at('3등급도') - 0.05, 2), 'text': '이 문장 이렇게 해석하면'},
    {'s': at('3등급도'), 'd': round(at('어렵습니다') + 0.7 - at('3등급도'), 2), 'text': '{3등급}도 어렵습니다', 'emoji': 'crying', 'es': round(at('어렵습니다') + 0.75, 2)}])
add(s=at('It'), e=S1, k='hlcard', y=430, chunks=[{'s': at('It'), 'd': 1.0, 'text': 'It is no wonder that ~', 'gloss': ''}])
add(s=at('그것은'), e=S1, k='text', x=0, y=720, text='그것은 궁금하지 않다…\nthat 이하가?', size=72, center=True, color='#8A93A6')
add(s=at('아이'), e=S1, k='tick', x=540, y=790, size=260, type='x')
add(s=at('아이') + 0.3, e=S1, k='text', x=0, y=950, text='아이~ 안 되죠!', size=72, center=True, color='#E0473E')
add(s=at('도입부'), e=S1, k='text', x=0, y=1090, text='시험 단골 {도입부}\n쉽게 해석하는 법!', size=84, center=True)
# ① 당연히
P1 = at('그러니까')
add(s=at('wonder는'), e=P1, k='text', x=0, y=430, text='wonder =', size=80, center=True)
add(s=at('궁금함이'), e=P1, k='circle', x=290, y=760, r=160, text='궁금함', c='gray')
add(s=at('아니라', after=17.7)), 
E.pop()
add(s=at('아니라', after=17.7), e=P1, k='tick', x=290, y=760, size=230, type='x')
add(s=at('놀라움이에요'), e=P1, k='circle', x=790, y=760, r=160, text='놀라움', c='blue')
add(s=at('놀랄'), e=P1, k='text', x=0, y=1010, text='놀랄 일 아님 = {당연}!', size=80, center=True)
add(s=at('놀라움이에요') + 0.4, e=P1, k='tip', y=1130, text='wonder  동사 궁금하다 / 명사 {놀라움}')
EX = at('It', after=27.7)
add(s=P1, e=EX, k='pat', y=430, ms=at('당연히', after=25.0), mean='당연히 ~하다', items=[{'s': P1, 'text': 'It is no wonder that'}])
add(s=EX, e=at('자매품', 0) if any('자매' in w[2] for w in W) else at('잠의'), k='hlcard', y=430, chunks=[
    ch(at('당연히', after=31.7), at('식물들은'), 'It is no wonder that', '당연히'), ch(at('식물들은'), at('햇빛'), 'plants die', '식물들은 죽는다'),
    ch(at('햇빛'), at('햇빛') + 1.0, 'without sunlight.', '햇빛 없으면')])
SIS = at('잠의')
add(s=SIS, e=S2, k='pat', y=430, ms=at('똑같이'), mean='당연히 ~하다', items=[{'s': SIS, 'text': 'It is no wonder that'}, {'s': at('It', after=36.2), 'text': 'It is natural that'}, {'s': at('goes'), 'text': 'It goes without saying that'}])
# ② 연구
add(s=at('Research'), e=S3, k='pat', y=430, ms=at('연구에'), mean='연구에 따르면 ~', items=[{'s': at('Research'), 'text': 'Research shows that'}, {'s': at('Studies'), 'text': 'Studies suggest that'}])
# ③ 분명
EX3 = at('예를')
add(s=at('It', after=53.2), e=EX3, k='pat', y=430, ms=at('분명', after=57.7), mean='분명 ~하다', items=[{'s': at('It', after=53.2), 'text': 'It is clear that'}, {'s': at('obvious') - 0.3, 'text': 'It is obvious that'}, {'s': at('There'), 'text': 'There is no doubt that'}])
add(s=EX3, e=S4, k='hlcard', y=430, chunks=[ch(at('분명', after=66.7), at('넷절은'), 'It is clear that', '분명'), ch(at('걔'), at('걔') + 1.2, 'he lied.', '걔 거짓말했어')])
add(s=at('어떻게'), e=at('보자마자', after=65.7), k='text', x=0, y=820, text='어떻게 해석할까요?', size=72, center=True, color='#8A93A6')
add(s=at('쉽죠'), e=S4, k='emoji', name='bulb', x=540, y=880, size=150)
# ④ 흔히
FL = at('영어', after=85.7)
add(s=at('It', after=75.7), e=FL, k='pat', y=430, ms=at('흔히라고'), mean='흔히 ~하다', items=[{'s': at('It', after=75.7), 'text': 'It is often said that'}, {'s': at('commonly') - 0.3, 'text': 'It is commonly believed that'}, {'s': at('Many'), 'text': 'Many people think that'}])
add(s=FL, e=OUT, k='text', x=0, y=430, text='지문 {전개도} 꿀팁!', size=80, center=True)
add(s=at('흔히', after=86.7), e=OUT, k='circle', x=190, y=800, r=130, text='흔히\n~하다', c='gray')
add(s=at('근데') - 0.2, e=OUT, k='arrow', x=340, y=796, w=50)
add(s=at('근데'), e=OUT, k='circle', x=540, y=800, r=130, text='근데\n사실은', c='red')
add(s=at('필자') - 0.2, e=OUT, k='arrow', x=690, y=796, w=50)
add(s=at('필자'), e=OUT, k='circle', x=890, y=800, r=130, text='필자\n주장!', c='blue', spot=[at('필자'), OUT - 0.3])
# outro
add(s=OUT, k='text', x=0, y=470, text='해석 · 독해 · 내신 {꿀팁}', size=72, center=True)
add(s=at('영어', after=105.7), k='follow', y=640, tap=at('팔로우해'), avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
json.dump({'total': TOT, 'lines': out, 'heads': heads, 'els': E, 'zooms': Z}, open('../motion/src/tip/rp12.json', 'w'), ensure_ascii=False)
ev = [['whoosh', h['s'] - 0.15] for h in heads[1:]]
for e in E:
    if e['k'] == 'hlcard': ev += [['swipe', c['s']] for c in e['chunks']]
    elif e['k'] == 'tick': ev.append(['tick', e['s']])
    elif e['k'] == 'emoji': ev.append(['pop' if e['name'] == 'crying' else 'ding', e['s']])
    elif e['k'] == 'hltext': ev += [['swipe', ln['s']] for ln in e['lines']] + [['pop', ln['es']] for ln in e['lines'] if ln.get('es')]
    elif e['k'] == 'pat': ev += [['pop', it['s']] for it in e['items']] + [['ding', e['ms']]]
    elif e['k'] in ('circle', 'text'): ev.append(['pop', e['s']])
    elif e['k'] == 'follow': ev += [['pop', e['s']], ['tick', e['tap']]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp12_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
for l in out: print(f"{l['s']:6.2f} {l['text']}")
