/* 멜로디 짓기: 치고 뜯는 악기(피아노, 하프, 가야금, 거문고, 양금)는 음판의 음을 골라 그 자리에서 멜로디를 지어 연주. 생황과 녹음 악기는 구절 고르기. */
function sheetLayout(inst){ const C=RULES.melody.note[inst]; const ks=C.keys||(function(){ const a=[]; for(let m=C.lo;m<=C.hi;m+=(C.step||RULES.melody.step)) a.push(m); return a; })(); const L=[]; ks.forEach(function(k, j){ C.vel.forEach(function(v, li){ const m=C.at?C.at[j]:k+(C.snd||0); L.push({k:k, m:m, layer:li, vel:v}); }); }); return L; }
/* 음판이 실제로 내는 높이 범위 */
function noteRange(inst){ const L=sheetLayout(inst), SK=RULES.melody.note[inst].skip||[]; let lo=999, hi=-999; L.forEach(function(n){ if(SK.indexOf(n.m)>=0) return; if(n.m<lo) lo=n.m; if(n.m>hi) hi=n.m; }); return {lo:Math.ceil(lo), hi:Math.floor(hi)}; }
/* 임시 음판: 악기마다 음 하나씩 만든 소리 */
function placeholderNotes(ctx, inst){ const C=RULES.melody.note[inst]; const P={ '피아노':{parts:[1,0.5,0.28,0.16,0.09,0.05], dec:1.4}, '하프':{parts:[1,0.35,0.12,0.05], dec:1.0}, '가야금':{parts:[1,0.45,0.2,0.1], dec:1.1, vib:0.012}, '거문고':{parts:[1,0.6,0.4,0.2,0.1], dec:0.9, bend:-0.03}, '양금':{parts:[1,0.5,0.35,0.25,0.12], inh:[1,2.01,3.03,4.2,5.4], dec:0.7}, '핸드팬':{parts:[1,0.55,0.3], inh:[1,2,2.99], dec:1.6}, '싱잉볼':{parts:[1,0.5,0.3], inh:[1,2.71,5.15], dec:1.8}, '풍경':{parts:[1,0.4,0.2], inh:[1,2.76,5.4], dec:0.9}, '팀파니':{parts:[1,0.5,0.3], inh:[1,1.5,1.98], dec:1.0, bend:-0.02}, '별빛종':{parts:[1,0.2], inh:[1,3], dec:0.9}, '방향':{parts:[1,0.4,0.25], inh:[1,2.9,5.2], dec:0.8}, '편종':{parts:[1,0.5,0.35,0.18], inh:[1,2,2.76,5.4], dec:1.1}, '패드':{parts:[1,0.45,0.28,0.15,0.08], sus:true, att:1.4, det:[-0.004,0,0.005]}, '현':{parts:[1,0.7,0.5,0.35,0.22,0.14,0.08], sus:true, att:0.7, vib:0.005, det:[-0.003,0.003]}, '베이스':{parts:[1,0.6,0.3,0.12], sus:true, att:0.12, det:[0]}, '첼로':{parts:[1,0.75,0.5,0.32,0.2,0.12], sus:true, att:0.15, vib:0.004, det:[0]}, '아쟁':{parts:[1,0.8,0.55,0.35,0.22,0.15], sus:true, att:0.18, det:[0]}, '향피리':{parts:[1,0.9,0.7,0.5,0.3,0.2], sus:true, att:0.08, det:[0]}, '샤쿠하치':{parts:[1,0.3,0.12,0.05], sus:true, att:0.1, det:[0]}, '마림바':{parts:[1,0.15,0.4], inh:[1,3.9,10], dec:0.6}, '일렉기타':{parts:[1,0.5,0.3,0.15], dec:0.9}, '신스플럭':{parts:[1,0.2], dec:0.4}, '비브라폰':{parts:[1,0.2,0.1], inh:[1,4,10], dec:2.2}, '고토':{parts:[1,0.5,0.3,0.15], dec:1.0, bend:0.02}, '나일론기타':{parts:[1,0.5,0.25,0.12,0.06], dec:1.2}, '통기타':{parts:[1,0.6,0.35,0.2,0.1], dec:1.2}, '오르간':{parts:[1,0.3,0.2], dec:3}, '아코디언':{parts:[1,0.5,0.5,0.2], dec:3}, '첼레스타':{parts:[1,0.15], dec:1}, '칼림바':{parts:[1,0.05], dec:0.5}, '피치카토':{parts:[1,0.3,0.1], dec:0.3}, '일렉피아노':{parts:[1,0.3,0.1,0.05], dec:1.6} }[inst]||{parts:[1,0.4,0.2], dec:1.0};
  if(P.sus) return sheetLayout(inst).map(function(n){ const f=m2f(n.m); const b=mkBuf(ctx, C.slot-0.5, 1, function(d, sr){ const ph=P.det.map(function(){ return 0; }); for(let i=0;i<d.length;i++){ const tt=i/sr; let x=0; P.det.forEach(function(dt, j){ const ff=f*(1+dt)*(1+(P.vib||0)*Math.sin(2*Math.PI*5*tt)); ph[j]+=2*Math.PI*ff/sr; for(let h=0;h<P.parts.length;h++) x+=P.parts[h]*Math.sin(ph[j]*(h+1)); }); d[i]=x/P.det.length*0.25*Math.min(1,tt/P.att); } fadeEnds(d, sr, 0, 1.2); }); return {m:n.m, layer:0, buf:b}; });
  return sheetLayout(inst).map(function(n){ const f=m2f(n.m), amp=(n.layer?0.5:0.25); const b=mkBuf(ctx, Math.min(C.slot-0.5, P.dec*6), 1, function(d, sr){ let ph=0; for(let i=0;i<d.length;i++){ const tt=i/sr; let ff=f; if(P.bend) ff*=1+P.bend*Math.exp(-tt*6); if(P.vib) ff*=1+P.vib*Math.sin(2*Math.PI*5.5*tt)*Math.exp(-tt*1.6); ph+=2*Math.PI*ff/sr; let x=0; for(let h=0;h<P.parts.length;h++){ const mul=P.inh?P.inh[h]:(h+1); x+=P.parts[h]*Math.sin(ph*mul)*Math.exp(-tt*h*(n.layer?0.7:1.3)); } d[i]=x*amp*Math.min(1,tt/0.003)*Math.exp(-tt/P.dec); } fadeEnds(d, sr, 0, 0.05); }); return {m:n.m, layer:n.layer, buf:b}; }); }
