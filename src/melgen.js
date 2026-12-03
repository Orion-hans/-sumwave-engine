/* 가락 짓기: 치고 뜯는 악기(피아노, 하프, 가야금, 거문고, 양금)는 음판의 음을 골라 그 자리에서 가락을 지어 연주. 생황과 녹음 악기는 구절 고르기. */
function sheetLayout(inst){ const C=RULES.melody.note[inst]; if(C.keys) return C.keys.map(function(m){ return {m:m, layer:0, vel:C.vel[0]}; }); const L=[]; for(let m=C.lo;m<=C.hi;m+=RULES.melody.step){ C.vel.forEach(function(v, li){ L.push({m:m, layer:li, vel:v}); }); } return L; }
/* 임시 음판: 악기마다 음 하나씩 만든 소리 */
function placeholderNotes(ctx, inst){ const C=RULES.melody.note[inst]; const P={ '피아노':{parts:[1,0.5,0.28,0.16,0.09,0.05], dec:1.4}, '하프':{parts:[1,0.35,0.12,0.05], dec:1.0}, '가야금':{parts:[1,0.45,0.2,0.1], dec:1.1, vib:0.012}, '거문고':{parts:[1,0.6,0.4,0.2,0.1], dec:0.9, bend:-0.03}, '양금':{parts:[1,0.5,0.35,0.25,0.12], inh:[1,2.01,3.03,4.2,5.4], dec:0.7}, '핸드팬':{parts:[1,0.55,0.3], inh:[1,2,2.99], dec:1.6}, '싱잉볼':{parts:[1,0.5,0.3], inh:[1,2.71,5.15], dec:1.8}, '풍경':{parts:[1,0.4,0.2], inh:[1,2.76,5.4], dec:0.9}, '팀파니':{parts:[1,0.5,0.3], inh:[1,1.5,1.98], dec:1.0, bend:-0.02}, '별빛종':{parts:[1,0.2], inh:[1,3], dec:0.9}, '방향':{parts:[1,0.4,0.25], inh:[1,2.9,5.2], dec:0.8}, '편종':{parts:[1,0.5,0.35,0.18], inh:[1,2,2.76,5.4], dec:1.1}, '패드':{parts:[1,0.45,0.28,0.15,0.08], sus:true, att:1.4, det:[-0.004,0,0.005]}, '현':{parts:[1,0.7,0.5,0.35,0.22,0.14,0.08], sus:true, att:0.7, vib:0.005, det:[-0.003,0.003]}, '베이스':{parts:[1,0.6,0.3,0.12], sus:true, att:0.12, det:[0]} }[inst];
  if(P.sus) return sheetLayout(inst).map(function(n){ const f=m2f(n.m); const b=mkBuf(ctx, C.slot-0.5, 1, function(d, sr){ const ph=P.det.map(function(){ return 0; }); for(let i=0;i<d.length;i++){ const tt=i/sr; let x=0; P.det.forEach(function(dt, j){ const ff=f*(1+dt)*(1+(P.vib||0)*Math.sin(2*Math.PI*5*tt)); ph[j]+=2*Math.PI*ff/sr; for(let h=0;h<P.parts.length;h++) x+=P.parts[h]*Math.sin(ph[j]*(h+1)); }); d[i]=x/P.det.length*0.25*Math.min(1,tt/P.att); } fadeEnds(d, sr, 0, 1.2); }); return {m:n.m, layer:0, buf:b}; });
  return sheetLayout(inst).map(function(n){ const f=m2f(n.m), amp=(n.layer?0.5:0.25); const b=mkBuf(ctx, Math.min(C.slot-0.5, P.dec*6), 1, function(d, sr){ let ph=0; for(let i=0;i<d.length;i++){ const tt=i/sr; let ff=f; if(P.bend) ff*=1+P.bend*Math.exp(-tt*6); if(P.vib) ff*=1+P.vib*Math.sin(2*Math.PI*5.5*tt)*Math.exp(-tt*1.6); ph+=2*Math.PI*ff/sr; let x=0; for(let h=0;h<P.parts.length;h++){ const mul=P.inh?P.inh[h]:(h+1); x+=P.parts[h]*Math.sin(ph*mul)*Math.exp(-tt*h*(n.layer?0.7:1.3)); } d[i]=x*amp*Math.min(1,tt/0.003)*Math.exp(-tt/P.dec); } fadeEnds(d, sr, 0, 0.05); }); return {m:n.m, layer:n.layer, buf:b}; }); }
