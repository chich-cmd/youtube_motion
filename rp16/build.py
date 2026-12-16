"""rp16 timeline: 고2 겨울방학 영어 역전 공부법."""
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
KEY = ['ㄹㅇ', '주목', '약점 파트', '단어와 해석 먼저', '그다음', '세트', '따로', '3등급 이하', '기본기', '딱 한 권', '1년 내내', '뉘앙스', '1000제', '엄청 오를', '2등급 이상', '정답 근거', '아주 빨라', '12회', '약점 유형', '인강', '구문 분석', '구문 노트', '이제 그만', '꿀팁', '팔로우', '초초초 노베이스', '비추천', '적용이 안', '3단계', '500개', '구문 문제집', '좌우로 비교', '해설지를 먼저', '영어를 보면서', '이렇게 해석되네', '묶어서', '동사구나', '가볍게', '빠르게 여러 번', '3번', '스트레스만', '교차해서', '어순', '병행', '함께', '정확한 해석 실력', '팔로우', '꿀팁', '해석 아예', '단어를 모르니', '기초가 아예']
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
P1 = at('방학')
add(s=0.0, e=P1, k='m_big', y=450, size=112, lines=[{'s': 0.0, 'text': '고2 영어 성적'}, {'s': 0.0, 'text': '{ㄹㅇ 역전}하는', 'c': '#E0473E'}, {'s': 0.0, 'text': '겨울방학 공부법'}],
    emoji={'s': at('주목'), 'n': 'fire', 'z': 170})
P2 = at('순서는')
add(s=P1, e=P2, k='m_big', y=Y + 120, size=96, lines=[{'s': P1, 'text': '방학 목표 {딱 하나}', 'size': 70}, {'s': at('약점'), 'text': '{약점 파트} 해결!', 'c': '#E0473E'}], emoji={'s': at('해결하기'), 'n': 'salute', 'z': 170})
P3 = at('아,'); P4 = at('일단')
add(s=P2, e=P3, k='m_steps', y=Y + 120, sc=1.25, items=[{'s': at('단어와'), 'text': '단어 + 해석'}, {'s': at('문풀은'), 'text': '문제 풀이'}], last={'s': at('다음입니다') , 'text': '순서 중요!'})
add(s=P3, e=P4, k='m_merge', y=Y + 120, a='단어', as_=at('단어와', after=12), b='해석', bs=at('해석은'), ab='단어 × 해석 = 세트', join=at('세트입니다'),
    x={'s': at('따로'), 'text': '따로 공부'})
# 3등급 이하 — one focal point per beat
L3 = at('둘째'); F1 = at('문제', after=18); B1 = at('단어장은'); B2 = at('여기에'); G1 = at('3월')
add(s=P4, e=F1, k='m_big', y=Y + 200, size=80, lines=[{'s': P4, 'text': '일단'}, {'s': at('3등급'), 'text': '3등급 이하', 'pill': '#E0473E'}], emoji={'s': at('이하'), 'n': 'point', 'z': 150})
add(s=F1, e=B1, k='m_found', y=Y + 40, top={'s': F1, 'text': '문제 풀이', 'later': '나중에'}, bricks=[{'s': at('기본기'), 'text': '단어'}, {'s': at('기본기') + 0.3, 'text': '해석', 'c': 'blue'}],
    head={'s': at('기본기') + 0.55, 'text': '= {기본기}'}, stamp={'s': at('쌓아야'), 'text': '먼저!'})
add(s=B1, e=B2, k='m_book', y=Y + 10, img='books/voca.jpg', name='영일만 VOCA summit 2000', stamp={'s': at('딱'), 'text': '딱 1권!'},
    tags=[{'s': at('부담'), 'text': '방학 때 {시작}'}, {'s': at('1년'), 'text': '{1년 내내} 반복'}, {'s': at('뉘앙스까지'), 'text': '뉘앙스까지 → {내신 OK}'}])