function normNotes(list){ if(!list.some(function(n){ return n.layer===1; })){ list.forEach(function(n){ const r=rmsOf(n.buf, 0.4).peakWin; n.g=r>1e-7?Math.pow(10,-24/20)/r:1; }); return list; } const v=list.filter(function(n){ return n.layer===1; }).map(function(n){ return rmsOf(n.buf, 0.4).peakWin; }).sort(function(a,b){ return a-b; }); const med=v.length?v[Math.floor(v.length/2)]:0; const g=med>1e-7?Math.pow(10,-24/20)/med:1; list.forEach(function(n){ n.g=g; }); return list; }
/* 형이 뽑은 음판 파일을 칸마다 자름. 첫 소리가 난 자리부터 칸 길이대로 */
function sliceSheet(ctx, buf, inst){ const C=RULES.melody.note[inst]; const L=sheetLayout(inst); const sr=buf.sampleRate, n=buf.length, ch=buf.numberOfChannels; let pk=0; const d0=buf.getChannelData(0); for(let i=0;i<n;i++){ const a=Math.abs(d0[i]); if(a>pk) pk=a; }
  const thr=pk*Math.pow(10,-46/20); let i0=0; while(i0<n && Math.abs(d0[i0])<thr) i0++; const t0=Math.max(0, i0/sr-0.01); const need=t0+L.length*C.slot-1.5; if(buf.duration<need) return {err:'음판 길이가 모자람 (칸 '+L.length+'개 x '+C.slot+'초, 필요 '+Math.ceil(need)+'초, 파일 '+Math.floor(buf.duration)+'초)'};
  const out=L.map(function(x, k){ const a=Math.floor((t0+k*C.slot)*sr), len=Math.min(n-a, Math.floor((C.slot-0.08)*sr)); const och=ENG.lite?1:Math.min(2,ch); let len2=len; { let lk=0; for(let c=0;c<och;c++){ const s=buf.getChannelData(c); let q=0; for(let i=a;i<a+len;i++){ const v=Math.abs(s[i]); if(v>q) q=v; } const th=q*Math.pow(10,RULES.melody.tailDb/20); for(let i=a+len-1;i>a;i--){ if(Math.abs(s[i])>th){ if(i-a>lk) lk=i-a; break; } } } len2=Math.min(len, lk+Math.floor(0.08*sr)); }   /* 조용한 꼬리는 버림(메모리) */
    const b=ctx.createBuffer(och, Math.max(1,len2), sr); if(och===1 && ch>1){ const t=b.getChannelData(0); for(let c=0;c<ch;c++){ const s=buf.getChannelData(c).subarray(a, a+len2); for(let i=0;i<s.length;i++) t[i]+=s[i]/ch; } fadeEnds(t, sr, 0.002, 0.06); } else for(let c=0;c<och;c++){ const t=b.getChannelData(c); t.set(buf.getChannelData(c).subarray(a, a+len2)); fadeEnds(t, sr, 0.002, 0.06); } return {m:x.m, layer:x.layer, buf:b}; });
  const NN=normNotes(out); if(C.leg) legLevel(NN, C); return {notes:NN, t0:t0, n:L.length}; }
/* 이어 부르는 악기는 음마다 녹음 크기가 7dB까지 달라 음이 바뀔 때 툭 튐. 몸통(att부터 1.5초) 크기를 음높이 따라 그은 곧은 선에 맞춤(음역 따라 크기가 변하는 자연스러운 흐름은 남김) */
function legLevel(list, C){ const a=C.att||0.1; const pts=list.map(function(n){ const sr=n.buf.sampleRate, d=n.buf.getChannelData(0); const A=Math.min(d.length-1, Math.floor(a*sr)), B=Math.min(d.length, A+Math.floor(1.5*sr)); let s=0; for(let c=0;c<n.buf.numberOfChannels;c++){ const x=n.buf.getChannelData(c); for(let i=A;i<B;i++) s+=x[i]*x[i]; } return 10*Math.log10(s/Math.max(1,(B-A)*n.buf.numberOfChannels)+1e-12); });
  const N=list.length, mx=list.reduce(function(t,n){ return t+n.m; },0)/N, my=pts.reduce(function(t,y){ return t+y; },0)/N; let sxy=0, sxx=0; list.forEach(function(n,i){ sxy+=(n.m-mx)*(pts[i]-my); sxx+=(n.m-mx)*(n.m-mx); }); const k=sxx>0?sxy/sxx:0;
  list.forEach(function(n,i){ const fit=my+k*(n.m-mx); const dd=Math.max(-8, Math.min(8, fit-pts[i])); n.lv=Math.pow(10, dd/20); }); }
/* 긴 구절판 파일을 조용한 틈에서 구절로 나눔 */
function splitPhrases(ctx, buf, name){ const sr=buf.sampleRate, n=buf.length, ch=buf.numberOfChannels, W=Math.floor(0.05*sr); const env=[]; let pk=0; for(let i=0;i<n;i+=W){ let s=0; for(let c=0;c<ch;c++){ const d=buf.getChannelData(c); for(let j=i;j<Math.min(n,i+W);j++) s+=d[j]*d[j]; } const r=Math.sqrt(s/(W*ch)); env.push(r); if(r>pk) pk=r; }
  const thr=pk*Math.pow(10,-50/20); const segs=[]; let a=-1, q=0; for(let k=0;k<=env.length;k++){ const on=(k<env.length)&&env[k]>=thr; if(on){ if(a<0) a=k; q=0; } else if(a>=0){ q++; if(q>=24 || k===env.length){ segs.push([a, k-q+1]); a=-1; q=0; } } }
  return segs.filter(function(s){ return (s[1]-s[0])*0.05>=2; }).map(function(s, i){ const A=Math.max(0, s[0]*W-Math.floor(0.03*sr)), B=Math.min(n, s[1]*W+Math.floor(0.4*sr)); const b=ctx.createBuffer(ch, B-A, sr); for(let c=0;c<ch;c++){ const t=b.getChannelData(c); t.set(buf.getChannelData(c).subarray(A,B)); fadeEnds(t, sr, 0.005, 0.2); } normalize(b, 'shot'); b._name=name+' '+(i+1); return b; }); }
