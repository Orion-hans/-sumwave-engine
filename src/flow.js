/* 곡과 곡 사이(2027-01-01 17:37 형과 이야기한 것, 19:51 "응 진행하자"): 모티브 잇기, 한 시간 흐름, 시작과 끝 여러 꼴, 하루 한 번 해 질 녘 곡 */
RULES.flow={ places:['lounge'], hold:[3,4],
  /* 한 시간 안의 기운(분, 0~1). 시마다 셋 가운데 하나 */
  shapes:{ '큰 산':[[0,.3],[12,.45],[27,.72],[40,1],[48,.7],[55,.25],[60,.2]], '두 물결':[[0,.35],[14,.85],[27,.35],[42,1],[51,.5],[57,.2],[60,.2]], '일찍 오르는':[[0,.45],[10,.9],[24,.6],[38,.85],[49,.35],[60,.2]] },
  slot:{morning:0.85, noon:1, afternoon:0.95, evening:0.88, night:0.65},
  /* 결마다 기운. 지금 기운과 가까운 결이 더 자주 */
  style:{call:.2, gugak:.3, minyo:.35, exotic:.45, osti:.6, float:.1, newage:.2, impress:.2, chorale:.2, romantic:.32, ballad:.34, cinematic:.38, lofi:.4, minimal:.4, classic:.45, waltz:.5, arp:.5, folk:.55, blues:.58, baroque:.6, anime:.6, kids:.6, jazz:.62, bossa:.62, soul:.7, tango:.75, synthwave:.8, hook:.88, citypop:.9, disco:.94}, width:0.24, floor:0.05,
  gapLo:[11,22], gapHi:[2,7], recent:[0.15,0.4,0.7], piece:[0.5,0.12], bandP:[0.45,0.97], bpm:[0.95,1.05], turnMin:58.5,
  why:'한 시간이 한 묶음. 정각 뒤에는 잔잔한 결과 긴 쉼, 30~45분 둘레에는 신나는 결과 짧은 쉼과 리듬, 정각 앞에는 다시 비움. 58.5분이 지나면 새 곡을 시작하지 않아 정각에 조가 바뀔 때 곡이 잘리지 않음' };
RULES.link={ day:0.35, max:12,
  /* 모티브를 다시 쓰는 꼴과 몫 */
  how:{same:2, up:3, down:2, mirror:1.2, push:2, split:2},
  why:'한 악기로 이어지는 서너 곡은 첫 곡의 두 마디 동기를 나눠 씀. 둘째 곡은 첫 가락을 바꿔서, 셋째 곡은 첫 곡의 둘째 가락을 앞으로, 넷째 곡은 다시 첫 가락. 악기가 바뀐 첫 곡도 35%는 그날 앞서 나온 동기를 새 악기로 받음' };
RULES.opening={ lo:{slow:4, mel:3, comp:3}, mid:{mel:3, comp:3, slow:1.5, band:1.5, hook:1.5}, hi:{hook:4, band:3, comp:2, mel:2},
  ko:{slow:'느린 동기', mel:'가락', comp:'받침 먼저', band:'리듬 먼저', hook:'센 가락부터', go:'이어서'} };
RULES.ending={ lo:{strip:5, rit:3, land:1}, mid:{rit:3, land:2, strip:3, build:2}, hi:{build:6, rit:2, land:1, strip:1}, segue:[0.3,0.55],
  ko:{land:'다 같이 딱', rit:'늘이며', strip:'하나씩 빠짐', build:'쌓고 숨 쉬고 빰', segue:'다음 곡으로'} };
RULES.dusk={ places:['lounge','public'], before:3, close:8, win:25,
  style:{clear:['romantic','anime'], cloudy:['ballad','romantic'], rain:['newage','ballad'], snow:['impress','newage'], wind:['cinematic','romantic']}, bpm:{clear:76, cloudy:68, rain:70, snow:64, wind:72},
  parts:[{inst:'피아노', open:'slow', end:'segue'},{inst:'첼로', open:'go', end:'segue'},{inst:'피아노', open:'go', end:'build'}],
  why:'하루 한 번, 해 지기 3분 앞(해가 운영 시간 뒤에 지면 닫기 8분 앞)부터 그날 나온 동기로 3분 남짓한 곡 하나. 피아노가 느리게 열고 첼로가 받고 피아노가 쌓아 끝냄. 결과 빠르기는 그날 날씨' };
