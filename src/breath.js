/* 호흡법: 호흡 앰비언트의 호흡법 전부(들숨, 들숨 뒤 멈춤, 날숨, 날숨 뒤 멈춤, 통로). 숨 스웰은 그 꼴대로 부풀고 가라앉고, 멈춤에서 머묾 */
RULES.breaths={
  basic:{ko:'기본 1:2', i:1, h1:0, o:2, h2:0, tech:'nose'},
  relax:{ko:'긴장 이완 2:4', i:2, h1:0, o:4, h2:0, tech:'nose'},
  deep:{ko:'명상 4:6', i:4, h1:0, o:6, h2:0, tech:'nose'},
  equal:{ko:'균등 4:4', i:4, h1:0, o:4, h2:0, tech:'nose'},
  coherent:{ko:'코히런트 5:5', i:5, h1:0, o:5, h2:0, tech:'nose'},
  resonance:{ko:'공명 호흡 4:6', i:4, h1:0, o:6, h2:0, tech:'nose'},
  resolips:{ko:'공명 입술 4:6', i:4, h1:0, o:6, h2:0, tech:'lips'},
  ujjayi:{ko:'우짜이 5:5', i:5, h1:0, o:5, h2:0, tech:'ujjayi'},
  bhramari:{ko:'브라마리 4:6 (허밍)', i:4, h1:0, o:6, h2:0, tech:'hum'},
  b57:{ko:'5:7 호흡', i:5, h1:0, o:7, h2:0, tech:'nose'},
  longout:{ko:'긴 날숨 4:8', i:4, h1:0, o:8, h2:0, tech:'nose'},
  b612:{ko:'2대1 입술 6:12', i:6, h1:0, o:12, h2:0, tech:'lips'},
  b478:{ko:'4-7-8', i:4, h1:7, o:8, h2:0, tech:'mouth'},
  box:{ko:'박스 4-4-4-4', i:4, h1:4, o:4, h2:4, tech:'nose'},
  in422:{ko:'들숨 멈춤 4-2-2', i:4, h1:2, o:2, h2:0, tech:'nose'},
  in42:{ko:'들숨 중심 4:2', i:4, h1:0, o:2, h2:0, tech:'nose'},
  in32:{ko:'빠른 들숨 3:2', i:3, h1:0, o:2, h2:0, tech:'nose'}};
/* 숨 스웰 세기: 호흡 앰비언트 AMB5_SWELL 그대로(CC11 바닥, 꼭대기, 곡선 지수). 소리 크기는 (값/꼭대기)^2 */
RULES.swell={ off:{ko:'끔', lo:96, hi:96, ex:1}, soft:{ko:'약하게', lo:36, hi:88, ex:1.2}, normal:{ko:'보통', lo:14, hi:100, ex:1.35, floorDb:-16}, strong:{ko:'과하게', lo:4, hi:115, ex:1.5, floorDb:-18},
  space:{public:'soft', refresh:'normal', room:'strong', lobby:'normal', lounge:'soft', suite:'normal'},
  filt:{lo:700, hi:7000, why:'앰비언트 움직임 층이 켜져 있으면 숨웨이브 바닥의 고음이 숨을 따라 열리고 닫힘(들숨 7000 Hz, 날숨 끝 700 Hz). 멈춤에서는 그 자리에 머묾'},
  why:'숨 스웰은 들숨에 부풀고 들숨 뒤 멈춤에서 꼭대기에 머물고, 날숨에 가라앉고 날숨 뒤 멈춤에서 바닥에 머묾. 웰니스룸은 과하게(바닥은 꼭대기보다 18 dB 아래에서 멈춰 스웰 줄이 끊기지 않음), 리프레시룸과 로비 보통(2026-12-04 리프레시룸은 깨어 있는 쪽으로 낮춤. 보통 바닥은 그대로면 꼭대기보다 34 dB 아래까지 내려가 숨줄이 끊겨 들려서 16 dB 아래에서 멈춤, 약하게는 원래 15.5 dB 아래), 공용공간 약하게' };