function noteSet(inst){ if(!RULES.melody.note[inst]) return null; const r=ENG.real.notes&&ENG.real.notes[inst]; if(r&&r.length) return r; ENG.bufs.notes=ENG.bufs.notes||{}; if(!ENG.bufs.notes[inst]) ENG.bufs.notes[inst]=normNotes(placeholderNotes(ENG.ctx, inst)); return ENG.bufs.notes[inst]; }
/* 음 하나 치기: 가장 가까운 음판 음을 골라 높이를 옮김(반음 하나 안), 조율(센트)도 여기서 */
function playNote(inst, midi, vel, when, out, gainDb, dur, rel, opt){ if(ENG.trace){ ENG.trace.push({i:inst, m:midi, t:when, d:dur||0, v:vel, g:gainDb}); return 1; } const set=noteSet(inst); if(!set) return 0; const layer=(vel>=0.55)?1:0, SK=RULES.melody.note[inst].skip||[]; let best=null, bd=99; set.forEach(function(n){ if(n.layer!==layer || SK.indexOf(n.m)>=0) return; const d=Math.abs(n.m-midi); if(d<bd){ bd=d; best=n; } }); if(!best) set.forEach(function(n){ if(SK.indexOf(n.m)>=0) return; const d=Math.abs(n.m-midi); if(d<bd){ bd=d; best=n; } }); if(!best) return 0;
  /* 같은 음이 늘 똑같이 들리지 않게: 여러 벌 뽑은 음판이 있으면 번갈아, 없으면 반음 둘 안의 이웃 음판과 번갈아. 높이도 2센트 안에서 다르게 */
  let hum=0; const CN=RULES.melody.note[inst]; if(!CN.leg && !CN.unp && !(opt&&opt.bend)){ const lim=best.take?Math.max(bd, set.some(function(n){ return n.take>1; })?bd:2):bd; const L=set.filter(function(n){ return n.layer===best.layer && SK.indexOf(n.m)<0 && Math.abs(n.m-midi)<=lim; }); ENG.nv=ENG.nv||{}; const nk=inst+midi, W=L.map(function(n){ const d=Math.abs(n.m-midi); return (n===ENG.nv[nk]&&L.length>1)?0:(d===bd?1:0.55); }); let t=W.reduce(function(a,b){ return a+b; },0)*Math.random(); for(let i=0;i<L.length;i++){ t-=W[i]; if(t<=0 && W[i]>0){ best=L[i]; break; } } ENG.nv[nk]=best; hum=(Math.random()-0.5)*4; }
  const C=ENG.ctx, s=C.createBufferSource(); s.buffer=best.buf; const r0=Math.pow(2, (midi-best.m)/12+((ENG.cents||0)+hum)/1200); s.playbackRate.value=r0; if(opt && opt.bend){ opt.bend.forEach(function(p, k){ const v=r0*Math.pow(2, p[1]/12); if(k===0) s.playbackRate.setValueAtTime(v, when+p[0]); else s.playbackRate.linearRampToValueAtTime(v, when+p[0]); }); } const g=C.createGain(); const lv=layer?(0.6+0.4*(vel-0.55)/0.45):(0.55+0.45*vel/0.55); g.gain.value=Math.pow(10,(gainDb+(CN.db||0))/20)*best.g*lv; s.connect(g); g.connect(out); s.start(when); if(dur){ const r=rel||1.5, lvl=g.gain.value; g.gain.setValueAtTime(lvl, when+dur); g.gain.linearRampToValueAtTime(0.0001, when+dur+r); s.stop(when+dur+r+0.05); } ENG.noteLog=(ENG.noteLog||[]); ENG.noteLog.push({inst:inst, m:midi, src:best.m, t:when}); if(ENG.noteLog.length>400) ENG.noteLog.splice(0,200); return best.buf.duration; }
/* 구절 하나 짓기. 돌려주는 것: 음 목록 {t, m, v} 와 길이(초) */
function genPhrase(inst, st){ const C=RULES.melody.note[inst]; const K=ENG.key, F=ENG.frame; const R=Math.random; const pcOf=function(m){ return ((m-K)%12+12)%12; };
  const sc=[]; for(let m=Math.max(C.lo, C.mlo-2);m<=Math.min(C.hi, C.mhi+2);m++) if(F.indexOf(pcOf(m))>=0) sc.push(m); const idxNear=function(m){ let b=0; for(let i=0;i<sc.length;i++) if(Math.abs(sc[i]-m)<Math.abs(sc[b]-m)) b=i; return b; };
  const has5=F.indexOf(7)>=0; const stable=function(m){ const p=pcOf(m); return p===0 || (has5&&p===7); }; const toStable=function(i, onlyK){ let b=i, bd=99; sc.forEach(function(m, j){ const p=pcOf(m); if(p===0 || (!onlyK&&has5&&p===7)){ const d=Math.abs(j-i); if(d<bd){ bd=d; b=j; } } }); return b; };
  const form=['A','A2','B','A3'][st.ph%4]; const PROG=RULES.melody.piano.prog[form]; const chRoot=function(deg){ let best=0, bd=99; F.forEach(function(p){ const d=Math.min((p-deg+12)%12, (deg-p+12)%12)+((p>deg)?0.1:0); if(d<bd){ bd=d; best=p; } }); return best; }; const isPiano=(inst==='피아노'); const RH=[[2,2],[1.5,0.5,2],[3,1],[1,1,2],[2,1,1],[4],[2,2],[4]]; const slow=(inst==='거문고')?1.5:1; const lift=(inst==='양금')?0:0;
  let cur=idxNear((C.mlo+C.mhi)/2+(form==='B'?3:0))+Math.floor(R()*3)-1; const notes=[]; let bt=0; const bars=(inst==='거문고')?3:4;
  for(let bar=0;bar<bars;bar++){ let cell=RH[Math.floor(R()*RH.length)]; if(bar===bars-1) cell=[1,3];
    cell.forEach(function(d, k){ const reuse=st.mot && (form==='A2'||form==='A3') && bar<2 && st.mot[notes.length]; if(reuse){ const mm=st.mot[notes.length]; notes.push({b:bt, d:d, m:mm.m}); cur=idxNear(mm.m); bt+=d; return; }
      let step=[-1,1,-1,1,0,-2,2][Math.floor(R()*7)]; if(bar===2 && k===0) step=(Math.abs(step)||1)+((!isPiano && !st.leap && R()<0.3)?2:0); if(Math.abs(step)>=3) st.leap=1; cur=Math.max(0, Math.min(sc.length-1, cur+step));
      if(isPiano && d>=2 && !(bar===bars-1 && k===cell.length-1)){ const r=chRoot(PROG[bar]); const ok=[r, (r+7)%12, (r+2)%12, (r+3)%12, (r+4)%12].filter(function(p){ return F.indexOf(p)>=0; }); let b=cur, bd=99; sc.forEach(function(m, j){ if(ok.indexOf(pcOf(m))>=0 && Math.abs(j-cur)<bd){ bd=Math.abs(j-cur); b=j; } }); cur=b; }
      else if((bar===0&&k===0) || d>=2){ if(!stable(sc[cur])) cur=toStable(cur, false); }
      if(bar===bars-1 && k===cell.length-1){ if(isPiano && form!=='A3'){ const want=RULES.melody.piano.endOn[form].filter(function(p){ return F.indexOf(p)>=0; }); let b=-1, bd=99; sc.forEach(function(m, j){ if(want.indexOf(pcOf(m))>=0 && Math.abs(j-cur)<bd){ bd=Math.abs(j-cur); b=j; } }); cur=(b>=0)?b:toStable(cur, false); } else cur=toStable(cur, form==='A3'); }
      notes.push({b:bt, d:d, m:sc[cur]}); bt+=d; }); }
  st.leap=0; if(form==='A') st.mot=notes.slice(0,4).map(function(n){ return {m:n.m}; });
  const ev=[]; const base=0.34+R()*0.1; notes.forEach(function(n){ const t=n.b*slow, v=base+(n.d>=2?0.06:0)+R()*0.06; ev.push({t:t, m:n.m, v:v, d:n.d*slow, main:true});
    if(inst==='양금' && n.d>=1.5){ for(let q=1;q<=4;q++) ev.push({t:t+q*0.12, m:n.m, v:v*(1-q*0.13), rep:true}); } });
  /* 악기마다 받치는 몸짓 */
  let kb=K+36; while(kb>C.lo+7) kb-=12; while(kb<C.lo) kb+=12;
  if(inst==='피아노'){ const PI=RULES.melody.piano; for(let bar=0;bar<bars;bar++){ const r=chRoot(PROG[bar]); let lr=K+r; while(lr>PI.lhHi) lr-=12; while(lr<PI.lhLo) lr+=12;
      PI.arp.forEach(function(iv, q){ const m=lr+iv; if(F.indexOf(((m-K)%12+12)%12)<0) return; ev.push({t:bar*4+q*PI.eighth, m:m, v:PI.lhVel[0]+(q===0?PI.lhVel[1]:0)+R()*0.03, lh:true}); }); } }
  else if(inst==='가야금'){ [0,0.35,0.7].forEach(function(o, j){ const m=[kb+12, kb+12+(has5?7:12), kb+24][j]; if(m<=C.hi) ev.push({t:Math.max(0,o-0.9)+0, m:m, v:0.28-j*0.03, pre:true}); }); }
  else if(inst==='하프'){ for(let bar=0;bar<bars;bar+=2){ const up=[]; let i=idxNear(kb+12); for(let q=0;q<5 && i<sc.length;q++){ up.push(sc[i]); i+=1+Math.floor(R()*2); } up.forEach(function(m, q){ ev.push({t:bar*4+q*0.16, m:m, v:0.24+q*0.015}); }); } }
  else if(inst==='거문고'){ ev.push({t:0, m:kb, v:0.3}); }
  ev.forEach(function(e){ if(e.lh) return; while(e.m>C.hi) e.m-=12; while(e.m<C.lo) e.m+=12; });
  ev.sort(function(a,b){ return a.t-b.t; }); return {ev:ev, dur:bt*slow+2.5, form:form}; }