add(s=B2, e=G1, k='m_book', y=Y + 10, img='books/gumun.jpg', name='한 권으로 끝내는 필수 구문 1000제', stamp={'s': at('붙여주면'), 'text': '+ 같이!'},
    tags=[{'s': at('초급부터'), 'text': '{초급 → 중급}'}, {'s': at('해석', after=35.5), 'text': '문장 {해석} 연습'}])
add(s=at('3월'), e=L3, k='m_graph', y=Y + 40, gs=at('3월'), gd=1.6, labels=[{'s': at('모의고사도'), 'x': 70, 'y': 380, 'text': '3월 모의고사 ↑'}, {'s': at('내신도', after=38), 'x': 420, 'y': 300, 'text': '내신 ↑'}],
    emoji={'s': at('엄청'), 'n': 'starstruck'})
# 2등급 이상
T1 = at('그리고', after=51); T2 = at('고난도'); T3 = at('이', after=67.5); END = at('모르고')
D1 = at('독해는')
add(s=L3, e=D1, k='m_big', y=Y + 200, size=80, lines=[{'s': L3, 'text': '둘째'}, {'s': at('2등급'), 'text': '2등급 이상', 'pill': '#2352E8'}], emoji={'s': at('이상'), 'n': 'sunglasses', 'z': 150})
add(s=D1, e=T1, k='m_book', y=Y + 10, img='books/emong.jpg', name='에몽의 수능영어 독해기술', stamp={'s': at('시작하세요'), 'text': '독해 시작!'},
    tags=[{'s': at('전개'), 'text': '글의 {전개 방식}'}, {'s': at('정답'), 'text': '{정답 근거} 찾기'}, {'s': at('속도가'), 'text': '읽는 속도 UP!', 'c': 'r'}])
add(s=T1, e=T2, k='m_types', y=Y + 20, sc=1.08, head='고2 모고 3년치 = {총 12회}', items=[{'s': at('빈칸'), 'text': '빈칸'}, {'s': at('순서', after=56), 'text': '순서'}, {'s': at('삽입'), 'text': '삽입'}, {'s': at('어휘'), 'text': '어휘'}],
    foot={'s': at('약점', after=59), 'text': '내 {약점 유형} 찾기!', 'emoji': 'monocle'})
for it, w in zip(E[-1]['items'], [at('약점', after=59) + 0.2, None, at('약점', after=59) + 0.5, None]): it['weak'] = w
add(s=T2, e=T3, k='m_vs', y=Y + 40, cols=[{'s': T2, 'vs': at('힘들고'), 'emoji': 'persevere', 'title': '고난도 유형\n{독학}', 'verdict': '솔직히 힘듦'},
    {'s': at('가급적이면'), 'vs': at('완벽'), 'emoji': 'nerd', 'title': '{인강}으로\n풀이법 정리', 'verdict': '완벽 정리!', 'good': True}])
add(s=T3, e=END, k='m_snote', y=Y - 10, chunks=[
    {'g': 'S', 'w': [{'t': 'Many'}, {'t': 'students'}]},
    {'g': 'V', 'w': [{'t': "don't"}, {'t': 'realize'}]},
    {'g': 'O', 'w': [{'t': 'how', 'bad': True}, {'t': 'important', 'bad': True}, {'t': 'it'}, {'t': 'is'}, {'t': 'to'}, {'t': 'review'}, {'t': 'the'}, {'t': 'sentences'}, {'t': 'they'}, {'t': 'got'}, {'t': 'wrong'}]},
    {'g': '', 'w': [{'t': 'every'}, {'t': 'other'}, {'t': 'day.'}]}],
    bad=at('막혔던'), badNote="✕ how를 '어떻게'로만 해석!", chunk=at('구문', after=70.5),
    rows=[{'s': at('분석해서'), 'tag': '의식법', 'text': 'how 바로 뒤 {형/부} → {한 덩어리}로 묶기', 'c': 'r'},
          {'s': at('뚫어내고'), 'tag': '해석법', 'text': 'how 형/부 주어 동사\n→ {얼마나/어떻게} 주어가 형/부 동사하는지'}],
    cycle={'s': at('정리하면'), 'text': '격일 복습!'}, foot={'s': at('해석까지'), 'items': ['안 막히는 문장은 {✕}', '→ 2주~한 달에 1번 복습']})
