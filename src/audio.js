/* 소리: 임시 소리 만들기, 재료 읽기, 층마다 재생. 판단은 core.js 의 resolve 가 하고 여기는 그 상태를 소리로 옮김. */
const ENG={lite:/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent)), ctx:null, on:false, speed:1, bufs:{}, real:{}, trims:{master:0, nature:0, signal:0, sumwave:0, gugak:0, fire:0, chime:0, handpan:0, heart:0, lobby:0, gen:0, points:0, rhythm:0, reso:0, breath:0, bed:0, amb:0}, fastUntil:0, calib:45, key:2, frame:[0,3,5,7,10], cents:0, st:null, log:[], counts:{sig:0, gk:0}};
const rngOf=function(seed){ let a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
const m2f=function(m){ return 440*Math.pow(2,(m-69)/12); };
/* 크기 맞추기: 바탕은 평균 -30 dBFS, 한 번 치는 소리는 가장 큰 0.4초가 -24 dBFS */
function rmsOf(buf, win){ const n=buf.length, C=buf.numberOfChannels; let best=0, tot=0; const w=win?Math.max(1,Math.floor(win*buf.sampleRate)):n; let acc=0; const sq=new Float32Array(n);
  for(let c=0;c<C;c++){ const d=buf.getChannelData(c); for(let i=0;i<n;i++) sq[i]+=d[i]*d[i]/C; }
  for(let i=0;i<n;i++){ acc+=sq[i]; tot+=sq[i]; if(i>=w) acc-=sq[i-w]; if(i>=w-1 || i===n-1){ const r=acc/Math.min(w,i+1); if(r>best) best=r; } }
  return {mean:Math.sqrt(tot/n), peakWin:Math.sqrt(best)}; }
function normalize(buf, kind){ const r=rmsOf(buf, kind==='bed'?0:0.4); const cur=(kind==='bed')?r.mean:r.peakWin; const tgt=Math.pow(10,((kind==='bed')?-30:-24)/20); const g=cur>1e-7?tgt/cur:1; buf._norm=g; return buf; }
function mkBuf(ctx, sec, ch, fn){ const sr=ctx.sampleRate, n=Math.floor(sec*sr), b=ctx.createBuffer(ch, n, sr); for(let c=0;c<ch;c++) fn(b.getChannelData(c), sr, c); return b; }
/* 잡음에 한 단 거르개 */
function noiseFill(d, R, lpHz, hpHz, sr){ let lp=0, hp=0, x1=0; const a=lpHz?1-Math.exp(-2*Math.PI*lpHz/sr):1, b=hpHz?Math.exp(-2*Math.PI*hpHz/sr):0; for(let i=0;i<d.length;i++){ const x=R()*2-1; lp+=a*(x-lp); const y=lp; hp=b*(hp+y-x1); x1=y; d[i]=hpHz?hp:y; } }
function slowMod(n, sr, R, rate, depth){ const m=new Float32Array(n); let v=1, tgt=1, k=0; const step=Math.floor(sr/rate); for(let i=0;i<n;i++){ if(k--<=0){ tgt=1-depth+R()*depth*2; k=step*(0.5+R()); } v+=(tgt-v)*(3/step); m[i]=v; } return m; }
function fadeEnds(d, sr, a, r){ const na=Math.floor(a*sr), nr=Math.floor(r*sr), n=d.length; for(let i=0;i<na&&i<n;i++) d[i]*=i/na; for(let i=0;i<nr&&i<n;i++) d[n-1-i]*=i/nr; }
function placeholders(ctx){ const B={}; const K=ENG.key, sh=((K-2+6+120)%12)-6, Kn=38+sh; const F=ENG.frame;
  /* 바탕 넷: 20초 */
  const bed=function(seed, lp, hp, rate, depth, lp2){ return normalize(mkBuf(ctx, 20, 2, function(d, sr, c){ const R=rngOf(seed+c*77); noiseFill(d, R, lp, hp, sr); const m=slowMod(d.length, sr, R, rate, depth); if(lp2){ const R2=rngOf(seed+900+c); const e=new Float32Array(d.length); noiseFill(e, R2, lp2, 0, sr); for(let i=0;i<d.length;i++) d[i]=d[i]*m[i]+e[i]*0.8; } else for(let i=0;i<d.length;i++) d[i]*=m[i]; }), 'bed'); };
  B.mask={ water:[bed(11, 5000, 500, 6, 0.35, 0)], rain:[bed(12, 12000, 2500, 20, 0.2, 500)], wind:[bed(13, 500, 60, 0.4, 0.6, 0)], snowwind:[bed(14, 300, 50, 0.25, 0.5, 0)] };
  /* 신호음: 갈래마다 셋 */
  const shot=function(sec, fn){ return normalize(mkBuf(ctx, sec, 1, fn), 'shot'); };
  const S={}; const mk=function(cat, f){ S[cat]=[0,1,2].map(function(v){ return f(rngOf(1000+cat.length*31+v*7+cat.charCodeAt(0))); }); };
  mk('bird', function(R){ return shot(1.6, function(d, sr){ let t=0.05; const n=3+Math.floor(R()*4); for(let k=0;k<n;k++){ const len=0.06+R()*0.09, f0=2800+R()*2500, f1=f0+(R()*2-1)*1500; let ph=0; const i0=Math.floor(t*sr), N=Math.floor(len*sr); for(let i=0;i<N&&i0+i<d.length;i++){ const u=i/N; ph+=2*Math.PI*(f0+(f1-f0)*u)/sr; d[i0+i]+=Math.sin(ph)*Math.sin(Math.PI*u)*0.6; } t+=len+0.04+R()*0.12; } }); });
  mk('frog', function(R){ return shot(1.4, function(d, sr){ const f=420+R()*200, am=24+R()*10; for(let k=0;k<2+Math.floor(R()*2);k++){ const i0=Math.floor((0.05+k*0.42)*sr), N=Math.floor(0.3*sr); for(let i=0;i<N&&i0+i<d.length;i++){ const t=i/sr, u=i/N; const car=Math.sin(2*Math.PI*f*t)+0.5*Math.sin(2*Math.PI*f*2.01*t)+0.3*Math.sin(2*Math.PI*f*3.02*t); d[i0+i]+=car*(Math.sin(2*Math.PI*am*t)>0?1:0.15)*Math.sin(Math.PI*u)*0.4; } } }); });
  mk('insect', function(R){ return shot(2.2, function(d, sr){ const f=4800+R()*1400, am=45+R()*20; for(let i=0;i<d.length;i++){ const t=i/sr, u=i/d.length; d[i]=Math.sin(2*Math.PI*f*t)*(0.5+0.5*Math.sin(2*Math.PI*am*t))*Math.sin(Math.PI*u)*0.4; } }); });
  mk('cricket', function(R){ return shot(2.4, function(d, sr){ const f=4000+R()*500; for(let c=0;c<8;c++){ for(let p=0;p<3;p++){ const i0=Math.floor((0.05+c*0.28+p*0.035)*sr), N=Math.floor(0.018*sr); for(let i=0;i<N&&i0+i<d.length;i++){ d[i0+i]+=Math.sin(2*Math.PI*f*i/sr)*Math.sin(Math.PI*i/N)*0.5; } } } }); });
  mk('drip', function(R){ return shot(1.0, function(d, sr){ for(let k=0;k<1+Math.floor(R()*2);k++){ const i0=Math.floor((0.02+k*(0.25+R()*0.3))*sr), f0=1100+R()*700; let ph=0; for(let i=0;i<Math.floor(0.3*sr)&&i0+i<d.length;i++){ const t=i/sr; ph+=2*Math.PI*(f0*(1-0.35*Math.min(1,t/0.05)))/sr; d[i0+i]+=Math.sin(ph)*Math.exp(-t*18)*0.7; } } }); });
  mk('brook', function(R){ return shot(3.5, function(d, sr){ noiseFill(d, R, 3500, 700, sr); for(let k=0;k<14;k++){ const i0=Math.floor(R()*3.2*sr), f=600+R()*1100; for(let i=0;i<Math.floor(0.06*sr)&&i0+i<d.length;i++){ d[i0+i]+=Math.sin(2*Math.PI*f*(1+i/sr*4)*i/sr)*Math.sin(Math.PI*i/(0.06*sr))*0.25; } } fadeEnds(d, sr, 0.8, 1.2); }); });
  mk('shower', function(R){ return shot(5, function(d, sr){ noiseFill(d, R, 11000, 2000, sr); fadeEnds(d, sr, 1.8, 2.4); }); });
  mk('leaves', function(R){ return shot(1.6, function(d, sr){ noiseFill(d, R, 9000, 2500, sr); const m=slowMod(d.length, sr, R, 18, 0.9); for(let i=0;i<d.length;i++) d[i]*=m[i]; fadeEnds(d, sr, 0.25, 0.7); }); });
  mk('breeze', function(R){ return shot(5, function(d, sr){ noiseFill(d, R, 700, 80, sr); fadeEnds(d, sr, 2.0, 2.4); }); });
  mk('snowstep', function(R){ return shot(1.8, function(d, sr){ const e=new Float32Array(d.length); noiseFill(e, R, 2200, 300, sr); for(let k=0;k<2+Math.floor(R()*2);k++){ const i0=Math.floor((0.05+k*0.55)*sr), N=Math.floor(0.16*sr); for(let i=0;i<N&&i0+i<d.length;i++){ d[i0+i]=e[i0+i]*Math.sin(Math.PI*i/N)*(0.5+0.5*((i*37)%97)/97); } } }); });
  mk('heart', function(R){ return shot(1.2, function(d, sr){ [[0,1],[0.3,0.72]].forEach(function(h){ const i0=Math.floor((0.03+h[0])*sr); for(let i=0;i<Math.floor(0.35*sr)&&i0+i<d.length;i++){ const t=i/sr; d[i0+i]+=Math.sin(2*Math.PI*(52-18*t)*t)*Math.exp(-t*14)*Math.min(1,t/0.004)*h[1]*0.8; } }); }); });
  B.sig=S;
  /* 숨웨이브: 드론(중심음과 5도), 숨 스웰과 깊은 패드(머묾 화음). 16초 */
  const tone=function(notes, parts, sec, seed){ return normalize(mkBuf(ctx, sec, 2, function(d, sr, c){ const R=rngOf(seed+c); notes.forEach(function(m, j){ const f=m2f(m)*(1+(R()-0.5)*0.003); for(let h=1;h<=parts;h++){ const a=1/(h*h)/notes.length, ph=R()*6.28; for(let i=0;i<d.length;i++) d[i]+=a*Math.sin(2*Math.PI*f*h*i/sr+ph); } }); }), 'bed'); };
  B.sw={ drone:[tone([Kn, Kn+7, Kn+12], 3, 16, 21)], swell:[tone([Kn+19, Kn+24, Kn+31, Kn+36], 4, 16, 22)], pad:[tone([Kn+12, Kn+19], 5, 16, 23)] };
  const scale=[];
  /* 모닥불 바탕: 낮게 웅웅대는 불길과 탁탁 튀는 소리 */
  B.mask.fire=[normalize(mkBuf(ctx, 20, 2, function(d, sr, c){ const R=rngOf(15+c*77); noiseFill(d, R, 350, 40, sr); const m=slowMod(d.length, sr, R, 3, 0.5); for(let i=0;i<d.length;i++) d[i]*=m[i]*0.6; const R2=rngOf(915+c); for(let k=0;k<110;k++){ const i0=Math.floor(R2()*(d.length-2000)), N=Math.floor((0.002+R2()*0.012)*sr), a=0.3+R2()*1.2; for(let i=0;i<N;i++){ d[i0+i]+=(R2()*2-1)*a*Math.exp(-i/N*5); } } }), 'bed')];
  /* 멜로디 구절 자리(임시 소리). 악기마다 소리 내는 꼴이 다름 */
  const VOICE={
    '피아노':{lo:Kn+24, hi:Kn+43, parts:[1,0.5,0.28,0.16,0.09,0.05], dec:1.4, att:0.004, n:[5,7], dur:[0.9,2.2], bass:true},
    '하프':{lo:Kn+19, hi:Kn+46, parts:[1,0.35,0.12,0.05], dec:1.0, att:0.003, n:[7,9], dur:[0.22,0.3], arp:true},
    '생황':{lo:Kn+31, hi:Kn+43, parts:[1,0.1,0.5,0.06,0.25,0.03,0.1], dec:0, att:0.35, n:[3,4], dur:[2.6,3.6], dyad:true},
    '거문고':{lo:Kn+10, hi:Kn+26, parts:[1,0.6,0.4,0.2,0.1], dec:0.9, att:0.002, n:[4,5], dur:[1.2,2.4], bend:-0.03, click:true},
    '가야금':{lo:Kn+19, hi:Kn+38, parts:[1,0.45,0.2,0.1], dec:1.1, att:0.002, n:[5,6], dur:[1.0,2.0], vib:0.012},
    '양금':{lo:Kn+24, hi:Kn+43, parts:[1,0.5,0.35,0.25,0.12], inh:[1,2.01,3.03,4.2,5.4], dec:0.7, att:0.001, n:[5,7], dur:[0.6,1.6], trem:true}};
  B.mel={}; Object.keys(VOICE).forEach(function(nm, vi){ if(RULES.melody.note[nm]) return; const V=VOICE[nm]; const sc=[]; for(let m=V.lo;m<=V.hi;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) sc.push(m);
    B.mel[nm]=[0,1,2].map(function(v){ const R=rngOf(500+vi*97+v*13); const nn=V.n[0]+Math.floor(R()*(V.n[1]-V.n[0]+1)); const notes=[]; let t=0.05, idx=V.arp?0:Math.floor(sc.length/2)+Math.floor(R()*3)-1;
      for(let k=0;k<nn;k++){ const last=(k===nn-1); let d=V.dur[0]+R()*(V.dur[1]-V.dur[0]); if(last){ let b=idx, bd=99; sc.forEach(function(m, i){ const pc=((m-K)%12+12)%12; if(pc===0||pc===7){ const dd=Math.abs(i-idx); if(dd<bd){ bd=dd; b=i; } } }); idx=b; d=Math.max(d, 2.4); }
        idx=Math.max(0, Math.min(sc.length-1, idx)); notes.push({a:t, d:d, m:sc[idx]}); if(V.dyad) notes.push({a:t, d:d, m:sc[Math.min(sc.length-1, idx+2)], g:0.7}); if(V.bass && (k%3===0)) notes.push({a:t, d:3.5, m:Kn+12, g:0.5});
        if(V.trem && d>1.1){ for(let q=1;q<5;q++) notes.push({a:t+q*0.11, d:d, m:sc[idx], g:0.55}); }
        t+=V.arp?d:d*0.95; idx+=V.arp?(1+Math.floor(R()*2)):[-1,1,-1,1,2,-2][Math.floor(R()*6)]; }
      const tail=V.dec?V.dec*3.2:1.0; const b=normalize(mkBuf(ctx, t+tail+(V.arp?2:0), 1, function(dd, sr){ notes.forEach(function(n){ const i0=Math.floor(n.a*sr), f=m2f(n.m), g=(n.g||1)*0.4; const len=V.dec?Math.min(dd.length-i0, Math.floor((V.dec*6)*sr)):Math.floor(n.d*sr); let ph=0;
          for(let i=0;i<len&&i0+i<dd.length;i++){ const tt=i/sr; let ff=f; if(V.bend) ff*=1+V.bend*Math.exp(-tt*6); if(V.vib) ff*=1+V.vib*Math.sin(2*Math.PI*5.5*tt)*Math.exp(-tt*1.6); ph+=2*Math.PI*ff/sr;
            let env; if(V.dec) env=Math.min(1,tt/V.att)*Math.exp(-tt/V.dec); else env=Math.min(1,tt/V.att)*Math.min(1,(n.d-tt)/0.5)*(0.9+0.1*Math.sin(2*Math.PI*4.5*tt)); if(env<=0) continue;
            let x=0; for(let h=0;h<V.parts.length;h++){ const mul=V.inh?V.inh[h]:(h+1); x+=V.parts[h]*Math.sin(ph*mul)*(V.dec?Math.exp(-tt*h*0.9):1); } if(V.click && i<sr*0.006) x+=(Math.random()*2-1)*0.8; dd[i0+i]+=x*env*g; } }); }), 'shot'); b._name=nm+' 임시 '+(v+1); b._inst=nm; return b; }); });
  /* 편종(임시 소리): 종 꼴 배음 */
  B.chime=[normalize(mkBuf(ctx, 7, 1, function(d, sr){ const f=m2f(Kn+36); [[1,1,3.2],[2.0,0.5,2.2],[2.76,0.35,1.6],[5.4,0.18,0.8]].forEach(function(p){ for(let i=0;i<d.length;i++){ const tt=i/sr; d[i]+=p[1]*Math.sin(2*Math.PI*f*p[0]*tt)*Math.exp(-tt/p[2])*Math.min(1,tt/0.002); } }); }), 'shot')]; B.chime[0]._name='편종 임시';
  return B; }


/* 끝과 처음을 겹쳐 이어 트는 층 */
function Loop(ctx, out){ this.ctx=ctx; this.g=ctx.createGain(); this.g.gain.value=0; this.g.connect(out); this.buf=null; this.next=0; this.live=[]; this.target=0; }
Loop.prototype.set=function(buf){ if(this.buf===buf) return; this.buf=buf; this.next=0; };
Loop.prototype.tick=function(now){ if(!this.buf) return; const act=this.target>0.0005 || this.g.gain.value>0.0005; if(!act){ this.next=0; return; }
  const d=this.buf.duration, x=Math.min(6, d/4); const C=this.ctx;
  while(this.next<now+1.5){ const first=!this.next; const t=first?now+0.05:this.next; const s=C.createBufferSource(); s.buffer=this.buf; const g=C.createGain(); const N=64, up=new Float32Array(N), dn=new Float32Array(N); for(let i=0;i<N;i++){ up[i]=Math.sin(0.5*Math.PI*i/(N-1)); dn[i]=Math.cos(0.5*Math.PI*i/(N-1)); }
    const off=first?Math.random()*Math.max(0,d-2*x-0.2):0; const len=d-off; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t+x); g.gain.setValueAtTime(1, t+len-x); g.gain.linearRampToValueAtTime(0, t+len);
    s.connect(g); g.connect(this.g); s.start(t, off); s.stop(t+len+0.05); this.next=t+len-x; } };