function flowOn(S){ return RULES.flow.places.indexOf(S.place)>=0; }
function flowDay(){ const d=new Date(), k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); if(!ENG.day || ENG.day.k!==k){ let o=null; try{ o=JSON.parse(localStorage.getItem('sw_day')||'null'); }catch(err){} ENG.day=(o&&o.k===k&&Array.isArray(o.mots))?o:{k:k, mots:[], dusk:false}; } return ENG.day; }
function flowSave(){ try{ localStorage.setItem('sw_day', JSON.stringify(ENG.day)); }catch(err){} }
function flowShape(S){ const N=Object.keys(RULES.flow.shapes), d=new Date(); return N[(d.getDate()*5+d.getMonth()*3+Math.floor((S.min||0)/60)*2)%N.length]; }
/* 지금 기운 0~1 */
function flowE(S){ const F=RULES.flow, L=F.shapes[flowShape(S)], m=(S.min==null?0:S.min)%60; let e=L[L.length-1][1]; for(let i=1;i<L.length;i++) if(m<=L[i][0]){ const a=L[i-1], z=L[i]; e=a[1]+(z[1]-a[1])*(m-a[0])/(z[0]-a[0]); break; } e*=(F.slot[idSlot(S)]||1); if(S.bgm) e=0.42+0.58*e; if(S.fill!=null) e+=RULES.people.flow*(Math.min(1, S.fill)-0.4); return Math.max(0, Math.min(1, e)); }
function flowStyle(W, S){ const F=RULES.flow, e=flowE(S); for(const k in W){ const d=((F.style[k]==null?0.5:F.style[k])-e)/F.width; W[k]*=F.floor+Math.exp(-d*d/2); } }
/* 방금 부른 악기는 한동안 덜 나오게 */
function flowInst(W, S){ if(!flowOn(S)) return; const H=(ENG.instHist||[]).slice().reverse(); RULES.flow.recent.forEach(function(x, i){ if(H[i]!=null && W[H[i]]) W[H[i]]*=x; }); }
function flowGap(S){ if(S.bgm) return RULES.bgm.gap; const F=RULES.flow, e=flowE(S); return [0,1].map(function(i){ return F.gapLo[i]+(F.gapHi[i]-F.gapLo[i])*e; }); }
/* 정각 앞이라 새 곡을 미룰지 */
function flowHold(S){ if(S.bgm) return bgmHold(S); return flowOn(S) && !ENG.dusk && (S.gkHold || (S.min%60)>RULES.flow.turnMin || (!(UIX.UI&&UIX.UI.always) && UIX.UI && S.min>hm(RULES.modes[RULES.modes.length-1].to)-1.5)); }   /* 닫는 때 앞도 같음 */
/* 이 곡의 시작과 끝. n 은 이 악기로 몇째 곡(0부터), more 는 뒤에 이 악기 곡이 더 있는지 */
function flowEnds(S, n, more, hasBand, segued, id){ const r=Math.random, e=flowE(S), z=e<0.38?'lo':e<0.7?'mid':'hi'; if(ENG.dusk) return {open:ENG.dusk.part.open, end:ENG.dusk.part.end, e:e}; let open='go'; if(!segued){ const W=Object.assign({}, RULES.opening[z]); if(!hasBand) delete W.band; if(id==='blues'){ delete W.hook; delete W.slow; } if(W[ENG.lastOpen]) W[ENG.lastOpen]*=0.25; open=idW(r, W); }
  let end; const sg=RULES.ending.segue; if(more && !(ENG.segN>=2) && id!=='blues' && (S.bgm || (S.min%60)<RULES.flow.turnMin-1.6) && r()<sg[0]+(sg[1]-sg[0])*e) end='segue'; else { const W=Object.assign({}, RULES.ending[z]); if(W[ENG.lastEnd]) W[ENG.lastEnd]*=0.25; end=idW(r, W); ENG.lastEnd=end; }
  if(open!=='go') ENG.lastOpen=open; return {open:open, end:end, e:e}; }