FO = at('유형별')
add(s=END, e=FO, k='m_big', y=Y + 200, size=100, lines=[{'s': END, 'text': '모르고 찍는 영어'}, {'s': at('그만'), 'text': '{이제 그만!}', 'c': '#E0473E'}], emoji={'s': at('그만'), 'n': 'cross', 'z': 150})
add(s=FO, k='follow', y=Y + 60, tap=at('팔로우'), avatar='nouve_avatar.png', name='nou.ve', sub='수능영어·고등영어·노베이스 전문')
add(s=at('피드에도'), k='tip', y=Y + 700, text='유형별 풀이법 · 해석 · 내신 {꿀팁}')
for e in E:
    if 'as_' in e: e['as'] = e.pop('as_')
json.dump({'total': TOT, 'lines': out, 'heads': [{'s': 0, 'head': ''}], 'els': E}, open('../motion/src/tip/rp16.json', 'w'), ensure_ascii=False)
ev = [['whoosh', x - 0.15] for x in (P1, P2, P3, P4, F1, B1, B2, G1, L3, D1, T1, T2, T3, END, FO)]
for e in E:
    k = e['k']
    if k == 'm_big': ev += [['pop', l['s']] for l in e['lines']] + ([['pop', e['emoji']['s']]] if e.get('emoji') else [])
    elif k == 'm_vs': ev += [x for c in e['cols'] for x in (['pop', c['s']], ['tick' if not c.get('good') else 'ding', c['vs']])]
    elif k == 'm_steps': ev += [['pop', x['s']] for x in e['items']] + [['ding', e['last']['s']]]
    elif k == 'm_merge': ev += [['swipe', e['as']], ['swipe', e['bs']], ['ding', e['join']], ['tick', e['x']['s']]]
    elif k == 'm_route': ev += [['pop', e['s']]] + [x for b in e['books'] for x in [['swipe', b['s']]] + [['pop', g['s']] for g in b['tags']]]
    elif k == 'm_graph': ev += [['swipe', e['gs']]] + [['pop', l['s']] for l in e['labels']]
    elif k == 'm_types': ev += [['pop', i['s']] for i in e['items']] + [['ding', e['foot']['s']]]
    elif k == 'm_found': ev += [['pop', e['top']['s']]] + [['pop', b['s'] + 0.2] for b in e['bricks']] + [['ding', e['head']['s']], ['tick', e['stamp']['s']]]
    elif k == 'm_book': ev += [['tick', e['stamp']['s']]] + [['pop', g['s']] for g in e['tags']]
    elif k == 'm_snote': ev += [['whoosh', e['s'] - 0.1], ['tick', e['bad']], ['swipe', e['chunk']]] + [['pop', r['s']] for r in e['rows']] + [['ding', e['cycle']['s']], ['pop', e['foot']['s']]]
    elif k == 'sent': ev += [['whoosh', e['s'] - 0.1]] + [['swipe', h['s']] for h in e['hls']] + [['pop', g['s']] for g in e['gloss']] + [['tick', e['badge']['s']]]
    elif k == 'follow': ev += [['pop', e['s']], ['tick', e['tap']]]
    elif k == 'tip': ev += [['pop', e['s']]]
ev = sorted(ev, key=lambda x: x[1]); dd = []
for x in ev:
    if dd and x[1] - dd[-1][1] < 0.12: continue
    dd.append(x)
json.dump(dd, open('sfx.json', 'w'))
def ts(x): return f'{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(x*1000%1000):03d}'
with open('../output/rp16_reel.srt', 'w') as f:
    for n, l in enumerate(out): f.write(f"{n+1}\n{ts(l['s'])} --> {ts(l['e'])}\n{l['text'].replace('{','').replace('}','')}\n\n")
print('total', TOT); print([(e['k'], e['s']) for e in E])
