/* 판단: 입력(자리, 날짜와 시각, 날씨, 붐빔, 층 켬 끔, 룸 세션)을 받아 지금 낼 소리의 상태와 까닭을 돌려줌. 소리는 안 냄(순수 함수). */
const hm=function(s){ const a=s.split(':'); return (+a[0])*60+(+a[1]); };
const mmss=function(s){ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
const hhmm=function(m){ m=((Math.round(m)%1440)+1440)%1440; return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); };
const smooth=function(x){ x=Math.max(0,Math.min(1,x)); return 0.5-0.5*Math.cos(Math.PI*x); };
/* 일출 일몰(분, 한국 시각). 설치 장소 위경도로 직접 셈 */
function sunTimes(date, lat, lon){ const st=new Date(date.getFullYear(),0,0); const n=Math.floor((date-st)/86400000); const g=2*Math.PI/365*(n-1+0.5);
  const eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const R=Math.PI/180; const ha=Math.acos(Math.cos(90.833*R)/(Math.cos(lat*R)*Math.cos(dec))-Math.tan(lat*R)*Math.tan(dec))/R;
  return {rise:720-4*(lon+ha)-eq+540, set:720-4*(lon-ha)-eq+540}; }
/* 절기: 해의 황경으로. 0 = 입춘 */
function solarTerm(date){ const jd=date.getTime()/86400000+2440587.5; const n=jd-2451545.0; const R=Math.PI/180;
  const L=280.460+0.9856474*n, g=(357.528+0.9856003*n)*R; let lam=L+1.915*Math.sin(g)+0.020*Math.sin(2*g); lam=((lam%360)+360)%360;
  const i=Math.floor((((lam-315)%360)+360)%360/15); return {i:i, name:RULES.terms[i], group:Math.floor(i/4), lam:lam}; }
