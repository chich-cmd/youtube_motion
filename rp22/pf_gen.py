import sys,re; P=sys.argv[1]
B,R,INK,LINE,G='#2352E8','#E0473E','#111','#DDE2EC','#2E9E5B'
def kw(s,c='#FFD400'): return re.sub(r'\{([^}]+)\}',rf'<span style="color:{c}">\1</span>',s)
card=f'background:#fff;border:3px solid {LINE};border-radius:28px;'
SER='font-family:Georgia,serif'
HL=lambda t,c='#FFE45C': f'<span style="background:linear-gradient(transparent 52%,{c} 52%,{c} 92%,transparent 92%);padding:0 12px">{t}</span>'
def scene(body,cap):
    return f'''<div class="sc"><div class="top"><div style="color:#3BF0D0">단어 2천 개 외워도</div><div style="color:#FFE600">문장 못 읽는 이유</div></div>
<div class="stage">{body}</div><div class="cap">{kw(cap).replace('|','<br>')}</div><div class="brand">누보영어</div></div>'''
hook=f'<div style="text-align:center;margin-top:170px;font-weight:900;font-size:90px;line-height:1.42;letter-spacing:2px">고등 노베이스<br><span style="color:{R}">단어 2천 개</span> 외워도<br>{HL("문장 못 읽습니다")}</div>'
c_hook='고등 노베이스.|영어 단어 2천 개 외워도 {문장 못 읽습니다.}'
c_pres='This presents|a serious {challenge.}'
c_app='Appreciate는 원래|{가치를 제대로 안다}는 뉘앙스'
c_rule='첫째, 매일 {기출 20문장씩} 해석하기.'
rules=['매일 기출 20문장 해석','어색하면 표시','문맥 뜻 · 뉘앙스 알아두기']
S={}
# A: word card flip (외운 뜻 ✕ → 문맥 뜻 ○)
def wcard(w,old,new,ex):
    return f'''<div style="text-align:center;margin-top:30px"><div style="{SER};font-weight:700;font-size:120px;color:{B}">{w}</div></div>
<div style="display:flex;gap:30px;margin-top:40px"><div style="flex:1;{card}padding:34px;text-align:center"><div style="font-size:44px;font-weight:800;color:#9AA3B5">외운 뜻</div><div style="font-size:66px;font-weight:900;margin-top:14px;text-decoration:line-through;text-decoration-color:{R};text-decoration-thickness:7px;color:#666">{old}</div></div>
<div style="flex:1;background:#fff;border:5px solid {B};border-radius:28px;padding:34px;text-align:center"><div style="font-size:44px;font-weight:800;color:{B}">문맥 뜻</div><div style="font-size:60px;font-weight:900;margin-top:14px;white-space:nowrap">{new}</div></div></div>
<div style="{card}margin-top:40px;padding:34px 40px;{SER};font-size:52px;line-height:1.6;text-align:center">{ex}</div>'''
S['A']=[scene(hook,c_hook),
 scene(wcard('present','선물 · 현재','제시하다','This <b style="color:'+B+'">presents</b> a serious challenge.'),c_pres),
 scene(wcard('appreciate','감사하다','제대로 인식하다','<b style="color:'+B+'">Appreciate</b> the importance of sleep.'),c_app),
 scene(f'<div style="text-align:center;margin-top:40px;font-weight:900;font-size:84px;letter-spacing:2px">딱 <span style="color:{R}">3개</span>만 바꾸세요</div>'+''.join(f'<div style="{card}margin-top:40px;padding:36px 44px;font-size:62px;font-weight:800;letter-spacing:1px"><span style="color:{B}">{i+1}</span>&nbsp; {t}</div>' for i,t in enumerate(rules)),c_rule)]