function playPhrase(inst, st, when, out, gainDb){ const P=genPhrase(inst, st); let tail=0; const orn=RULES.melody.orn[inst]; const oOn=!!(orn && ENG.real.notes && ENG.real.notes[orn] && ENG.real.notes[orn].length);
  P.ev.forEach(function(e){ if(e.rep && oOn) return; const useO=oOn && e.main && e.d>=RULES.melody.ornMin; const d=playNote(useO?orn:inst, e.m, e.v, when+e.t, out, gainDb); if(e.t+d>tail) tail=e.t+d; }); st.ph++; ENG.lastPhrase={inst:inst, ev:P.ev, form:P.form, when:when}; return Math.max(P.dur, Math.min(tail, P.dur+4)); }

/* 숨 멜로디: 명상 앱 호흡 앰비언트와 사운드 명상의 양금 주제 뼈대를 옮김. 숨 하나에 들숨 음(오름), 들숨 끝 꼭대기, 날숨 음(내림). 숨 두세 개가 한 묶음,
   묶음 차례는 제시 대답(한 칸 올림) 조임(음 하나 더, 높게) 풂(낮고 여리게, 끝은 바탕음 아래). 가야금 거문고 생황 하프는 그 뼈대를 제 음역으로 옮겨 저마다의 주법으로 */
RULES.breathMel={ insts:['양금','가야금','거문고','생황','하프','일렉피아노','나일론기타','비브라폰','마림바','고토','편경','첼로'],
  themes:[{i:[0,1],pk:3,o:[2,0]},{i:[0,2],pk:3,o:[1,0]},{i:[-1,1],pk:3,o:[2,1,0]},{i:[0],pk:2,o:[1,0]},{i:[0,1,2],pk:4,o:[2,0]},{i:[1,0],pk:3,o:[2,0]},{i:[0,1],pk:4,o:[3,1,0]},
    {i:[2,1],pk:3,o:[1,-1,0]},{i:[0,2,1],pk:4,o:[2,1,0]},{i:[0],pk:4,o:[3,2,0]},{i:[1,2],pk:3,o:[0,1,0]},{i:[0,-1],pk:2,o:[3,1,0]}],
  ri:{1:[[0],[0.2]], 2:[[0,0.5],[0,0.6],[0.2,0.6]], 3:[[0,0.34,0.67],[0,0.3,0.6]]}, ro:{2:[[0.3,0.65],[0.4,0.75],[0.25,0.6]], 3:[[0.2,0.45,0.7],[0.3,0.55,0.8]]},
  form:['A','A2','B','R'], rv:{A:0, A2:2, B:6, R:-5},
  range:{'양금':[55,81], '가야금':[57,79], '거문고':[47,64], '생황':[69,86], '하프':[60,84], '일렉피아노':[57,81], '나일론기타':[52,79], '통기타':[52,79], '오르간':[55,81], '아코디언':[55,84], '첼레스타':[72,98], '칼림바':[53,82], '피치카토':[52,82], '비브라폰':[60,84], '마림바':[57,84], '고토':[57,79], '편경':[72,84], '첼로':[48,69], '샤쿠하치':[62,79], '향피리':[62,76], '아쟁':[46,67]}, center:{'양금':62, '편경':76},
  why:'명상 앱 양금 주제(THS 열둘)와 묶음 넷(제시 대답 조임 풂)을 그대로. 루바토(꼭대기로 당기고 뒤로 기댐), 세기, 꾸밈(꼭대기 위 이웃음 걸림, 지나는 음, 떨림). 가야금은 맑게 뜯는 소리 위주에 첫 음 싸랭, 꼭대기 추성, 끝 긴 음 퇴성, 조임 꼭대기 떨림(가끔만). 거문고는 첫 음 대점, 조임에서 잔가락(자출), 꼭대기 추성과 끝 퇴성 가끔. 생황은 뼈대음만 길게 위 5도 4도 겹음. 숨 길이는 지금 숨을 따름' };
function bmScale(lo, hi){ const K=ENG.key, F=ENG.frame, a=[]; for(let m=lo-14;m<=hi+14;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) a.push(m); return a; }
function bmChord(){ const K=ENG.key, F=ENG.frame; const c=[0,7]; if(F.indexOf(4)>=0) c.push(4); else if(F.indexOf(3)>=0) c.push(3); if(F.indexOf(2)>=0) c.push(2); return c.map(function(p){ return (K+p)%12; }); }
/* 다음 숨 자리들: 지금 숨 모양으로 내다봄 */
function bmBreaths(when, n){ const c=ENG.brCur||{i:5,h1:0,o:5,h2:0}; const C=(c.i||5)+(c.h1||0)+(c.o||5)+(c.h2||0); let t=ENG.breathNext||when; const L=(ENG.breathLog||[]).filter(function(x){ return x.t>=when-0.05; }); if(L.length) t=L[0].t; while(t<when-0.05) t+=C;
  const out=[]; for(let k=0;k<n;k++) out.push({t0:t+k*C, IN:c.i||5, XS:(c.i||5)+(c.h1||0), OUT:c.o||5, C:C}); return out; }
