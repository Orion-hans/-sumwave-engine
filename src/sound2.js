/* 효과 사슬, 흘려 트는 바탕(긴 녹음은 통째로 안 풀고 흘려서 틂), 리프레시룸과 로비 소리, 재료 목록 */
/* 우주 울림: 7초, 갈수록 어두워지는 잡음 */
function irMake(ctx, sec){ const sr=ctx.sampleRate, n=Math.floor(sec*sr); const b=ctx.createBuffer(2, n, sr); for(let c=0;c<2;c++){ const d=b.getChannelData(c); const R=rngOf(77+c*13); let lp=0, e=0; for(let i=0;i<n;i++){ const t=i/sr; const f=300+6000*Math.exp(-t/1.6); const a=1-Math.exp(-2*Math.PI*f/sr); lp+=a*((R()*2-1)-lp); const env=Math.exp(-t/(sec/5))*Math.min(1, t/0.12); d[i]=lp*env; e+=d[i]*d[i]; } const g=1/Math.sqrt(e+1e-9); for(let i=0;i<n;i++) d[i]*=g; } return b; }
/* 멜로디와 울림 악기의 공간 울림. 계산으로 만든 좌우 따로 잔향(녹음된 잔향 파일은 안 씀) */
RULES.reverb={ irs:{ room:{sec:1.3, pre:0.006, hf:5000, er:[]}, hall:{sec:2.6, pre:0.02, hf:4200, er:[]}, forest:{sec:1.9, pre:0.012, hf:3200, er:[[0.031,0.5],[0.047,0.35],[0.083,0.3],[0.121,0.22],[0.177,0.15]]} },
  place:{ public:{ir:'hall', wet:-15}, lobby:{ir:'hall', wet:-16}, refresh:{ir:'forest', wet:-15}, room:{ir:'room', wet:-15} },
  why:'샘플 바운스에 패치 잔향이 이미 조금 있어서 젖은 소리는 낮게. 룸은 작은 방, 공용공간과 로비는 홀, 리프레시룸은 숲(이른 메아리 몇 번)' };
function irSpace(ctx, P){ const sr=ctx.sampleRate, n=Math.floor((P.sec+P.pre+0.2)*sr); const b=ctx.createBuffer(2, n, sr);
  for(let c=0;c<2;c++){ const d=b.getChannelData(c); const R=rngOf(311+c*71); let lp=0, e=0; const p0=Math.floor(P.pre*sr);
    for(let i=p0;i<n;i++){ const t=(i-p0)/sr; const f=P.hf*Math.exp(-t/(P.sec*0.45))+250; const a=1-Math.exp(-2*Math.PI*f/sr); lp+=a*((R()*2-1)-lp); d[i]=lp*Math.pow(10,-3*t/P.sec)*Math.min(1,t/0.01); }
    P.er.forEach(function(x, q){ const k=p0+Math.floor((x[0]+(c?0.004*(q%2?1:-1):0))*sr); if(k<n) d[k]+=x[1]*(c?0.9:1); });
    for(let i=0;i<n;i++) e+=d[i]*d[i]; const g=1/Math.sqrt(e+1e-9); for(let i=0;i<n;i++) d[i]*=g; } return b; }
function revBuild(ctx, N){ N.rv=[0,1].map(function(){ const cv=ctx.createConvolver(); cv.normalize=false; const g=ctx.createGain(); g.gain.value=0; N.gkX.connect(cv); cv.connect(g); g.connect(N.master); return {cv:cv, g:g, ir:null}; }); N.rvCur=0; }
function revApply(S, now, off){ const N=ENG.N; if(!N.rv) return; const P=RULES.reverb.place[S.place]; if(!P) return; const A=N.rv[N.rvCur];
  if(A.ir!==P.ir){ const B=N.rv[1-N.rvCur]; B.ir=P.ir; B.cv.buffer=(ENG.irs=ENG.irs||{})[P.ir]||(ENG.irs[P.ir]=irSpace(ENG.ctx, RULES.reverb.irs[P.ir])); A.g.gain.setTargetAtTime(0, now, 0.4); N.rvCur=1-N.rvCur; }
  N.rv[N.rvCur].g.gain.setTargetAtTime(off?0:Math.pow(10,P.wet/20), now, 0.4); }
function fxBuild(ctx, N){ N.fxIn=ctx.createGain(); N.tone.connect(N.fxIn);
  N.muf=ctx.createBiquadFilter(); N.muf.type='lowpass'; N.muf.frequency.value=20000; N.muf.Q.value=0.6; N.mufG=ctx.createGain(); N.fxIn.connect(N.muf); N.muf.connect(N.mufG);
  N.dry=ctx.createGain(); N.mufG.connect(N.dry); N.dry.connect(N.master);
  N.conv=ctx.createConvolver(); N.conv.normalize=false; N.conv.buffer=irMake(ctx, 7); N.convG=ctx.createGain(); N.convG.gain.value=0; N.mufG.connect(N.conv); N.conv.connect(N.convG); N.convG.connect(N.master);
  N.wDel=ctx.createDelay(0.2); N.wDel.delayTime.value=0.03; N.wLfo=ctx.createOscillator(); N.wLfo.frequency.value=0.23; N.wDepth=ctx.createGain(); N.wDepth.gain.value=0; N.wLfo.connect(N.wDepth); N.wDepth.connect(N.wDel.delayTime);
  N.wG=ctx.createGain(); N.wG.gain.value=0; N.mufG.connect(N.wDel); N.wDel.connect(N.wG); let last=N.wG;
  if(ctx.createStereoPanner){ N.wPan=ctx.createStereoPanner(); N.pLfo=ctx.createOscillator(); N.pLfo.frequency.value=0.06; N.pDepth=ctx.createGain(); N.pDepth.gain.value=0; N.pLfo.connect(N.pDepth); N.pDepth.connect(N.wPan.pan); N.wG.connect(N.wPan); last=N.wPan; N.pLfo.start(); }
  last.connect(N.master); N.wLfo.start(); }