Loop.prototype.to=function(v, tau){ this.target=v; const now=this.ctx.currentTime; this.g.gain.cancelScheduledValues(now); this.g.gain.setTargetAtTime(v, now, Math.max(0.05, tau)); };

/* 마지막 단: 리미터가 못 잡는 3ms 안쪽 튀는 소리(빗방울, 물방울)를 0.98 안으로 둥글림. 0.7 아래는 그대로 지나감 */
function endClip(ctx, from){ const g=ctx.createGain(); g.gain.value=0.25; const w=ctx.createWaveShaper(), n=8193, c=new Float32Array(n); for(let i=0;i<n;i++){ const v=(i/(n-1)*2-1)*4, a=Math.abs(v); c[i]=Math.sign(v)*(a<=0.7?a:0.7+0.28*Math.tanh((a-0.7)/0.28)); } w.curve=c; from.connect(g); g.connect(w); return w; }
function engineStart(){ if(ENG.ctx) return ENG.ctx; const AC=window.AudioContext||window.webkitAudioContext; const ctx=new AC(); ENG.ctx=ctx;
  const N={}; N.master=ctx.createGain(); N.master.gain.value=0; N.tone=ctx.createBiquadFilter(); N.tone.type='lowpass'; N.tone.frequency.value=20000; N.tone.Q.value=0.5;
  N.natX=ctx.createGain(); N.musX=ctx.createGain(); N.gkX=ctx.createGain(); [N.natX, N.musX, N.gkX].forEach(function(g){ g.connect(N.tone); });   /* 달 자리: 자연음과 음악 크기 */
  N.lim=ctx.createDynamicsCompressor(); N.lim.threshold.value=-6; N.lim.ratio.value=12; N.lim.attack.value=0.003; N.lim.release.value=0.25; N.an=ctx.createAnalyser(); N.an.fftSize=4096; N.an2=ctx.createAnalyser(); N.an2.fftSize=4096; N.split=ctx.createChannelSplitter(2);
  fxBuild(ctx, N); N.master.connect(N.lim); N.end=endClip(ctx, N.lim); N.end.connect(ctx.destination); N.lim.connect(N.split); N.split.connect(N.an, 0); N.split.connect(N.an2, 1);
  N.nat=ctx.createGain(); soulBuild(ctx, N); N.sig=ctx.createGain(); N.sig.connect(N.tone); N.sw=ctx.createGain(); N.sw.gain.value=0; motionBuild(ctx, N); airBuild(ctx, N); N.gk=ctx.createGain(); N.gk.connect(N.gkX); N.gate={}; [['gugak','gk'],['handpan','gk'],['gen','gk'],['points','gk'],['rhythm','gk'],['chime','sig'],['signal','sig'],['heart','sig']].forEach(function(x){ const g=ctx.createGain(); g.gain.value=0; g.connect(N[x[1]]); N.gate[x[0]]=g; });   /* 층마다 문: 켜고 끄기와 크기를 이미 걸어 둔 음에도 바로 */
  revBuild(ctx, N); N.breath=ctx.createGain(); N.breath.gain.value=RULES.sumwave.lo; N.breath.connect(N.sw);
  ENG.N=N; ENG.loops={}; Object.keys(RULES.masks).forEach(function(k){ ENG.loops[k]=new Loop(ctx, N.nat); });
  ENG.sw={ swell:new Loop(ctx, N.breath), pad:new Loop(ctx, N.sw), drone:new Loop(ctx, N.sw) };
  ENG.bufs=placeholders(ctx); ENG.breathNext=0; ENG.breathCur=[5,5]; ENG.breathLog=[]; ENG.gkNext=0; ENG.gkBusyUntil=0; ENG.gkHist=[]; ENG.gkRole='여는'; ENG.sigCarry=0; ENG.lastTick=0;
  return ctx; }