function genBreathPhrase(inst, st, when){ const B=RULES.breathMel, R=Math.random, pk1=function(a){ return a[Math.floor(R()*a.length)]; };
  if(!st.th){ st.th=pk1(B.themes); st.ri=pk1(B.ri[st.th.i.length]||[[0]]); st.ro=pk1(B.ro[st.th.o.length]||[[0.4,0.75]]); st.blk=0; }
  const TH=st.th, typ=B.form[st.blk%4], rv=B.rv[typ]; const rg=B.range[inst]||[57,79]; const sc=bmScale(rg[0], rg[1]); const cp=bmChord(); const K=ENG.key;
  const inR=function(m){ return m>=rg[0] && m<=rg[1]; }; const isC=function(m){ return cp.indexOf(((m%12)+12)%12)>=0; };
  const ctr=(B.center[inst]!=null)?B.center[inst]:Math.round((rg[0]+rg[1])/2-3); let a0=0; for(let i=0;i<sc.length;i++) if(Math.abs(sc[i]-ctr)<Math.abs(sc[a0]-ctr)) a0=i;
  const oct=ENG.frame.length; const placeN=function(ix, prefer){ ix=Math.max(0,Math.min(sc.length-1,ix)); while(!inR(sc[ix]) && sc[ix]>rg[1] && ix-oct>=0) ix-=oct; while(!inR(sc[ix]) && sc[ix]<rg[0] && ix+oct<sc.length) ix+=oct; let n=sc[ix];
    if(prefer && !isC(n)){ for(const d of [1,-1]){ const q=sc[ix+d]; if(q!=null && inR(q) && isC(q)){ n=q; break; } } } return n; };
  const arch=(st.blk%8>=2 && st.blk%8<6)?1:0; const Lb=(R()<0.3)?3:2; const BR=bmBreaths(when, Lb); const notes=[];
  for(let j=0;j<Lb;j++){ const b=BR[j], call=(j===0), close=(j===Lb-1); let sh=arch, iv=TH.i.slice(), pk=TH.pk, oo=TH.o.slice(), ri=st.ri, ro=st.ro;
    if(typ==='A2' && call) sh+=1;
    if(typ==='B'){ const top=TH.i[TH.i.length-1]; iv=TH.i.concat([top+1]); if(!call) iv=[TH.i[0], TH.i[0]+1, TH.i[0]+2]; ri=iv.map(function(_,q){ return q/iv.length*0.85; }); pk=TH.pk+(call?2:1); }
    else if(!call && !close){ iv=[TH.i[0]]; ri=[0]; pk=TH.pk-1; }
    if(!call && close && typ!=='B') pk=Math.max(TH.i[TH.i.length-1]+1, TH.pk-1);
    if(typ==='R'){ pk=Math.max(1,pk-1); if(sh>0) sh--; if(!call){ iv=[TH.i[0]]; ri=[0]; } }
    if(close) oo[oo.length-1]=(typ==='R')?-2:0; else oo[oo.length-1]=Math.max(oo[oo.length-1],1);
    const ph=[]; iv.forEach(function(s2,q){ ph.push({t:b.t0+ri[Math.min(q,ri.length-1)]*b.IN, m:placeN(a0+s2+sh, q===0), v:48+q*4+rv+(typ==='B'?q*2:0)}); });
    ph.push({t:b.t0+b.IN, m:placeN(a0+pk+sh, true), v:62+rv, peak:true});
    oo.forEach(function(s2,q){ ph.push({t:b.t0+b.XS+ro[Math.min(q,ro.length-1)]*b.OUT, m:placeN(a0+s2+sh, q===oo.length-1), v:56-q*4+rv-(typ==='R'?q*2:0), last:close && q===oo.length-1}); });
    for(let q=1;q<ph.length;q++){ if(ph[q].m===ph[q-1].m && !ph[q].peak){ const ix=sc.indexOf(ph[q].m); const alt=placeN(ix+(q<ph.length-1?-1:1), false); if(alt!==ph[q-1].m) ph[q].m=alt; } }
    /* 사람이 치는 결: 꼭대기로 당기고 뒤로 기댐, 세기 */
    const mid=(typ==='B'), endz=(typ==='R'), tight=0.2+R()*0.4, base=Math.round((R()-0.5)*8); const pkI=ph.findIndex(function(x){ return x.peak; });
    if(pkI>1){ const tp=ph[pkI].t; for(let i=1;i<pkI;i++) ph[i].t+=(tp-ph[i].t)*tight*(i/pkI)*0.5; }
    let lean=0; ph.forEach(function(n, i){ if(n.peak){ lean=0.08+R()*0.12; n.t+=lean; } else if(pkI>=0 && i>pkI){ lean+=0.03+R()*0.05; n.t+=lean; } else if(i>0) n.t+=(R()-0.5)*0.06;
      n.v=Math.max(32,Math.min(74, n.v+base+(mid?4:endz?-4:0)+Math.round((R()-0.5)*10)-(n.peak&&R()<0.3?6:0))); n.first=(i===0); n.mid=mid; n.endz=endz; n.br=j; notes.push(n); }); }
  /* 악기마다 주법 */
  const ev=[]; const step=function(m,d){ const i=sc.indexOf(m); const q=sc[i+d]; return (q!=null)?q:null; }; const LEG=!!(RULES.melody.note[inst]&&RULES.melody.note[inst].leg);
  notes.forEach(function(n, i){ const nx=notes[i+1]; const gap=nx?nx.t-n.t:4; const ten=n.mid?1.5:n.endz?0.5:1; const e={t:n.t, m:n.m, v:n.v/110, d:gap, br:n.br, peak:!!n.peak, last:!!n.last, first:!!n.first};
    if(inst==='양금'){ if(n.peak && R()<0.3*ten && gap>0.6){ const up=step(n.m,1); if(up!=null && inR(up)){ ev.push({t:n.t, m:up, v:(n.v+2)/110, d:0.4}); e.t+=0.35; e.v-=0.07; } }
      if((n.last || (n.peak && n.mid)) && gap>1.8 && R()<0.3*(n.endz?1.4:1)) e.art='trem'; }
    else if(LEG){ const gk=(inst==='향피리'||inst==='아쟁');
      if(gk && n.first && gap>0.5 && R()<0.25*ten){ const q=step(n.m,1); if(q!=null && inR(q)) e.art='gup'; }
      if(n.peak && gap>0.8 && R()<(gk?0.28:0.15)*ten) e.art='bup'; else if(n.last && R()<(gk?(n.endz?0.4:0.25):(inst==='샤쿠하치'?0.2:0.06))) e.art='bdown'; }
    else if(inst==='마림바'){ if((n.last || n.peak) && gap>1.4 && R()<0.6) e.art='roll'; }
    else if(inst==='가야금' || inst==='고토'){ if(n.first && R()<0.35*ten){ const q=[n.m-5,n.m-7].find(function(x){ return x>=rg[0]-7 && sc.indexOf(x)>=0; }); if(q!=null) ev.push({t:n.t-0.065, m:q, v:Math.max(0.24,n.v/110-0.11), d:0.9, orn:true}); }
      if(n.peak && R()<0.25*0.3*ten) e.art='bup'; else if(n.last && R()<(n.endz?0.18:0.08)) e.art='bdown'; else if(n.mid && n.peak && R()<0.2) e.art='trem'; else if(n.mid && R()<0.08) e.art='vib'; }
    else if(inst==='거문고'){ if(n.first){ e.v=Math.min(0.95,e.v+0.1); }
      if(n.mid && nx && gap>1.3 && R()<0.5){ const k=3+Math.floor(R()*3), sp=0.12+R()*0.04, dir=nx.m>n.m?1:-1; let ix=sc.indexOf(n.m); const t0=n.t+Math.max(0.45, gap-k*sp-0.1);
        for(let r=0;r<k;r++){ ix+=dir; const q=sc[ix]; if(q==null || q<rg[0]-7 || q>rg[1]+3 || q===nx.m) break; ev.push({t:t0+r*sp, m:q, v:Math.max(0.27,n.v/110-0.13+r*0.02), d:sp*1.5, orn:true}); } }
      if(n.peak && R()<0.3*0.2*ten) e.art='bup'; else if(n.last && R()<(n.mid?0.1:0.06)) e.art='bdown'; else if(n.mid && R()<0.04) e.art='vib'; }
    else if(inst==='생황'){ if(!(n.first || n.peak || n.last)) return; const up=[7,5].map(function(x){ return n.m+x; }).filter(function(x){ return sc.indexOf(x)>=0 && x<=rg[1]+4; })[0]; e.d=Math.max(1.5, gap+0.3); if(up!=null) ev.push({t:n.t+0.03, m:up, v:Math.max(0.3,e.v-0.08), d:e.d}); }
    else { const plain=(RULES.idiom && RULES.idiom.noOrn && RULES.idiom.noOrn.indexOf(inst)>=0); if(n.first && !plain && R()<0.4*ten){ const bl=(inst==='편경'||inst==='일렉피아노')?[]:sc.filter(function(q){ return q<n.m && q>=n.m-12 && q>=rg[0]-3 && isC(q); }).slice(-2); bl.forEach(function(q, j){ ev.push({t:n.t-0.08*(bl.length-j), m:q, v:Math.max(0.24,n.v/110-0.12), d:1.2, orn:true}); }); }
      if(!plain && n.peak && R()<0.3*ten && gap>0.6){ const up=step(n.m,1); if(up!=null && inR(up)){ ev.push({t:n.t, m:up, v:(n.v+2)/110, d:0.35}); e.t+=0.3; } } }
    ev.push(e);
    if(nx && !n.peak && n.m-nx.m>=4 && R()<0.25){ const q=step(n.m,-1); if(q!=null && q>nx.m) ev.push({t:(n.t+nx.t)/2, m:q, v:Math.max(0.28,(n.v+nx.v)/220-0.04), d:0.5, br:n.br}); } });
  st.blk++; ev.sort(function(a,b){ return a.t-b.t; }); const end=BR[BR.length-1].t0+BR[BR.length-1].C; return {ev:ev, t0:BR[0].t0, dur:end-when, form:typ, brs:BR}; }