function fxApply(fx, now, tau){ tau=Math.max(0.12, tau); const N=ENG.N; fx=fx||{}; const m=fx.muffle||0, c=fx.cosmos||0, w=fx.warp||0; const F=RULES.fx; ENG.fxNow={muffle:m, cosmos:c, warp:w};
  N.muf.frequency.setTargetAtTime(20000*Math.pow(F.mufMinHz/20000, m), now, tau); N.mufG.gain.setTargetAtTime(Math.pow(10, m*F.mufComp/20), now, tau);
  N.convG.gain.setTargetAtTime(c*0.9, now, tau); N.dry.gain.setTargetAtTime((1-0.45*c)*(1-0.6*w), now, tau);
  N.wG.gain.setTargetAtTime(w*0.9, now, tau); N.wDepth.gain.setTargetAtTime(w*0.006, now, tau); if(N.pDepth) N.pDepth.gain.setTargetAtTime(w*0.85, now, tau); }

/* 같은 힘으로 겹치기(사인, 코사인 꼴). 가운데서 꺼지는 느낌이 없음 */
function epRamp(p, to, t, dur, up){ try{ if(p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t); else p.cancelScheduledValues(t); }catch(err){} const N=64, c=new Float32Array(N), from=p.value; for(let i=0;i<N;i++){ const u=i/(N-1); const w=up?Math.sin(0.5*Math.PI*u):Math.cos(0.5*Math.PI*u); c[i]=up?from+(to-from)*w:to+(from-to)*w; }
  try{ p.setValueCurveAtTime(c, t+0.002, Math.max(0.05,dur)); }catch(err){ try{ p.cancelScheduledValues(0); p.setValueAtTime(from, t); p.linearRampToValueAtTime(to, t+dur); }catch(e2){} } }
/* 흘려 트는 바탕: 소리 요소 둘을 번갈아 겹쳐 끊김 없이. 다음 곡을 고르는 함수를 주면 곡 목록처럼 넘어감 */
function StreamBed(ctx, out, xf, nextFn){ const self=this; this.ctx=ctx; this.g=ctx.createGain(); this.g.gain.value=0; this.g.connect(out); this.xf=xf||6; this.nextFn=nextFn||null; this.cur=-1; this.entry=null; this.wait=null; LOCK.beds.push(this); this.target=0; this.paused=true;
  this.v=[0,1,2].map(function(){ const el=new Audio(); el.preload='auto'; const src=ctx.createMediaElementSource(el); const g=ctx.createGain(); g.gain.value=0; src.connect(g); g.connect(self.g); return {el:el, g:g, e:null, norm:0}; }); }
/* ★ 2026-12-05 오류 검증: 요소 둘을 번갈아 쓰면 앞 넘어가기가 안 끝났을 때 아직 크게 나는 요소에 새 소리를 덮어 툭 끊겼고, 그 요소의 멈춤 예약(stopAt)이 남아 새 소리가 몇 초 뒤 멈췄음. 요소 셋 가운데 지금 줄이 아닌 것 중 가장 작게 나는 것을 쓰고, 멈춤 예약을 지움 */
/* 잠긴 재료는 먼저 받아서 풀고, 그동안은 지금 소리를 이어 감. 안 되면 2초부터 30초까지 사이를 두고 다시 */
StreamBed.prototype.play=function(e, xf, randomStart){ const self=this; this.wait=null; if(!(e.file && e.file.lock) || lkUrl(e.file)){ this.go(e, xf, randomStart); return; }
  const w=this.wait={n:0}; this.entry=e; const tryit=function(){ lkLoad(e.file).then(function(){ if(self.wait!==w) return; self.wait=null; self.go(e, xf, randomStart); }, function(){ if(self.wait!==w) return; w.n++; MAT.failAt=Date.now(); ENG.drops=(ENG.drops||0)+1; if(w.n===1) ENG.log.push([Date.now(), '끊김', e.name]); const nx=(w.n>1 && self.nextFn)?self.nextFn(e):null; if(nx && nx!==e){ self.play(nx, xf, randomStart); return; } setTimeout(function(){ if(self.wait===w) tryit(); }, Math.min(30, Math.pow(2, w.n))*1000); }); }; tryit(); };