function lightOf(min, sun){ if(min>=sun.rise-30 && min<sun.rise+30) return 'dawn'; if(min>=sun.rise+30 && min<sun.set-30) return 'day'; if(min>=sun.set-30 && min<sun.set+30) return 'dusk'; return 'night'; }
/* 쉬는 날: 주말, 공휴일, 관리자가 적은 날(1층 공연, 임시공휴일). 까닭 글을 돌려줌, 아니면 null */
const ymd=function(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function dayOff(date, ops){ const C=RULES.calendar; ops=ops||{}; const on=function(k){ return (k in ops)?!!ops[k]:!!C[k]; }; const k=ymd(date), wd=date.getDay();
  const ev=ops.events||{}; if(on('eventOff') && ev[k]) return ev[k];
  if(on('holidayOff') && C.holidays[k]) return C.holidays[k]+' (공휴일)';
  if(on('weekendOff') && (wd===0||wd===6)) return wd===0?'일요일':'토요일';
  return null; }
function modeOf(min){ for(let i=0;i<RULES.modes.length;i++){ const m=RULES.modes[i]; if(min>=hm(m.from) && min<hm(m.to)) return Object.assign({idx:i, a:hm(m.from), b:hm(m.to)}, m); } return Object.assign({idx:-1}, RULES.night); }
const db2a=function(d){ return Math.pow(10,d/20); };
/* 바탕 소리 비를 힘의 합이 1 이 되게 고름(날씨가 바뀌어도 전체 크기는 같게) */
function maskMix(tab, fire){ if(fire){ tab=Object.assign({}, tab, {fire:RULES.fire.db}); } let p=0; const o={}; Object.keys(tab).forEach(function(k){ p+=Math.pow(10,tab[k]/10); }); Object.keys(RULES.masks).forEach(function(k){ o[k]=(p>0 && (k in tab))?Math.sqrt(Math.pow(10,tab[k]/10)/p):0; }); return o; }

function resolveCore(inp){ const why=[]; const date=inp.date; const min=date.getHours()*60+date.getMinutes()+date.getSeconds()/60;
  const sun=sunTimes(date, RULES.site.lat, RULES.site.lon); const light=lightOf(min, sun); const term=solarTerm(date); const G=RULES.groups[term.group];
  const W=RULES.weather[inp.weather]||RULES.weather.clear; const L=RULES.light[light]; const crowd=inp.crowd||'normal'; const lay=inp.layers||{};
  const S={place:inp.place, min:min, sun:sun, light:light, term:term, weather:inp.weather, crowd:crowd, why:why};
  S.harm=inp.harmLock||harmOf(date, inp.weather); S.harmNow=!!inp.harmLock; why.push(['조', harmName(S.harm)+(inp.harmLock?' (세션 시작 때 정함)':'. '+RULES.harmony.keyWhy.split('.')[0]+', '+RULES.harmony.modeWhy.split('.')[0])]);
  S.tone=Math.min(W.tone, L.tone);
  S.mask=maskMix(lay.nature?W.mask:{}, !!lay.fire);   /* 자연음 바탕을 꺼도 모닥불은 따로 켤 수 있음 */ S.hourKey=date.getFullYear()+'-'+date.getMonth()+'-'+date.getDate()+'-'+date.getHours(); S.chimeOn=!!lay.chime; S.insts=inp.insts||RULES.melody.insts;
  /* 신호음 후보 */
  let pal;
  if(W.sig){ pal=(G.summer && W.sigSummer)?W.sigSummer:W.sig; why.push(['신호음', W.ko+' 날씨가 절기 신호음을 덮음: '+pal.map(function(p){ return RULES.cats[p[0]]; }).join(', ')]); }
  else { pal=G.sig.slice(); why.push(['신호음', term.name+'('+G.ko+'): '+pal.map(function(p){ return RULES.cats[p[0]]; }).join(', ')]); }
  pal=pal.map(function(p){ return [p[0], p[1]]; });
  if(L.birdMul!=null) pal.forEach(function(p){ if(p[0]==='bird') p[1]*=L.birdMul; });
  if(L.addInsect && G.insect && !W.sig){ if(!pal.some(function(p){ return p[0]===G.insect; })) pal.push([G.insect,2]); why.push(['빛', '해질녘이라 '+RULES.cats[G.insect]+' 더함, 새소리 반으로']); }
  pal=pal.filter(function(p){ return p[1]>0; });
  S.pal=pal;
  if(S.tone<20000) why.push(['밝기', '고음 상한 '+S.tone+' Hz ('+(W.tone<=L.tone?W.ko+' 날씨':L.ko)+')']);
  why.push(['바탕', W.ko+': '+Object.keys(W.mask).map(function(k){ return RULES.masks[k]+' '+W.mask[k]+' dB'; }).join(', ')+(lay.fire?', 모닥불 '+RULES.fire.db+' dB':'')+'. '+W.why]);
  if(lay.chime) why.push(['편종', '정시마다 한 번']);

  if(inp.place==='refresh') return refreshState(S, inp, W, L, G, date, min, lay);
  if(inp.place==='lobby') return lobbyState(S, inp, date, min, lay);
  if(inp.place==='lounge') return loungeState(S, inp, date, min, lay);
  if(inp.place==='suite') return suiteState(S, inp, G, date, min, lay);
  if(inp.place==='room'){ const R=RULES.sumwave.room; const C=RULES.sumwave.combos.filter(function(c){ return c.id===inp.combo; })[0]||RULES.sumwave.combos[1];
    const T=inp.roomLen||600; let t=inp.roomT;
    for(let i=why.length-1;i>=0;i--) if(why[i][0]==='신호음') why.splice(i,1);
    S.mode={id:'room', ko:'웰니스룸', role:'room'}; S.combo=C; { const cb=RULES.comboBreath[C.id]||['stable','coherent']; const bk=cb[1]; S.br=Object.assign({key:bk}, RULES.breaths[bk]); S.breath=[S.br.i, S.br.o]; S.cat=cb[0]; const CT=RULES.breathCats[cb[0]]; S.bedPref={pad:CT.pad, drone:CT.drone, swell:RULES.breathTech[S.br.tech].swell}; S.points=lay.points?CT.points.slice():[]; S.swellDepth=inp.swell||RULES.swell.space.room; S.airOn=(S.br.tech==='ujjayi'); }
    let free=false; if(inp.always && (t==null || t<0 || t>T+2)){ t=T/2; free=true; }   /* 시간 상관없이: 세션 없이도 세션 한가운데처럼 이어서 */
    if(t==null || t<0 || t>T+2){ S.off=true; S.dba=null; S.natMul=0; S.ambMul=0; S.density=0; why.push(['룸', '세션이 꺼져 있음']); return S; }
    /* 자연음 100% 1분, 2분 30초까지 30% 로, 끝 100초 앞부터 다시 100% (시그니처 한 장) */
    let nat; if(t<60) nat=1; else if(t<150) nat=1-(1-R.natLow)*smooth((t-60)/90); else if(t<T-100) nat=R.natLow; else if(t<T-30) nat=R.natLow+(1-R.natLow)*smooth((t-(T-100))/70); else nat=1;
    let amb=R.ambLow+(1-R.ambLow)*Math.max(0,Math.min(1,(1-nat)/(1-R.natLow))); if(t<60) amb*=smooth(t/60);
    let fade=1; if(t<8) fade=t/8; if(t>T-20) fade=Math.max(0,(T-t)/20);
    S.natMul=nat*fade; S.ambMul=amb*fade; S.roomT=free?null:t; S.roomLen=T; S.roomFree=free;
    S.dba=RULES.level.mask.busy; S.density=0; S.sigOn=false;
    S.swBus=R.bus; S.swOn=!!lay.sumwave; S.natOn=!!(lay.nature||lay.fire); if(lay.nature && !lay.fire){ S.pool=(R.pool[inp.weather]||R.pool.clear).map(function(x){ return x.slice(); }); S.mask=null; S.natDb=0; S.bedKey='세션|'+(free?S.hourKey:'')+'|'+inp.weather; }   /* 숨에 맞는 바다와 바람이 세션 내내 이어짐 */
    { const wf=fxWeather(inp.weather, light); S.fx=lay.wfx?wf:{muffle:0, cosmos:0, warp:0}; S.motion=lay.motion?RULES.motion.space.room:0; }
    S.gk=(lay.gugak && t>=R.gugakFrom && t<T-R.gugakBeforeEnd)?R.gugakGap.slice():null; S.gkDb=RULES.sumwave.gugakDb.room;
    why.push(['룸', C.ko+': 들숨 '+C.breath[0]+'초 날숨 '+C.breath[1]+'초. '+mmss(t)+' / '+mmss(T)+', 자연음 '+Math.round(nat*100)+'%, 숨웨이브 '+Math.round(amb*100)+'%']);
    why.push(['흐름', R.why]);
    if(lay.gugak) why.push(['멜로디', (S.gk?('구절 사이 '+R.gugakGap[0]+'~'+R.gugakGap[1]+'초, 들숨 첫머리에서 시작'):('구절은 '+mmss(R.gugakFrom)+' 부터 끝 '+mmss(R.gugakBeforeEnd)+' 앞까지만'))+'. 악기: '+S.insts.join(', ')]);
    return S; }

  const doff=inp.always?null:dayOff(date, inp.ops); S.dayKey=ymd(date);
  if(doff){ S.off=true; S.dayOff=doff; S.mode={id:'dayoff', ko:'쉬는 날', role:'off', idx:-1}; S.dba=null; S.density=0; S.natMul=0; S.ambMul=0; why.unshift(['날', doff+'. '+RULES.calendar.why]); return S; }
  if(RULES.calendar.years.indexOf(date.getFullYear())<0) why.push(['날', date.getFullYear()+'년 공휴일 표가 없음. 공휴일은 관리자가 쉬는 날로 적어야 함']);
  let M=modeOf(min); if(inp.always && M.role==='off'){ const A=RULES.always; M=modeOf(hm(A.publicAt)); why.push(['시간 상관없이', A.why]); } S.mode=M;
  if(M.role==='off'){ S.off=true; S.dba=null; S.density=0; S.natMul=0; S.ambMul=0; why.unshift(['시간대', '야간: '+RULES.night.why]); return S; }
  S.dba=RULES.level[M.role][crowd]; S.natMul=1; S.ambMul=1; S.natOn=!!(lay.nature||lay.fire);
  why.unshift(['시간대', M.ko+' '+M.from+'~'+M.to+': '+M.why]);
  why.push(['크기', '목표 '+S.dba+' dBA ('+({quiet:'한산',normal:'보통',busy:'혼잡'})[crowd]+', '+(M.role==='mask'?'마스킹':'신호 시간')+')']);
  /* 신호음 수 */
  const D=RULES.density[M.id]; let den=0; const u=(min-M.a)/(M.b-M.a);
  if(M.id==='lunch') den=(min-M.a<D.headMin)?D.head:D.rest; else den=D.from+(D.to-D.from)*u;
  den*=RULES.density.crowd[crowd]*W.sigMul; if(!lay.signal) den=0;
  S.density=den; S.sigOn=den>0;
  if(M.role==='mask') why.push(['신호음 수', '업무시간이라 0']); else why.push(['신호음 수', '1분에 '+den.toFixed(1)+'번'+(lay.signal?'':' (층 꺼짐)')]);
  /* 숨웨이브와 국악기 */
  const P=RULES.sumwave.public[M.id]; S.breath=P.breath.slice(); S.swellDepth=inp.swell||RULES.swell.space.public; S.swBus=P.bus; S.swOn=!!lay.sumwave; S.gk=(lay.gugak && P.gugak)?P.gugak.slice():null; S.gkDb=RULES.sumwave.gugakDb.public;
  if(lay.sumwave) why.push(['숨웨이브', '들숨 '+P.breath[0]+'초 날숨 '+P.breath[1]+'초, 바탕보다 '+(-P.bus)+' dB 아래']);
  if(lay.gugak) why.push(['멜로디', '구절 사이 '+P.gugak[0]+'~'+P.gugak[1]+'초'+(M.role==='mask'?' (업무시간이라 드물게)':'')+'. 악기: '+S.insts.join(', ')]);
  return S; }
