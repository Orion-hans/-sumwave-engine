/* 현장에서 혼자 도는 데 필요한 것(2026-12-31): 재료를 기기에 저장, 끊기면 되살리기, 날씨 받아 오기, 멀리서 고치기, 사람 수 센서, 지켜보기 */
const UIX={};
const MAT={ total:0, have:0, bytes:0, need:0, busy:false, paused:true, failAt:0, shots:[], files:[], msg:'' };
const urlOf=function(e){ const f=e.file; if(f && f.lock) return lkUrl(f); if(f && f.url) return f.url; if(!e._u) e._u=URL.createObjectURL(f); return e._u; };
const offlineNow=function(){ return (typeof navigator!=='undefined' && navigator.onLine===false) || (Date.now()-MAT.failAt<60000); };
const opfsOk=function(){ return !!(navigator.storage && navigator.storage.getDirectory && window.FileSystemFileHandle && FileSystemFileHandle.prototype.createWritable); };
async function matRoot(create){ const r=await navigator.storage.getDirectory(); return r.getDirectoryHandle('웹재료', {create:!!create}); }
/* 재료 목록: 인터넷 것을 받고 한 벌 남김. 인터넷이 없으면 남긴 것 */
async function matManifest(base){ try{ const c=new AbortController(); const t=setTimeout(function(){ c.abort(); }, 8000); const r=await fetch(base+'manifest.json', {cache:'no-cache', signal:c.signal}); clearTimeout(t); if(r.ok){ const m=await r.json(); try{ localStorage.setItem('sw_manifest', JSON.stringify(m)); }catch(err){} return m; } }catch(err){}
  try{ return JSON.parse(localStorage.getItem('sw_manifest')||'null'); }catch(err){ return null; } }