StreamBed.prototype.go=function(e, xf, randomStart){ const self=this, C=this.ctx, now=C.currentTime; let i=-1; this.v.forEach(function(x, k){ if(k===self.cur) return; if(i<0 || x.g.gain.value<self.v[i].g.gain.value) i=k; }); const v=this.v[i]; const el=v.el; e.url=urlOf(e);
  v.stopAt=0; v.e=e; v.norm=e.norm||1; if(el.src!==e.url || el.error) el.src=e.url; el.preservesPitch=false; el.mozPreservesPitch=false; el.webkitPreservesPitch=false; el.playbackRate=e.rate||1; el.defaultPlaybackRate=e.rate||1;
  const go=function(){ try{ el.currentTime=(randomStart && el.duration>90)?Math.random()*(el.duration-60):((self.wander && el.duration>20)?Math.random()*0.35*el.duration:0);   /* 바닥 음은 되풀이마다 다른 자리에서 시작: 음 셋이 같은 때에 같이 돌지 않음 */ }catch(err){} const p=el.play(); if(p&&p.catch) p.catch(function(){ self.blocked=true; }); };
  if(el.readyState>=1) go(); else el.addEventListener('loadedmetadata', go, {once:true});
  epRamp(v.g.gain, v.norm, now, xf, true);
  const o=this.cur>=0?this.v[this.cur]:null; if(o && o!==v){ epRamp(o.g.gain, 0, now, xf, false); o.stopAt=now+xf+0.3; }
  this.cur=i; this.entry=e; this.xfAt=now; this.paused=false; this.movedAt=now+6; this.lastPos=-1; this.started=(this.started||0)+1; };