/* 동기 다루기. 동기는 첫 두 마디의 [박, 길이, 음계 자리] */
function motHead(ph, half){ return ph.filter(function(n){ return n.b<half-1e-6; }).map(function(n){ return {b:n.b, d:Math.min(n.d, half-n.b), deg:n.deg}; }); }
function motVary(h, how, half){ const o=h.map(function(n){ return Object.assign({}, n); }); if(!o.length) return o; const p=o[0].deg;
  if(how==='up') o.forEach(function(n){ n.deg+=(Math.random()<0.5?1:2); }); else if(how==='down') o.forEach(function(n){ n.deg-=(Math.random()<0.5?1:2); });
  if(how==='up'||how==='down'){ const k=o[0].deg-p; o.forEach(function(n, i){ n.deg=h[i].deg+k; }); }
  else if(how==='mirror') o.forEach(function(n){ n.deg=p-(n.deg-p); });
  else if(how==='push'){ /* 둘째 마디 첫 음을 반 박 당김 */ const i=o.findIndex(function(n){ return Math.abs(n.b-half/2)<1e-6; }); if(i>0 && o[i-1].d>0.5+1e-6){ o[i-1].d-=0.5; o[i].b-=0.5; o[i].d+=0.5; } else o[o.length-1].deg+=1; }
  else if(how==='split'){ /* 가장 긴 음을 둘로 갈라 옆 음을 끼움 */ let k=0; o.forEach(function(n, i){ if(n.d>o[k].d) k=i; }); if(o[k].d>=1){ const d=o[k].d/2; o[k].d=d; o.splice(k+1, 0, {b:o[k].b+d, d:d, deg:o[k].deg+(Math.random()<0.5?1:-1)}); } }
  return o; }
/* 동기 뒤를 그 결로 이어 지음 */
function motGrow(h, id, pb, M, DNA){ const half=pb*M/2; const g=idGen(id, pb, DNA).filter(function(n){ return n.b>=half-1e-6; }); if(!g.length) return h; const last=h.length?h[h.length-1].deg:0, k=last-g[0].deg+(Math.random()<0.5?1:-1); g.forEach(function(n){ n.deg+=k; delete n.st; }); return h.concat(g); }
/* 이 곡의 두 가락. A, B 가 null 이면 새로 지음 */
function motPlan(id, M, pb, DNA, n){ const r=Math.random, half=pb*M/2, LK=RULES.link, MT=ENG.mot, D=flowDay(), o={A:null, B:null, how:'새로', n:n}; const pick=function(){ return idW(r, LK.how); };
  if(n>0 && MT && MT.run===ENG.gkRun && MT.M===M && MT.pb===pb){ const hw=pick(); if(!ENG.dusk && n%3===2 && MT.B){ o.A=motGrow(motVary(MT.B, r()<0.5?'same':hw, half), id, pb, M, DNA); o.B=motGrow(motVary(MT.A, 'up', half), id, pb, M, DNA); o.how='둘째 동기를 앞으로'; } else { const h2=(ENG.dusk && ENG.dusk.i===2)?'same':(n%3===0?'same':hw==='same'?'up':hw); o.A=motGrow(motVary(MT.A, h2, half), id, pb, M, DNA); o.how='앞 곡 동기 '+h2; if(MT.B && r()<0.5) o.B=motGrow(motVary(MT.B, pick(), half), id, pb, M, DNA); } return o; }
  const L=D.mots.filter(function(x){ return x.M===M && x.pb===pb && x.inst!==ENG.gkInst; }); if(L.length && ['osti','arp','blues','baroque','hook'].indexOf(id)<0 && (ENG.dusk || r()<LK.day)){ const q=ENG.dusk?L[0]:L[Math.floor(r()*L.length)]; o.A=motGrow(q.A.map(function(x){ return {b:x[0], d:x[1], deg:x[2]}; }), id, pb, M, DNA); if(ENG.dusk && L.length>1) o.B=motGrow(L[L.length-1].A.map(function(x){ return {b:x[0], d:x[1], deg:x[2]}; }), id, pb, M, DNA); o.how='오늘 '+q.inst+' 동기'; o.day=true; }
  return o; }
