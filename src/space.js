/* 자리마다 판단: 리프레시룸, 로비, 날씨 효과. resolve 가 부름(순수 함수) */
const plin=function(pts, x){ if(x<=pts[0][0]) return pts[0][1]; for(let i=1;i<pts.length;i++){ if(x<=pts[i][0]){ const a=pts[i-1], b=pts[i]; return a[1]+(b[1]-a[1])*(x-a[0])/Math.max(1e-9,b[0]-a[0]); } } return pts[pts.length-1][1]; };
/* 날씨와 빛이 주는 효과 세기 */
function fxWeather(weather, light){ const F=RULES.fx; const o={muffle:0, cosmos:0, warp:0}; const w=F.weather[weather]||{}; Object.keys(w).forEach(function(k){ o[k]=Math.max(o[k], w[k]); }); if(light==='night') Object.keys(F.night).forEach(function(k){ o[k]=Math.max(o[k], F.night[k]); }); return o; }
/* 장면: 한 시간 안의 분(소수)으로 */
function sceneOf(mInHour, strength){ const R=RULES.refresh; const k=(R.strength[strength]||R.strength.normal).k; const sc=R.scenes.filter(function(s){ return mInHour>=s.a && mInHour<s.b; })[0]||R.scenes[0];
  const c=function(nm){ return Math.min(1, plin(R.curve[nm], mInHour)*k); };
  const hu=Math.max(0, Math.min(1, (mInHour-25)/10)); return {id:sc.id, ko:sc.ko, a:sc.a, b:sc.b, muffle:c('muffle'), cosmos:c('cosmos'), warp:c('warp'), heart:Math.min(1, plin(R.curve.heart, mInHour)), bpm:R.heart.from+(R.heart.to-R.heart.from)*hu}; }
/* 이 시각의 자연음 갈래 무게 */
function natPool(weather, light, summer, bugs){ const R=RULES.refresh; let p=(R.pool[weather]||R.pool.clear).map(function(x){ return x.slice(); }); if(summer && light==='day' && (weather==='clear'||weather==='cloudy')) p=p.concat(R.summerPool.map(function(x){ return x.slice(); })); if((light==='dusk'||light==='night') && weather!=='rain' && weather!=='snow') p=p.concat(R.nightPool.filter(function(x){ return x[0]!=='insects' || bugs!==false; }).map(function(x){ return x.slice(); })); const o={}; p.forEach(function(x){ o[x[0]]=(o[x[0]]||0)+x[1]; }); return Object.keys(o).map(function(k){ return [k, o[k]]; }); }

function refreshState(S, inp, W, L, G, date, min, lay){ const R=RULES.refresh; const why=S.why; const ops=inp.ops||{};
  S.mode={id:'refresh', ko:'리프레시룸', role:'refresh'}; S.dayKey=ymd(date);
  for(let i=why.length-1;i>=0;i--) if(why[i][0]==='바탕') why.splice(i,1);
  const hrs=ops.refreshHours||R.hours; const a=hm(hrs[0]), b=hm(hrs[1]);
  const doff=(!inp.always && (ops.refreshDayOff!=null?ops.refreshDayOff:R.dayOff))?dayOff(date, ops):null;
  if(!inp.always && (doff || min<a || min>=b)){ S.off=true; S.dba=null; S.density=0; S.natMul=0; S.ambMul=0; if(doff){ S.dayOff=doff; why.unshift(['날', doff]); } else why.unshift(['시간', '운영 '+hrs[0]+'~'+hrs[1]+' 밖이라 정지']); return S; }
  S.dba=RULES.level.mask.normal; S.natMul=1; S.ambMul=1; S.natOn=!!lay.nature; S.mask=null;
  S.pool=natPool(inp.weather, S.light, !!G.summer, !!G.insect); S.natDb=R.natDb; S.bedKey=S.hourKey+'|'+inp.weather;
  brCombo(S, (inp.breathKey&&RULES.comboBreath[inp.breathKey])?inp.breathKey:'ReleaseB', lay, inp.swell||RULES.swell.space.refresh);
  if(S.bedPref) S.bedPref={swell:S.bedPref.swell};   /* 리프레시룸 패드와 드론은 자리 묶음(RULES.harmony.placeBed.refresh)에서, 상태 여덟 표는 웰니스룸 몫 */
  S.swBus=R.swBus; S.swOn=!!lay.sumwave; S.gk=null;
  S.hpOn=!!lay.handpan; S.hpDb=R.handpanDb;
  S.density=lay.signal?R.sigPerMin*W.sigMul:0; S.sigOn=S.density>0;
  const mh=date.getMinutes()+date.getSeconds()/60; const sc=sceneOf(mh, inp.strength||'normal'); S.scene=sc;
  const wf=fxWeather(inp.weather, S.light); const sf=lay.scene?sc:{muffle:0, cosmos:0, warp:0}; const wfx=lay.wfx?wf:{muffle:0, cosmos:0, warp:0};
  S.fx={muffle:Math.max(sf.muffle, wfx.muffle), cosmos:Math.max(sf.cosmos, wfx.cosmos), warp:Math.max(sf.warp, wfx.warp)};
  S.heart=(lay.heart && lay.scene)?{env:sc.heart, bpm:sc.bpm}:null; S.motion=lay.motion?RULES.motion.space.refresh:0;
  why.unshift(['리프레시룸', R.why]);
  why.push(['자연음', S.pool.map(function(p){ return RULES.nat[p[0]]+' '+p[1]; }).join(', ')+'. 매시 정각에 새 녹음']);
  if(lay.scene) why.push(['장면', sc.ko+' ('+sc.a+'~'+sc.b+'분). '+(inp.strength?R.strength[inp.strength].ko:'보통')+(sc.heart>0.01?', 심장 '+sc.bpm.toFixed(1)+' bpm':'')]);
  const fxs=['muffle','cosmos','warp'].filter(function(k){ return S.fx[k]>0.01; }).map(function(k){ return ({muffle:'먹먹',cosmos:'우주',warp:'뒤틀림'})[k]+' '+S.fx[k].toFixed(2); }); why.push(['효과', fxs.length?fxs.join(', '):'없음']);
  if(lay.handpan) why.push(['핸드팬', R.handpan.why]);
  why.push(['숨', S.br.ko+', 스웰 '+RULES.swell[S.swellDepth].ko+(S.points.length?', 곁 포인트 '+S.points.join(' '):'')]);
  return S; }

