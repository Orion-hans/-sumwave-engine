import subprocess,numpy as np,json,os
from scipy.ndimage import gaussian_filter1d as g
from scipy.signal import find_peaks
R='/home/claude/-sumwave-engine/재료/'; SR=48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
SRC={'먼 파도':['먼 파도','먼 파도_넓게','먼 파도_햇살'],'잔잔한 파도':['잔잔한 파도_맑은 날','잔잔한 파도_가까이']}
tab={}; PAD=1.5
for nm,L in SRC.items():
    C=[]
    for q in L:
        x=load(R+'자연/바다/%s.m4a'%q); h=SR//20; n=len(x)//h; e=10*np.log10((x[:n*h].reshape(n,h,2)**2).mean((1,2))+1e-12); s=g(e,10)
        pk,_=find_peaks(s,prominence=3,distance=50)
        for i,p in enumerate(pk):
            lo=pk[i-1] if i else 0; hi=pk[i+1] if i+1<len(pk) else len(s)-1
            a=max(lo,p-150); a=a+int(np.argmin(s[a:p+1])); b=p+int(np.argmin(s[p:min(hi,p+190)+1])); r=(p-a)/20; f=(b-p)/20; up=s[p]-s[a]; dn=s[p]-s[b]
            if not(1.8<=r<=7 and 2.4<=f<=9.5 and up>=4 and dn>=4) or a<PAD*20 or b>n-PAD*20: continue
            # 오르내림이 한 번인지: 봉우리 말고 다른 봉우리가 2dB 넘게 솟으면 버림
            z=s[a:b+1]; k,_=find_peaks(z,prominence=2.6)
            if len(k)>1: continue
            C.append(dict(q=q,a=a/20,p=p/20,b=b/20,r=r,f=f,up=up,dn=dn,pk=s[p],x=x[int((a/20-PAD)*SR):int((b/20+PAD)*SR)]))
    C=[c for c in C if np.abs(c['x']*10**((-24-c['pk'])/20)).max()<0.85]; C.sort(key=lambda c:-(min(c['up'],c['dn'],9)-5*abs(np.log2(c['r']/4))-5*abs(np.log2(c['f']/5.5)))); use=[]
    for c in C:
        if sum(u['q']==c['q'] for u in use)<4 and len(use)<9: use.append(c)
    out=[]; t=0; rows=[]
    for c in use:
        y=c['x']*10**((-24-c['pk'])/20); m=np.abs(y).max()
        k0=int(PAD*SR); k1=int((PAD+c['r']+c['f'])*SR); rm=10*np.log10((y[k0:k1]**2).mean()); rows.append([round(t+PAD,3),round(t+PAD+c['r'],3),round(t+PAD+c['r']+c['f'],3),round(float(rm),2)]); out.append(y); t+=len(y)/SR
        print(nm,c['q'],'들어옴%.1f 나감%.1f 오름%.1f 내림%.1f dB 꼭대기 %.2f'%(c['r'],c['f'],c['up'],c['dn'],m))
    y=np.concatenate(out); print(nm,'모두',len(C),'쓴 것',len(use),'%.0f초'%(len(y)/SR),'최대',np.abs(y).max())
    assert np.abs(y).max()<0.95
    os.makedirs(R+'파도숨',exist_ok=True); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','aac','-b:a','192k',R+'파도숨/%s.m4a'%nm],input=y.astype(np.float32).tobytes()); tab[nm]=rows
print(json.dumps(tab,ensure_ascii=False)); json.dump(tab,open('tab.json','w'),ensure_ascii=False)