/* 첫 곡의 동기를 남김 */
function motKeep(id, M, pb, lib, plan, inst){ const half=pb*M/2; if(plan.n>0 && ENG.mot && ENG.mot.run===ENG.gkRun) return; ENG.mot={run:ENG.gkRun, M:M, pb:pb, A:lib.A?motHead(lib.A, half):null, B:lib.B?motHead(lib.B, half):null}; if(!ENG.mot.A) ENG.mot.A=ENG.mot.B;
  if(plan.day || (ENG.trace && !ENG.traceDay) || !ENG.mot.A || ENG.mot.A.length<3) return; const D=flowDay(); D.mots.push({M:M, pb:pb, inst:inst, A:ENG.mot.A.map(function(n){ return [n.b, +n.d.toFixed(3), n.deg]; })}); while(D.mots.length>RULES.link.max) D.mots.splice(1,1); flowSave(); }
/* 해 질 녘 곡이 시작할 분 */
function duskAt(S){ const R=RULES.dusk, b=hm(RULES.modes[RULES.modes.length-1].to); const set=S.sun?S.sun.set-R.before:1040; return (UIX.UI&&UIX.UI.always)?set:Math.min(set, b-R.close); }
/* 곧 해 질 녘 곡이라 피아노와 첼로를 풀어 둘지(8분 앞부터) */
function duskNear(S){ if(!S || S.bgm || RULES.dusk.places.indexOf(S.place)<0 || !S.gk) return false; if(ENG.dusk) return true; const t=duskAt(S); return !flowDay().dusk && S.min>t-8 && S.min<t+RULES.dusk.win; }
function duskTick(S, now){ const R=RULES.dusk; if(ENG.dusk){ if(R.places.indexOf(S.place)<0){ ENG.dusk=null; ENG.gkLeft=0; return; } if(ENG.dusk.i>=R.parts.length){ ENG.gkLeft=1; if(now>=ENG.gkBusyUntil){ ENG.dusk=null; ENG.gkLeft=0; } return; } const P=R.parts[ENG.dusk.i]; ENG.dusk.part=P; ENG.gkInst=P.inst; ENG.gkLeft=R.parts.length-ENG.dusk.i+1; ENG.gkModeRun=ENG.gkRun; ENG.gkModeInst=P.inst; ENG.gkMode=ENG.dusk.mode; return; }
  if(!duskNear(S) || ENG.stay || S.min<duskAt(S) || now<ENG.gkBusyUntil || S.min%60>56) return; const need=['피아노','첼로']; if(need.some(function(k){ return (S.insts&&S.insts.indexOf(k)<0) || !bandReady(k); })) return;
  const w=R.style[S.weather]?S.weather:'clear', id=idPick(Math.random, R.style[w]); ENG.gkRun=(ENG.gkRun||0)+1; ENG.songRun=null; ENG.segAt=0; ENG.gkNext=now+2; ENG.dusk={i:0, at:Date.now(), part:R.parts[0], mode:{mode:'idiom', id:id, bpm:R.bpm[w]||70, slot:'evening', DNA:{dens:1, leap:1.1, rep:0.8, orn:0.7, reg:0, phr:4, rest:0.03}}}; flowDay().dusk=true; flowSave(); ENG.log.push([Date.now(), '해 질 녘', '오늘의 곡, '+RULES.idiom.styles[id].ko]); duskTick(S, now); }