StreamBed.prototype.set=function(e, xf){ if(!e || this.entry===e) return; this.play(e, xf==null?this.xf:xf, !this.entry); };
StreamBed.prototype.to=function(v, tau){ const now=this.ctx.currentTime; if(this.riseUntil && now<this.riseUntil && v>0.0005){ this.target=v; return; } this.riseUntil=0; this.target=v; this.g.gain.cancelScheduledValues(now); this.g.gain.setTargetAtTime(v, now, Math.max(0.05, tau)); };
/* 아주 천천히 들어오기: 지금 크기에서 v 까지 sec 초 동안 올림 코사인(처음과 끝이 평평). 그동안 to() 의 같은 쪽 요청은 기다림 */
StreamBed.prototype.rise=function(v, sec){ const now=this.ctx.currentTime, p=this.g.gain; try{ if(p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(now); else p.cancelScheduledValues(now); }catch(err){} const from=Math.min(p.value, v), N=128, c=new Float32Array(N); for(let i=0;i<N;i++){ const u=i/(N-1); c[i]=from+(v-from)*(0.5-0.5*Math.cos(Math.PI*u)); }
  try{ p.setValueCurveAtTime(c, now+0.002, sec); }catch(err){ try{ p.cancelScheduledValues(0); p.setValueAtTime(from, now); p.linearRampToValueAtTime(v, now+sec); }catch(e2){} } this.target=v; this.riseUntil=now+sec+0.05; };
StreamBed.prototype.tick=function(){ if(this.cur<0) return; const now=this.ctx.currentTime; const self=this;
  this.v.forEach(function(x, i){ if(i!==self.cur && x.stopAt && now>x.stopAt){ x.el.pause(); x.stopAt=0; } });
  const v=this.v[this.cur], el=v.el;
  if(this.target<=0.0005 && this.g.gain.value<0.001){ if(!this.paused){ this.v.forEach(function(x){ x.el.pause(); }); this.paused=true; } return; }
  if(this.target>0.0005 && this.paused){ this.paused=false; const p=el.play(); if(p&&p.catch) p.catch(function(){ self.blocked=true; }); }
  if(v.e && v.e.norm && Math.abs(v.e.norm-v.norm)>1e-4 && now-this.xfAt>this.xf){ v.norm=v.e.norm; v.g.gain.setTargetAtTime(v.norm, now, 1); }
  if(this.watch(v, el, now)) return;
  const d0=el.duration, near=d0 && isFinite(d0) && el.currentTime>d0-this.xf-0.6;
  if(this.wait){ if(el.ended || (near && now-this.xfAt>this.xf+1)){ const e2=this.entry; this.go(v.e, el.ended?1:this.xf, false); this.entry=e2; } return; }   /* 다음 것이 아직 안 왔으면 지금 것을 한 번 더 */
  if(v.e.file && v.e.file.lock && d0 && isFinite(d0) && !this.nx && el.currentTime>d0-this.xf-45 && now-this.xfAt>this.xf){ this.nx=(this.nextFn?this.nextFn(this.entry):this.entry)||this.entry; this.nxOf=this.entry; if(!lkUrl(this.nx.file)) lkLoad(this.nx.file).catch(function(){}); }   /* 잠긴 재료는 45초 앞서 받아 둠 */
  const d=el.duration; if(el.ended || (d && isFinite(d) && el.currentTime>d-this.xf-0.6 && now-this.xfAt>this.xf+1)){ const nx=(this.nx && this.nxOf===this.entry)?this.nx:(this.nextFn?this.nextFn(this.entry):this.entry); this.nx=null; if(nx) this.play(nx, el.ended?1:this.xf, false); } if(this.nx && this.nxOf!==this.entry) this.nx=null; };
/* 끊긴 소리 되살리기(2026-12-31): 받기 오류거나 6초 넘게 재생 자리가 안 움직이면 같은 녹음을 다시, 또 안 되면 다른 녹음으로. 2, 4, 8, 16, 30초 사이를 두고 될 때까지 */
StreamBed.prototype.watch=function(v, el, now){ if(this.target<=0.0005 || this.paused || this.ctx.state!=='running') return false; const p=el.currentTime||0; if(p!==this.lastPos && !el.error){ this.lastPos=p; this.movedAt=Math.max(this.movedAt||0, now); if(this.fails && now-this.xfAt>4 && p>0.5){ ENG.log.push([Date.now(), '되살아남', this.entry.name]); this.fails=0; } return false; }
  if(el.ended) return false; if(!el.error && now-(this.movedAt||now)<6) return false; if(this.retryAt && now<this.retryAt) return true;
  this.fails=(this.fails||0)+1; this.retryAt=now+Math.min(30, Math.pow(2, this.fails)); ENG.drops=(ENG.drops||0)+1; MAT.failAt=Date.now(); if(this.fails===1) ENG.log.push([Date.now(), '끊김', this.entry.name]);
  const nx=(this.nextFn && !(this.entry.file&&this.entry.file.local))?(this.nextFn(this.entry)||this.entry):this.entry; this.play(nx, 3, false); return true; };
StreamBed.prototype.name=function(){ return this.entry?this.entry.name:''; };
StreamBed.prototype.pos=function(){ if(this.cur<0) return 0; return this.v[this.cur].el.currentTime||0; };

/* 재료 목록: 긴 자연음과 로비 곡은 파일만 쥐고 있다가 흘려 틂. 멜로디 재료는 필요할 때 풂 */
ENG.files={nat:{}, lobby:{}, mel:{}, sw:{}, swn:{}, frag:[], wave:{}}; ENG.sizeTab={}; ENG.melState={};
const NATKEY={}; Object.keys(RULES.nat).forEach(function(k){ NATKEY[RULES.nat[k]]=k; });
function sizeKey(e){ return e.name+'|'+(e.file?e.file.size:0); }
function sizeCache(){ try{ return JSON.parse(localStorage.getItem('sw_size')||'{}'); }catch(err){ return {}; } }
function entryNorm(e){ const t=ENG.sizeTab[e.path]; if(t && isFinite(t.rms)){ e.rms=t.rms; e.sec=t.sec; if(isFinite(t.cents)) e.cents=t.cents; } else { const c=sizeCache()[sizeKey(e)]; if(c!=null) e.rms=c; } e.norm=(e.rms!=null)?Math.pow(10,(-30-e.rms)/20):1; return e; }
/* 크기 표에 없는 녹음: 하나씩 풀어서 재고 이 기기에 남김 */
async function measureMissing(prog){ const all=[]; Object.keys(ENG.files.nat).forEach(function(k){ ENG.files.nat[k].forEach(function(e){ if(e.rms==null) all.push(e); }); }); Object.keys(ENG.files.lobby).forEach(function(k){ ENG.files.lobby[k].forEach(function(e){ if(e.rms==null) all.push(e); }); }); Object.keys(ENG.files.sw||{}).forEach(function(k){ ENG.files.sw[k].forEach(function(e){ if(e.rms==null) all.push(e); }); });
  if(ENG.measuring || !all.length) return 0; ENG.measuring=true; let n=0;
  for(const e of all){ try{ const buf=await ENG.ctx.decodeAudioData(await e.file.arrayBuffer()); const r=rmsOf(buf, 0); e.rms=20*Math.log10(r.mean+1e-9); e.sec=buf.duration; e.norm=Math.pow(10,(-30-e.rms)/20); const c=sizeCache(); c[sizeKey(e)]=Math.round(e.rms*100)/100; try{ localStorage.setItem('sw_size', JSON.stringify(c)); }catch(err){} n++; if(prog) prog(n, all.length); }catch(err){ e.rms=-30; e.norm=1; e.bad=true; } }
  ENG.measuring=false; return n; }
/* 멜로디 재료 풀기(악기 하나씩, 처음 필요할 때) */
async function ensureMel(inst){ let failed=false; let L=ENG.files.mel[inst]; if(!L || !L.length || ENG.melState[inst]) return; ENG.melState[inst]='loading'; const ctx=ENG.ctx;
  if(RULES.melody.note[inst] && L.some(function(e){ return /음판/.test(e.name); })) L=L.filter(function(e){ return !/구절판/.test(e.name); });   /* 음판이 있으면 구절판은 안 씀 */
  for(const e of L){ try{ const buf=await ctx.decodeAudioData(await e.file.arrayBuffer()); normalize(buf, 'shot'); buf._name=e.name;
      if(/음판/.test(e.name) && RULES.melody.note[inst]){ const r=sliceSheet(ctx, buf, inst); if(r.err) ENG.melErr=(ENG.melErr||[]).concat([inst+': '+r.err]); else { const tk=/음판([2-9])/.exec(e.name); if(tk && ENG.lite) continue; r.notes.forEach(function(n){ n.take=tk?+tk[1]:1; }); ENG.real.notes[inst]=(ENG.real.notes[inst]||[]).concat(r.notes); } }
      else if(/구절판/.test(e.name)){ const ps=splitPhrases(ctx, buf, inst); ps.forEach(function(p){ p._inst=inst; (ENG.real.mel[inst]=ENG.real.mel[inst]||[]).push(p); }); }
      else { buf._inst=inst; (ENG.real.mel[inst]=ENG.real.mel[inst]||[]).push(buf); } }catch(err){ failed=true; ENG.melErr=(ENG.melErr||[]).concat([e.name+' 못 읽음']).slice(-6); } }
  if(failed){ ENG.melState[inst]=null; (ENG.melWait=ENG.melWait||{})[inst]=Date.now()+30000; return; }
  ENG.melState[inst]='done'; ENG.gkHist=[]; if(ENG.onMel) ENG.onMel(inst); }
function melNeeded(S, lay){ if(!S || !lay) return []; const add=[]; const M=RULES.melody, ORN=M.orn, ornV=Object.keys(ORN).map(function(k){ return ORN[k]; }); const side=function(k){ return ornV.indexOf(k)>=0 || (M.note[k]&&M.note[k].med); };
  if(lay.points && S.points) S.points.forEach(function(k){ if(ENG.files.mel[k]) add.push(k); }); if(S.chimeOn!==false && ENG.files.mel['편종']) add.push('편종');
  (RULES.marks[S.place]||[]).forEach(function(x){ if(ENG.files.mel[x.inst]) add.push(x.inst); });
  if(S.sigOn && S.pal) S.pal.forEach(function(p){ const B=RULES.sigSub[p[0]]; if(B && ENG.files.mel[B.inst] && add.indexOf(B.inst)<0) add.push(B.inst); }); if(ENG.files.mel['별빛종'] && add.indexOf('별빛종')<0) add.push('별빛종');
  let L=[]; if(S.place==='refresh') L=lay.handpan?['핸드팬']:[]; else if(S.place==='lobby'){ const G=RULES.lobbyGen; L=G.melInsts.concat([G.arpInst,'패드','현','베이스']).filter(function(k, i, a){ return a.indexOf(k)===i && ENG.files.mel[k]; }); } else if((S.place==='public'||S.place==='room'||S.place==='lounge'||(S.place==='suite'&&S.gk)) && lay.gugak) L=(S.insts||M.insts).concat(Object.keys(ENG.files.mel).filter(function(k){ return M.insts.indexOf(k)<0 && k!=='핸드팬' && !side(k) && !M.note[k] && !RULES.points[k]; }));
  if(S.prog){ const q=progInsts(S); if(S.run) return q; q.forEach(function(k){ if(add.indexOf(k)<0) add.push(k); }); }
  L=L.filter(function(k){ return !genreOut(S, k); }); if(S.place!=='lobby' && S.place!=='refresh') L=liteKeep(melInsts(S), S).slice(); if(S.rhythm){ const K=RULES.band.kits.concat(bandMore(S)).filter(function(k){ return ENG.files.mel[k]; }); if(S.bgm) L.splice.apply(L, [2,0].concat(K)); else K.forEach(function(k){ L.push(k); }); }
  if(S.place!=='lobby') L.slice().forEach(function(k){ if(ORN[k] && ENG.files.mel[ORN[k]]) L.push(ORN[k]); });
  add.forEach(function(k){ if(L.indexOf(k)<0) L.push(k); }); return L; }
/* 이 자리에서 2분 넘게 안 쓴 악기는 내려놓음(다시 필요하면 다시 풂) */
function melPrune(list){ if(!ENG.ctx) return; const now=ENG.ctx.currentTime; ENG.melIdle=ENG.melIdle||{}; Object.keys(ENG.melState||{}).forEach(function(k){ if(ENG.melState[k]!=='done') return; if(list.indexOf(k)>=0){ delete ENG.melIdle[k]; return; }
    if(!ENG.melIdle[k]){ ENG.melIdle[k]=now; return; } if(now-ENG.melIdle[k]>(ENG.lite?30:RULES.melody.dropSec)){ if(ENG.real.notes) delete ENG.real.notes[k]; if(ENG.real.mel) delete ENG.real.mel[k]; ENG.melState[k]=null; delete ENG.melIdle[k]; } }); }
let melQ=Promise.resolve(); function melKick(list){ melPrune(list); list.forEach(function(inst){ if(ENG.files.mel[inst] && !ENG.melState[inst] && !(ENG.melWait && ENG.melWait[inst]>Date.now())){ ENG.melState[inst]='queued'; melQ=melQ.then(function(){ ENG.melState[inst]=null; return ensureMel(inst); }); } }); }

/* 자연음 고르기: 갈래 무게, 이름 힌트(낮 밝음, 흐림 밤 어둠), 방금 튼 것은 피함 */
function natPick(pool, light, weather, seedKey){ const R=RULES.refresh; let tot=0; const cand=[], X=Object.assign(natCtx(ENG.st), {light:light, weather:weather}); const dark=(light==='night'||light==='dusk'||weather==='cloudy'||weather==='rain');
  pool.forEach(function(p){ const L=ENG.files.nat[p[0]]||[]; L.forEach(function(e){ let w=p[1]/L.length; if(R.hint.bright.some(function(h){ return e.name.indexOf(h)>=0; })) w*=dark?0.4:1.6; if(R.hint.dark.some(function(h){ return e.name.indexOf(h)>=0; })) w*=dark?1.6:0.4; if((ENG.natHist||[]).indexOf(e)>=0) w*=0.1; if(e.bad) w=0; w*=natFit(e.name, X)*meW('nat', e.name)*meW('cat', p[0]); if(offlineNow() && !(e.file&&e.file.local)) w*=0.01; if(w>0){ cand.push([e,w]); tot+=w; } }); });
  if(!cand.length) return null; let r=Math.random()*tot; for(let i=0;i<cand.length;i++){ r-=cand[i][1]; if(r<=0) return cand[i][0]; } return cand[cand.length-1][0]; }
/* 녹음이 끝나면: 같은 갈래의 다른 녹음, 그 갈래에 하나뿐이면 지금 날씨 갈래 전체에서 */
function natNext(prev){ if(ENG.stay && prev) return prev; const S2=ENG.st||{}; const c=natCatOf(prev); const one=(c && (ENG.files.nat[c]||[]).filter(function(x){ return natFit(x.name, natCtx(S2))>0; }).length>1)?[[c,1]]:(S2.pool||[]); let e=natPick(one, S2.light, S2.weather)||natPick(S2.pool||[], S2.light, S2.weather); if(!e) e=prev; if(e && e!==prev){ ENG.natHist=(ENG.natHist||[]).concat([e]).slice(-4); ENG.log.push([Date.now(), '자연음', e.name]); } return e; }
function natCatOf(e){ let k=null; Object.keys(ENG.files.nat).forEach(function(c){ if(ENG.files.nat[c].indexOf(e)>=0) k=c; }); return k; }
function hasNat(pool){ return pool && pool.some(function(p){ return (ENG.files.nat[p[0]]||[]).length>0; }); }
/* 공용공간 바탕 넷: 갈래마다 한 녹음, 매시 바꿈 */
function maskEntry(k, hourKey){ const L=ENG.files.nat[k]; if(!L||!L.length) return null; let h=0; const s=hourKey+k; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return natFrom(L, ((h*2654435761)>>>0)/4294967296, null); }
/* 한 갈래 안에서 지금 맞는 녹음(무게대로). u 는 0~1 */
function natFrom(L, u, not){ const X=natCtx(ENG.st); let W=L.map(function(e){ return (e===not||e.bad)?0:natFit(e.name, X)*meW('nat', e.name)*((offlineNow() && !(e.file&&e.file.local))?0.01:1); }); let t=W.reduce(function(a,b){ return a+b; },0); if(!(t>0)){ if(not) return not; W=L.map(function(){ return 1; }); t=L.length; } let r=u*t; for(let i=0;i<L.length;i++){ r-=W[i]; if(r<=0 && W[i]>0) return L[i]; } return L[L.length-1]; }
/* 로비 다음 곡 */
function lobbyNext(prev){ const S=ENG.st||{}; let L=ENG.files.lobby[S.slot]||[]; if(!L.length){ L=[]; Object.keys(ENG.files.lobby).forEach(function(k){ L=L.concat(ENG.files.lobby[k]); }); } if(!L.length) return null; if(L.length===1) return L[0];
  ENG.lobbyI=(ENG.lobbyI==null?Math.floor(Math.random()*L.length):ENG.lobbyI+1)%L.length; let e=L[ENG.lobbyI]; if(e===prev) e=L[(ENG.lobbyI+1)%L.length]; return e; }

/* 핸드팬 패턴. 한 마디 = 0.5초 칸 여덟, 구절 = 네 마디. 첫 칸 딩(가장 낮은 중심음), 톤필드 세 음이 칸 자리를 돌고, 빈 칸에 가장자리 탁. 구절마다 톤필드 한 음만 바뀜 */
function hpScale(){ const H=RULES.refresh.handpan, K=ENG.key, F=ENG.frame; const sc=[]; for(let m=H.mlo;m<=H.mhi;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) sc.push(m); return sc; }
function hpPhrase(t0, out, db){ const P=RULES.refresh.handpan.pat, R=Math.random, sc=hpScale(); if(!sc.length) return 4; const K=ENG.key;
  let ding=sc[0]; for(let i=0;i<sc.length;i++){ if(((sc[i]-K)%12+12)%12===0){ ding=sc[i]; break; } }
  const field=sc.filter(function(m){ return m>ding+2 && m<=ding+P.span; }); if(!field.length) field.push(ding+12);
  let tf=ENG.hpField; if(!tf || tf.some(function(m){ return field.indexOf(m)<0; })){ tf=[]; const pool=field.slice(); while(tf.length<3 && pool.length){ tf.push(pool.splice(Math.floor(R()*pool.length),1)[0]); } }
  else { const k=Math.floor(R()*tf.length); const pool=field.filter(function(m){ return tf.indexOf(m)<0; }); if(pool.length) tf[k]=pool[Math.floor(R()*pool.length)]; }
  tf.sort(function(a,b){ return a-b; }); ENG.hpField=tf.slice();
  const ghost=ENG.real.notes&&ENG.real.notes['핸드팬탁']&&ENG.real.notes['핸드팬탁'].length; let last=0;
  for(let bar=0;bar<P.bars;bar++){ const tpl=P.tpl[Math.floor(R()*P.tpl.length)]; const used={0:1};
    const tb=t0+bar*8*P.slot; playNote('핸드팬', ding, P.vel.ding+R()*0.05, tb, out, db); last=tb;
    tpl.forEach(function(sl, q){ const m=tf[(q+bar)%tf.length]; used[sl]=1; playNote('핸드팬', m, P.vel.tone+R()*0.08, tb+sl*P.slot+(R()-0.5)*0.02, out, db); last=Math.max(last, tb+sl*P.slot); });
    if(ghost) for(let sl=1;sl<8;sl++){ if(used[sl] || R()>P.ghostP) continue; playNote('핸드팬탁', ding+12, P.vel.ghost+R()*0.06, tb+sl*P.slot+(R()-0.5)*0.015, out, db+P.ghostDb); } }
  ENG.counts.hp=(ENG.counts.hp||0)+1; ENG.hpWhen=(ENG.hpWhen||[]).concat([t0]).slice(-12); ENG.log.push([Date.now(), '핸드팬', NN_KO(ding)+' '+tf.map(NN_KO).join(' ')]);
  return P.bars*8*P.slot; }

/* 자리마다 소리 옮기기. engineApply 끝에서 부름 */
function spaceApply(S, now, off, tau, dt){ const N=ENG.N, tr=ENG.trims; const quick=tau<1, mv=now<(ENG.placeXf||0), qt=mv?1.1:0.05;
  fxApply(off?{}:S.fx, now, quick?0.05:Math.max(2, Math.min(12, tau/4)));
  /* 공용공간 바탕을 흘려 트는 녹음으로(있으면) */
  /* 리프레시룸 자연음 */
  if(!ENG.rbed){ ENG.rbed=new StreamBed(ENG.ctx, N.nat, RULES.refresh.loopXfade, natNext); ENG.lbed=new StreamBed(ENG.ctx, N.nat, RULES.lobby.xfade, lobbyNext); ENG.mbeds={}; }
  const rOn=!!S.pool && !S.mask && !off && S.natOn && hasNat(S.pool);
  if(rOn){ if((ENG.rbedKey!==S.bedKey && !(S.weather!=null && ENG.rbedWx!==S.weather && ENG.rbedPlace===S.place && now-(ENG.rbedAt||-999)<60 && now>ENG.fastUntil)) || !ENG.rbed.entry){ ENG.rbedWx=S.weather; ENG.rbedPlace=S.place; ENG.rbedAt=now; const e=natPick(S.pool, S.light, S.weather); if(e){ ENG.rbed.set(e, ENG.rbed.entry?(now<(ENG.fresh||0)+1?5:RULES.refresh.bedXfade):2); ENG.natHist=(ENG.natHist||[]).concat([e]).slice(-4); ENG.log.push([Date.now(), '자연음', e.name]); } ENG.rbedKey=S.bedKey; } }
  { const nv=rOn?(S.natMul==null?1:S.natMul)*Math.pow(10,((S.natDb==null?RULES.refresh.natDb:S.natDb)+tr.nature)/20):0; const wv=rOn && ENG.waveOn && waveKind(S)===ENG.waveOn; N.waveG.gain.setTargetAtTime(wv?nv:0, now, quick?0.1:1.2); ENG.rbed.to(wv?nv*Math.pow(10,RULES.wave.under/20):nv, quick?qt:3); } ENG.rbed.tick();
  lgTick(S, now, S.place==='lobby' && !off && S.genOn);
  /* 공용공간과 웰니스룸 바탕: 녹음이 있는 갈래는 흘려 틂 */
  Object.keys(RULES.masks).forEach(function(k){ const want=(S.mask&&S.mask[k])||0; const mk=(S.hourKey||'')+'|'+S.weather+'|'+S.place+'|'+natCtx(S).role+(ENG.maskSalt?'|'+ENG.maskSalt:''); const has=(ENG.files.nat[k]||[]).length>0; let B=ENG.mbeds[k];
    if(!has){ if(B) B.to(0, 1); return; } if(!B){ B=ENG.mbeds[k]=new StreamBed(ENG.ctx, N.nat, RULES.refresh.loopXfade, function(prev){ const L=ENG.files.nat[k]||[]; if(L.length<2) return prev; const e=natFrom(L, Math.random(), prev); if(e!==prev) ENG.log.push([Date.now(), '자연음', e.name]); return e; }); }
    const natG=(S.natOn&&!off)?(S.natMul==null?1:S.natMul)*Math.pow(10,tr.nature/20):0; const lg=(k==='fire')?Math.pow(10,tr.fire/20):1; const v=want*natG*lg;
    if(v>0.0005 && (B.mk!==mk || !B.entry || (ENG.files.nat[k].indexOf(B.entry)<0))){ B.mk=mk; const e=maskEntry(k, mk); if(e){ if(B.entry!==e) ENG.log.push([Date.now(), '자연음', e.name]); B.set(e, now<(ENG.fresh||0)+1?5:null); } } B.to(v, mv?1.1:((S.place==='room')?0.4:tau)); B.tick(); });
  /* 로비 */
  const lOn=(S.place==='lobby') && !off && S.lobbyOn; if(lOn && !ENG.lbed.entry){ const e=lobbyNext(null); if(e){ ENG.lbed.set(e, 2); ENG.log.push([Date.now(), '로비', e.name]); } }
  if(lOn && ENG.lbed.entry && ENG.lbed.lastLogged!==ENG.lbed.entry){ ENG.lbed.lastLogged=ENG.lbed.entry; if(ENG.lbed.started>1) ENG.log.push([Date.now(), '로비', ENG.lbed.entry.name]); }
  ENG.lbed.to(lOn?Math.pow(10,(tr.lobby||0)/20):0, quick?0.05:3); ENG.lbed.tick();
  /* 핸드팬: 마디 패턴(딩, 톤필드 세 음, 가장자리 탁) */
  if(S.place==='refresh' && !off && S.hpOn){ if(!ENG.hpNext || ENG.hpNext<now-5) ENG.hpNext=now+1.5;
    if(now>=ENG.hpNext-0.5){ let when=Math.max(now+0.1, ENG.hpNext); if(S.breathOn!==false){ const br=ENG.breathLog.filter(function(x){ return x.t>=when-0.02; })[0]; when=br?br.t:Math.max(when, ENG.breathNext||0); } const VG=vGroup(N.gate.handpan); const len=hpPhrase(when, VG.g, S.hpDb-6); VG.until=when+len+8; const P=RULES.refresh.handpan.pat; ENG.hpNext=when+len+P.rest[0]+Math.random()*(P.rest[1]-P.rest[0]); } }
  else ENG.hpNext=0;
  /* 심장 */
  if(!off && S.heart && S.heart.env>0.01){ const L=pick('sig','heart'); if(!ENG.hbNext || ENG.hbNext<now-2) ENG.hbNext=now+0.2;
    if(L.length && now>=ENG.hbNext-0.3){ const b=L[Math.floor(Math.random()*L.length)]; const when=Math.max(now+0.05, ENG.hbNext); oneShot(b, N.gate.heart, when, RULES.refresh.heartDb-6+20*Math.log10(S.heart.env), 0, 0); ENG.hbNext=when+60/S.heart.bpm; ENG.counts.hb=(ENG.counts.hb||0)+1; ENG.hbWhen=(ENG.hbWhen||[]).concat([when]).slice(-12); } }
  else ENG.hbNext=0; }
const NN_KO=function(m){ return ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][((m%12)+12)%12]+(Math.floor(m/12)-1); };
function logKeep(){ if(typeof window!=='undefined' && window.logKeepHook) window.logKeepHook(); }

