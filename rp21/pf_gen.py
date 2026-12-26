import sys,re; P=sys.argv[1]
B,R,INK,MUTE,LINE='#2352E8','#E0473E','#111','#9AA3B5','#DDE2EC'
def kw(s,c='#FFD400'): return re.sub(r'\{([^}]+)\}',rf'<span style="color:{c}">\1</span>',s)
card=f'background:#fff;border:3px solid {LINE};border-radius:28px;'
def pill(t,c=R,fs=88): return f'<span style="display:inline-block;background:{c};color:#fff;font-weight:900;font-size:{fs}px;border-radius:999px;padding:14px 56px;letter-spacing:2px">{t}</span>'
def chip(t,c=B): return f'<span style="display:inline-block;border:4px solid {c};color:{c};font-family:Georgia,serif;font-weight:700;font-size:56px;border-radius:18px;padding:6px 26px;margin:10px">{t}</span>'
def scene(body,cap):
    return f'''<div class="sc"><div class="top"><div style="color:#3BF0D0">해석 다 못해도 보이는</div><div style="color:#FFE600">정답 신호</div></div>
<div class="stage">{body}</div><div class="cap">{kw(cap).replace('|','<br>')}</div><div class="brand">누보영어</div></div>'''
hook=f'<div style="text-align:center;margin-top:150px;font-weight:900;font-size:92px;line-height:1.42;letter-spacing:2px">영어 지문<br>다 해석 못해도<br><span style="background:linear-gradient(transparent 55%,#FFE45C 55%,#FFE45C 92%,transparent 92%);padding:0 14px">이 신호가 정답</span></div>'
S={}
# A: signal cards
def sig(n,title,chips,rule,cur=True):
    return f'''<div style="text-align:center;margin-top:60px"><div style="display:inline-block;width:150px;height:150px;border-radius:50%;background:{B};color:#fff;font-weight:900;font-size:96px;line-height:150px">{n}</div>
<div style="font-weight:900;font-size:92px;margin-top:30px;letter-spacing:2px">{title}</div><div style="margin-top:40px">{''.join(chip(c) for c in chips)}</div>
<div style="margin-top:60px;font-weight:900;font-size:76px;letter-spacing:2px">{rule}</div></div>'''
S['A']=[scene(hook,'영어 지문 다 해석 못해도|이 {신호}들이 정답입니다'),
 scene(sig(1,'역접 · 통념',['However','But','Yet'],'→ <span style="color:#E0473E">뒤가 진짜!</span>'),'{However, but, yet} 같은|역접 표현 뒤가 진짜고'),
 scene(sig(4,'명령문 · 의무',['동사원형~','must','should','have to'],'= <span style="color:#E0473E">필자의 주장</span>'),'{must, should, have to}가 보이면|필자의 주장입니다'),
 scene(f'<div style="text-align:center;margin-top:60px;font-weight:900;font-size:84px;letter-spacing:2px">+ 추가 팁 <span style="color:{R}">3</span></div>'+''.join(f'<div style="{card}margin-top:40px;padding:36px 44px;font-size:62px;font-weight:800;letter-spacing:1px"><span style="color:{B}">{i+1}</span>&nbsp; {t}</div>' for i,t in enumerate(['대명사로 시작 = 앞 내용 정리','질문 뒤 = 필자의 답','이중 부정 · 도치 = 강조'])),'여기에 {추가 팁 3가지}')]