function normNotes(list){ if(!list.some(function(n){ return n.layer===1; })){ list.forEach(function(n){ const r=rmsOf(n.buf, 0.4).peakWin; n.g=r>1e-7?Math.pow(10,-24/20)/r:1; }); return list; } const v=list.filter(function(n){ return n.layer===1; }).map(function(n){ return rmsOf(n.buf, 0.4).peakWin; }).sort(function(a,b){ return a-b; }); const med=v.length?v[Math.floor(v.length/2)]:0; const g=med>1e-7?Math.pow(10,-24/20)/med:1; list.forEach(function(n){ n.g=g; }); return list; }
/* 형이 뽑은 음판 파일을 칸마다 자름. 첫 소리가 난 자리부터 칸 길이대로 */
function sliceSheet(ctx, buf, inst){ const C=RULES.melody.note[inst]; const L=sheetLayout(inst); const sr=buf.sampleRate, n=buf.length, ch=buf.numberOfChannels; let pk=0; const d0=buf.getChannelData(0); for(let i=0;i<n;i++){ const a=Math.abs(d0[i]); if(a>pk) pk=a; }
  const thr=pk*Math.pow(10,-46/20); let i0=0; while(i0<n && Math.abs(d0[i0])<thr) i0++; const t0=Math.max(0, i0/sr-0.01); const need=t0+L.length*C.slot-1.5; if(buf.duration<need) return {err:'음판 길이가 모자람 (칸 '+L.length+'개 x '+C.slot+'초, 필요 '+Math.ceil(need)+'초, 파일 '+Math.floor(buf.duration)+'초)'};
  const out=L.map(function(x, k){ const a=Math.floor((t0+k*C.slot)*sr), len=Math.min(n-a, Math.floor((C.slot-0.08)*sr)); const b=ctx.createBuffer(1, Math.max(1,len), sr); const t=b.getChannelData(0); for(let c=0;c<ch;c++){ const s=buf.getChannelData(c).subarray(a, a+len); for(let i=0;i<s.length;i++) t[i]+=s[i]/ch; } fadeEnds(t, sr, 0.002, 0.06); return {m:x.m, layer:x.layer, buf:b}; });
  return {notes:normNotes(out), t0:t0, n:L.length}; }
/* 긴 구절판 파일을 조용한 틈에서 구절로 나눔 */
function splitPhrases(ctx, buf, name){ const sr=buf.sampleRate, n=buf.length, ch=buf.numberOfChannels, W=Math.floor(0.05*sr); const env=[]; let pk=0; for(let i=0;i<n;i+=W){ let s=0; for(let c=0;c<ch;c++){ const d=buf.getChannelData(c); for(let j=i;j<Math.min(n,i+W);j++) s+=d[j]*d[j]; } const r=Math.sqrt(s/(W*ch)); env.push(r); if(r>pk) pk=r; }
  const thr=pk*Math.pow(10,-50/20); const segs=[]; let a=-1, q=0; for(let k=0;k<=env.length;k++){ const on=(k<env.length)&&env[k]>=thr; if(on){ if(a<0) a=k; q=0; } else if(a>=0){ q++; if(q>=24 || k===env.length){ segs.push([a, k-q+1]); a=-1; q=0; } } }
  return segs.filter(function(s){ return (s[1]-s[0])*0.05>=2; }).map(function(s, i){ const A=Math.max(0, s[0]*W-Math.floor(0.03*sr)), B=Math.min(n, s[1]*W+Math.floor(0.4*sr)); const b=ctx.createBuffer(ch, B-A, sr); for(let c=0;c<ch;c++){ const t=b.getChannelData(c); t.set(buf.getChannelData(c).subarray(A,B)); fadeEnds(t, sr, 0.005, 0.2); } normalize(b, 'shot'); b._name=name+' '+(i+1); return b; }); }