function lobbyState(S, inp, date, min, lay){ const why=S.why; S.mode={id:'lobby', ko:'로비', role:'lobby'};
  for(let i=why.length-1;i>=0;i--) if(why[i][0]!=='날') why.splice(i,1);
  const doff=inp.always?null:dayOff(date, inp.ops); const a=hm(RULES.modes[0].from), b=hm(RULES.modes[RULES.modes.length-1].to);
  if(!inp.always && (doff || min<a || min>=b)){ S.off=true; S.dba=null; S.natMul=0; S.ambMul=0; S.density=0; if(doff) S.dayOff=doff; why.unshift(['로비', doff?doff+'. 쉬는 날':'운영 '+RULES.modes[0].from+'~'+RULES.modes[RULES.modes.length-1].to+' 밖이라 정지']); return S; }
  const sl=RULES.lobby.slots.filter(function(s){ return min>=hm(s[1]) && min<hm(s[2]==='24:00'?'23:59':s[2])+(s[2]==='24:00'?1:0); })[0]||RULES.lobby.slots[0];
  const LG=RULES.lobbyGen; S.slot=sl[0]; S.dba=LG.dba; S.lobbyOn=!!lay.music; S.chimeOn=!!lay.chime;
  S.genOn=!!lay.gen; S.lgMode=S.harm.mode; S.natOn=!!lay.nature; S.pool=natPool(inp.weather, S.light, false, false); S.natDb=LG.nature; S.bedKey=S.hourKey+'|'+inp.weather; S.mask=null;
  S.swOn=!!lay.sumwave; S.swBus=LG.swBus; S.breath=[5,5]; brCombo(S, (inp.breathKey&&RULES.comboBreath[inp.breathKey])?inp.breathKey:'BalanceB', {points:false}, inp.swell||RULES.swell.space.lobby); S.natMul=1; S.ambMul=1; S.fx={muffle:0, cosmos:lay.gen?LG.cosmos:0, warp:0}; S.motion=lay.motion?LG.motion:0;
  why.unshift(['로비', lay.gen?LG.why:RULES.lobby.why]); why.push(['시간대', sl[0]+' ('+sl[1]+'~'+sl[2]+'), '+harmName(S.harm)+(lay.music?', 곡 폴더 '+sl[0]:'')]); return S; }

