"""rp23 timeline: 빈칸 1분컷 (real voice)."""
import json, wave
_w = wave.open('voice_full.wav'); TOT = round(_w.getnframes() / _w.getframerate(), 3)
E=[];add=lambda **k:E.append(k)
RED='#E0473E'
P=lambda t,on=None:dict(k='p',t=t,on=on)
add(s=0,e=6.4,clean=True,k='m_big',y=560,size=90,instant=True,lines=[{'s':0,'text':'오답률 70% 빈칸'},{'s':0,'text':'{영어 1등급들은}','c':RED},{'s':0,'text':'이렇게 1분컷 합니다','hl':{'s':4.8,'d':0.6}}])
add(s=6.4,e=15.4,clean=True,k='m_big',y=430,size=90,emoji=dict(n='point',s=6.5,z=150),card=dict(s=8.44,h=9.8,pre='The key to success is not ',post='.'),lines=[{'s':7.0,'text':'빈칸은 무조건'},{'s':8.44,'text':'{빈칸 문장}부터','c':RED},{'s':12.22,'text':'타게팅!','hl':{'s':12.3,'d':0.5}}])
add(s=15.4,e=64.0,clean=True,k='m_solve',y=330,no='31.',dimAt=15.62,fs=37,lh=1.85,
 segs=[P('“What’s in a name? That which we call a rose, by any other name would smell as sweet.” This thought of Shakespeare’s points up a difference between roses and, say, paintings. '),
  dict(k='u',s=15.62,c=[dict(k='b',t='Natural objects, such as roses,',s=16.42,c='b',on=15.62),P(' are not ',15.62),dict(k='blank'),P('.',15.62)]),dict(k='note',items='N1'),
  P(' '),dict(k='b',t='They',s=30.04,on=28.44),P(' are not taken as ',36.56),dict(k='h',t='vehicles of meanings and messages',s=39.74,on=36.56),P('.',36.56),dict(k='note',items='N2'),P(' ',36.56),P('They belong to no tradition, strictly speaking have no style, and are not understood within a framework of culture and convention. Rather, they are ',49.12),
  dict(k='h',t='sensed and savored relatively directly, without intellectual mediation',s=50.82,on=49.12),dict(k='note',items='N3'),
  P(', and so what they are called, either individually or collectively, has little bearing on our experience of them. ……')],
 opts=['changed','classified','preserved','controlled','interpreted'],ans=dict(s=55.88,n=5,t='interpreted'),
 steps=[dict(s=56.3,pre='not + ',key='interpreted',post=' = 해석되지 않는다',fs=50)])
NT={'N1':[dict(s=15.62,pre='',key='빈칸 문장부터!'),dict(s=22.42,pre='타깃 = ',key='자연물')],
 'N2':[dict(s=32.5,pre='They = ',key='자연물'),dict(s=41.9,pre='',key='의미·메시지 전달 ✕')],'N3':[dict(s=51.88,pre='',key='생각 없이 그냥 느낌')]}
allN=sorted([x for v in NT.values() for x in v],key=lambda x:x['s'])
for a_,b_ in zip(allN,allN[1:]+[dict(s=55.88)]): a_['e']=b_['s']
for g in E[-1]['segs']:
    if g.get('k')=='note': g['items']=NT[g['items']]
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
