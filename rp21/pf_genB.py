import sys,re; P=sys.argv[1]
B,R,INK,LINE='#2F55D4','#C0574A','#111','#DDE2EC'
def kw(s,c='#FFD400'): return re.sub(r'\{([^}]+)\}',rf'<span style="color:{c}">\1</span>',s)
card=f'background:#fff;border:3px solid {LINE};border-radius:28px;'
def scene(body,cap,n=None):
    dots='' if n is None else '<div style="display:flex;gap:16px;justify-content:center;margin-bottom:30px">'+''.join(f'<div style="width:{54 if i+1==n else 18}px;height:18px;border-radius:9px;background:{B if i+1<=n else LINE}"></div>' for i in range(5))+'</div>'
    return f'''<div class="sc"><div class="top"><div style="color:#3BF0D0">영어 지문 다 안 읽어도</div><div style="color:#FFE600">여기가 보이면 정답입니다</div></div>
<div class="stage">{dots}{body}</div><div class="cap">{kw(cap).replace('|','<br>')}</div><div class="brand">누보영어</div></div>'''
H=lambda t,c='#FFE58A': f'<span style="background:linear-gradient(transparent 12%,{c} 12%,{c} 92%,transparent 92%);padding:0 4px">{t}</span>'
Bx=lambda t,c=B: f'<span style="border:5px solid {c};border-radius:10px;padding:0 6px;color:{c};font-weight:700">{t}</span>'
D=lambda t: f'<span style="color:#C3C8D2">{t}</span>'
ps=lambda h: f'<div style="{card}padding:44px 46px;font-family:Georgia,serif;font-size:52px;line-height:1.75;color:#333">{h}</div>'
def head(n,t): return f'<div style="text-align:center;font-weight:900;font-size:76px;letter-spacing:3px;margin-bottom:34px"><span style="color:{B}">{n}</span>&nbsp; {t}</div>' if n else f'<div style="text-align:center;font-weight:900;font-size:76px;letter-spacing:3px;margin-bottom:34px">{t}</div>'
rule=lambda pre,key: f'<div style="text-align:center;margin-top:56px;font-weight:900;font-size:76px;letter-spacing:2px">{pre}{H(key)}</div>'
S=[
 scene('<div style="text-align:center;margin-top:120px;font-weight:900;font-size:96px;line-height:1.45;letter-spacing:3px">영어 지문<br>다 안 읽어도<br>'+H('여기가 보이면 정답')+'</div>','영어 지문 다 해석 못해도,|이 신호들이 {정답}입니다.'),
 scene(head(1,'역접 · 통념')+ps(D('Many people believe that talent decides success. ')+Bx('However,')+' '+H('steady practice matters far more.'))+rule('→ 뒤가 ','진짜'),'However, But, Yet 같은|역접 표현 뒤가 {진짜}고,',1),
 scene(head(1,'역접 · 통념')+ps(Bx('Many people believe',R)+' '+D('that talent decides success.')+' However, '+H('steady practice matters far more.'))+rule('통념은 → ','뒤집힘'),'many people believe 같은|뻔한 통념은 뒤에서 {뒤집힙니다}.',1),
 scene(head(2,'결과 · 요약')+ps(D('Sleep repairs the body. It also stores new memories. ')+Bx('In short,')+' '+H('sleep is part of learning.'))+rule('앞 내용 묶음 = ','핵심'),'앞 내용을 묶어주는|문장이 {핵심}이에요.',2),
 scene(head(3,'강조 · 예시')+ps(D('Some think breakfast is optional. ')+Bx('In fact,')+' '+H('it shapes your focus all morning.'))+rule('→ 뒤는 ','꼭 읽기'),'In fact 뒤는 {꼭 읽고},',3),
 scene(head(3,'강조 · 예시')+ps(H('Small habits change lives.')+' '+Bx('For example,')+' '+D('a student in Busan read 10 pages a day for 300 days.'))+rule('예시 앞 = ','중요 문장'),'그 {앞 문장}이 중요합니다.',3),
 scene(head(4,'명령문 · 의무')+ps(D('Many students study only before exams. ')+Bx('You should')+' '+H('review a little every day.'))+rule('= ','필자의 주장'),'동사원형으로 시작하거나|must, should, have to가 {보이면}',4),
 scene(head(5,'중요 형용사 · 어감')+ps(Bx('It is essential')+' '+H('to rest your eyes.')+' '+D('Long screen time can ')+Bx('frustrate',R)+D(' even patient learners.'))+rule('강한 단어 → ','체크'),'better나 frustrate처럼|긍정·부정 어감이 강한|단어도 {체크하세요}.',5),
 scene(head(None,f'+ 추가 팁 <span style="color:{R}">3</span>')+ps(Bx('Is talent enough?')+' '+H('No, effort matters more.')+' '+Bx('This','#2F55D4')+' '+D('is why we practice.')+'<br>'+H('Never')+D(' have I seen a lazy winner.'))+f'<div style="text-align:center;margin-top:46px;font-weight:900;font-size:58px;line-height:1.6;letter-spacing:2px">질문 뒤 = {H("필자의 답")}<br>대명사 시작 = {H("앞 내용 정리")}<br>이중 부정 · 도치 = {H("강조")}</div>','질문 뒤에는|필자가 전달하려는 답이|나오는 경우가 많으니 {집중}.'),
 scene('<div style="text-align:center;margin-top:120px;font-weight:900;font-size:96px;line-height:1.45;letter-spacing:3px">헷갈릴수록<br>신호 근처에<br>'+H('집중')+'</div>','정답 헷갈릴수록|위 표현이 있는 문장과|그 {인근에 집중}하세요.'),
]
css=f'''@font-face{{font-family:P;src:url(file://{P}/fonts/Pretendard-ExtraBold.woff2);font-weight:800}}@font-face{{font-family:P;src:url(file://{P}/fonts/Pretendard-Black.woff2);font-weight:900}}
body{{margin:0;font-family:P;color:{INK}}}.sc{{width:1080px;height:1920px;position:relative;overflow:hidden;background:#fff;background-image:linear-gradient(#F1F3F7 2px,transparent 2px),linear-gradient(90deg,#F1F3F7 2px,transparent 2px);background-size:60px 60px}}
.top{{background:#000;height:300px;display:flex;flex-direction:column;justify-content:center;align-items:center;font-weight:900;font-size:84px;line-height:1.15}}
.stage{{position:absolute;top:350px;left:60px;right:60px}}.cap{{position:absolute;top:1360px;left:0;right:0;margin:auto;width:fit-content;max-width:960px;background:#111;color:#fff;font-weight:800;font-size:54px;padding:16px 30px;text-align:center;line-height:1.3}}.brand{{position:absolute;bottom:90px;width:100%;text-align:center;color:{B};font-weight:800;font-size:46px}}'''
for i,h in enumerate(S): open(f'X{i}.html','w').write(f'<html><head><style>{css}</style></head><body>{h}</body></html>')