/* 라운지 */
function loungeState(S, inp, date, min, lay){ const why=S.why, R=RULES.lounge; S.mode={id:'lounge', ko:'라운지', role:'lounge'}; for(let i=why.length-1;i>=0;i--) if(['날','조'].indexOf(why[i][0])<0) why.splice(i,1);
  const doff=inp.always?null:dayOff(date, inp.ops), a=hm(RULES.modes[0].from), b=hm(RULES.modes[RULES.modes.length-1].to); S.dayKey=ymd(date);
  if(!inp.always && (doff || min<a || min>=b)){ S.off=true; S.dba=null; S.natMul=0; S.ambMul=0; S.density=0; if(doff) S.dayOff=doff; why.unshift(['라운지', doff?doff+'. 쉬는 날':'운영 '+RULES.modes[0].from+'~'+RULES.modes[RULES.modes.length-1].to+' 밖이라 정지']); return S; }
  S.dba=RULES.level.mask.normal; S.natMul=1; S.ambMul=1; S.natOn=!!lay.nature; S.mask=null; S.pool=(R.pool[inp.weather]||R.pool.clear).map(function(x){ return x.slice(); }); S.natDb=R.natDb; S.bedKey=S.hourKey+'|'+inp.weather;
  brCombo(S, (inp.breathKey&&RULES.comboBreath[inp.breathKey])?inp.breathKey:'BalanceB', {points:false}, inp.swell||RULES.swell.space.lounge); S.bedPref=null; S.points=[];
  S.swOn=!!lay.sumwave; S.swBus=R.swBus; S.insts=S.insts.filter(function(k){ return R.insts.indexOf(k)>=0; }); if(!S.insts.length) S.insts=R.insts.slice(); S.gk=lay.gugak?R.gap.slice():null; S.gkDb=R.gkDb; S.rhythm=!!(lay.gugak && bandUse(S, lay)); S.density=0; S.sigOn=false; S.fx={muffle:0, cosmos:0, warp:0}; S.motion=RULES.motion.space.lounge;
  why.unshift(['라운지', R.why]); why.push(['자연음', S.pool.map(function(p){ return RULES.nat[p[0]]+' '+p[1]; }).join(', ')]); return S; }
/* 룸: 쉼, 집중, 잠 */
function suiteState(S, inp, G, date, min, lay){ const why=S.why, id=RULES.suite.modes[inp.suite]?inp.suite:'rest', M=RULES.suite.modes[id]; const t=Math.max(0, inp.suiteT||0)/60; S.mode={id:id, ko:'룸, '+M.ko, role:M.role||'suite'}; S.suite=id; S.suiteMin=t; S.dayKey=ymd(date); for(let i=why.length-1;i>=0;i--) if(['날','조'].indexOf(why[i][0])<0) why.splice(i,1);
  const u=M.fadeMin?smooth(t/M.fadeMin):0; S.dba=M.dba+(M.dbaEnd!=null?(M.dbaEnd-M.dba)*u:0); if(M.tone) S.tone=Math.min(S.tone, M.tone[0]*Math.pow(M.tone[1]/M.tone[0], u));
  S.natMul=1; S.ambMul=1; S.natOn=!!lay.nature; S.mask=null; S.pool=M.pool?(M.pool[inp.weather]||M.pool.clear).map(function(x){ return x.slice(); }):natPool(inp.weather, S.light, !!G.summer, !!G.insect); S.natRole=M.role||null; S.natDb=M.natDb; S.bedKey=((id==='sleep')?'잠':S.hourKey)+'|'+inp.weather+'|'+id; if(id==='sleep') S.chimeOn=false;
  brCombo(S, (inp.breathKey&&RULES.comboBreath[inp.breathKey])?inp.breathKey:M.breath, lay, inp.swell||M.swell); S.bedPref=null; S.points=lay.points?M.points.slice():[];
  S.swOn=!!lay.sumwave; S.swBus=M.swBus; S.density=0; S.sigOn=false; S.gk=(lay.gugak && M.gap && (!M.melMin || t<M.melMin))?M.gap.slice():null; S.gkDb=M.gkDb; if(M.insts){ S.insts=S.insts.filter(function(k){ return M.insts.indexOf(k)>=0; }); if(!S.insts.length) S.insts=M.insts.slice(); }
  const wf=(id==='rest'&&lay.wfx)?fxWeather(inp.weather, S.light):{muffle:0, cosmos:0, warp:0}; S.fx={muffle:wf.muffle, cosmos:Math.max(wf.cosmos, M.cosmos||0), warp:0}; S.motion=M.motion;
  why.unshift(['룸', M.ko+': '+M.why]); why.push(['크기', S.dba.toFixed(1)+' dBA'+(M.fadeMin?', '+Math.floor(t)+'분째':'')]); why.push(['자연음', S.pool.map(function(p){ return RULES.nat[p[0]]+' '+p[1]; }).join(', ')]); return S; }