/* 재료가 있으면 재료, 없으면 임시 소리 */
function pick(group, key){ const r=ENG.real[group]&&ENG.real[group][key]; if(r&&r.length) return r; const p=ENG.bufs[group]; return key==null?p:(p&&p[key])||[]; }
/* 멜로디 구절: 악기마다. 재료가 있는 악기는 재료, 없으면 임시 소리. 한 악기로 넷에서 여섯 구절을 이어 감 */
function melOf(inst){ const r=ENG.real.mel&&ENG.real.mel[inst]; if(r&&r.length) return r; return (ENG.bufs.mel&&ENG.bufs.mel[inst])||[]; }
const GENRE_ONLY=['일렉기타','신스플럭','통기타','오르간','아코디언','첼레스타','칼림바','피치카토','플루트','클라리넷','색소폰'];
/* 관악 셋은 곡으로 부르는 자리(라운지, BGM)에서만 저절로 나옴 */
const LOUNGE_ONLY=['플루트','클라리넷','색소폰'];
/* 장르 악기(일렉기타, 통기타, 신스 플럭, 오르간 들)는 라운지와 공용공간에서만. 쉬는 방의 결은 그대로 */
function genreOut(S, k){ if(S.prog && !S.run && matHas(k)) return false; if(LOUNGE_ONLY.indexOf(k)>=0 && S.place!=='lounge') return true; return GENRE_ONLY.indexOf(k)>=0 && ((S.place!=='lounge' && S.place!=='public') || !matHas(k)); }   /* 재료 파일이 없으면 안 나옴 */
function matHas(k){ return !!(ENG.files&&ENG.files.mel&&ENG.files.mel[k]); }
function melInsts(S){ const all=(S.insts||RULES.melody.insts).slice(); if(ENG.real.mel) Object.keys(ENG.real.mel).forEach(function(k){ if(all.indexOf(k)<0 && RULES.melody.insts.indexOf(k)<0 && (!ENG.instOff||!ENG.instOff[k])) all.push(k); }); return all.filter(function(k){ if(genreOut(S, k)) return false; if(k==='생황' && ENG.key!==2 && !(ENG.real.notes&&ENG.real.notes['생황'])) return false; return melOf(k).length>0 || !!RULES.melody.note[k]; }); }
/* 메모리: 악기를 컴퓨터는 여덟, 휴대폰은 다섯씩만 풀어 두고, 악기가 바뀔 때마다 하나씩 갈아 끼움(라운지 스물셋을 다 풀면 680 MB) */
function melReady(k){ return !(ENG.files&&ENG.files.mel&&ENG.files.mel[k]) || !!(ENG.real.notes&&ENG.real.notes[k]) || !!(ENG.real.mel&&ENG.real.mel[k]); }
function liteKeep(all, S){ const CAP=ENG.lite?5:8; if(all.length<=CAP+1) return all; let L=(ENG.lset||[]).filter(function(k){ return all.indexOf(k)>=0; }); if(ENG.lsetRun!==ENG.gkRun){ ENG.lsetRun=ENG.gkRun; if(L.length>=CAP){ const cm=L.filter(function(k){ return k==='피아노'||k==='일렉피아노'; }); const i=L.findIndex(function(k){ return k!==ENG.gkInst && !(S.place==='lounge' && cm.length===1 && cm[0]===k); }); if(i>=0) L.splice(i,1); } } if(duskNear(S)) ['피아노','첼로'].forEach(function(k){ if(all.indexOf(k)<0 || L.indexOf(k)>=0) return; if(L.length>=CAP){ const i=L.findIndex(function(q){ return q!==ENG.gkInst && q!=='피아노' && q!=='첼로'; }); if(i>=0) L.splice(i,1); } L.push(k); }); const TW=RULES.idiom.time[idSlot(S)].inst; let g=0; while(L.length<CAP && g++<50){ const W={}; all.forEach(function(k){ if(L.indexOf(k)<0) W[k]=((TW[k]!=null)?TW[k]:1.5)*meW('inst', k); }); L.push(idW(Math.random, W)); } if(S.place==='lounge'){ /* 화음을 짚어 줄 악기 하나는 늘 풀어 둠 */ const CM=['피아노','일렉피아노']; if(!CM.some(function(k){ return L.indexOf(k)>=0; })){ const c=CM.filter(function(k){ return all.indexOf(k)>=0; }); if(c.length){ for(let i=0;i<L.length;i++) if(L[i]!==ENG.gkInst){ L.splice(i,1); break; } L.push(c[Math.floor(Math.random()*c.length)]); } } } ENG.lset=L; return L; }
/* 음판으로 멜로디를 짓는 악기인지: 치고 뜯는 악기 다섯. 그 악기에 구절 파일만 넣고 음판이 없으면 구절을 씀 */
function useNotes(inst){ if(!RULES.melody.note[inst]) return false; const hasPh=ENG.real.mel&&ENG.real.mel[inst]&&ENG.real.mel[inst].length, hasNt=ENG.real.notes&&ENG.real.notes[inst]&&ENG.real.notes[inst].length; return !(hasPh && !hasNt); }
function gkList(S){ const ins=liteKeep(melInsts(S), S).filter(melReady); if(!ins.length) return []; if(ins.indexOf(ENG.gkInst)<0 || !(ENG.gkLeft>0)){ const others=ins.filter(function(k){ return k!==ENG.gkInst; }); const pool=others.length?others:ins; const TW=RULES.idiom.time[idSlot(S)].inst; const W={}; pool.forEach(function(k){ W[k]=((TW[k]!=null)?TW[k]:1.5)*meW('inst', k); }); flowInst(W, S); ENG.gkInst=idW(Math.random, W); ENG.instHist=(ENG.instHist||[]).concat([ENG.gkInst]).slice(-5); const H=flowOn(S)?RULES.flow.hold:RULES.melody.hold; ENG.gkLeft=H[0]+Math.floor(Math.random()*(H[1]-H[0]+1)); ENG.gkRun=(ENG.gkRun||0)+1; } const L=melOf(ENG.gkInst); return (L.length||!RULES.melody.note[ENG.gkInst])?L:[null]; }
function oneShot(buf, out, when, gainDb, pan, rate){ const C=ENG.ctx; const s=C.createBufferSource(); s.buffer=buf; if(rate) s.playbackRate.value=rate; const g=C.createGain(); g.gain.value=Math.pow(10,gainDb/20)*(buf._norm||1); let last=g;
  if(pan!=null && C.createStereoPanner){ const p=C.createStereoPanner(); p.pan.value=pan; g.connect(p); last=p; } s.connect(g); last.connect(out); s.start(when); return buf.duration/(rate||1); }

