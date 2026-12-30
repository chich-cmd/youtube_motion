"""rp23 portfolio mock (estimated times, before body voice)."""
import json
E=[];add=lambda **k:E.append(k)
RED='#E0473E';Y=400
sg=lambda t:dict(k='p',t=t);bx=lambda t,s:dict(k='b',t=t,s=s)
add(s=0,e=6,clean=True,k='m_big',y=420,size=90,instant=True,emoji=dict(n='sunglasses',s=0,z=190),lines=[{'s':0,'text':'오답률 70% 빈칸'},{'s':0,'text':'{영어 1등급들은}','c':RED},{'s':0,'text':'이렇게 1분컷 합니다','hl':{'s':4.5,'d':0.6}}])
add(s=6,e=12,clean=True,k='m_big',y=470,size=90,emoji=dict(n='point',s=6.2,z=180),lines=[{'s':6.5,'text':'빈칸은 무조건'},{'s':8,'text':'{빈칸 문장}부터','c':RED},{'s':10,'text':'타게팅!','hl':{'s':10.3,'d':0.5}}])
P=lambda t,on=None:dict(k='p',t=t,on=on)
add(s=12,e=45,clean=True,k='m_solve',y=330,no='31.',dimAt=13.0,fs=37,lh=1.85,
 segs=[P('“What’s in a name? That which we call a rose, by any other name would smell as sweet.” This thought of Shakespeare’s points up a difference between roses and, say, paintings. '),
  dict(k='u',s=12.4,c=[dict(k='b',t='Natural objects, such as roses,',s=14.6,c='b',on=12.4),P(' are not ',12.4),dict(k='blank'),P('.',12.4)]),
  P(' '),dict(k='b',t='They',s=20.5,tag=dict(s=21.5,t='= 자연물'),on=20.5),P(' are not taken as ',22.5),dict(k='h',t='vehicles of meanings and messages',s=23.5,on=22.5),P('. They belong to no tradition, strictly speaking have no style, and are not understood within a framework of culture and convention. Rather, they are ',30),
  dict(k='h',t='sensed and savored relatively directly, without intellectual mediation',s=31,on=30),
  P(', and so what they are called, either individually or collectively, has little bearing on our experience of them. ……')],
 opts=['changed','classified','preserved','controlled','interpreted'],ans=dict(s=37,n=5,t='interpreted'),
 steps=[dict(s=12.4,pre='① ',key='빈칸 문장부터'),dict(s=15.5,pre='타깃 = ',key='자연물'),dict(s=21.5,pre='They = ',key='자연물'),dict(s=24.5,pre='',key='의미·메시지 ✕'),dict(s=32,pre='',key='생각 없이 그냥 느낌'),dict(s=38,pre='⑤ ',key='해석되지 않는다')])
add(s=45,e=52,clean=True,k='m_big',y=470,size=90,emoji=dict(n='okhand',s=47,z=170),lines=[{'s':45.3,'text':'빈칸은'},{'s':46,'text':'{타게팅}이 생명','c':RED},{'s':48,'text':'한두 문장으로 답','hl':{'s':48.3,'d':0.5}}])
add(s=52,k='follow',y=520,tap=53,avatar='nouve_avatar.png',name='nou.ve',sub='수능영어·고등영어·노베이스 전문')
L=[{'s':0,'e':6,'text':'오답률 70% 넘은 빈칸 문제에\n영어 {1등급들은} 이렇게 1분 컷 합니다.'},{'s':6,'e':12,'text':'빈칸은 무조건\n{빈칸 문장}부터 읽어야 합니다.'},{'s':12,'e':20,'text':'장미 같은 {자연물}은,\n빈칸이 아니다.'},{'s':20,'e':30,'text':'그것들, 즉 자연물이\n의미와 메시지의 {전달 수단이 아니래요}.'},{'s':30,'e':36,'text':'자연물은 {지적 매개 없이}\n그냥 느껴.'},{'s':36,'e':45,'text':'정답은 바로 5번,\n{interpreted}.'},{'s':45,'e':52,'text':'빈칸은 {타게팅}이 생명입니다.'},{'s':52,'e':55,'text':'누보쌤 {팔로우}하고\n고등 영어 공부팁 받아가세요.'}]
json.dump({'total':55,'els':E,'lines':L,'heads':[{'s':0,'head':''}]},open('../motion/src/tip/rp23.json','w'),ensure_ascii=False)