/* 판단 끝에 얹는 것: 비 세기, 사람 수, 달 자리 */
function resolve(inp){ const P=RULES.people; const n=(inp.people!=null && isFinite(inp.people))?Math.max(0, +inp.people):null; let crowd=inp.crowd; const cap=P.cap[inp.place];
  if(n!=null && cap){ const r=n/((inp.cap>0)?inp.cap:cap); crowd=r<P.quiet?'quiet':(r<P.busy?'normal':'busy'); }
  const bg=!!BG.cur && inp.place==='lounge' && !PROG.cur; const S=resolveCore(Object.assign({}, inp, {crowd:crowd}, bg?{always:true}:{})); if(bg) bgmState(S, inp); else if(PROG.cur && S.place==='suite') progState(S, inp.layers||{}); else if(PICK.sp && ['public','lounge','room','suite'].indexOf(S.place)>=0){ S.mel=PICK.sp; if(RULES.mels[PICK.sp].none){ S.gk=null; S.rhythm=false; S.mel=''; } } S.mm=inp.mm; S.people=n;
  if(!S.off){ if((S.place==='lobby'||S.place==='lounge') && !S.bgm && P.crowdDb[crowd]) S.dba=Math.min(RULES.level.cap, S.dba+P.crowdDb[crowd]);
    if(n!=null && cap) S.why.push(['사람', n+'명이라 '+({quiet:'한산',normal:'보통',busy:'혼잡'})[crowd]]);
    if(n!=null && cap) S.fill=Math.min(1.2, n/((inp.cap>0)?inp.cap:cap));
    if(n===0 && S.place==='lounge' && SENSOR.seen!==undefined && Date.now()-SENSOR.seen>P.loungeEmptyMin*60000){ S.empty=true; S.dba+=P.emptyDb; S.gkHold=true; S.why.push(['사람', '3분 넘게 비어서 작게 기다림']); } else if(n!=null && S.place==='lounge') S.empty=false;
    if(n!=null && P.rooms.indexOf(S.place)>=0){ S.empty=(n===0); if(S.empty){ S.dba+=P.emptyDb; S.ambMul=(S.ambMul==null?1:S.ambMul)*P.emptyAmb; S.gk=null; S.hpOn=false; } S.why.push(['사람', n?n+'명':'아무도 없음. 작게 기다림']); } }
  /* 내 소리: 바닥, 호흡, 앰비언트, 울림을 따로 켜고 끔 */
  { const lay=inp.layers||{}; S.bedOn=!!lay.sumwave; S.breathOn=lay.breath!==false; S.resoOn=!!lay.reso; S.ambOn=lay.amb!==false; if(!S.off){ S.swOn=S.bedOn||(S.breathOn && lay.breath!=null); const a=inp.amb||0, k=S.ambOn?(a<0?Math.pow(10,a/12):1):0; const f=Object.assign({muffle:0, cosmos:0, warp:0}, S.fx||{}); if(S.fx||a>0){ f.muffle*=k; f.warp*=k; f.cosmos=Math.min(1, f.cosmos*k+(S.ambOn&&a>0?a/12*0.55:0)); S.fx=f; } S.motion=(S.motion||0)*k; } }
  if(S.run||S.hush||S.noise||S.song||S.bgm){ S.swOn=S.bedOn=S.resoOn=false; if(!S.nzMix) S.breathOn=false; } if(S.still){ S.gk=null; S.points=[]; } if(S.nzMix) S.breathOn=true;
  const m=inp.moon||[0,0], K=RULES.moon, x=Math.max(-1,Math.min(1,m[0]||0)), y=Math.max(-1,Math.min(1,m[1]||0)); S.moon=[x,y]; S.natXdb=x<0?-K.lift*x:-K.cut*x*x; S.musXdb=x>0?K.lift*x:-K.cut*x*x;
  if(y){ const f=Object.assign({muffle:0, cosmos:0, warp:0}, S.fx||{}); if(y>0) f.cosmos=Math.max(f.cosmos, y*K.cosmos); else f.muffle=Math.max(f.muffle, -y*K.muffle); S.fx=f; }
  closeApply(S, inp); hrApply(S);
  if(x||y) S.why.push(['달', (x<-0.05?'자연음 쪽':(x>0.05?'음악 쪽':''))+(y>0.05?' 넓게 열림':(y<-0.05?' 깊게':''))]);
  return S; }