# B: sentence + 직역 vs 문맥 해석
def sent(en,wrong,right):
    return f'''<div style="{card}margin-top:40px;padding:44px 46px;{SER};font-size:58px;line-height:1.6;text-align:center">{en}</div>
<div style="margin-top:50px;font-size:58px;font-weight:800;text-align:center;color:#888"><span style="background:{R};color:#fff;border-radius:999px;padding:4px 22px;font-size:44px;margin-right:16px">✕</span><span style="text-decoration:line-through;text-decoration-color:{R};text-decoration-thickness:6px">{wrong}</span></div>
<div style="margin-top:40px;font-size:62px;font-weight:900;text-align:center"><span style="background:{B};color:#fff;border-radius:999px;padding:4px 22px;font-size:44px;margin-right:16px">○</span>{right}</div>'''
S['B']=[scene(hook,c_hook),
 scene(sent('This <span style="border:5px solid '+R+';border-radius:10px;padding:0 8px">presents</span> a serious challenge.','이것은 선물, 현재, 심각한 도전?','이것은 심각한 문제를 '+HL('제시한다')),c_pres),
 scene(sent('<span style="border:5px solid '+R+';border-radius:10px;padding:0 8px">Appreciate</span> the importance of sleep.','수면의 중요성에 감사하라?','수면의 중요성을 '+HL('제대로 인식하라')),c_app),
 scene(f'<div style="text-align:center;margin-top:40px;font-weight:900;font-size:84px;letter-spacing:2px">딱 <span style="color:{R}">3개</span>만 바꾸세요</div>'+''.join(f'<div style="{card}margin-top:40px;padding:36px 44px;font-size:62px;font-weight:800;letter-spacing:1px"><span style="color:{B}">{i+1}</span>&nbsp; {t}</div>' for i,t in enumerate(rules)),c_rule)]
# C: 단어장 노트 + 빨간펜 추가
def note(w,old,new,ex):
    return f'''<div style="margin-top:30px;background:#FFFDF5;border:3px solid #E9E2C8;border-radius:20px;padding:40px 50px 50px 110px;position:relative;background-image:repeating-linear-gradient(#FFFDF5 0 94px,#E6EEF9 94px 97px)">
<div style="position:absolute;left:70px;top:0;bottom:0;width:4px;background:#F3B5B5"></div>
<div style="{SER};font-weight:700;font-size:96px;line-height:97px">{w}</div>
<div style="font-size:60px;font-weight:800;line-height:97px;color:#555">① {old}</div>
<div style="font-size:64px;font-weight:900;line-height:97px;color:{R}">② {new} <span style="font-size:44px">(문맥)</span></div>
<div style="{SER};font-size:48px;line-height:97px;color:#333">{ex}</div></div>'''
S['C']=[scene(hook,c_hook),
 scene(note('present','선물, 현재','제시하다','This presents a serious challenge.'),c_pres),
 scene(note('appreciate','감사하다','제대로 인식하다','Appreciate the importance of sleep.'),c_app),
 scene(f'<div style="text-align:center;margin-top:40px;font-weight:900;font-size:84px;letter-spacing:2px">딱 <span style="color:{R}">3개</span>만 바꾸세요</div><div style="margin-top:40px;background:#FFFDF5;border:3px solid #E9E2C8;border-radius:20px;padding:30px 50px">'+''.join(f'<div style="font-size:62px;font-weight:800;line-height:2;letter-spacing:1px"><span style="color:{R}">☑</span>&nbsp; {t}</div>' for t in rules)+'</div>',c_rule)]
css=f'''@font-face{{font-family:P;src:url(file://{P}/fonts/Pretendard-ExtraBold.woff2);font-weight:800}}@font-face{{font-family:P;src:url(file://{P}/fonts/Pretendard-Black.woff2);font-weight:900}}
body{{margin:0;font-family:P;color:{INK}}}.sc{{width:1080px;height:1920px;position:relative;overflow:hidden;background:#fff;background-image:linear-gradient(#F1F3F7 2px,transparent 2px),linear-gradient(90deg,#F1F3F7 2px,transparent 2px);background-size:60px 60px}}
.top{{background:#000;height:300px;display:flex;flex-direction:column;justify-content:center;align-items:center;font-weight:900;font-size:84px;line-height:1.15}}
.stage{{position:absolute;top:360px;left:60px;right:60px}}.cap{{position:absolute;top:1540px;left:0;right:0;margin:auto;width:fit-content;max-width:960px;background:#111;color:#fff;font-weight:800;font-size:54px;padding:16px 30px;text-align:center;line-height:1.3}}.brand{{position:absolute;bottom:90px;width:100%;text-align:center;color:{B};font-weight:800;font-size:46px}}'''
for k,v in S.items():
    for i,h in enumerate(v): open(f'{k}{i}.html','w').write(f'<html><head><style>{css}</style></head><body>{h}</body></html>')
