"""rp23 timeline: 빈칸 1분컷 (real voice)."""
import json, wave
_w = wave.open('voice_full.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
E=[];add=lambda **k:E.append(k)
RED='#E0473E'
P=lambda t,on=None:dict(k='p',t=t,on=on)
add(s=0,e=6.4,clean=True,k='m_big',y=560,size=90,instant=True,lines=[{'s':0,'text':'오답률 70% 빈칸'},{'s':0,'text':'{영어 1등급들은}','c':RED},{'s':0,'text':'이렇게 1분컷 합니다','hl':{'s':4.8,'d':0.6}}])
add(s=6.4,e=64.0,k='psg',y=308,w=1000,collapse=dict(s=53.8,y0=432,y1=905,z=0.05),src='rp23/q31.png',crop=[0,0,847,1017],
 focus=[dict(s=8.44,e=27.5,r=[[48,160,690,188]]),dict(s=27.5,e=49.05,r=[[705,160,812,188],[49,204,647,232]]),dict(s=49.05,e=55.88,r=[[49,333,813,361],[50,376,327,403]]),dict(s=55.88,r=[[48,160,690,188],[305,959,475,989]])],
 hls=[dict(s=8.9,d=0.9,r=[[48,160,522,188]],keep=True),dict(s=39.74,d=1.2,r=[[206,204,647,232]],keep=True),dict(s=50.82,d=1.5,r=[[251,333,813,361],[50,376,327,403]],keep=True)],
 boxes=[dict(s=16.42,r=[48,160,424,188],c='#2F55D4'),dict(s=30.04,r=[705,160,765,188]),dict(s=55.88,r=[536,160,690,188])],
 marks=[dict(kind='ring',s=55.88,r=[305,959,475,989],c='#E0473E')],
 notes=[dict(s=9.4,e=15.4,y=240,text='{빈칸 문장}부터!'),dict(s=22.42,e=27.5,y=240,text='타깃 = {자연물}'),dict(s=32.5,e=36.5,y=292,text='They = {자연물}'),dict(s=41.9,e=49.05,y=292,text='의미·메시지 {전달 ✕}'),dict(s=51.88,e=53.8,y=494,text='{생각 없이} 그냥 느낌')])
add(s=56.3,e=64.0,clean=True,k='m_big',y=1010,size=52,lines=[{'s':56.3,'text':'not + interpreted = {해석되지 않는다}'}])
add(s=64.0,e=72.0,clean=True,k='m_big',y=470,size=90,emoji=dict(n='okhand',s=66.94,z=170),lines=[{'s':64.04,'text':'빈칸은'},{'s':64.62,'text':'{타게팅}이 생명','c':RED},{'s':67.96,'text':'한두 문장으로 답','hl':{'s':69.3,'d':0.5}}])
add(s=72.0,k='follow',y=520,tap=73.04,avatar='nouve_avatar.png',name='nou.ve',sub='수능영어·고등영어·노베이스 전문')
C=[(0,'오답률 70% 넘은 빈칸 문제의\n영어 {1등급들은} 이렇게 1분 컷 합니다.'),(6.45,'여러분, 빈칸은 무조건\n{빈칸 문장}부터 읽으셔야 합니다.'),(11.2,'뭘 물어보는지 {타게팅}을 해야\n답이 빨리 나오거든요.'),(15.5,'자, 빈칸 문장.\n장미 같은 {자연물}은, 빈칸이 아니다.'),(20.45,'자, 그럼 뭘 물어보는 건가요?'),(22.35,'네. 장미 같은 {자연물}.'),(24.2,'이제 여러분은\n{자연물만} 집중하면 됩니다.'),(27.5,'바로 뒷문장을 보니까\n어? 주어가 {대명사}네요?'),(32.45,'그러면 앞에서 말한\n{자연물}을 그대로 받겠죠.'),(36.5,'내용을 보니 그것들, 즉 자연물이\n의미와 메시지의 {전달 수단이 아니래요}.'),(43.0,'그럼 빈칸에 들어갈 말은?\n네. {의미나 메시지} 같은 게 들어가면 됩니다.'),(49.05,'또 뒤에도 자연물은 지적 매개 없이\n{그냥 느껴}라고 하네요.'),(53.9,'정답은 바로 5번\n{해석}(되지 않는다.)'),(57.05,'이게 들어가야\n{해석되는 게 아니다}라는 뜻이 돼서'),(60.4,'의미가 없고\n{생각하지 않는 느낌}이 나죠.'),(64.0,'빈칸은 {타게팅}이 생명입니다.'),(66.9,'타게팅만 잘하면 한두 문장으로도\n{답이 나올 때가 많아요}.'),(72.05,'앞으로도 누보쌤 {팔로우}하고\n고등영어 공부 꿀팁 계속 받아가세요.')]
L=[{'s':s,'e':(C[i+1][0] if i+1<len(C) else TOT),'text':t} for i,(s,t) in enumerate(C)]
json.dump({'total':TOT,'els':E,'lines':L,'heads':[{'s':0,'head':''}]},open('../motion/src/tip/rp23.json','w'),ensure_ascii=False)
ev=[]
for e in E:
    if e['s']>0: ev.append(['whoosh',e['s']-0.12])
    Pp=[]
    if e['k']=='m_big': Pp+=[ln['s'] for ln in e['lines'][1:] if ln['s']>e['s']+0.05 and 'hl' not in ln]
    if e.get('emoji') and e['emoji']['s']>e['s']+0.05: Pp.append(e['emoji']['s'])
    if e.get('card'): Pp.append(e['card']['s']); ev.append(['swipe',e['card']['h']])
    if e['k']=='psg':
        Pp+=[q['s'] for q in e['boxes']]+[q['s'] for q in e['marks']]+[q['s'] for q in e['notes']]
        ev+=[['swipe',h['s']] for h in e['hls']]
    if e['k']=='m_solve':
        Pp+=[g['s'] for g in e['segs'] if g.get('k')=='b']+[16.42]+[e['ans']['s']]+[x['s'] for g in e['segs'] if g.get('k')=='note' for x in g['items']]+[x['s'] for x in e.get('steps',[])]
        ev+=[['swipe',g['s']] for g in e['segs'] if g.get('k')=='h']
    ev+=[['pop',x] for x in Pp]
    for ln in e.get('lines',[]):
        if 'hl' in ln: ev.append(['swipe',ln['hl']['s']])
ev=sorted(ev,key=lambda x:x[1]);dd=[]
for x in ev:
    if dd and x[1]-dd[-1][1]<0.35: continue
    dd.append(x)
json.dump(dd,open('sfx.json','w'))
print('total',TOT,len(L),len(E),len(dd))
