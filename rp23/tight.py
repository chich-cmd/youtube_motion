"""Shorten pauses >0.3s in voice_full.wav to 0.2s -> voice.wav, then remap rp23.json/sfx.json times."""
import json, subprocess, re
out = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','voice_full.wav','-af','silencedetect=n=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
TOT=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','voice_full.wav'],capture_output=True,text=True).stdout)
cuts=[(a+0.1,b-0.1) for a,b in zip(st,en) if b<TOT-0.05 and a>0.05]   # removed spans
keep=[];p=0
for a,b in cuts: keep.append((p,a)); p=b
keep.append((p,TOT))
def f(t):
    r=0
    for a,b in cuts:
        if t>=b: r+=b-a
        elif t>a: r+=t-a
    return round(t-r,3)
fl=';'.join(f'[0]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[k{i}]' for i,(a,b) in enumerate(keep))+';'+''.join(f'[k{i}]' for i in range(len(keep)))+f'concat=n={len(keep)}:v=0:a=1[o]'
subprocess.run(['ffmpeg','-v','error','-y','-i','voice_full.wav','-filter_complex',fl,'-map','[o]','-c:a','pcm_s16le','voice.wav'],check=True)
TK={'s','e','on','dimAt','tap','total','h'}
def walk(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k in TK and isinstance(v,(int,float)): o[k]=f(v)
            else: walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
J=json.load(open('../motion/src/tip/rp23.json')); walk(J)
J['total']=round(TOT-sum(b-a for a,b in cuts),3)
json.dump(J,open('../motion/src/tip/rp23.json','w'),ensure_ascii=False)
S=json.load(open('sfx.json')); S=[[n,f(t)] for n,t in S]; json.dump(S,open('sfx.json','w'))
print('cuts',len(cuts),'removed',round(sum(b-a for a,b in cuts),2),'total',J['total'])