/* 통로마다 숨의 결: 우짜이는 숨소리(걸러 낸 잡음)가 숨을 따라, 허밍은 날숨에 생황 스웰, 입술은 높은 구름 스웰 */
RULES.breathTech={ nose:{ko:'코', swell:null}, mouth:{ko:'입', swell:null}, lips:{ko:'입술', swell:'구름높이'}, ujjayi:{ko:'목 숨소리', swell:null, air:-16}, hum:{ko:'허밍', swell:'생황'} };
/* 웰니스룸 여덟 조합: 호흡 앰비언트 AMB5_CATS 와 소리 묶음 AMB5_PAL */
RULES.breathCats={
  stable:{ko:'안정형', pad:'벨벳', drone:'물결', points:['방향','풍경']},
  tension:{ko:'잠재긴장형', pad:'아침', drone:'숨결', points:['싱잉볼','팀파니']},
  emotion:{ko:'정서저하형', pad:'구름', drone:'안개', points:['별빛종','하프']},
  recovery:{ko:'회복필요형', pad:'성층권', drone:'달빛', points:['팀파니','싱잉볼','방향']}};
RULES.comboBreath={BalanceA:['stable','equal'], BalanceB:['stable','coherent'], ReleaseA:['tension','coherent'], ReleaseB:['tension','resonance'], EmotionalA:['emotion','coherent'], EmotionalB:['emotion','b57'], RecoveryA:['recovery','resonance'], RecoveryB:['recovery','longout']};
/* 곁 포인트: 숨 자리에 놓는 울림 악기(호흡 앰비언트 곁 포인트 규칙) */
RULES.points={
  '싱잉볼':{at:'out', gap:[18,32], n:[1,1], deg:[0,7], db:-10, why:'날숨 첫머리, 중심음이나 5도'},
  '풍경':{at:'hold', gap:[22,40], n:[2,4], deg:null, db:-14, why:'멈춤 자리, 두세 음'},
  '팀파니':{at:'in', gap:[20,36], n:[1,1], deg:[0,7], db:-12, why:'들숨 첫머리, 중심음이나 5도'},
  '별빛종':{at:'peak', gap:[14,30], n:[1,2], deg:null, db:-16, why:'들숨 꼭대기, 한두 음'},
  '방향':{at:'rest', gap:[26,46], n:[2,3], deg:'chord', db:-12, why:'날숨 끝, 화음 음을 내려오며'},
  '하프':{at:'rest', gap:[30,52], n:[4,6], deg:'arp', db:-14, why:'날숨 끝, 화음 음 올림 펼침'}};

/* 알림 울림: 룸 세션 처음과 끝, 리프레시룸 장면이 바뀔 때. 재료가 있을 때만 */
RULES.marks={
  room:[{at:'start', inst:'범종', deg:0, db:-12, why:'세션 첫머리 낮은 중심음 한 번'}, {at:'end', inst:'띵샤', db:-10, before:8, why:'끝나기 8초 전 한 번'}],
  refresh:[{at:'scene', inst:'편경', deg:0, db:-16, why:'장면이 바뀔 때 중심음 한 번'}]};
function marksTick(S, now, off){ const L=RULES.marks[S.place]; const M=ENG.mk||(ENG.mk={}); if(!L || off){ M.room=null; return; }
  const ring=function(x){ const set=ENG.real.notes&&ENG.real.notes[x.inst]; if(!set||!set.length) return; const C=RULES.melody.note[x.inst]; let m=set[0].m;
    if(!C.unp && x.deg!=null){ const r=noteRange(x.inst); for(let q=r.lo;q<=r.hi;q++){ if(((q-ENG.key-x.deg)%12+12)%12===0){ m=q; break; } } }
    playNote(x.inst, m, 0.6, now+0.1, ENG.N.sig, x.db-6); ENG.log.push([Date.now(), '알림 울림', x.inst]); };
  L.forEach(function(x){
    if(x.at==='start'){ const run=(S.roomT!=null); if(run && !M.room) ring(x); M.room=run?(M.room||{t:now}):null; }
    else if(x.at==='end'){ if(S.roomT!=null && S.roomLen && S.roomT>=S.roomLen-x.before && M.room && !M.room.end){ M.room.end=1; ring(x); } }
    else if(x.at==='scene'){ const k=S.scene&&(S.scene.id||S.scene.key||S.scene.ko); if(k && M.scene && M.scene!==k) ring(x); if(k) M.scene=k; } }); }