# B: passage highlight
ps=lambda hl: f'''<div style="{card}padding:44px 46px;font-family:Georgia,serif;font-size:50px;line-height:1.7;color:#333">{hl}</div>'''
H=lambda t,c='#FFE45C': f'<span style="background:{c};padding:0 6px;border-radius:6px">{t}</span>'
Bx=lambda t,c=R: f'<span style="border:5px solid {c};border-radius:10px;padding:0 6px">{t}</span>'
dim=lambda t: f'<span style="color:#C3C8D2">{t}</span>'
S['B']=[scene(hook,'영어 지문 다 해석 못해도|이 {신호}들이 정답입니다'),
 scene(f'<div style="margin-top:40px"></div>'+ps(dim('Many people believe that talent decides success. ')+Bx('However,')+' '+H('steady practice matters far more than talent.')+dim(' Even gifted players fail without it.'))+f'<div style="text-align:center;margin-top:60px;font-weight:900;font-size:80px;letter-spacing:2px"><span style="color:{R}">However</span> 뒤가 <span style="background:#FFE45C;padding:0 12px">진짜</span></div>','{However, but, yet} 같은|역접 표현 뒤가 진짜고'),
 scene(f'<div style="margin-top:40px"></div>'+ps(dim('Some students study only before exams. ')+Bx('You should')+' '+H('review a little every day.')+dim(' Small steps add up over time.'))+f'<div style="text-align:center;margin-top:60px;font-weight:900;font-size:80px;letter-spacing:2px"><span style="color:{R}">should</span> = <span style="background:#FFE45C;padding:0 12px">필자의 주장</span></div>','{must, should, have to}가 보이면|필자의 주장입니다'),
 scene(f'<div style="margin-top:40px"></div>'+ps(H('Is talent really enough?','#BFD4FF')+' '+H('No, it is not.')+' '+Bx('This','#2352E8')+' '+dim('is why practice wins.'))+f'<div style="text-align:center;margin-top:60px;font-weight:900;font-size:72px;line-height:1.5;letter-spacing:2px">질문 뒤 = <span style="color:{B}">필자의 답</span><br>대명사 시작 = <span style="color:{B}">앞 내용 정리</span></div>','질문 뒤에는 {필자의 답}이|나오는 경우가 많으니 집중')]
# C: accumulating checklist
items=['역접 · 통념','결과 · 요약','강조 · 예시','명령문 · 의무','중요 형용사 · 어감']
def lst(cur,sub):
    rows=''
    for i,t in enumerate(items):
        if i<cur: rows+=f'<div style="{card}display:flex;align-items:center;gap:26px;padding:22px 34px;margin-bottom:22px;font-size:54px;font-weight:800;color:#9AA3B5;letter-spacing:1px"><span style="color:{B}">✓</span>{i+1}. {t}</div>'
        elif i==cur: rows+=f'<div style="background:#fff;border:5px solid {B};border-radius:28px;padding:34px 40px;margin-bottom:22px"><div style="font-size:70px;font-weight:900;letter-spacing:2px">{i+1}. {t}</div><div style="margin-top:14px">{sub}</div></div>'
        else: rows+=f'<div style="border:3px dashed {LINE};border-radius:28px;padding:22px 34px;margin-bottom:22px;font-size:54px;font-weight:800;color:#D5D9E2">{i+1}. ?</div>'
    return f'<div style="text-align:center;font-weight:900;font-size:76px;margin:10px 0 40px;letter-spacing:2px">정답 신호 <span style="color:{R}">5</span></div>'+rows
S['C']=[scene(hook,'영어 지문 다 해석 못해도|이 {신호}들이 정답입니다'),
 scene(lst(0,chip('However')+chip('But')+f'<div style="font-size:60px;font-weight:900;margin-top:10px">→ <span style="color:{R}">뒤가 진짜!</span></div>'),'{However, but, yet} 같은|역접 표현 뒤가 진짜고'),
 scene(lst(3,chip('must')+chip('should')+f'<div style="font-size:60px;font-weight:900;margin-top:10px">= <span style="color:{R}">필자의 주장</span></div>'),'{must, should, have to}가 보이면|필자의 주장입니다'),
 scene(lst(5,''),'정답 헷갈릴수록|위 표현이 있는 {문장 근처}에 집중!')]
css=f'''@font-face{{font-family:P;src:url(file://{P}/fonts/Pretendard-ExtraBold.woff2);font-weight:800}}@font-face{{font-family:P;src:url(file://{P}/fonts/Pretendard-Black.woff2);font-weight:900}}
body{{margin:0;font-family:P;color:{INK}}}.sc{{width:1080px;height:1920px;position:relative;overflow:hidden;background:#fff;background-image:linear-gradient(#F1F3F7 2px,transparent 2px),linear-gradient(90deg,#F1F3F7 2px,transparent 2px);background-size:60px 60px}}
.top{{background:#000;height:300px;display:flex;flex-direction:column;justify-content:center;align-items:center;font-weight:900;font-size:84px;line-height:1.15}}
.stage{{position:absolute;top:360px;left:60px;right:60px}}.cap{{position:absolute;top:1540px;left:0;right:0;margin:auto;width:fit-content;max-width:960px;background:#111;color:#fff;font-weight:800;font-size:54px;padding:16px 30px;text-align:center;line-height:1.3}}.brand{{position:absolute;bottom:90px;width:100%;text-align:center;color:{B};font-weight:800;font-size:46px}}'''
for k,v in S.items():
    for i,h in enumerate(v): open(f'{k}{i}.html','w').write(f'<html><head><style>{css}</style></head><body>{h}</body></html>')