/* 숨 멜로디 치기. 주법: trem 떨림(양금은 트릴 음판), bup 추성(아래 음에서 밀어 올림), bdown 퇴성(끝에서 꺾어 내림), vib 농현 음판 */
function playBreathPhrase(inst, st, when, out, gainDb){ const P=genBreathPhrase(inst, st, when); const orn=RULES.melody.orn[inst]; const oOn=!!(orn && ENG.real.notes && ENG.real.notes[orn] && ENG.real.notes[orn].length); let tail=0;
  P.ev.forEach(function(e){ const t=Math.max(when, e.t); let d=0;
    if(e.art==='vib' && oOn) d=playNote(orn, e.m, e.v, t, out, gainDb);
    else if(e.art==='trem'){ if(inst==='양금' && oOn) d=playNote(orn, e.m, e.v, t, out, gainDb); else { d=playNote(inst, e.m, e.v, t, out, gainDb); const nr=Math.max(4, Math.min(10, Math.floor((e.d-0.3)/0.11))); for(let r=1;r<=nr;r++) playNote(inst, e.m, Math.max(0.2, e.v-0.04*r), t+r*0.11, out, gainDb); } }
    else if(e.art==='roll'){ const len=Math.min(3.2, Math.max(0.8, e.d*0.85)), sp=0.085; const nr=Math.floor(len/sp); for(let r=0;r<nr;r++){ const k=r/nr, sw=Math.sin(Math.PI*Math.min(1,k*1.15)); playNote(inst, e.m, Math.max(0.2, e.v*(0.62+0.38*sw)-(r%2?0.05:0)), t+r*sp+(R2()-0.5)*0.012, out, gainDb-2, sp*2.2, 0.25); } d=len+0.8; }
    else if(e.art==='bup'){ const sc=bmScale(e.m-4, e.m); const lo=sc.filter(function(m){ return m<e.m; }).slice(-1)[0]; d=playNote(inst, e.m, e.v, t, out, gainDb, 0, 0, {bend:[[0,(lo!=null?lo:e.m-2)-e.m],[0.12,(lo!=null?lo:e.m-2)-e.m],[0.42,0]]}); }
    else if(e.art==='bdown'){ const sc=bmScale(e.m-4, e.m); const lo=sc.filter(function(m){ return m<e.m; }).slice(-1)[0]; const hold=Math.min(1.4, Math.max(0.6, e.d*0.45)); d=playNote(inst, e.m, e.v, t, out, gainDb, 0, 0, {bend:[[0,0],[hold,0],[hold+0.5,(lo!=null?lo:e.m-2)-e.m]]}); }
    else d=playNote(inst, e.m, e.v, t, out, gainDb);
    if(t-when+d>tail) tail=t-when+d; });
  ENG.lastPhrase={inst:inst, ev:P.ev, form:P.form, when:P.t0}; return Math.max(P.dur, Math.min(tail, P.dur+3)); }

function R2(){ return Math.random(); }
/* 이어 부르는 악기(첼로 샤쿠하치 향피리 아쟁): 숨 하나가 한 줄. 줄 안의 음은 살짝 겹쳐 이어 부르고(다음 음은 머리를 건너뛴 몸통에서), 줄은 숨처럼 부풀었다 잦아듦.
   1.3초 넘는 음은 곧은 소리로 들어가 0.45초 뒤부터 떠는 소리(실제 녹음 비브라토, 농음)로 넘어감. 표본보다 긴 음은 같은 음 몸통을 0.4초 겹쳐 이어 붙임.
   추성(bup) 아래 음에서 밀어 올림, 퇴성(bdown) 끝에서 꺾어 내림, 앞꾸밈(gup) 위 음에서 내려 앉음 */
RULES.legato={ swell:{'첼로':{dip:-3, back:0.12}}, xf:{'첼로':0.24,'아쟁':0.12,'샤쿠하치':0.08,'향피리':0.08,'플루트':0.05,'클라리넷':0.05,'색소폰':0.045}, breathGap:{'플루트':0.25,'클라리넷':0.25,'색소폰':0.22,'첼로':0.3,'아쟁':0.35,'샤쿠하치':0.8,'향피리':0.7}, vibAfter:1.3, vibAt:0.45, vibXf:0.6, joinXf:0.4, joinOff:0.6,
  why:'숨 하나에 한 줄로 이어 부름(관악기는 숨 쉴 틈 0.7~0.8초, 현은 활 뗄 틈 0.3초). 음 사이 겹침 0.08~0.12초(첼로는 0.24초로 늘리고 바뀌는 자리에서 줄 크기를 3dB 내렸다 0.12초 시간상수로 되살림. 형이 음 바뀔 때 어택이 급작스럽다 해서), 다음 음은 머리(0.1~0.14초)를 건너뜀. 긴 음은 0.45초 곧게 그 뒤 떠는 소리. 줄 크기는 음 세기를 0.3초 시간상수로 따라가 부풀고 잦아듦' };