function brOf(S){ if(S.br) return S.br; const b=S.breath||[5,5]; return {ko:'들숨 '+b[0]+' 날숨 '+b[1], i:b[0], h1:0, o:b[1], h2:0, tech:'nose'}; }
function brShape(m, t){ if(t<m.i) return 0.5-0.5*Math.cos(Math.PI*t/m.i); t-=m.i; if(t<m.h1) return 1; t-=m.h1; if(t<m.o) return 0.5+0.5*Math.cos(Math.PI*t/m.o); return 0; }
function brGain(sh, D){ const cc=D.lo+(D.hi-D.lo)*Math.pow(sh, D.ex); const g=Math.pow(cc/D.hi, 2); return D.floorDb!=null?Math.max(g, Math.pow(10, D.floorDb/20)):g; }
/* 한 숨씩 예약. 목표 숨이 바뀌면 숨마다 0.25초씩 다가감(룸 세션은 처음부터 그 숨) */
function breathTick(S, now, off){ const N=ENG.N; if(!S.breath && !S.br){ soulFlat(now); return; } if(LEAD.live){ if(off || RULES.lead.places.indexOf(S.place)<0) leadEnd(); else return; } if(ENG.lead && (off || RULES.lead.places.indexOf(S.place)<0)) ENG.lead=null; try{ swbTick(S, now, off); }catch(err){} const tgt=brOf(S); const D=RULES.swell[S.swellDepth||'normal']||RULES.swell.normal;
  if(!isFinite(ENG.breathNext) || !ENG.breathNext || ENG.breathNext<now-1) ENG.breathNext=Math.max(now+0.1, (ENG.breathEnd||0)+0.01);
  const bkey=S.place+'|'+(S.combo?S.combo.id:'')+'|'+(S.place==='room'&&S.roomT!=null)+(PROG.cur&&PROG.cur.P.sig?'|'+PROG.cur.id+PROG.cur.seed:''); if(ENG.breathKey!==bkey || !ENG.brCur){ ENG.breathKey=bkey; if(!ENG.lead) ENG.brCur=Object.assign({}, tgt); }
  const filt=!off && S.motion>0 && S.place!=='public' && S.breathOn!==false;
  while(ENG.breathNext<now+0.6){ const c=ENG.brCur; if(ENG.lead){ const L=leadNext(tgt); c.i=L.i; c.h1=L.h1; c.o=L.o; c.h2=L.h2; } else ['i','h1','o','h2'].forEach(function(k){ const d=(tgt[k]||0)-(c[k]||0); c[k]=(c[k]||0)+Math.max(-0.25, Math.min(0.25, d)); }); c.tech=tgt.tech; c.ko=tgt.ko;
    const C=c.i+c.h1+c.o+c.h2; if(!(C>1.5)){ ENG.brCur=Object.assign({}, tgt); break; } const t0=ENG.breathNext;
    const K=Math.max(24, Math.round(C*8)), gc=new Float32Array(K), fc=new Float32Array(K); const F=RULES.swell.filt;
    for(let j=0;j<K;j++){ const sh=brShape(c, C*j/(K-1)); gc[j]=brGain(sh, D); fc[j]=F.lo*Math.pow(F.hi/F.lo, sh); }
    try{ const g=N.breath.gain; if(g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(t0); g.setValueCurveAtTime(gc, t0, C-0.004); }catch(err){ try{ N.breath.gain.cancelScheduledValues(now); N.breath.gain.setValueAtTime(gc[0], now); }catch(e2){} ENG.breathNext=now+0.3; ENG.breathEnd=now; ENG.breathLog=[]; break; }
    soulCurve(S, c, t0, C, off);
    if(filt){ try{ const f=N.mov.frequency; if(f.cancelAndHoldAtTime) f.cancelAndHoldAtTime(t0); f.setValueCurveAtTime(fc, t0, C-0.004); ENG.brFilt=true; }catch(err){} }
    if(N.air && S.airOn){ try{ const ag=N.air.gain; const ac=new Float32Array(K); const amp=Math.pow(10,(RULES.breathTech.ujjayi.air||-16)/20); for(let j=0;j<K;j++){ const t=C*j/(K-1); const sh=brShape(c, t); const breathing=(t<c.i)||(t>=c.i+c.h1 && t<c.i+c.h1+c.o); ac[j]=amp*(breathing?(0.35+0.65*Math.sin(Math.PI*Math.min(1, (t<c.i?t/c.i:(t-c.i-c.h1)/c.o)))):0.02)*(0.6+0.4*sh); } if(ag.cancelAndHoldAtTime) ag.cancelAndHoldAtTime(t0); ag.setValueCurveAtTime(ac, t0, C-0.004); }catch(err){} }
    ENG.breathEnd=t0+C; ENG.breathLog.push({t:t0, i:c.i, h1:c.h1, o:c.o, h2:c.h2, a:c.i, b:c.h1+c.o+c.h2}); if(ENG.breathLog.length>40) ENG.breathLog.shift(); ENG.breathNext=t0+C;
    if(!off) pointsAtBreath(S, t0, c); if(!off && !c.h1 && !c.h2) swbCycle(c, t0, C); }
  if(!filt && ENG.brFilt){ try{ N.mov.frequency.cancelScheduledValues(now); N.mov.frequency.setValueAtTime(N.mov.frequency.value, now); }catch(err){} ENG.brFilt=false; } }
function breathPhase(){ if(!ENG.ctx) return null; const now=ENG.ctx.currentTime; for(let i=ENG.breathLog.length-1;i>=0;i--){ const x=ENG.breathLog[i]; const C=x.i+x.h1+x.o+x.h2; if(now>=x.t && now<x.t+C){ let u=now-x.t;
      if(u<x.i) return {ph:'들숨', u:u/x.i, left:x.i-u, sh:brShape(x,u)}; if(u<x.i+x.h1) return {ph:'멈춤', u:1, left:x.i+x.h1-u, sh:1}; if(u<x.i+x.h1+x.o) return {ph:'날숨', u:(u-x.i-x.h1)/x.o, left:x.i+x.h1+x.o-u, sh:brShape(x,u)}; return {ph:'멈춤', u:0, left:C-u, sh:0}; } } return null; }
/* 우짜이 숨소리: 걸러 낸 잡음 한 고리를 숨 곡선으로 */
function airBuild(ctx, N){ N.air=ctx.createGain(); N.air.gain.value=0; const b=mkBuf(ctx, 6, 2, function(d, sr, c){ const R=rngOf(331+c); noiseFill(d, R, 2600, 380, sr); }); const s=ctx.createBufferSource(); s.buffer=b; s.loop=true; const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=900; bp.Q.value=0.7; s.connect(bp); bp.connect(N.air); N.air.connect(N.musX); s.start(); }
/* 곁 포인트 놓기: 숨 하나를 예약할 때 그 숨의 자리(들숨 첫머리, 꼭대기, 멈춤, 날숨 첫머리, 날숨 끝)에 */
function pointsAtBreath(S, t0, c){ if(!S.points || !S.points.length) return; ENG.ptNext=ENG.ptNext||{}; const K=ENG.key, F=ENG.frame, tr=ENG.trims;
  const spots={in:t0, peak:t0+c.i*0.9, hold:(c.h1>0?t0+c.i:(c.h2>0?t0+c.i+c.h1+c.o:null)), out:t0+c.i+c.h1, rest:t0+c.i+c.h1+c.o*0.75};
  S.points.forEach(function(nm){ const P=RULES.points[nm]; const when=spots[P.at]; if(when==null) return; if((ENG.ptNext[nm]||0)>when) return; if(ENG.ptLast && when-ENG.ptLast<3.5) return;
    const C=RULES.melody.note[nm]; if(!C) return; const sc=[]; for(let m=C.lo;m<=C.hi;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) sc.push(m); if(!sc.length) return;
    let notes=[]; const n=P.n[0]+Math.floor(Math.random()*(P.n[1]-P.n[0]+1));
    if(Array.isArray(P.deg)){ const want=P.deg[Math.floor(Math.random()*P.deg.length)]; const cand=sc.filter(function(m){ return ((m-K)%12+12)%12===want; }); notes=[cand.length?cand[Math.floor(Math.random()*cand.length)]:sc[0]]; }
    else if(P.deg==='chord' || P.deg==='arp'){ const ch=[0,4,7,11].map(function(x){ return x; }); const tri=sc.filter(function(m){ const p=((m-K)%12+12)%12; return p===0||p===7||F.indexOf(p)===2||F.indexOf(p)===4; }); const pool=tri.length?tri:sc; let i0=P.deg==='chord'?pool.length-1:0; for(let q=0;q<n && i0>=0 && i0<pool.length;q++){ notes.push(pool[i0]); i0+=(P.deg==='chord'?-1:1); } }
    else { let i=Math.floor(Math.random()*sc.length); for(let q=0;q<n;q++){ notes.push(sc[Math.max(0,Math.min(sc.length-1,i))]); i+=[-2,-1,1,2][Math.floor(Math.random()*4)]; } }
    const stepT=(P.deg==='arp')?0.18:(P.deg==='chord'?0.6:0.9);
    notes.forEach(function(m, q){ playNote(nm, m, 0.45+Math.random()*0.15, when+q*stepT, ENG.N.gate.points, P.db-6); });
    ENG.ptNext[nm]=when+P.gap[0]+Math.random()*(P.gap[1]-P.gap[0]); ENG.ptLast=when; ENG.counts.pt=(ENG.counts.pt||0)+1; ENG.log.push([Date.now(), '곁 포인트', nm]); }); }

/* 호흡 앰비언트의 호흡 여덟(안정형 잠재긴장형 정서저하형 회복필요형 A B). 숨, 패드와 드론 갈래, 곁 포인트를 한 번에 */
function brCombo(S, id, lay, depth){ const cb=RULES.comboBreath[id]||RULES.comboBreath.BalanceB; const bk=cb[1]; S.br=Object.assign({key:bk, combo:id}, RULES.breaths[bk]); S.breath=[S.br.i, S.br.o]; S.cat=cb[0]; const CT=RULES.breathCats[cb[0]];
  S.bedPref={pad:CT.pad, drone:CT.drone, swell:RULES.breathTech[S.br.tech].swell}; S.points=(lay&&lay.points)?CT.points.slice():[]; S.swellDepth=depth; S.airOn=(S.br.tech==='ujjayi'); }

/* 로직에서 숨 모양을 구운 스웰(숨웨이브/스웰숨/패치_숨_음): 과하게(AMB5 strong) 의 숨 다섯(4:4 5:5 4:6 5:7 4:8), 조 E D C A 의 스웰 음.
   파일은 두 숨 길이(숨 시작이 0초). 숨마다 그 숨 하나를 숨 시작에 맞춰 틂(30 ms 겹침). 맞는 파일이 없으면 엔진이 길게 뽑은 음에 숨을 입힘 */
RULES.swellBake={ depth:'strong', why:'숨 모양을 로직 CC11(생황은 CC1)로 구운 스웰. 과하게, 숨 다섯, 조 E D C A 에서 씀. 그 밖은 엔진이 숨을 입힘' };
function swbPlan(S, off){ const F=ENG.files; if(off || ENG.lead || S.breathOn===false || !S.swOn || !F || !F.swb || !S.br || (S.swellDepth||'normal')!==RULES.swellBake.depth) return null; const pt=ENG.bedP&&ENG.bedP.swell; const P=pt&&F.swb[pt]; const sk=S.br.key; const L=P&&P[sk]; if(!L) return null;
  const V=RULES.harmony.voice.swell; let base=V.lo; while(((base-ENG.key)%12+12)%12!==0) base++; const notes=V.iv.map(function(d){ return base+d; }); if(notes.some(function(m){ return !L[m]; })) return null;
  return {key:pt+'|'+sk+'|'+notes.join(','), patch:pt, shape:sk, notes:notes, ents:notes.map(function(m){ return L[m]; }), i:S.br.i, C:S.br.i+(S.br.h1||0)+S.br.o+(S.br.h2||0)}; }
function swbTick(S, now, off){ const pl=swbPlan(S, off); ENG.swbBuf=ENG.swbBuf||{};
  if(!pl){ if(ENG.swbOn){ ENG.swbOn=false; ENG.swbKey=null; ENG.log.push([Date.now(), '숨 스웰', '엔진이 숨을 입힘']); } ENG.swbPl=null; return; }
  const bc=ENG.brCur; const same=!!bc && Math.abs(bc.i-S.br.i)<0.02 && Math.abs(bc.o-S.br.o)<0.02 && !(bc.h1>0.01) && !(bc.h2>0.01);
  const ready=same && pl.ents.every(function(e){ return ENG.swbBuf[e.path] && ENG.swbBuf[e.path]!=='loading'; });
  pl.ents.forEach(function(e){ if(!ENG.swbBuf[e.path]){ ENG.swbBuf[e.path]='loading'; e.file.arrayBuffer().then(function(ab){ return ENG.ctx.decodeAudioData(ab); }).then(function(b){ ENG.swbBuf[e.path]=b; }).catch(function(){ ENG.swbBuf[e.path]=null; delete ENG.swbBuf[e.path]; }); } });
  ENG.swbPl=ready?pl:null; if(ready && (!ENG.swbOn || ENG.swbKey!==pl.key)){ ENG.swbOn=true; ENG.swbKey=pl.key; ENG.log.push([Date.now(), '숨 스웰', '구운 숨 '+pl.patch+' '+pl.shape]); } else if(!ready && ENG.swbOn){ ENG.swbOn=false; ENG.swbKey=null; ENG.log.push([Date.now(), '숨 스웰', '숨이 바뀌는 중, 엔진이 숨을 입힘']); } }
function swbCycle(c, t0, C){ const pl=ENG.swbPl; if(!ENG.swbOn || !pl || Math.abs(pl.C-C)>0.02 || Math.abs(pl.i-c.i)>0.02) return false; const ctx=ENG.ctx, R=RULES.sumwave.rel; ENG.swbK=(ENG.swbK||0)^1; const X=0.03;
  pl.ents.forEach(function(e){ const b=ENG.swbBuf[e.path]; if(!b || b==='loading') return; const off=Math.min(ENG.swbK*C, Math.max(0, b.duration-C)); const s=ctx.createBufferSource(); s.buffer=b; const g=ctx.createGain(); const lv=Math.pow(10,R.swell/20)/Math.sqrt(pl.ents.length)*(e.norm||1);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(lv, t0+X); g.gain.setValueAtTime(lv, t0+C-0.005); g.gain.linearRampToValueAtTime(0, t0+C+X); s.connect(g); g.connect(ENG.N.sw); s.start(t0, off, C+X); s.stop(t0+C+X+0.05); });
  return true; }
/* 신스 바닥과 국악기 바닥 섞기(형 2026-12-04 "우주 느낌 나는 건 패드가 50% 까지, 덜한 건 20% 까지. 국악기가 그 위에서 드론이든 호흡 스웰이든") */
RULES.blend={ synthLo:0.2, synthHi:0.5, cosmosFull:0.7, breathP:0.5, why:'신스 바닥(드론 패드 스웰) 몫은 우주 느낌(우주 효과 세기, 0.7 이면 다) 따라 20% 에서 50%, 나머지는 국악기 바닥(해금 대금 세피리 훈, 아쟁 생황). 우주 장면 바닥이 걸리면 50%. 국악기 바닥은 몇 분마다 숨 스웰(숨 따라 부풂)과 드론(고르게) 가운데 하나로, 공용공간은 드론만. 크기는 몫의 제곱근' };