/* 소리 묶음: 미리 걸어 두는 멜로디 구절, 피아노 곡, 핸드팬 구절은 묶음 하나로. 조가 바뀌면 묶음을 거둬 옛 조 음이 남지 않게 */
function vGroup(out){ const C=ENG.ctx, now=C.currentTime; ENG.vg=(ENG.vg||[]).filter(function(x){ if(x.until<now){ try{ x.g.disconnect(); }catch(err){} return false; } return true; }); const g=C.createGain(); g.connect(out); const o={g:g, until:now+600}; ENG.vg.push(o); return o; }
function vGroupFade(now){ (ENG.vg||[]).forEach(function(x){ x.g.gain.cancelScheduledValues(now); x.g.gain.setTargetAtTime(0, now, RULES.harmony.melFade/3); x.until=now+RULES.harmony.melFade+1; }); }
/* 층 문: 켜져 있으면 손으로 맞춘 크기, 꺼지면 0. 0.03초 안에 */
function gatesApply(S, off, now){ const G=ENG.N.gate, tr=ENG.trims; const on={gugak:!!S.gk, rhythm:!!S.rhythm, handpan:!!S.hpOn, gen:!!S.genOn, points:!!(S.points&&S.points.length), chime:!!S.chimeOn, signal:!!S.sigOn, heart:!!S.heart};
  Object.keys(G).forEach(function(k){ const v=(on[k]&&!off)?Math.pow(10,(tr[k]||0)/20):0; G[k].gain.cancelScheduledValues(now); G[k].gain.setTargetAtTime(v, now, now<(ENG.placeXf||0)?0.6:0.03); }); }