function legBest(inst, m, layer){ const set=noteSet(inst); if(!set) return null; let best=null, bd=99; set.forEach(function(n){ if(layer!=null && n.layer!==layer) return; const d=Math.abs(n.m-m); if(d<bd){ bd=d; best=n; } }); if(!best && layer!=null) return legBest(inst, m, null); return best; }
function playLegato(inst, st, when, out, gainDb){ const P=genBreathPhrase(inst, st, when); const lines={}; P.ev.forEach(function(e){ if(e.orn) return; const k=(e.br==null)?0:e.br; (lines[k]=lines[k]||[]).push(e); });
  const LG=RULES.legato, GAP=LG.breathGap[inst]||0.5; const L2=Object.keys(lines).sort(function(a,b){ return a-b; }).map(function(k){ const B=P.brs[+k]||P.brs[P.brs.length-1]; const L=lines[k].sort(function(a,b){ return a.t-b.t; }); return {ev:L, end:Math.max(B.t0+B.C-GAP, L[L.length-1].t+0.9)}; });
  const tail=legRender(inst, L2, when, out, gainDb); ENG.lastPhrase={inst:inst, ev:P.ev, form:P.form, when:P.t0, leg:true}; return Math.max(P.dur, Math.min(tail, P.dur+3)); }
/* 이어 부르기 그리기: lines = [{ev:[{t,m,v,art}], end}] */
function legRender(inst, lines, when, out, gainDb){ const C=RULES.melody.note[inst], LG=RULES.legato, ctx=ENG.ctx; const set=noteSet(inst)||[]; const hasVib=set.some(function(n){ return n.layer===1; });
  const XF=LG.xf[inst]||0.1, HOLD=C.hold||3, ATT=C.att||0.1, REL=C.rel||0.5; const sc=bmScale(30, 100); const stepOf=function(m,d){ const i=sc.indexOf(m); return (i>=0 && sc[i+d]!=null)?sc[i+d]:m+(d>0?2:-2); };
  const lvOf=function(v){ return 0.4+0.6*Math.max(0, Math.min(1, (v-0.29)/0.38)); }; let tail=0, nCount=0;
  lines.forEach(function(LN, k){ const L=LN.ev; if(!L.length) return;
    const t0=Math.max(when, L[0].t); const tEnd=LN.end;
    const G=ctx.createGain(); G.connect(out); const g0=lvOf(L[0].v); G.gain.setValueAtTime(g0*0.55, t0); G.gain.setTargetAtTime(g0, t0, 0.25);
    /* 혀: 같은 음이 이어지거나 완전 5도 넘게 뛰면 다시 붊 */ const tong=function(i){ return i>0 && !!C.tg && (L[i].m===L[i-1].m || Math.abs(L[i].m-L[i-1].m)>7); };
    L.forEach(function(e, i){ const nx=L[i+1], tg=tong(i), tn=!!nx && tong(i+1); const ts=Math.max(when, e.t); const te=nx?Math.max(ts+0.12, nx.t):tEnd; if(i>0){ const SW=LG.swell&&LG.swell[inst]; if(SW){ G.gain.setTargetAtTime(lvOf(e.v)*Math.pow(10,SW.dip/20), ts-XF*0.5, 0.04); G.gain.setTargetAtTime(lvOf(e.v), ts+XF*0.3, SW.back); } else G.gain.setTargetAtTime(lvOf(e.v), ts-0.05, 0.3); }
      const r0=Math.pow(2, (ENG.cents||0)/1200); const segs=[]; const first=(i===0)||tg, xin=first?0.006:XF, xout=tn?0.035:nx?XF:REL;
      const a=first?ts:ts-XF*0.5, b=tn?te-0.03:nx?te+XF*0.5:te; const useVib=hasVib && (b-a)>=LG.vibAfter;
      if(useVib){ segs.push({layer:0, a:a, b:ts+LG.vibAt+LG.vibXf, off:first?0:ATT, xin:xin, xout:LG.vibXf}); let ca=ts+LG.vibAt, off=ATT+LG.vibAt, cx=LG.vibXf; while(ca<b-0.05){ const cb=Math.min(b, ca+HOLD-off); segs.push({layer:1, a:ca, b:cb, off:off, xin:cx, xout:(cb>=b-1e-3)?xout:LG.joinXf}); if(cb>=b-1e-3) break; ca=cb-LG.joinXf; off=(C.joinOff||LG.joinOff); cx=LG.joinXf; } }
      else { let ca=a, off=first?0:ATT, cx=xin; while(ca<b-0.05){ const cb=Math.min(b, ca+HOLD-off); segs.push({layer:0, a:ca, b:cb, off:off, xin:cx, xout:(cb>=b-1e-3)?xout:LG.joinXf}); if(cb>=b-1e-3) break; ca=cb-LG.joinXf; off=(C.joinOff||LG.joinOff); cx=LG.joinXf; } }
      /* 음높이 꾸밈: 반음 단위 곡선(시각, 반음) */
      const ART=(C.noArt && C.noArt.indexOf(e.art)>=0)?'':e.art; let bend=null; if(ART==='bup'){ const lo=stepOf(e.m,-1); bend=[[ts,lo-e.m],[ts+0.14,lo-e.m],[ts+0.42,0]]; } else if(ART==='gup'){ const up=stepOf(e.m,1); bend=[[ts,up-e.m],[ts+0.09,up-e.m],[ts+0.17,0]]; } else if(ART==='bdown' && !nx){ const lo=stepOf(e.m,-1); const h=Math.max(ts+0.6, te-0.55); bend=[[ts,0],[h,0],[Math.min(te+0.2, h+0.45),lo-e.m]]; }
      segs.forEach(function(sg){ const best=legBest(inst, e.m, sg.layer); if(!best) return; const s=ctx.createBufferSource(); s.buffer=best.buf; const rr=r0*Math.pow(2,(e.m-best.m)/12); s.playbackRate.setValueAtTime(rr, sg.a);
        if(bend) bend.forEach(function(p){ if(p[0]>=sg.a-0.01) s.playbackRate.linearRampToValueAtTime(rr*Math.pow(2,p[1]/12), Math.max(sg.a+0.001,p[0])); else if(p[0]<sg.a) s.playbackRate.setValueAtTime(rr*Math.pow(2,p[1]/12), sg.a); });
        const g=ctx.createGain(), lv=Math.pow(10,(gainDb+(C.db||0))/20)*best.g*(best.lv||1), len=Math.max(0.05, sg.b-sg.a); g.gain.value=0; const N=24, up=new Float32Array(N), dn=new Float32Array(N); for(let q=0;q<N;q++){ const u=q/(N-1); up[q]=lv*Math.sin(0.5*Math.PI*u); dn[q]=lv*Math.cos(0.5*Math.PI*u); }
        const xi=Math.min(sg.xin, len*0.5), xo=Math.min(sg.xout, Math.max(0.03, sg.b-sg.a-xi)); try{ g.gain.setValueCurveAtTime(up, sg.a, Math.max(0.005,xi)); g.gain.setValueAtTime(lv, sg.a+Math.max(0.005,xi)+0.001); g.gain.setValueCurveAtTime(dn, Math.max(sg.a+xi+0.002, sg.b-xo), xo); }catch(err){ try{ g.gain.cancelScheduledValues(0); g.gain.setValueAtTime(0, sg.a); g.gain.linearRampToValueAtTime(lv, sg.a+Math.max(0.005,xi)); g.gain.setValueAtTime(lv, Math.max(sg.a+xi+0.002, sg.b-xo)); g.gain.linearRampToValueAtTime(0, sg.b+0.001); }catch(e2){} }
        s.connect(g); g.connect(G); const off=Math.min(sg.off, Math.max(0, best.buf.duration-len-0.05)); s.start(sg.a, off); s.stop(sg.b+0.05); nCount++; });
      ENG.noteLog=(ENG.noteLog||[]); ENG.noteLog.push({inst:inst, m:e.m, t:ts, d:te-ts, vib:useVib, art:e.art||'', line:k+(ENG.legLine=(ENG.legLine||0)+0)}); if(ENG.noteLog.length>400) ENG.noteLog.splice(0,200); });
    G.gain.setTargetAtTime(0.0001, tEnd, REL/3); /* 뽑는 때는 소리 시계로 다시 봄: 벽시계로만 재면 기기가 버겁거나 잠깐 멈췄을 때 소리가 나는 중에 선이 뽑혔음(2027-01-02) */ const offAt=tEnd+REL*4+1, drop=function(){ const w=offAt-ctx.currentTime; if(w>0 && ctx.state!=='closed'){ setTimeout(drop, Math.max(0.5, w)*1000); return; } try{ G.disconnect(); }catch(err){} }; drop(); if(tEnd-when+REL>tail) tail=tEnd-when+REL; });
  return tail; }