function noteSet(inst){ if(!RULES.melody.note[inst]) return null; const r=ENG.real.notes&&ENG.real.notes[inst]; if(r&&r.length) return r; ENG.bufs.notes=ENG.bufs.notes||{}; if(!ENG.bufs.notes[inst]) ENG.bufs.notes[inst]=normNotes(placeholderNotes(ENG.ctx, inst)); return ENG.bufs.notes[inst]; }
/* 음 하나 치기: 가장 가까운 음판 음을 골라 높이를 옮김(반음 하나 안), 조율(센트)도 여기서 */
function playNote(inst, midi, vel, when, out, gainDb, dur, rel){ const set=noteSet(inst); if(!set) return 0; const layer=(vel>=0.55)?1:0; let best=null, bd=99; set.forEach(function(n){ if(n.layer!==layer) return; const d=Math.abs(n.m-midi); if(d<bd){ bd=d; best=n; } }); if(!best) set.forEach(function(n){ const d=Math.abs(n.m-midi); if(d<bd){ bd=d; best=n; } }); if(!best) return 0;
  const C=ENG.ctx, s=C.createBufferSource(); s.buffer=best.buf; s.playbackRate.value=Math.pow(2, (midi-best.m)/12+(ENG.cents||0)/1200); const g=C.createGain(); const lv=layer?(0.6+0.4*(vel-0.55)/0.45):(0.55+0.45*vel/0.55); g.gain.value=Math.pow(10,gainDb/20)*best.g*lv; s.connect(g); g.connect(out); s.start(when); if(dur){ const r=rel||1.5, lvl=g.gain.value; g.gain.setValueAtTime(lvl, when+dur); g.gain.linearRampToValueAtTime(0.0001, when+dur+r); s.stop(when+dur+r+0.05); } ENG.noteLog=(ENG.noteLog||[]); ENG.noteLog.push({inst:inst, m:midi, src:best.m, t:when}); if(ENG.noteLog.length>400) ENG.noteLog.splice(0,200); return best.buf.duration; }
/* 구절 하나 짓기. 돌려주는 것: 음 목록 {t, m, v} 와 길이(초) */
function genPhrase(inst, st){ const C=RULES.melody.note[inst]; const K=ENG.key, F=ENG.frame; const R=Math.random; const pcOf=function(m){ return ((m-K)%12+12)%12; };
  const sc=[]; for(let m=Math.max(C.lo, C.mlo-2);m<=Math.min(C.hi, C.mhi+2);m++) if(F.indexOf(pcOf(m))>=0) sc.push(m); const idxNear=function(m){ let b=0; for(let i=0;i<sc.length;i++) if(Math.abs(sc[i]-m)<Math.abs(sc[b]-m)) b=i; return b; };
  const has5=F.indexOf(7)>=0; const stable=function(m){ const p=pcOf(m); return p===0 || (has5&&p===7); }; const toStable=function(i, onlyK){ let b=i, bd=99; sc.forEach(function(m, j){ const p=pcOf(m); if(p===0 || (!onlyK&&has5&&p===7)){ const d=Math.abs(j-i); if(d<bd){ bd=d; b=j; } } }); return b; };
  const form=['A','A2','B','A3'][st.ph%4]; const RH=[[2,2],[1.5,0.5,2],[3,1],[1,1,2],[2,1,1],[4],[2,2],[4]]; const slow=(inst==='거문고')?1.5:1; const lift=(inst==='양금')?0:0;
  let cur=idxNear((C.mlo+C.mhi)/2+(form==='B'?3:0))+Math.floor(R()*3)-1; const notes=[]; let bt=0; const bars=(inst==='거문고')?3:4;
  for(let bar=0;bar<bars;bar++){ let cell=RH[Math.floor(R()*RH.length)]; if(bar===bars-1) cell=[1,3];
    cell.forEach(function(d, k){ const reuse=st.mot && (form==='A2'||form==='A3') && bar<2 && st.mot[notes.length]; if(reuse){ const mm=st.mot[notes.length]; notes.push({b:bt, d:d, m:mm.m}); cur=idxNear(mm.m); bt+=d; return; }
      let step=[-1,1,-1,1,0,-2,2][Math.floor(R()*7)]; if(bar===2 && k===0) step=Math.abs(step)||1; cur=Math.max(0, Math.min(sc.length-1, cur+step));
      if((bar===0&&k===0) || d>=2){ if(!stable(sc[cur])) cur=toStable(cur, false); }
      if(bar===bars-1 && k===cell.length-1) cur=toStable(cur, form==='A3');
      notes.push({b:bt, d:d, m:sc[cur]}); bt+=d; }); }
  if(form==='A') st.mot=notes.slice(0,4).map(function(n){ return {m:n.m}; });
  const ev=[]; const base=0.34+R()*0.1; notes.forEach(function(n){ const t=n.b*slow, v=base+(n.d>=2?0.06:0)+R()*0.06; ev.push({t:t, m:n.m, v:v});
    if(inst==='양금' && n.d>=1.5){ for(let q=1;q<=4;q++) ev.push({t:t+q*0.12, m:n.m, v:v*(1-q*0.13)}); } });
  /* 악기마다 받치는 몸짓 */
  let kb=K+36; while(kb>C.lo+7) kb-=12; while(kb<C.lo) kb+=12;
  if(inst==='피아노'){ for(let bar=0;bar<bars;bar++){ ev.push({t:bar*4, m:kb, v:0.26}); if(has5) ev.push({t:bar*4+0.02, m:kb+7, v:0.22}); } }
  else if(inst==='가야금'){ [0,0.35,0.7].forEach(function(o, j){ const m=[kb+12, kb+12+(has5?7:12), kb+24][j]; if(m<=C.hi) ev.push({t:Math.max(0,o-0.9)+0, m:m, v:0.28-j*0.03, pre:true}); }); }
  else if(inst==='하프'){ for(let bar=0;bar<bars;bar+=2){ const up=[]; let i=idxNear(kb+12); for(let q=0;q<5 && i<sc.length;q++){ up.push(sc[i]); i+=1+Math.floor(R()*2); } up.forEach(function(m, q){ ev.push({t:bar*4+q*0.16, m:m, v:0.24+q*0.015}); }); } }
  else if(inst==='거문고'){ ev.push({t:0, m:kb, v:0.3}); }
  ev.forEach(function(e){ while(e.m>C.hi) e.m-=12; while(e.m<C.lo) e.m+=12; });
  ev.sort(function(a,b){ return a.t-b.t; }); return {ev:ev, dur:bt*slow+2.5, form:form}; }