/* 한 번 도는 일: 상태 S 를 소리에 옮김 */
function engineApply(S){ const C=ENG.ctx; if(!C) return; const N=ENG.N, now=C.currentTime; const quick=S.fast || now<ENG.fastUntil; const tau=quick?0.05:S.prog?1.2:Math.max(0.3, RULES.xfadeSec/3/ENG.speed);   /* 손으로 바꾼 것은 바로, 시간이 흘러 바뀌는 것은 2~3분에 걸쳐 */ const dt=ENG.lastTick?Math.min(2, now-ENG.lastTick):0; ENG.lastTick=now; ENG.st=S; if(ENG.placeWas!==S.place){ if(ENG.placeWas) ENG.placeXf=now+5; ENG.placeWas=S.place; }   /* 자리를 바꾸면 앞 자리 소리를 1초쯤 남겨 겹쳐 넘어감 */
  const off=!ENG.on || S.off || (LOCK.on && !LOCK.ok); const tr=ENG.trims; try{ stayTick(S, now); hrLearn(S); quadTick(now); }catch(err){ ENG.errs=(ENG.errs||[]).concat(['머물기 '+err]).slice(-10); }
  harmAdopt(S, now, quick);
  const master=off?0:Math.pow(10,((S.dba||RULES.level.mask.normal)-ENG.calib+(tr.master||0))/20);
  { const nx=Math.pow(10,(S.natXdb||0)/20), mx=Math.pow(10,(S.musXdb||0)/20); N.natX.gain.setTargetAtTime(nx, now, 0.15); N.musX.gain.setTargetAtTime(mx, now, 0.15); N.gkX.gain.setTargetAtTime(mx, now, 0.15); }
  if(S.people!=null){ if(ENG.wasEmpty===true && S.empty===false && !off){ const r=realNotes('별빛종')?noteRange('별빛종'):null; if(r){ let m=r.lo; while(((m-ENG.key-7)%12+12)%12 && m<r.hi) m++; playNote('별빛종', m, 0.5, now+0.1, N.gkX, -14); } ENG.log.push([Date.now(), '들어옴', S.people+'명']); } ENG.wasEmpty=S.empty; }
  N.master.gain.setTargetAtTime(master, now, off?Math.min(tau,2):tau); N.tone.frequency.setTargetAtTime(S.tone||20000, now, S.roomT!=null?Math.min(tau,4):tau);
  if(S.pool && !S.mask && S.natOn && !hasNat(S.pool)) S.mask={water:Math.pow(10,(S.natDb||0)/20)};   /* 자연 녹음이 없으면 임시 물소리 */
  /* 자연음 바탕 */
  const natG=(S.natOn&&!off)?(S.natMul==null?1:S.natMul)*Math.pow(10,tr.nature/20):0;
  Object.keys(ENG.loops).forEach(function(k){ const L=ENG.loops[k]; const b=pick('mask', k)[0]; if(b) L.set(b); const lg=(k==='fire')?Math.pow(10,tr.fire/20):1; const rec=(ENG.files.nat[k]&&ENG.files.nat[k].length)?0:1; L.to(((S.mask&&S.mask[k])||0)*natG*lg*rec*((L.buf&&L.buf._norm)||1), (S.place==='room')?0.4:tau); L.tick(now); });
  /* 정시 편종 */
  if(S.hourKey && ENG.hourKey && ENG.hourKey!==S.hourKey && S.chimeOn && !off && now-(ENG.chimeAt||-9)>RULES.chime.minGapSec){ const realN=ENG.real.notes&&ENG.real.notes['편종']; if(realN&&realN.length){ let m=60; while(((m-ENG.key)%12+12)%12) m++; playNote('편종', m, 0.8, now+0.1, N.gate.chime, RULES.chime.overBed-6); } else { const rl=(ENG.real.chime&&ENG.real.chime.length); const cl=rl?ENG.real.chime:ENG.bufs.chime; const cb=cl[Math.floor(Math.random()*cl.length)]; const sh=((ENG.key-2+6+120)%12)-6; oneShot(cb, N.gate.chime, now+0.1, RULES.chime.overBed-6, 0, rl?Math.pow(2,sh/12):0); } ENG.chimeAt=now; ENG.counts.chime=(ENG.counts.chime||0)+1; ENG.log.push([Date.now(), '편종', '정시']); }
  if(S.hourKey) ENG.hourKey=S.hourKey;
  /* 신호음 */
  if(!off && S.sigOn && S.pal && S.pal.length){ let nEv=0, pEv=S.density/60*dt; while(pEv>0){ if(Math.random()<Math.min(1,pEv)) nEv++; pEv-=1; } for(let ev=0;ev<nEv;ev++){
      let tot=0; S.pal.forEach(function(p){ tot+=p[1]; }); let r=Math.random()*tot, cat=S.pal[0][0]; for(let i=0;i<S.pal.length;i++){ r-=S.pal[i][1]; if(r<=0){ cat=S.pal[i][0]; break; } }
      const real=ENG.real.sig&&ENG.real.sig[cat]&&ENG.real.sig[cat].length, matOn=Object.keys(ENG.files.nat||{}).length>0; if(!real && matOn){ const B=RULES.sigSub[cat]; if(B && realNotes(B.inst)){ const r=noteRange(B.inst), c=[]; for(let m=r.lo;m<=r.hi;m++) if(ENG.frame.indexOf(((m-ENG.key)%12+12)%12)>=0) c.push(m); if(c.length){ playNote(B.inst, c[Math.floor(Math.random()*c.length)], 0.45, now+Math.random()*0.8, N.gate.signal, B.db); ENG.counts.sig++; ENG.log.push([Date.now(), '신호음', B.inst]); } } continue; }
      const L=pick('sig', cat); if(L.length){ const b=L[Math.floor(Math.random()*L.length)]; oneShot(b, N.gate.signal, now+Math.random()*0.8, RULES.level.sigOverBed-6+(Math.random()*4-2), Math.random()*1.6-0.8, 0.97+Math.random()*0.06); ENG.counts.sig++; ENG.log.push([Date.now(), '신호음', RULES.cats[cat]]); } } }
  gatesApply(S, off, now); try{ marksTick(S, now, off); }catch(err){} revApply(S, now, off);
  /* 숨웨이브 */
  const swOn=S.swOn&&!off; const bus=swOn?Math.pow(10,((S.swBus||-8)+tr.sumwave)/20)*(S.ambMul==null?1:S.ambMul):0; N.sw.gain.setTargetAtTime(bus, now, (S.place==='room')?0.4:tau);
  const R=RULES.sumwave.rel; ['swell','pad','drone'].forEach(function(k){ const L=ENG.sw[k]; const rec=swRec(k)||bedHas(k); const b=pick('sw', k)[0]; if(b) L.set(b); L.to((swOn&&!rec)?Math.pow(10,R[k]/20)*((b&&b._norm)||1):0, 1.5); L.tick(now); swStream(k, (swOn&&swRec(k)&&!bedHas(k))?Math.pow(10,R[k]/20):0, now); });
  try{ bedApply(S, now, swOn); }catch(err){ ENG.errs=(ENG.errs||[]).concat([String(err)]).slice(-10); }
  motionApply(S, off, now); try{ resoApply(S, now, off); }catch(err){ ENG.errs=(ENG.errs||[]).concat([String(err)]).slice(-10); }
  breathTick(S, now, off);
  /* 국악기 구절 */
  if(!off && S.gk){ try{ if(!S.bgm) duskTick(S, now); }catch(err){ ENG.dusk=null; ENG.errs=(ENG.errs||[]).concat(['해질녘 '+err]).slice(-10); } const list=gkList(S); const seg=(ENG.segAt && ENG.segAt>now-0.2 && ENG.songRun===ENG.gkRun)?ENG.segAt:0; if(list.length && now>=ENG.gkBusyUntil && (seg || !flowHold(S))){ const GP=flowOn(S)?flowGap(S):S.gk; if(seg) ENG.gkNext=seg; if(!ENG.gkNext) ENG.gkNext=ENG.gkSoon?now+1.5:now+(GP[0]+Math.random()*(GP[1]-GP[0]))/((S.place==='room')?1:ENG.speed); ENG.gkSoon=false;
      if(now>=ENG.gkNext-0.6){ let when=Math.max(now+0.1, ENG.gkNext); if(!seg && RULES.sumwave.phrase.startOnInhale && S.swOn){ const br=ENG.breathLog.filter(function(x){ return x.t>=when-0.02; })[0]; when=br?br.t:ENG.breathNext; }
        const inst=ENG.gkInst, gdb=(S.gkDb==null?-9:S.gkDb)-6; let dur, label;
        const VG=vGroup(N.gate.gugak);
        if(useNotes(inst) && (ENG.gkModeRun!==ENG.gkRun || ENG.gkModeInst!==inst)){ ENG.gkModeRun=ENG.gkRun; ENG.gkModeInst=inst; ENG.gkMode=S.bgm?idChoose(inst, S):S.mel?(pickMode(inst, S)||idChoose(inst, S)):(inst==='피아노' && RULES.melody.pianoPiece.places.indexOf(S.place)>=0 && Math.random()<(flowOn(S)?RULES.flow.piece[0]+(RULES.flow.piece[1]-RULES.flow.piece[0])*flowE(S):RULES.melody.pianoPiece.p))?{mode:'piece'}:idChoose(inst, S); ENG.gkStInst=inst; ENG.gkSt={ph:0, mot:null}; }
        const GM=ENG.gkMode||{mode:'breath'};
        const FR=(!seg && !ENG.dusk && !S.mel && !S.prog && !S.bgm && Math.random()<RULES.frag.p)?fragPick():null; if(FR){ dur=oneShot(FR.f.buf, VG.g, when, gdb+RULES.frag.db, 0, FR.rate); label=FR.f.inst+' 연주 조각 '+FR.f.e.name; (ENG.noteLog=ENG.noteLog||[]).push({inst:FR.f.inst, m:ENG.key+60, src:0, t:when}); }
        else if(inst==='피아노' && GM.mode==='piece' && useNotes(inst)){ dur=pianoPiece(when, VG.g, gdb+RULES.melody.pianoPiece.db); ENG.gkLeft=1; label='피아노 곡'; }
        else if(useNotes(inst) && GM.mode==='idiom'){ dur=playIdiom(inst, GM, when, VG.g, gdb, S); const LP=ENG.lastPhrase; label=(ENG.dusk?'해 질 녘 곡, ':'')+inst+' '+LP.ko+' ('+LP.form+', '+LP.bpm+' BPM'+(LP.open?', '+LP.open+', '+LP.end+', '+LP.link:'')+')'; if(ENG.dusk) ENG.tonicUntil=when+dur+2; }
        else if(useNotes(inst) && RULES.breathMel.insts.indexOf(inst)>=0){ if(ENG.gkStInst!==inst){ ENG.gkStInst=inst; ENG.gkSt={ph:0, mot:null}; } dur=(RULES.melody.note[inst].leg?playLegato:playBreathPhrase)(inst, ENG.gkSt, when, VG.g, gdb); label=inst+' 숨 멜로디 ('+({A:'제시',A2:'대답',B:'조임',R:'풂'})[ENG.lastPhrase.form]+')'; }
        else if(useNotes(inst)){ if(ENG.gkStInst!==inst){ ENG.gkStInst=inst; ENG.gkSt={ph:0, mot:null}; } dur=playPhrase(inst, ENG.gkSt, when, VG.g, gdb); label=inst+' 지은 멜로디 ('+['물음','되풀이','높게','닫음'][(ENG.gkSt.ph+3)%4]+')'; }
        else { const avoid=ENG.gkHist.slice(-Math.min(RULES.sumwave.phrase.noRepeat, list.length-1)); let cand=list.filter(function(b){ return avoid.indexOf(b)<0; }); const roleC=cand.filter(function(b){ return (b._name||'').indexOf(ENG.gkRole)>=0; }); if(roleC.length) cand=roleC; if(!cand.length) cand=list;
          const b=cand[Math.floor(Math.random()*cand.length)]; dur=oneShot(b, VG.g, when, gdb, 0, 0); ENG.gkHist.push(b); if(ENG.gkHist.length>12) ENG.gkHist.shift(); ENG.gkRole=(ENG.gkRole==='여는')?'닫는':'여는'; label=b._name||'구절'; }
        VG.until=when+dur+10; ENG.gkBusyUntil=when+dur; ENG.gkNext=0; ENG.counts.gk++; ENG.gkLeft--; ENG.gkWhen=(ENG.gkWhen||[]).concat([when]).slice(-8); ENG.log.push([Date.now(), '멜로디', label]); } } }
  else { ENG.gkNext=0; }
  try{ spaceApply(S, now, off, tau, dt); }catch(err){ ENG.errs=(ENG.errs||[]).concat([String(err)]).slice(-10); }
  if(ENG.log.length>60){ ENG.log.splice(0, ENG.log.length-60); } logKeep(); }