/* 숨웨이브 바닥(드론, 패드, 숨 스웰): 녹음 파일은 흘려 틀고, 한 파일이 끝나면 같은 갈래의 다른 파일로 겹쳐 넘어감 */
const SWKEY={'드론':'drone','패드':'pad','스웰':'swell','먹먹':'muffle','우주':'cosmos','국악':'gugak'};
function swRec(k){ return !!(ENG.files.sw && ENG.files.sw[k] && ENG.files.sw[k].length); }
function swStream(k, v, now){ ENG.swb=ENG.swb||{}; ENG.swPick=ENG.swPick||{}; let B=ENG.swb[k]; if(!swRec(k)){ if(B){ B.to(0,1); B.tick(); } return; }
  const sh=((ENG.key-2+6+120)%12)-6, rate=Math.pow(2,sh/12);   /* 화음째 뽑은 옛 파일은 D. 다른 조는 높이를 옮김 */
  if(!B){ B=ENG.swb[k]=new StreamBed(ENG.ctx, (typeof bedOut==='function')?bedOut(k, k==='swell'?'breath':'sw'):(k==='swell'?ENG.N.breath:ENG.N.sw), RULES.sumwave.swap.xfade, function(prev){ const L=ENG.files.sw[k]; let e=ENG.swPick[k]; if(L.length>1){ let g=0; while(e===ENG.swPick[k] && g++<20) e=L[Math.floor(Math.random()*L.length)]; ENG.swPick[k]=e; ENG.log.push([Date.now(), '숨웨이브', e.name]); } const s2=((ENG.key-2+6+120)%12)-6; return bedWrap(e, Math.pow(2,s2/12)); }); }
  if(!ENG.swPick[k] || ENG.files.sw[k].indexOf(ENG.swPick[k])<0){ const L=ENG.files.sw[k]; ENG.swPick[k]=L[Math.floor(Math.random()*L.length)]; }
  if(v>0.0005) B.set(bedWrap(ENG.swPick[k], rate), B.entry?((ENG.harm&&ENG.harm.xf)||12):3);
  B.to(v, 1.5); B.tick(); }