function playPhrase(inst, st, when, out, gainDb){ const P=genPhrase(inst, st); let tail=0; P.ev.forEach(function(e){ const d=playNote(inst, e.m, e.v, when+e.t, out, gainDb); if(e.t+d>tail) tail=e.t+d; }); st.ph++; ENG.lastPhrase={inst:inst, ev:P.ev, form:P.form, when:when}; return Math.max(P.dur, Math.min(tail, P.dur+4)); }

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
function sheetMidi(){ const tracks=Object.keys(RULES.melody.note).map(function(inst){ const C=RULES.melody.note[inst]; const notes=sheetLayout(inst).map(function(n, k){ return {t:SHEET_PRE+k*C.slot, d:C.slot-1.5, m:n.m, v:n.vel}; }); return {name:inst+'_음판', notes:notes, ks:C.ks, cc1:C.cc1, cc:C.cc11?[{t:0,n:11,v:127}]:[]}; }); return smf(tracks); }
function saengMidi(seed){ const C=RULES.melody.saeng, K=ENG.key, F=ENG.frame; const R=rngOf((seed||7)*7919+K*31+F.join('').length); const sc=[]; for(let m=C.lo;m<=C.hi;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) sc.push(m);
  const pc=function(m){ return ((m-K)%12+12)%12; }; const has5=F.indexOf(7)>=0; const notes=[], cc=[];
  for(let p=0;p<C.n;p++){ const t0=SHEET_PRE+p*C.slot; let t=t0; const nCh=3+Math.floor(R()*2); let i=Math.floor(sc.length/2)+Math.floor(R()*3)-1; const close=(p%2===1);
    for(let k=0;k<nCh;k++){ const last=(k===nCh-1); const d=last?5.5:(3.2+R()*1.8); i=Math.max(0, Math.min(sc.length-3, i+[-1,1,-1,1,2,-2][Math.floor(R()*6)]));
      if(last || k===0){ let b=i, bd=99; sc.forEach(function(m, j){ if(j>sc.length-3) return; const q=pc(m); if(q===0 || (!(last&&close)&&has5&&q===7)){ const dd=Math.abs(j-i); if(dd<bd){ bd=dd; b=j; } } }); i=b; }
      const top=Math.min(sc.length-1, i+2+(R()<0.35?1:0)); [sc[i], sc[top]].concat((R()<0.4 && top+2<sc.length)?[sc[top+2]]:[]).forEach(function(m, j){ notes.push({t:t+j*0.04, d:d-0.15, m:m, v:70}); });
      for(let s=0;s<=10;s++){ const u=s/10; cc.push({t:t+u*d, n:1, v:60+60*Math.sin(Math.PI*Math.min(1,u*1.15))*(last?(1-0.4*u):1)}); }
      t+=d+0.25; } }
  return smf([{name:'생황_구절판', notes:notes, ks:C.ks, cc:[{t:0,n:1,v:60}].concat(cc)}]); }