/* 재료용 MIDI: 음판(악기 다섯)과 생황 구절. 60 BPM 이라 1박 = 1초 */
function smf(tracks){ const PPQ=480; const vlq=function(v){ v=Math.max(0,v|0); const o=[v&0x7F]; v>>=7; while(v>0){ o.unshift((v&0x7F)|0x80); v>>=7; } return o; };
  const enc=function(s){ const b=unescape(encodeURIComponent(s)); const o=[]; for(let i=0;i<b.length;i++) o.push(b.charCodeAt(i)); return o; };
  const chunk=function(ev){ ev.sort(function(a,z){ return (a.t-z.t)||(a.o-z.o); }); const out=[]; let last=0; ev.forEach(function(e){ const tk=Math.round(e.t*PPQ); vlq(tk-last).forEach(function(x){ out.push(x); }); last=tk; e.b.forEach(function(x){ out.push(x); }); }); out.push(0,0xFF,0x2F,0); return [0x4D,0x54,0x72,0x6B,(out.length>>>24)&255,(out.length>>>16)&255,(out.length>>>8)&255,out.length&255].concat(out); };
  const meta=function(ty, s){ const b=enc(s); return [0xFF,ty].concat(vlq(b.length)).concat(b); };
  let out=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,0,tracks.length+1,(PPQ>>8)&255,PPQ&255].concat(chunk([{t:0,o:0,b:meta(3,'Conductor')},{t:0,o:1,b:[0xFF,0x58,4,4,2,24,8]},{t:0,o:2,b:[0xFF,0x51,3,0x0F,0x42,0x40]}]));
  tracks.forEach(function(T, ti){ const ch=ti%9, ev=[{t:0,o:0,b:meta(3,T.name)}]; if(T.cc1) ev.push({t:0,o:1,b:[0xB0|ch,1,127]}); if(T.ks!=null){ ev.push({t:1,o:2,b:[0x90|ch,T.ks,100]}); ev.push({t:1.5,o:2,b:[0x80|ch,T.ks,0]}); }
    (T.cc||[]).forEach(function(c){ ev.push({t:c.t,o:2.5,b:[0xB0|ch,c.n,Math.max(0,Math.min(127,Math.round(c.v)))]}); });
    T.notes.forEach(function(n){ ev.push({t:n.t,o:4,b:[0x90|ch,n.m,n.v]}); ev.push({t:n.t+n.d,o:3,b:[0x80|ch,n.m,0]}); }); out=out.concat(chunk(ev)); });
  return new Uint8Array(out); }
const SHEET_PRE=4;   /* 첫 음은 2마디 첫 박(4초) */
function sheetMidi(){ const tracks=Object.keys(RULES.melody.note).map(function(inst){ const C=RULES.melody.note[inst]; const notes=sheetLayout(inst).map(function(n, k){ return {t:SHEET_PRE+k*C.slot, d:C.slot-1.5, m:n.k, v:n.vel}; }); return {name:inst+'_음판', notes:notes, ks:C.ks, cc1:C.cc1, cc:C.cc11?[{t:0,n:11,v:127}]:[]}; }); return smf(tracks); }
function saengMidi(seed){ const C=RULES.melody.saeng, K=ENG.key, F=ENG.frame; const R=rngOf((seed||7)*7919+K*31+F.join('').length); const sc=[]; for(let m=C.lo;m<=C.hi;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) sc.push(m);
  const pc=function(m){ return ((m-K)%12+12)%12; }; const has5=F.indexOf(7)>=0; const notes=[], cc=[];
  for(let p=0;p<C.n;p++){ const t0=SHEET_PRE+p*C.slot; let t=t0; const nCh=3+Math.floor(R()*2); let i=Math.floor(sc.length/2)+Math.floor(R()*3)-1; const close=(p%2===1);
    for(let k=0;k<nCh;k++){ const last=(k===nCh-1); const d=last?5.5:(3.2+R()*1.8); i=Math.max(0, Math.min(sc.length-3, i+[-1,1,-1,1,2,-2][Math.floor(R()*6)]));
      if(last || k===0){ let b=i, bd=99; sc.forEach(function(m, j){ if(j>sc.length-3) return; const q=pc(m); if(q===0 || (!(last&&close)&&has5&&q===7)){ const dd=Math.abs(j-i); if(dd<bd){ bd=dd; b=j; } } }); i=b; }
      const top=Math.min(sc.length-1, i+2+(R()<0.35?1:0)); [sc[i], sc[top]].concat((R()<0.4 && top+2<sc.length)?[sc[top+2]]:[]).forEach(function(m, j){ notes.push({t:t+j*0.04, d:d-0.15, m:m, v:70}); });
      for(let s=0;s<=10;s++){ const u=s/10; cc.push({t:t+u*d, n:1, v:60+60*Math.sin(Math.PI*Math.min(1,u*1.15))*(last?(1-0.4*u):1)}); }
      t+=d+0.25; } }
  return smf([{name:'생황_구절판', notes:notes, ks:C.ks, cc:[{t:0,n:1,v:60}].concat(cc)}]); }