/* 앰비언트 움직임: 숨웨이브 바닥에 아주 느린 필터 쓸림과 좌우 흐름(공용공간은 안 씀) */
function motionBuild(ctx, N){ N.mov=ctx.createBiquadFilter(); N.mov.type='lowpass'; N.mov.frequency.value=20000; N.mov.Q.value=0.9; N.sw.connect(N.mov); let last=N.mov;
  N.movLfo=ctx.createOscillator(); N.movLfo.frequency.value=1/RULES.motion.sweepSec; N.movDepth=ctx.createGain(); N.movDepth.gain.value=0; N.movLfo.connect(N.movDepth); N.movDepth.connect(N.mov.frequency); N.movLfo.start();
  if(ctx.createStereoPanner){ N.movPan=ctx.createStereoPanner(); N.panLfo=ctx.createOscillator(); N.panLfo.frequency.value=1/RULES.motion.panSec; N.panDepth=ctx.createGain(); N.panDepth.gain.value=0; N.panLfo.connect(N.panDepth); N.panDepth.connect(N.movPan.pan); N.panLfo.start(); N.mov.connect(N.movPan); last=N.movPan; }
  last.connect(N.musX); }
function motionApply(S, off, now){ const N=ENG.N, M=RULES.motion; const lay=(S&&S.lay)||{}; const k=(!off && S && S.motion)?S.motion:0; ENG.motionNow=k;
  const base=k>0?M.centerHz:20000, dep=(k>0 && !ENG.brFilt)?M.depthHz*k:0; if(!ENG.brFilt) N.mov.frequency.setTargetAtTime(base, now, 2); N.movDepth.gain.setTargetAtTime(dep, now, 2); if(N.panDepth) N.panDepth.gain.setTargetAtTime(M.pan*k, now, 2); }