function meterDb(){ if(!ENG.ctx) return -120; const a=new Float32Array(ENG.N.an.fftSize); let s=0; [ENG.N.an, ENG.N.an2].forEach(function(A){ A.getFloatTimeDomainData(a); for(let i=0;i<a.length;i++) s+=a[i]*a[i]; }); return 10*Math.log10(s/(2*a.length)+1e-12); }
/* 재료 폴더 읽기: 폴더 이름으로 갈래를 가림(맥 파일 이름은 풀어쓴 한글이라 NFC 로 모음). 긴 자연음과 로비 곡은 파일만 쥠, 멜로디는 필요할 때 풂 */
const FOLDER={ '숨웨이브':{ '드론':['sw','drone'], '스웰':['sw','swell'], '패드':['sw','pad'] } };
/* 인터넷 재료: 사이트의 재료/manifest.json 목록을 File 꼴로 (받는 것은 쓸 때) */
function webFile(url, name, size){ return {name:name, size:size||0, web:url, url:url, local:null, lock:LOCK.on, arrayBuffer:function(){ const me=this, L=this.lock, net=function(){ return fetch(url).then(function(r){ if(!r.ok) throw new Error('받기 실패 '+r.status); return r.arrayBuffer(); }); }; const op=function(p){ return L?p.then(lkOpen):p; }; /* 기기에 둔 것이 안 읽히거나 안 풀리면 인터넷 것으로 */ return this.local?op(this.local.arrayBuffer()).catch(function(err){ MAT.badLocal=(MAT.badLocal||0)+1; MAT.lastErr=name+': '+(err&&err.message||err); me.local=null; return op(net()); }):op(net()); }, text:function(){ return this.arrayBuffer().then(function(ab){ return new TextDecoder().decode(ab); }); }}; }
async function webList(base){ base=base||'재료/'; try{ const m=await matManifest(base); if(!m) return []; if(!await lkStart(m)) return null; return m.files.map(function(f){ const nm=f.p.split('/').pop(); return {file:webFile(base+f.p.split('/').map(encodeURIComponent).join('/'), nm, f.s), path:'재료/'+f.p}; }); }catch(err){ return []; } }
function entriesOf(files){ return Array.from(files).map(function(x){ if(x && x.file) return x; return {file:x, path:(x.webkitRelativePath||x.name)}; }); }
function shotOne(ctx, R, x){ return Promise.race([x.f.arrayBuffer().then(function(ab){ return ctx.decodeAudioData(ab); }), new Promise(function(ok, no){ setTimeout(function(){ no(new Error('늦음')); }, 20000); })]).then(function(buf){ normalize(buf, x.kd); buf._name=x.nm.replace(/\.[^.]+$/,''); if(x.dst[0]==='chime') R.chime.push(buf); else (R[x.dst[0]][x.dst[1]]=R[x.dst[0]][x.dst[1]]||[]).push(buf); }); }
function shotsLoad(ctx, R, L){ let i=0, live=0, bad=0; ENG.shots={all:L.length, done:0, bad:0}; const next=function(){ while(live<4 && i<L.length && bad<8){ const x=L[i++]; live++; shotOne(ctx, R, x).then(function(){ ENG.shots.done++; }, function(){ ENG.shots.bad++; bad++; if(x.f.web) MAT.shots.push(function(){ return shotOne(ctx, R, x); }); }).then(function(){ live--; if(ENG.real===R && ENG.onMel && !live && i>=L.length) ENG.onMel(); next(); }); } }; next(); }
async function loadFolder(files, prog){ const ctx=engineStart(); const out={mask:{}, sig:{}, sw:{}, mel:{}, notes:{}, chime:[]}; const notes=[]; const skipped=[], later=[]; let n=0; const sigKey={}; Object.keys(RULES.cats).forEach(function(k){ sigKey[RULES.cats[k]]=k; });
  const all=entriesOf(files).map(function(x){ const parts=x.path.normalize('NFC').split('/'); const i=parts.indexOf('재료'); return {file:x.file, parts:(i>=0?parts.slice(i+1):parts.slice(1)), name:x.file.name.normalize('NFC')}; });
  const sz=all.filter(function(x){ return x.name==='크기.json'; })[0]; ENG.sizeTab={}; if(sz){ try{ const t=JSON.parse(await sz.file.text()); Object.keys(t).forEach(function(k){ ENG.sizeTab[k.normalize('NFC')]=t[k]; }); notes.push('크기 표 '+Object.keys(t).length+'줄'); }catch(err){ skipped.push('크기.json (못 읽음)'); } }
  const F={nat:{}, lobby:{}, mel:{}, sw:{}, swn:{}, swb:{}, frag:[], wave:{}}; const list=all.filter(function(x){ return /\.(wav|m4a|mp3|aif|aiff|flac|ogg|aac)$/i.test(x.name); });
  for(const x of list){ const p=x.parts, nm=x.name, rel=p.join('/'); let dest=null, kind='shot';
    if(p[0]==='자연' && p.length>=3 && NATKEY[p[1]]){ const e=entryNorm({file:x.file, name:nm.replace(/\.[^.]+$/,''), path:rel}); (F.nat[NATKEY[p[1]]]=F.nat[NATKEY[p[1]]]||[]).push(e); n++; if(prog) prog(n, list.length); continue; }
    if(p[0]==='파도숨'){ F.wave[nm.replace(/\.[^.]+$/,'')]=x.file; n++; if(prog) prog(n, list.length); continue; }
    if(p[0]==='조각'){ const fr=fragOf(entryNorm({file:x.file, name:nm.replace(/\.[^.]+$/,''), path:rel})); if(fr){ F.frag.push(fr); n++; } else skipped.push(nm); if(prog) prog(n, list.length); continue; }
    if(p[0]==='로비'){ const slot=(p.length>=3)?p[1]:'전체'; const e=entryNorm({file:x.file, name:nm.replace(/\.[^.]+$/,''), path:rel}); (F.lobby[slot]=F.lobby[slot]||[]).push(e); n++; if(prog) prog(n, list.length); continue; }
    if(p[0]==='숨웨이브' && p[1]==='스웰숨' && p.length>=3){ const e=entryNorm({file:x.file, name:nm.replace(/\.[^.]+$/,''), path:rel}); const mm=/^(.+)_([a-z0-9]+)_(\d+)$/.exec(e.name); if(mm){ F.swb=F.swb||{}; const a=F.swb[mm[1]]=F.swb[mm[1]]||{}; const b=a[mm[2]]=a[mm[2]]||{}; b[+mm[3]]=e; n++; if(prog) prog(n, list.length); continue; } }
    if(p[0]==='숨웨이브' && p.length>=3 && SWKEY[p[1]]){ const e=entryNorm({file:x.file, name:nm.replace(/\.[^.]+$/,''), path:rel}); const bn=bedNoteOf(e.name); if(bn!=null){ const c=SWKEY[p[1]], pt=bedPatchOf(e.name); F.swn[c]=F.swn[c]||{}; (F.swn[c][pt]=F.swn[c][pt]||[]).push({m:bn, e:e}); } else (F.sw[SWKEY[p[1]]]=F.sw[SWKEY[p[1]]]||[]).push(e); n++; if(prog) prog(n, list.length); continue; }
    if(p[0]==='멜로디' || p[0]==='멜로디' || p[0]==='국악'){ const inst=(p.length>=3)?p[1]:nm.split(/[_ .]/)[0]; (F.mel[inst]=F.mel[inst]||[]).push({file:x.file, name:nm.replace(/\.[^.]+$/,'')}); n++; if(prog) prog(n, list.length); continue; }
    for(let i=0;i<p.length-1;i++){ const a=p[i], b=p[i+1]; if(FOLDER[a] && FOLDER[a][b]){ dest=FOLDER[a][b]; kind='bed'; } if(a==='신호' && sigKey[b]) dest=['sig', sigKey[b]]; if(a==='편종'){ dest=['chime']; kind='shot'; } }
    if(!dest){ skipped.push(nm); continue; }
later.push({f:x.file, dst:dest, kd:kind, nm:nm}); n++;
    if(prog) prog(n, list.length); }
  shotsLoad(ctx, out, later);   /* 짧은 신호음과 편종은 뒤에서 넷씩. 하나가 안 풀려도 자연음과 바닥은 바로 */
  ENG.real=out; ENG.files=F; ENG.bedP={}; ENG.wrapC={}; ENG.melState={}; ENG.melErr=[]; ENG.gkHist=[]; ENG.gkLeft=0; ENG.rbedKey=null; ENG.lobbyI=null;
  const nSwn=Object.keys(F.swn).reduce(function(a,k){ return a+Object.keys(F.swn[k]).length; },0); if(nSwn) notes.push('바닥 음 하나씩 패치 '+nSwn+'개'); const nSw=Object.keys(F.sw).reduce(function(a,k){ return a+F.sw[k].length; },0); if(nSw) notes.push('숨웨이브 '+nSw+'개 (흘려 틂, 돌아가며 바뀜)');
  const nNat=Object.keys(F.nat).reduce(function(a,k){ return a+F.nat[k].length; },0), nLob=Object.keys(F.lobby).reduce(function(a,k){ return a+F.lobby[k].length; },0), nUn=Object.keys(F.nat).reduce(function(a,k){ return a+F.nat[k].filter(function(e){ return e.rms==null; }).length; },0);
  if(nNat) notes.push('자연음 '+nNat+'개'+(nUn?' (크기 잴 것 '+nUn+'개)':'')); if(nLob) notes.push('로비 곡 '+nLob+'개'); const mk=Object.keys(F.mel); if(mk.length) notes.push('멜로디 '+mk.join(', ')+' (필요할 때 풂)');
  return {n:n, skipped:skipped, out:out, notes:notes, unmeasured:nUn}; }
