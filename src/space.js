/* 자리마다 판단: 리프레시룸, 로비, 날씨 효과. resolve 가 부름(순수 함수) */
const plin=function(pts, x){ if(x<=pts[0][0]) return pts[0][1]; for(let i=1;i<pts.length;i++){ if(x<=pts[i][0]){ const a=pts[i-1], b=pts[i]; return a[1]+(b[1]-a[1])*(x-a[0])/Math.max(1e-9,b[0]-a[0]); } } return pts[pts.length-1][1]; };
/* 날씨와 빛이 주는 효과 세기 */
function fxWeather(weather, light){ const F=RULES.fx; const o={muffle:0, cosmos:0, warp:0}; const w=F.weather[weather]||{}; Object.keys(w).forEach(function(k){ o[k]=Math.max(o[k], w[k]); }); if(light==='night') Object.keys(F.night).forEach(function(k){ o[k]=Math.max(o[k], F.night[k]); }); return o; }
/* 장면: 한 시간 안의 분(소수)으로 */
function sceneOf(mInHour, strength){ const R=RULES.refresh; const k=(R.strength[strength]||R.strength.normal).k; const sc=R.scenes.filter(function(s){ return mInHour>=s.a && mInHour<s.b; })[0]||R.scenes[0];
  const c=function(nm){ return Math.min(1, plin(R.curve[nm], mInHour)*k); };
  const hu=Math.max(0, Math.min(1, (mInHour-25)/10)); return {id:sc.id, ko:sc.ko, a:sc.a, b:sc.b, muffle:c('muffle'), cosmos:c('cosmos'), warp:c('warp'), heart:Math.min(1, plin(R.curve.heart, mInHour)), bpm:R.heart.from+(R.heart.to-R.heart.from)*hu}; }
/* 이 시각의 자연음 갈래 무게 */
function natPool(weather, light, summer){ const R=RULES.refresh; let p=(R.pool[weather]||R.pool.clear).map(function(x){ return x.slice(); }); if(summer && light==='day' && (weather==='clear'||weather==='cloudy')) p=p.concat(R.summerPool.map(function(x){ return x.slice(); })); if((light==='dusk'||light==='night') && weather!=='rain' && weather!=='snow') p=p.concat(R.nightPool.map(function(x){ return x.slice(); })); const o={}; p.forEach(function(x){ o[x[0]]=(o[x[0]]||0)+x[1]; }); return Object.keys(o).map(function(k){ return [k, o[k]]; }); }

function refreshState(S, inp, W, L, G, date, min, lay){ const R=RULES.refresh; const why=S.why; const ops=inp.ops||{};
  S.mode={id:'refresh', ko:'리프레시룸', role:'refresh'}; S.dayKey=ymd(date);
  for(let i=why.length-1;i>=0;i--) if(why[i][0]==='바탕') why.splice(i,1);
  const hrs=ops.refreshHours||R.hours; const a=hm(hrs[0]), b=hm(hrs[1]);
  const doff=(ops.refreshDayOff!=null?ops.refreshDayOff:R.dayOff)?dayOff(date, ops):null;
  if(doff || min<a || min>=b){ S.off=true; S.dba=null; S.density=0; S.natMul=0; S.ambMul=0; if(doff){ S.dayOff=doff; why.unshift(['날', doff]); } else why.unshift(['시간', '운영 '+hrs[0]+'~'+hrs[1]+' 밖이라 정지']); return S; }
  S.dba=RULES.level.mask.normal; S.natMul=1; S.ambMul=1; S.natOn=!!lay.nature; S.mask=null;
  S.pool=natPool(inp.weather, S.light, !!G.summer); S.bedKey=S.hourKey+'|'+inp.weather;
  { const bk=(inp.breathKey&&RULES.breaths[inp.breathKey])?inp.breathKey:'resonance'; S.br=Object.assign({key:bk}, RULES.breaths[bk]); S.breath=[S.br.i, S.br.o]; S.swellDepth=inp.swell||RULES.swell.space.refresh; S.airOn=(S.br.tech==='ujjayi'); S.bedPref={swell:RULES.breathTech[S.br.tech].swell};
    const longOut=S.br.o/S.br.i>=1.7, hold=(S.br.h1>0||S.br.h2>0); S.points=lay.points?(hold?['풍경','별빛종']:(longOut?['싱잉볼','별빛종']:['별빛종','팀파니'])):[]; }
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
  const doff=dayOff(date, inp.ops); const a=hm(RULES.modes[0].from), b=hm(RULES.modes[RULES.modes.length-1].to);
  if(doff || min<a || min>=b){ S.off=true; S.dba=null; S.natMul=0; S.ambMul=0; S.density=0; if(doff) S.dayOff=doff; why.unshift(['로비', doff?doff+'. 쉬는 날':'운영 '+RULES.modes[0].from+'~'+RULES.modes[RULES.modes.length-1].to+' 밖이라 정지']); return S; }
  const sl=RULES.lobby.slots.filter(function(s){ return min>=hm(s[1]) && min<hm(s[2]==='24:00'?'23:59':s[2])+(s[2]==='24:00'?1:0); })[0]||RULES.lobby.slots[0];
  const LG=RULES.lobbyGen; S.slot=sl[0]; S.dba=LG.dba; S.lobbyOn=!!lay.music; S.chimeOn=!!lay.chime;
  S.genOn=!!lay.gen; S.lgMode=S.harm.mode; S.natOn=!!lay.nature; S.pool=natPool(inp.weather, S.light, false); S.bedKey=S.hourKey+'|'+inp.weather; S.mask=null;
  S.swOn=!!lay.sumwave; S.swBus=LG.swBus; S.breath=[5,5]; { const bk=(inp.breathKey&&RULES.breaths[inp.breathKey])?inp.breathKey:'coherent'; S.br=Object.assign({key:bk}, RULES.breaths[bk]); S.breath=[S.br.i, S.br.o]; S.airOn=(S.br.tech==='ujjayi'); S.bedPref={swell:RULES.breathTech[S.br.tech].swell}; } S.swellDepth=inp.swell||RULES.swell.space.lobby; S.natMul=1; S.ambMul=1; S.fx={muffle:0, cosmos:lay.gen?LG.cosmos:0, warp:0}; S.motion=lay.motion?LG.motion:0;
  why.unshift(['로비', lay.gen?LG.why:RULES.lobby.why]); why.push(['시간대', sl[0]+' ('+sl[1]+'~'+sl[2]+'), '+harmName(S.harm)+(lay.music?', 곡 폴더 '+sl[0]:'')]); return S; }