function matUse(wf, file){ wf.local=file; if(!wf.lock) wf.url=URL.createObjectURL(file); }
/* 이미 이 기기에 있는 것 잇기(크기가 목록과 같을 때만) */
async function matAttach(list){ MAT.files=list; MAT.total=list.length; MAT.have=0; MAT.bytes=0; MAT.need=list.reduce(function(a,x){ return a+(x.file.size||0); },0); if(!opfsOk()) return 0; const by={}; list.forEach(function(x){ by[x.path.replace(/^재료\//,'')]=x.file; });
  const walk=async function(d, pre){ for await (const [nm, h] of d.entries()){ if(h.kind==='directory') await walk(h, pre+nm+'/'); else { const w=by[pre+nm]; if(!w) continue; const f=await h.getFile(); if(f.size===w.size || (!w.size && f.size)){ matUse(w, f); MAT.have++; MAT.bytes+=f.size; } } } };
  try{ await walk(await matRoot(false), ''); }catch(err){} return MAT.have; }
/* 지금 자리에 쓰는 것부터 */
function matRank(p){ if(/크기\.json$/.test(p)) return 0; if(/생황_구절판|스웰숨\/생황|_D\.m4a$/.test(p)) return 9; if(/\/신호\/|\/편종\//.test(p)) return 1; if(/\/(자연|파도숨)\//.test(p)) return 2; if(/\/숨웨이브\//.test(p)) return 3; return 4; }
async function matSave(){ if(MAT.busy || !opfsOk() || !MAT.files.length) return; MAT.busy=true; MAT.paused=false; try{ if(navigator.storage.persist) await navigator.storage.persist(); }catch(err){}
  try{ const est=await navigator.storage.estimate(); const left=MAT.need-MAT.bytes; if(est && est.quota && est.quota-est.usage<left*1.05){ MAT.msg='이 기기에 자리가 모자람 ('+Math.round(left/1048576)+' MB 필요)'; MAT.busy=false; return; } }catch(err){}
  const root=await matRoot(true); const todo=MAT.files.filter(function(x){ return !x.file.local && x.file.web; }).sort(function(a,b){ return matRank(a.path)-matRank(b.path); }); let miss=0; MAT.msg='';
  for(const x of todo){ if(MAT.paused) break; try{ const r=await fetch(x.file.web); if(!r.ok) throw new Error(r.status); const b=await r.blob(); if(x.file.size && b.size!==x.file.size) throw new Error('크기'); const rel=x.path.replace(/^재료\//,'').split('/'); let d=root; for(let i=0;i<rel.length-1;i++) d=await d.getDirectoryHandle(rel[i], {create:true}); const h=await d.getFileHandle(rel[rel.length-1], {create:true}); const w=await h.createWritable(); await w.write(b); await w.close(); const f=await h.getFile(); matUse(x.file, f); MAT.have++; MAT.bytes+=f.size; miss=0; }
    catch(err){ MAT.lastErr=x.path+': '+(err&&err.message||err); miss++; if(/quota/i.test(MAT.lastErr)){ MAT.msg='이 기기에 자리가 모자라 여기까지만 저장. 나머지는 인터넷으로 틂'; MAT.full=true; break; } if(miss>=3){ MAT.msg='받기가 끊겨 1분 뒤 다시'; break; } } await new Promise(function(ok){ setTimeout(ok, 60); }); }
  MAT.busy=false; if(MAT.have<MAT.total && !MAT.paused && !MAT.full) setTimeout(matSave, 60000); }
async function matDrop(){ MAT.paused=true; try{ const r=await navigator.storage.getDirectory(); await r.removeEntry('웹재료', {recursive:true}); }catch(err){} }

/* 날씨: 노르웨이 기상청(MET Norway) 예보. 상업 이용 가능(CC BY 4.0, 이름 표시). 세 시간에 한 번 받아 이 기기에 남기고, 시마다 그 시각 예보를 씀. 인터넷이 끊겨도 받아 둔 예보로 며칠 이어짐 */
RULES.wx={ url:'https://api.met.no/weatherapi/locationforecast/2.0/compact', everyMin:185, retryMin:12, windMs:RULES.weather.wind.minWind, windOff:6.5, snowC:1.5, why:'눈, 비, 강풍(풍속 8 m/s 부터), 흐림, 맑음 차례로 봄. 비는 한 시간에 몇 mm 인지도 써서 약한 비와 큰비 녹음을 가림. 예보라서 창밖과 조금 어긋날 수 있음' };
const WX={ list:[], at:0, now:null, err:'' };
function wxCode(sym, wind, mm){ sym=sym||''; if(/snow|sleet/.test(sym)) return 'snow'; if(/rain|thunder/.test(sym) || mm>=0.3) return 'rain'; if(wind>=RULES.wx.windMs) return 'wind'; if(/^(cloudy|fog)/.test(sym)) return 'cloudy'; return 'clear'; }
function wxPack(j){ return j.properties.timeseries.filter(function(x){ return x.data.next_1_hours || x.data.next_6_hours; }).map(function(x){ const d=x.data.instant.details, n=x.data.next_1_hours, q=n||x.data.next_6_hours; const mm=(q.details&&q.details.precipitation_amount)||0; return [Date.parse(x.time), (q.summary&&q.summary.symbol_code)||'', d.wind_speed||0, n?mm:Math.round(mm/6*10)/10, d.air_temperature]; }); }
function wxNow(t){ let b=null; WX.list.forEach(function(x){ if(x[0]<=t && (!b || x[0]>b[0])) b=x; }); if(!b && WX.list.length && WX.list[0][0]-t<2*3600000) b=WX.list[0]; if(!b || t-b[0]>7*3600000) return null; let code=wxCode(b[1], b[2], b[3]); if((code==='clear'||code==='cloudy') && b[2]>=RULES.wx.windOff){ const i=WX.list.indexOf(b), p=WX.list[i-1]; if(p && wxCode(p[1],p[2],p[3])==='wind') code='wind'; }   /* 8 m/s 언저리에서 시마다 오락가락하지 않게 */
  return {weather:code, mm:b[3], wind:b[2], temp:b[4]}; }
async function wxLoad(){ if(Date.now()-WX.at<RULES.wx.everyMin*60000 && WX.list.length) return; if(WX.tryAt && Date.now()-WX.tryAt<RULES.wx.retryMin*60000) return; WX.tryAt=Date.now(); try{ const r=await fetch(RULES.wx.url+'?lat='+RULES.site.lat.toFixed(2)+'&lon='+RULES.site.lon.toFixed(2)); if(!r.ok) throw new Error(r.status); WX.list=wxPack(await r.json()); WX.at=Date.now(); WX.err=''; WX.tryAt=0; try{ localStorage.setItem('sw_wx', JSON.stringify({at:WX.at, list:WX.list})); }catch(err){} }catch(err){ WX.err=String(err&&err.message||err); } }
/* 위치: 날씨와 해 뜨고 지는 때가 여기를 따름. 이 기기에만 남고, 날씨를 물을 때 1 km 쯤으로 뭉뚱그려 보냄 */
RULES.site.base={name:RULES.site.name, lat:RULES.site.lat, lon:RULES.site.lon};
RULES.cities=[['서울',37.57,126.98],['부산',35.18,129.08],['인천',37.46,126.71],['대구',35.87,128.60],['대전',36.35,127.38],['광주',35.16,126.85],['울산',35.54,129.31],['제주',33.50,126.53],['강릉',37.75,128.88],['전주',35.82,127.15],['경주',35.86,129.22],['여수',34.76,127.66]];
function siteSet(o, quiet){ const B=RULES.site.base, v=(o && isFinite(o.lat) && isFinite(o.lon) && Math.abs(o.lat)<=90 && Math.abs(o.lon)<=180)?{name:String(o.name||'지금 여기'), lat:Math.round(o.lat*100)/100, lon:Math.round(o.lon*100)/100}:B; RULES.site.name=v.name; RULES.site.lat=v.lat; RULES.site.lon=v.lon; if(quiet) return; try{ if(v===B) localStorage.removeItem('sw_site'); else localStorage.setItem('sw_site', JSON.stringify(v)); localStorage.removeItem('sw_wx'); }catch(err){} WX.list=[]; WX.at=0; WX.tryAt=0; WX.err=''; return wxLoad(); }
function siteHere(){ return new Promise(function(ok, no){ if(!navigator.geolocation){ no('이 기기는 위치를 알려 주지 않아요'); return; } navigator.geolocation.getCurrentPosition(function(p){ siteSet({name:'지금 여기', lat:p.coords.latitude, lon:p.coords.longitude}).then(ok); }, function(e){ no(e.code===1?'위치가 막혀 있어요. 브라우저 설정에서 이 사이트의 위치를 허용해 주세요':'위치를 못 찾았어요. 도시를 골라 주세요'); }, {maximumAge:600000, timeout:15000}); }); }
/* 지금 여기를 고른 기기는 옮겨 가면 따라감: 열 때와 30분마다, 5 km 넘게 움직였을 때만 날씨를 다시 물음. 허락을 이미 받은 기기에서만(다시 묻는 창이 안 뜨게) */
RULES.wx.followKm=5; RULES.wx.followMin=30;
async function siteFollow(){ if(RULES.site.name!=='지금 여기' || !navigator.geolocation || (WX.posAt && Date.now()-WX.posAt<RULES.wx.followMin*60000)) return; try{ const q=await navigator.permissions.query({name:'geolocation'}); if(q.state!=='granted') return; }catch(err){ return; } WX.posAt=Date.now(); navigator.geolocation.getCurrentPosition(function(p){ const a=p.coords.latitude, b=p.coords.longitude, k=111.2*Math.hypot(a-RULES.site.lat, (b-RULES.site.lon)*Math.cos(a*Math.PI/180)); if(RULES.site.name==='지금 여기' && k>RULES.wx.followKm) siteSet({name:'지금 여기', lat:a, lon:b}); }, function(){}, {maximumAge:600000, timeout:15000}); }
try{ const o=JSON.parse(localStorage.getItem('sw_site')||'null'); if(o) siteSet(o, true); }catch(err){}
try{ const o=JSON.parse(localStorage.getItem('sw_wx')||'null'); if(o && o.list){ WX.list=o.list; WX.at=o.at; } }catch(err){}

/* 지켜보기: 5초마다. 틀어져 있어야 하는데 40초 조용하면 자연음부터 다시, 90초면 새로 엶(10분에 한 번까지). 저절로 트는 기기는 새벽에 한 번 새로 엶 */
const DOG={ quiet:0, last:0 };
function dogTick(S){ if(MAT.shots.length && !DOG.shotBusy && Date.now()-(DOG.shotAt||0)>30000 && !(navigator.onLine===false)){ DOG.shotAt=Date.now(); DOG.shotBusy=true; const f=MAT.shots.slice(); MAT.shots=[]; Promise.all(f.map(function(g){ return g().catch(function(){ MAT.shots.push(g); }); })).then(function(){ DOG.shotBusy=false; }); }
  const must=!(LOCK.on && !LOCK.ok) && ENG.on && S && !S.off && !S.hush && ENG.ctx && ENG.ctx.state==='running' && !(S.place==='room' && S.roomT!=null && (S.roomT<20 || S.roomT>S.roomLen-25)); const lv=must?meterDb():0; const t=Date.now(); const dt=DOG.last?Math.min(15,(t-DOG.last)/1000):0; DOG.last=t; if(!must || lv>-85){ DOG.quiet=0; DOG.kicked=false; }
  else { DOG.quiet+=dt; if(DOG.quiet>40 && !DOG.kicked){ DOG.kicked=true; ENG.log.push([t, '되살림', '40초 조용함']); ENG.rbedKey=null; ENG.fastUntil=ENG.ctx.currentTime+4; Object.keys(ENG.mbeds||{}).forEach(function(k){ ENG.mbeds[k].mk=null; }); }
    if(DOG.quiet>90){ let last=0; try{ last=+localStorage.getItem('sw_reload')||0; }catch(err){} if(t-last>600000){ try{ localStorage.setItem('sw_reload', String(t)); }catch(err){} reopen(); } } }
  const d=new Date(); if(UIX.auto && S && S.off && d.getHours()===4 && performance.now()>3*3600000) reopen(); }
function reopen(){ if(navigator.onLine===false) return; const u=new URL(location.href); if(ENG.on) u.searchParams.set('autostart','1'); location.replace(u.toString()); }

/* 멀리서 고치기: 저장소의 현장.json 을 5분마다 봄. 기기는 주소 뒤 ?id=이름 으로 제 줄을 찾음 */
const REMOTE={ id:null, last:'' };
async function remoteCheck(){ if(!REMOTE.id || !/^https?:$/.test(location.protocol)) return; try{ const r=await fetch('./현장.json?t='+Date.now(), {cache:'no-store'}); if(!r.ok) return; const j=await r.json(); const o=j[REMOTE.id]; if(!o) return; const k=JSON.stringify(o); if(k===REMOTE.last) return; REMOTE.last=k; UIX.remote(o); ENG.log.push([Date.now(), '멀리서 고침', REMOTE.id]); }catch(err){} }

/* 사람 수 센서: ?sensor=주소 가 있으면 10초마다 읽음. {"people":3} 이나 {"state":"3"} 꼴. 1분 넘게 못 읽으면 사람 수를 안 씀 */
const SENSOR={ url:null, n:null, at:0 };
/* 센서가 잠깐 놓치거나 겹쳐 세도 소리가 출렁이지 않게 1분 가운데값. 비어 있다가 누가 들어온 것은 바로 */
function sensorPut(v){ const t=Date.now(); SENSOR.h=(SENSOR.h||[]).concat([[t, Math.max(0, v)]]).filter(function(x){ return t-x[0]<=RULES.people.smoothSec*1000; }); const a=SENSOR.h.map(function(x){ return x[1]; }).sort(function(x,y){ return x-y; }); let n=a[Math.floor(a.length/2)]; if(SENSOR.n===0 && v>0){ n=v; SENSOR.h=[[t,v]]; } SENSOR.n=n; SENSOR.at=t; if(n>0 || !SENSOR.seen) SENSOR.seen=t; }
async function sensorTick(){ if(SENSOR.url){ try{ const r=await fetch(SENSOR.url, {cache:'no-store'}); const j=await r.json(); if(j.bpm!=null) hrPush(j.bpm, '센서'); const v=j.people!=null?j.people:j.state; if(v!=null && isFinite(+v)) sensorPut(+v); }catch(err){} } if(SENSOR.n!=null && Date.now()-SENSOR.at>(SENSOR.url?60000:600000)){ SENSOR.n=null; SENSOR.h=[]; } }

const realNotes=function(k){ return !!(ENG.real.notes && ENG.real.notes[k] && ENG.real.notes[k].length); };
/* 손끝 소리: 화면을 건드리면 지금 음계의 한 음 */
function touchNote(u){ if(!ENG.ctx || !ENG.on || !ENG.st || ENG.st.off) return null; const inst=['별빛종','핸드팬','풍경','하프','비브라폰','피아노'].filter(realNotes)[0]; if(!inst) return null; const r=noteRange(inst), L=[]; for(let m=r.lo;m<=r.hi;m++) if(ENG.frame.indexOf(((m-ENG.key)%12+12)%12)>=0) L.push(m); if(!L.length) return null; const m=L[Math.min(L.length-1, Math.floor(u*L.length))]; const now=ENG.ctx.currentTime; if(ENG.touchAt && now-ENG.touchAt<0.12) return null; ENG.touchAt=now; playNote(inst, m, 0.5, now+0.02, ENG.N.gkX, -12); return m; }
