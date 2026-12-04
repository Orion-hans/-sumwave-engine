(function(){
  const $=function(id){ return document.getElementById(id); }; const esc=function(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); };
  const UI={breathKey:'auto', swell:'auto', place:'public', weather:'clear', crowd:'normal', strength:'normal', layers:null, insts:RULES.melody.insts.slice(), clock:'now', simBase:null, simAt:0, speed:1, combo:'BalanceB', roomLen:600, roomStart:null, ref:false, always:false};
  /* 자리마다 층 켬 끔 */
  const LAYBY={ public:{nature:true, fire:false, signal:true, chime:true, sumwave:false, gugak:false}, room:{nature:true, fire:false, sumwave:true, motion:true, points:true, gugak:true, wfx:true}, refresh:{nature:true, sumwave:true, motion:true, points:true, handpan:true, signal:true, chime:true, scene:true, heart:true, wfx:true}, lobby:{gen:true, nature:true, sumwave:true, motion:true, music:false, chime:false} };
  const LAYKO={nature:'자연음', fire:'모닥불', signal:'신호음 (새, 물방울 같은 짧은 소리)', chime:'정시 편종', sumwave:'숨웨이브 (드론, 숨 스웰)', gugak:'멜로디', wfx:'날씨 효과 (먹먹, 우주, 뒤틀림)', handpan:'핸드팬', scene:'매시 장면 (먹먹, 우주, 뒤틀림)', heart:'심장 소리 (먹먹 장면)', music:'로비 곡 폴더', gen:'지어 트는 음악', motion:'앰비언트 움직임 (숨 따라 열리는 필터, 좌우 흐름)', points:'곁 울림 (숨 자리에 놓는 울림 악기)'};
  /* 화면에 보이는 층: 자리마다 손댈 일이 있는 것만. 나머지(움직임, 날씨 효과, 장면, 심장)는 늘 켜 둠 */
  const LAYSHOW={ public:['nature','sumwave','gugak','signal','chime','fire'], room:['nature','sumwave','gugak','points','fire'], refresh:['nature','sumwave','handpan','points','signal','chime'], lobby:['gen','nature','sumwave','music'] };
  const LAYDEF=JSON.parse(JSON.stringify(LAYBY));
  const TRIMOF={music:'lobby', scene:null, wfx:null, motion:null};
  const params=new URLSearchParams(location.search);
  try{ const o=JSON.parse(localStorage.getItem('sw_layers')||'null'); if(o) Object.keys(LAYBY).forEach(function(k){ if(o[k]) Object.keys(LAYBY[k]).forEach(function(x){ if(typeof o[k][x]==='boolean') LAYBY[k][x]=o[k][x]; }); }); const sp=localStorage.getItem('sw_space'); if(LAYBY[sp]) UI.place=sp; const st=localStorage.getItem('sw_strength'); if(RULES.refresh.strength[st]) UI.strength=st; }catch(err){}
  if(LAYBY[params.get('space')]) UI.place=params.get('space'); if(RULES.weather[params.get('weather')]) UI.weather=params.get('weather'); if(RULES.refresh.strength[params.get('strength')]) UI.strength=params.get('strength');
  UI.layers=LAYBY[UI.place]; const layersSave=function(){ try{ localStorage.setItem('sw_layers', JSON.stringify(LAYBY)); }catch(err){} };
  /* 운영: 쉬는 날 켬 끔, 시간대, 적어 둔 날. 이 컴퓨터에 남김 */
  const DEF_MODES=RULES.modes.map(function(m){ return [m.from, m.to]; });
  const OPS={weekendOff:RULES.calendar.weekendOff, holidayOff:RULES.calendar.holidayOff, eventOff:RULES.calendar.eventOff, events:{}, modes:null, refreshHours:RULES.refresh.hours.slice(), refreshDayOff:RULES.refresh.dayOff};
  try{ const o=JSON.parse(localStorage.getItem('sw_ops')||'null'); if(o){ ['weekendOff','holidayOff','eventOff'].forEach(function(k){ if(typeof o[k]==='boolean') OPS[k]=o[k]; }); if(o.events && typeof o.events==='object') OPS.events=o.events; if(Array.isArray(o.modes) && o.modes.length===RULES.modes.length) OPS.modes=o.modes; if(Array.isArray(o.refreshHours) && o.refreshHours.length===2) OPS.refreshHours=o.refreshHours; if(typeof o.refreshDayOff==='boolean') OPS.refreshDayOff=o.refreshDayOff; } const c=localStorage.getItem('sw_crowd'); if(c==='quiet'||c==='normal'||c==='busy') UI.crowd=c; }catch(err){}
  if(/^(quiet|normal|busy)$/.test(params.get('crowd')||'')) UI.crowd=params.get('crowd');
  const opsSave=function(){ try{ localStorage.setItem('sw_ops', JSON.stringify(OPS)); }catch(err){} };
  const modesOk=function(L){ const t=function(x){ return /^\d\d:\d\d$/.test(x)?hm(x):NaN; }; for(let i=0;i<L.length;i++){ const a=t(L[i][0]), b=t(L[i][1]); if(!(a<b)) return RULES.modes[i].ko+' '+(i+1)+'번째 줄: 끝이 시작보다 늦어야 함'; if(i>0 && a<t(L[i-1][1])) return RULES.modes[i].ko+' 시작이 앞 줄 끝보다 이름'; } return ''; };
  const modesUse=function(L){ L.forEach(function(x,i){ RULES.modes[i].from=x[0]; RULES.modes[i].to=x[1]; }); };
  if(OPS.modes && !modesOk(OPS.modes)) modesUse(OPS.modes); else OPS.modes=null;
  const NN=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
  const simDate=function(){ if(UI.clock==='now') return new Date(); return new Date(UI.simBase.getTime()+(performance.now()-UI.simAt)*UI.speed); };
  const manual=function(){ if(ENG.ctx) ENG.fastUntil=ENG.ctx.currentTime+4; };
  const inputs=function(){ return {breathKey:(UI.breathKey==='auto'?null:UI.breathKey), swell:(UI.swell==='auto'?null:UI.swell), ops:OPS, insts:UI.insts, place:UI.place, date:simDate(), weather:UI.weather, crowd:UI.crowd, layers:UI.layers, strength:UI.strength, combo:UI.combo, roomLen:UI.roomLen, roomT:(UI.roomStart==null)?null:(performance.now()-UI.roomStart)/1000, harmLock:(UI.place==='room' && UI.roomStart!=null)?UI.roomHarm:null, always:UI.always}; };
  function seg(id, items, cur, fn){ const el=$(id); el.innerHTML=items.map(function(x){ return '<button type="button" data-v="'+x[0]+'"'+(x[0]===cur?' class="on"':'')+'>'+esc(x[1])+'</button>'; }).join(''); el.onclick=function(e){ const b=e.target.closest('button'); if(!b) return; el.querySelectorAll('button').forEach(function(q){ q.classList.toggle('on', q===b); }); fn(b.dataset.v); }; }
  function placeSet(v){ if(!LAYBY[v]) return; manual(); UI.place=v; UI.layers=LAYBY[v]; document.body.dataset.place=v; if(v!=='room') UI.roomStart=null; try{ localStorage.setItem('sw_space', v); }catch(err){} $('place').querySelectorAll('button').forEach(function(q){ q.classList.toggle('on', q.dataset.v===v); }); onlyShow(); layerBoxes(); tick(); }
  function onlyShow(){ document.querySelectorAll('[data-only]').forEach(function(el){ el.hidden=el.dataset.only.split(' ').indexOf(UI.place)<0; }); }
  seg('place', RULES.spaces.map(function(s){ return [s.id, s.ko]; }), UI.place, placeSet); document.body.dataset.place=UI.place; onlyShow();
  $('breathSel').innerHTML='<option value="auto">자리 따라</option>'+RULES.sumwave.combos.map(function(c){ const cb=RULES.comboBreath[c.id]; return '<option value="'+c.id+'">'+esc(c.ko)+' '+esc(RULES.breaths[cb[1]].ko)+'</option>'; }).join(''); $('breathSel').onchange=function(){ manual(); UI.breathKey=this.value; tick(); };
  seg('swellSeg', [['auto','자리 따라']].concat(['soft','normal','strong'].map(function(k){ return [k, RULES.swell[k].ko]; })), UI.swell, function(v){ manual(); UI.swell=v; tick(); });
  function strengthSet(v){ manual(); UI.strength=v; try{ localStorage.setItem('sw_strength', v); }catch(err){} ['strength','strengthA'].forEach(function(id){ $(id).querySelectorAll('button').forEach(function(q){ q.classList.toggle('on', q.dataset.v===v); }); }); tick(); }
  const STR=Object.keys(RULES.refresh.strength).map(function(k){ return [k, RULES.refresh.strength[k].ko]; }); seg('strength', STR, UI.strength, strengthSet); seg('strengthA', STR, UI.strength, strengthSet);
  seg('weather', Object.keys(RULES.weather).map(function(k){ return [k, RULES.weather[k].ko]; }), UI.weather, function(v){ manual(); UI.weather=v; tick(); });
  seg('speed', [['1','실제 속도'],['60','60배'],['600','600배']], '1', function(v){ const d=simDate(); UI.speed=+v; ENG.speed=+v; if(UI.clock==='sim'){ UI.simBase=d; UI.simAt=performance.now(); } tick(); });
  function layerBoxes(){ $('layers').innerHTML=(LAYSHOW[UI.place]||Object.keys(UI.layers)).filter(function(k){ return k in UI.layers; }).map(function(k){ const tk=(k in TRIMOF)?TRIMOF[k]:k; const tv=tk?ENG.trims[tk]:0; return '<div class="lay"><label class="ck"><input type="checkbox" data-l="'+k+'"'+(UI.layers[k]?' checked':'')+'> '+LAYKO[k]+'</label>'+(tk?'<input type="range" min="-12" max="12" step="1" value="'+tv+'" data-t="'+tk+'"><span class="num k" data-tv="'+tk+'">'+(tv>0?'+':'')+tv+' dB</span>':'')+'</div>'; }).join(''); }
  layerBoxes();
  function instChips(){ const all=RULES.melody.insts.slice(); if(ENG.real&&ENG.real.mel) Object.keys(ENG.real.mel).forEach(function(k){ if(all.indexOf(k)<0) all.push(k); }); ENG.instOff=ENG.instOff||{};
    $('insts').innerHTML=all.map(function(k){ const on=(RULES.melody.insts.indexOf(k)>=0)?(UI.insts.indexOf(k)>=0):!ENG.instOff[k]; const n=(ENG.real&&ENG.real.mel&&ENG.real.mel[k])?ENG.real.mel[k].length:0; return '<button type="button" data-i="'+esc(k)+'"'+(on?' class="on"':'')+'>'+esc((RULES.melody.ko||{})[k]||k)+(n?' <span class="k">'+n+'</span>':'')+'</button>'; }).join(''); }
  instChips();
  $('insts').onclick=function(e){ const b=e.target.closest('button'); if(!b) return; const k=b.dataset.i; manual(); if(RULES.melody.insts.indexOf(k)>=0){ const i=UI.insts.indexOf(k); if(i>=0) UI.insts.splice(i,1); else UI.insts.push(k); } else ENG.instOff[k]=!ENG.instOff[k]; ENG.gkLeft=0; instChips(); tick(); };
  $('layers').addEventListener('input', function(e){ const el=e.target; manual(); if(el.dataset.l){ UI.layers[el.dataset.l]=el.checked; layersSave(); if(el.dataset.l==='gugak' && el.checked) ENG.gkSoon=true; if(el.dataset.l==='handpan' && el.checked) ENG.hpNext=0; } if(el.dataset.t){ ENG.trims[el.dataset.t]=+el.value; $('layers').querySelector('[data-tv="'+el.dataset.t+'"]').textContent=(+el.value>0?'+':'')+el.value+' dB'; try{ localStorage.setItem('sw_trims', JSON.stringify(ENG.trims)); }catch(err){} } tick(); });
  try{ const t=JSON.parse(localStorage.getItem('sw_trims')||'null'); if(t){ Object.keys(ENG.trims).forEach(function(k){ if(typeof t[k]==='number') ENG.trims[k]=t[k]; }); layerBoxes(); } const c=+localStorage.getItem('sw_calib'); if(c>20&&c<90) ENG.calib=c; }catch(err){}
  $('calib').value=ENG.calib; $('calib').oninput=function(){ const v=+this.value; if(v>20&&v<90){ ENG.calib=v; try{ localStorage.setItem('sw_calib', String(v)); }catch(err){} } };
  $('combo').innerHTML=RULES.sumwave.combos.map(function(c){ return '<option value="'+c.id+'">'+c.ko+' (들숨 '+c.breath[0]+'초, 날숨 '+c.breath[1]+'초)</option>'; }).join(''); $('combo').value=UI.combo; $('combo').onchange=function(){ manual(); UI.combo=this.value; tick(); };
  $('roomLen').onchange=function(){ UI.roomLen=+this.value; };
  $('roomGo').onclick=function(){ manual(); if(UI.roomStart==null){ UI.roomStart=performance.now(); UI.roomHarm=harmOf(simDate(), UI.weather); if(!ENG.on) power(true); } else UI.roomStart=null; tick(); };
  $('key').innerHTML='<option value="auto">자동 (시간, 날씨)</option>'+NN.map(function(n,i){ return '<option value="'+i+'">'+n+'</option>'; }).join(''); $('key').value='auto'; $('frame').innerHTML='<option value="auto">자동 (날씨)</option>'+Object.keys(RULES.harmony.modes).map(function(k){ return '<option value="'+k+'">'+RULES.harmony.modes[k].ko+'</option>'; }).join(''); $('frame').value='auto';
  const harmPick=function(){ const kv=$('key').value, fv=$('frame').value; if(kv==='auto' && fv==='auto'){ ENG.harmManual=false; ENG.harm=null; manual(); tick(); return; } const t=(UI.S&&UI.S.harm)||{key:2, mode:'major'}; ENG.harmManual=false; harmSet(kv==='auto'?t.key:+kv, fv==='auto'?t.mode:fv, ENG.ctx?ENG.ctx.currentTime:0, true); ENG.harmManual=true; manual(); tick(); };
  $('key').onchange=harmPick; $('frame').onchange=harmPick; if(false) $('key').onchange=function(){ ENG.key=+this.value; if(ENG.ctx){ const P=placeholders(ENG.ctx); ENG.bufs.sw=P.sw; ENG.bufs.mel=P.mel; ENG.bufs.chime=P.chime; ENG.gkHist=[]; } ENG.gkSt={ph:0, mot:null}; };
  $('cents').oninput=function(){ ENG.cents=Math.max(-50, Math.min(50, Math.round(+this.value||0))); };
  const save=function(u8, name){ const url=URL.createObjectURL(new Blob([u8], {type:'audio/midi'})); const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 1500); };
  $('dlSheet').onclick=function(){ save(sheetMidi(), '숨웨이브_음판.mid'); };
  $('dlSaeng').onclick=function(){ const fk=(RULES.harmony.modes[ENG.mode||'major']||{ko:''}).ko; save(saengMidi(7), '숨웨이브_생황구절_'+NN[ENG.key].replace('♭','b')+'_'+fk+'.mid'); };
  /* 시각 */
  const pad=function(n){ return String(n).padStart(2,'0'); };
  $('clockNow').onclick=function(){ manual(); UI.clock='now'; $('clockNow').classList.add('on'); $('clockSim').classList.remove('on'); $('simBox').hidden=true; $('previewMsg').hidden=true; tick(); };
  $('clockSim').onclick=function(){ manual(); const d=new Date(); const ds=$('simDate').value||(d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())); const ts=$('simTime').value||'08:25'; UI.simBase=new Date(ds+'T'+(ts.length>5?ts.slice(0,8):ts+':00')); if(isNaN(UI.simBase.getTime())) UI.simBase=new Date(); UI.simAt=performance.now(); UI.clock='sim'; $('clockSim').classList.add('on'); $('clockNow').classList.remove('on'); $('simBox').hidden=false; tick(); };
  { const d=new Date(); $('simDate').value=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); $('simTime').value=pad(d.getHours())+':'+pad(d.getMinutes()); }
  /* 오늘 흐름 띠: 눌러서 그 시각을 미리 들음 */
  function preview(min){ const d=simDate(); const t=new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(min/60), Math.round(min%60)); $('simDate').value=t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate()); $('simTime').value=pad(t.getHours())+':'+pad(t.getMinutes()); $('clockSim').onclick(); $('previewMsg').hidden=false; $('previewMsg').textContent=pad(t.getHours())+':'+pad(t.getMinutes())+' 을 미리 듣는 중. 지금으로 돌아가기'; if(!ENG.on) power(true); }
  $('previewMsg').onclick=function(){ $('clockNow').onclick(); };
  ['simDate','simTime'].forEach(function(id){ $(id).onchange=function(){ if(UI.clock==='sim') $('clockSim').onclick(); }; });
  /* 누른 순간에 소리 요소를 깨움(사파리는 누른 순간에만 틀게 해 줌) */
  function wake(){ if(ENG.ctx && ENG.ctx.state!=='running') ENG.ctx.resume(); const bs=[ENG.rbed, ENG.lbed].concat(ENG.mbeds?Object.keys(ENG.mbeds).map(function(k){ return ENG.mbeds[k]; }):[]); bs.forEach(function(B){ if(B && B.cur>=0){ const el=B.v[B.cur].el; const p=el.play(); if(p&&p.catch) p.catch(function(){}); B.paused=false; } }); }
  /* 휴대폰: 트는 동안 화면을 켜 두고(꺼지면 브라우저가 소리를 멈춤), 아이폰은 무음 스위치와 상관없이 재생으로. 돌아오면 다시 깨움 */
  let wakeL=null; function keepAwake(on){ try{ if(navigator.audioSession) navigator.audioSession.type=on?'playback':'auto'; }catch(err){}
    if(on && navigator.wakeLock && !wakeL && document.visibilityState==='visible'){ navigator.wakeLock.request('screen').then(function(w){ wakeL=w; w.addEventListener('release', function(){ wakeL=null; }); }).catch(function(){}); }
    if(!on && wakeL){ try{ wakeL.release(); }catch(err){} wakeL=null; }
    try{ if('mediaSession' in navigator){ navigator.mediaSession.metadata=new MediaMetadata({title:'숨웨이브', artist:'사운드오아시스', album:(RULES.spaces.filter(function(s){ return s.id===UI.place; })[0]||{}).ko||''}); navigator.mediaSession.playbackState=on?'playing':'paused'; } }catch(err){} }
  document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='visible' && ENG.on){ wake(); keepAwake(true); } });
  window.addEventListener('focus', function(){ if(ENG.on) wake(); });
  setInterval(function(){ if(ENG.on && ENG.ctx && ENG.ctx.state!=='running' && document.visibilityState==='visible'){ ENG.ctx.resume().catch(function(){}); ENG.resumeTry=(ENG.resumeTry||0)+1; if(ENG.resumeTry>3) $('autoMsg').hidden=false; } else ENG.resumeTry=0; }, 1500);
  function power(on){ engineStart(); wake(); manual(); keepAwake(on); ENG.on=on; $('power').textContent=on?'멈춤':'틀기'; $('power').classList.toggle('go', !on); tick(); }
  $('power').onclick=function(){ power(!ENG.on); };
  /* 운영 시간 상관없이: 쉬는 날, 야간, 운영 시간 밖에도 소리 남(들어 보기용). 이 기기에 남음 */
  try{ UI.always=localStorage.getItem('sw_always')==='1'; }catch(err){} if(params.get('always')==='1') UI.always=true; $('always').checked=UI.always;
  function alwaysSet(on){ manual(); UI.always=!!on; $('always').checked=UI.always; try{ localStorage.setItem('sw_always', UI.always?'1':'0'); }catch(err){} tick(); }
  $('always').onchange=function(){ alwaysSet(this.checked); };
  $('ref').onclick=function(){ manual(); UI.ref=!UI.ref; this.classList.toggle('on', UI.ref); if(UI.ref && !ENG.on) power(true); tick(); };
  /* 재료 */
  $('pickDir').onclick=function(){ $('dir').click(); };
  let lastPicked=null;
  async function matLoad(list, from){ $('matMsg').textContent='읽는 중'; const r=await loadFolder(list, function(a,b){ $('matMsg').textContent='읽는 중 '+a+' / '+b; }); $('matMsg').textContent=from+' '+r.n+'개 읽음'+(r.notes.length?' ('+r.notes.join(', ')+')':'')+(r.skipped.length?', 건너뜀 '+r.skipped.length+'개 ('+r.skipped.slice(0,4).join(', ')+(r.skipped.length>4?' 등':'')+')':''); matTable(); instChips(); tick(); if(r.unmeasured){ measureMissing(function(a,b){ $('sizeMsg').textContent='크기 표에 없는 녹음 재는 중 '+a+' / '+b; }).then(function(n){ $('sizeMsg').textContent=n?'크기 '+n+'개 잼 (이 기기에 남김)':''; }); } return r; }
  $('dir').onchange=async function(){ const fs=this.files; if(!fs||!fs.length) return; lastPicked=Array.from(fs); await matLoad(lastPicked, '고른 폴더에서'); $('opfsSave').disabled=!opfsOk(); this.value=''; };
  /* 이 기기에 저장: 브라우저 안 저장소(OPFS). 다음에 열면 저절로 읽음 */
  const opfsOk=function(){ return !!(navigator.storage && navigator.storage.getDirectory && window.FileSystemFileHandle && FileSystemFileHandle.prototype.createWritable); };
  async function opfsDir(create){ const r=await navigator.storage.getDirectory(); return r.getDirectoryHandle('재료', {create:!!create}); }
  async function opfsWalk(d, pre, out){ for await (const [nm, h] of d.entries()){ if(h.kind==='directory') await opfsWalk(h, pre+nm+'/', out); else out.push({file:await h.getFile(), path:'재료/'+pre+nm}); } return out; }
  async function opfsList(){ try{ return await opfsWalk(await opfsDir(false), '', []); }catch(err){ return []; } }
  $('opfsSave').onclick=async function(){ if(!lastPicked||!opfsOk()) return; const b=this; b.disabled=true; try{ if(navigator.storage.persist) await navigator.storage.persist(); const root=await opfsDir(true); let n=0, bytes=0;
      for(const f of lastPicked){ const parts=(f.webkitRelativePath||f.name).normalize('NFC').split('/'); const i=parts.indexOf('재료'); const rel=(i>=0?parts.slice(i+1):parts.slice(1)); if(!rel.length || /^\./.test(rel[rel.length-1])) continue; let d=root; for(let k=0;k<rel.length-1;k++) d=await d.getDirectoryHandle(rel[k], {create:true}); const fh=await d.getFileHandle(rel[rel.length-1], {create:true}); const w=await fh.createWritable(); await w.write(f); await w.close(); n++; bytes+=f.size; $('opfsMsg').textContent='저장 중 '+n+' / '+lastPicked.length; }
      $('opfsMsg').textContent='이 기기에 '+n+'개 저장함 ('+Math.round(bytes/1048576)+' MB). 다음에 열면 저절로 읽음'; }catch(err){ $('opfsMsg').textContent='저장 못 함: '+err.message; } b.disabled=false; opfsInfo(); };
  let clearArm=0; $('opfsClear').onclick=async function(){ if(Date.now()-clearArm>4000){ clearArm=Date.now(); $('opfsMsg').textContent='한 번 더 누르면 이 기기에 저장한 재료를 지움 (원본 폴더는 그대로)'; return; } clearArm=0; try{ const r=await navigator.storage.getDirectory(); await r.removeEntry('재료', {recursive:true}); $('opfsMsg').textContent='이 기기 저장분을 지움'; }catch(err){ $('opfsMsg').textContent='지울 것 없음'; } opfsInfo(); };
  async function opfsInfo(){ if(!navigator.storage || !navigator.storage.getDirectory){ $('opfsMsg').textContent='이 브라우저는 기기 저장이 안 됨'; return; } const L=await opfsList(); $('opfsState').textContent=L.length?('이 기기에 저장된 재료 '+L.length+'개, '+Math.round(L.reduce(function(a,x){ return a+x.file.size; },0)/1048576)+' MB'):'이 기기에 저장된 재료 없음'; return L; }
  (async function(){ const q=new URLSearchParams(location.search); const L=(q.get('mat')==='web')?[]:await opfsInfo(); if(L && L.length){ await matLoad(L, '이 기기에서'); return; } const W=await webList(); if(W.length) await matLoad(W, '인터넷 재료'); })();
  $('webMat').onclick=async function(){ const W=await webList(); if(W.length) await matLoad(W, '인터넷 재료'); else $('matMsg').textContent='사이트에 재료 목록이 없음'; };
  function matTable(){ const R=ENG.real||{}, F=ENG.files||{nat:{},lobby:{},mel:{}}; const row=function(nm, v){ return '<tr><td>'+esc(nm)+'</td><td class="num">'+v+'</td></tr>'; }; const tmp='<span class="k">임시 소리</span>'; const H=['<table class="mat"><tr><th>재료</th><th>들어온 것</th></tr>'];
    Object.keys(RULES.nat).forEach(function(k){ const L=F.nat[k]||[]; H.push(row('자연/'+RULES.nat[k], L.length?L.length+'개 (흘려 틂'+(L.some(function(e){ return e.rms==null; })?', 크기 재는 중':'')+')':(RULES.masks[k]?tmp:'<span class="k">없음</span>'))); });
    Object.keys(RULES.cats).forEach(function(k){ H.push(row('신호/'+RULES.cats[k], R.sig&&R.sig[k]?R.sig[k].length+'개':tmp)); });
    [['drone','드론'],['swell','스웰'],['pad','패드'],['gugak','국악'],['muffle','먹먹'],['cosmos','우주']].forEach(function(x){ const fl=(F.sw&&F.sw[x[0]])||[]; const pn=Object.keys((F.swn&&F.swn[x[0]])||{}); if(pn.length){ H.push(row('숨웨이브/'+x[1], '패치 '+pn.length+'개 (음 하나씩 쌓음, '+pn.join(', ')+')')); return; } if(x[0]==='gugak'){ H.push(row('숨웨이브/국악 (국악기 바닥)', '<span class="k">없음 (신스 바닥만)</span>')); return; } if(x[0]==='muffle'||x[0]==='cosmos'){ H.push(row('숨웨이브/'+x[1]+' (리프레시룸 장면 바닥)', '<span class="k">없음 (보통 패드)</span>')); return; } H.push(row('숨웨이브/'+x[1], fl.length?fl.length+'개 (흘려 틂, '+fl.map(function(e){ return e.name; }).join(', ')+')':(R.sw&&R.sw[x[0]]?R.sw[x[0]].length+'개':tmp))); });
    { const W=F.swb||{}; const n=Object.keys(W).reduce(function(a,k){ return a+Object.keys(W[k]).reduce(function(x,sk){ return x+Object.keys(W[k][sk]).length; },0); },0); H.push(row('숨웨이브/스웰숨 (로직에서 숨 모양을 구움)', n?n+'개 ('+Object.keys(W).join(', ')+')'+(ENG.swbOn?', 지금 씀':''):'<span class="k">없음 (엔진이 숨을 입힘)</span>')); }
    const ins=RULES.melody.insts.concat(['핸드팬','패드','현','베이스','싱잉볼','풍경','팀파니','별빛종','방향','편종']); Object.keys(F.mel||{}).forEach(function(k){ if(ins.indexOf(k)<0) ins.push(k); });
    ins.forEach(function(k){ const st=ENG.melState[k]; const nt=R.notes&&R.notes[k]; const ph=R.mel&&R.mel[k]; const fl=(F.mel[k]||[]).length; let v; if(nt) v='음판 '+nt.length+'칸'; else if(ph) v='구절 '+ph.length+'개'; else if(fl) v=fl+'개 '+(st==='loading'||st==='queued'?'(푸는 중)':'(쓸 때 풂)'); else v=RULES.melody.note[k]?'<span class="k">임시 음판 (엔진이 멜로디를 지음)</span>':tmp; H.push(row('멜로디/'+k, v)); });
    H.push(row('편종', R.chime&&R.chime.length?R.chime.length+'개':tmp)); const lk=Object.keys(F.lobby||{}); H.push(row('로비', lk.length?lk.map(function(k){ return k+' '+F.lobby[k].length; }).join(', '):'<span class="k">없음</span>')); H.push('</table>');
    if(ENG.melErr&&ENG.melErr.length) H.push('<p class="k">'+esc(ENG.melErr.join(', '))+'</p>'); $('matT').innerHTML=H.join(''); }
  ENG.onMel=function(){ matTable(); instChips(); };
  matTable();
  /* 운영 화면 */
  $('opWeekend').checked=OPS.weekendOff; $('opHoliday').checked=OPS.holidayOff; $('opEvent').checked=OPS.eventOff;
  [['opWeekend','weekendOff'],['opHoliday','holidayOff'],['opEvent','eventOff']].forEach(function(x){ $(x[0]).onchange=function(){ manual(); OPS[x[1]]=this.checked; opsSave(); tick(); }; });
  function modesTable(){ $('opModes').innerHTML='<table><tr><th>모드</th><th>시작</th><th>끝</th><th>역할</th></tr>'+RULES.modes.map(function(m,i){ return '<tr><td>'+esc(m.ko)+'</td><td><input type="time" data-mi="'+i+'" data-e="0" value="'+m.from+'"></td><td><input type="time" data-mi="'+i+'" data-e="1" value="'+m.to+'"></td><td class="k">'+(m.role==='mask'?'마스킹':'신호')+'</td></tr>'; }).join('')+'</table>'; }
  modesTable();
  $('opModes').onchange=function(){ const L=RULES.modes.map(function(m){ return [m.from, m.to]; }); $('opModes').querySelectorAll('input[data-mi]').forEach(function(el){ L[+el.dataset.mi][+el.dataset.e]=el.value; }); const bad=modesOk(L);
    if(bad){ $('opModesMsg').textContent='반영 안 함. '+bad; return; } manual(); modesUse(L); OPS.modes=L; opsSave(); $('opModesMsg').textContent='반영함'; $('rules').innerHTML=rulesHtml(); tick(); };
  $('opModesReset').onclick=function(){ manual(); modesUse(DEF_MODES); OPS.modes=null; opsSave(); modesTable(); $('opModesMsg').textContent='처음 값으로 돌림'; $('rules').innerHTML=rulesHtml(); tick(); };
  $('rfFrom').value=OPS.refreshHours[0]; $('rfTo').value=OPS.refreshHours[1]; $('rfDayOff').checked=!!OPS.refreshDayOff;
  ['rfFrom','rfTo'].forEach(function(id){ $(id).onchange=function(){ const a=$('rfFrom').value, b=$('rfTo').value; if(!/^\d\d:\d\d$/.test(a)||!/^\d\d:\d\d$/.test(b)||hm(a)>=hm(b)){ $('rfMsg').textContent='끝이 시작보다 늦어야 함'; return; } manual(); OPS.refreshHours=[a,b]; opsSave(); $('rfMsg').textContent='반영함'; tick(); }; });
  $('rfDayOff').onchange=function(){ manual(); OPS.refreshDayOff=this.checked; opsSave(); tick(); };
  function evList(){ const ks=Object.keys(OPS.events).sort(); const today=ymd(new Date()); $('evList').innerHTML=ks.length?ks.map(function(k){ return '<div class="ev num'+(k<today?' k':'')+'"><span>'+k+'</span><span>'+esc(OPS.events[k])+'</span><button type="button" data-del="'+k+'">빼기</button></div>'; }).join(''):'<span class="k">적어 둔 날 없음</span>'; }
  evList();
  $('evAdd').onclick=function(){ const d=$('evDate').value; if(!/^\d{4}-\d\d-\d\d$/.test(d)) return; manual(); OPS.events[d]=($('evName').value||'').trim()||'쉬는 날'; opsSave(); evList(); tick(); };
  $('evList').onclick=function(e){ const b=e.target.closest('button[data-del]'); if(!b) return; manual(); delete OPS.events[b.dataset.del]; opsSave(); evList(); tick(); };
  /* 관리자 화면: 붐빔만 */
  const CROWD=[['quiet','한산'],['normal','보통'],['busy','혼잡']];
  function crowdSet(v){ manual(); UI.crowd=v; try{ localStorage.setItem('sw_crowd', v); }catch(err){} ['crowd','crowdA'].forEach(function(id){ $(id).querySelectorAll('button').forEach(function(q){ q.classList.toggle('on', q.dataset.v===v); }); }); tick(); }
  seg('crowd', CROWD, UI.crowd, crowdSet); seg('crowdA', CROWD, UI.crowd, crowdSet);
  const adminView=function(on){ document.body.classList.toggle('admin', on); $('adminGo').textContent=on?'전체 화면':'관리자 화면'; };
  $('adminGo').onclick=function(){ const on=!document.body.classList.contains('admin'); try{ history.replaceState(null,'',on?'#admin':location.pathname+location.search); }catch(err){} adminView(on); };
  adminView(location.hash==='#admin');
  /* 규칙표 */
  function rulesHtml(){ const H=[]; const T=function(h, rows){ H.push('<table><tr>'+h.map(function(x){ return '<th>'+x+'</th>'; }).join('')+'</tr>'+rows.map(function(r){ return '<tr>'+r.map(function(x){ return '<td>'+x+'</td>'; }).join('')+'</tr>'; }).join('')+'</table>'); };
    H.push('<h3>겹칠 때 순서</h3><ol>'+RULES.order.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ol>');
    H.push('<h3>시간대</h3>'); T(['모드','시간','역할','까닭'], RULES.modes.map(function(m){ return [m.ko, m.from+'~'+m.to, m.role==='mask'?'마스킹':'신호', esc(m.why)]; }).concat([[RULES.night.ko,'그 밖','정지',esc(RULES.night.why)]]));
    const CL=RULES.calendar; H.push('<h3>쉬는 날 (공용공간)</h3>'); T(['무엇','규칙'], [['주말', CL.weekendOff?'끔':'틂'],['공휴일', (CL.holidayOff?'끔':'틂')+'. '+CL.years.join(', ')+'년 표'],['적어 둔 날', (CL.eventOff?'끔':'틂')+'. 1층 공연, 임시공휴일']]); H.push('<p class="k">'+esc(CL.why)+'</p>');
    CL.years.forEach(function(y){ H.push('<p class="k">'+y+'년 공휴일: '+Object.keys(CL.holidays).filter(function(k){ return k.indexOf(y+'-')===0; }).map(function(k){ return (+k.slice(5,7))+'.'+(+k.slice(8))+' '+esc(CL.holidays[k]); }).join(', ')+'</p>'); });
    H.push('<h3>크기 (dBA)</h3>'); T(['','한산','보통','혼잡'], [['업무(마스킹)', RULES.level.mask.quiet, RULES.level.mask.normal, RULES.level.mask.busy],['출근 점심 퇴근(신호)', RULES.level.signal.quiet, RULES.level.signal.normal, RULES.level.signal.busy]]); H.push('<p class="k">상한 '+RULES.level.cap+' dBA. 신호음은 바탕보다 '+RULES.level.sigOverBed+' dB 위. '+esc(RULES.level.why)+'</p>');
    const D=RULES.density; H.push('<h3>신호음 수 (1분에)</h3>'); T(['모드','수'], [['출근', D.in.from+' 에서 '+D.in.to+' 로'],['점심','처음 '+D.lunch.headMin+'분 '+D.lunch.head+', 그 뒤 '+D.lunch.rest],['퇴근', D.out.from],['업무', 0]]); H.push('<p class="k">한산 x'+D.crowd.quiet+', 혼잡 x'+D.crowd.busy+'. '+esc(D.why)+'</p>');
    H.push('<h3>날씨</h3>'); T(['날씨','바탕 (dB)','고음 상한','신호음','까닭'], Object.keys(RULES.weather).map(function(k){ const w=RULES.weather[k]; return [w.ko, Object.keys(w.mask).map(function(m){ return RULES.masks[m]+' '+w.mask[m]; }).join(', '), w.tone>=20000?'없음':w.tone+' Hz', w.sig?w.sig.map(function(p){ return RULES.cats[p[0]]; }).join(', ')+(w.sigSummer?' (여름엔 개구리도)':''):'절기 것'+(w.sigMul!==1?' x'+w.sigMul:''), esc(w.why)]; }));
    H.push('<h3>빛</h3>'); T(['구간','고음 상한','까닭'], Object.keys(RULES.light).map(function(k){ const l=RULES.light[k]; return [l.ko, l.tone>=20000?'없음':l.tone+' Hz', esc(l.why)]; }));
    H.push('<h3>절기</h3>'); T(['절기','신호음 (무게)'], RULES.groups.map(function(g){ return [g.ko, g.sig.map(function(p){ return RULES.cats[p[0]]+' '+p[1]; }).join(', ')]; }));
    const P=RULES.sumwave.public; H.push('<h3>숨웨이브, 공용공간</h3>'); T(['모드','숨','바탕보다','멜로디 구절 사이'], [['출근',P.in],['업무',P.work],['점심',P.lunch],['퇴근',P.out]].map(function(x){ return [x[0], '들숨 '+x[1].breath[0]+'초 날숨 '+x[1].breath[1]+'초', x[1].bus+' dB', x[1].gugak?x[1].gugak[0]+'~'+x[1].gugak[1]+'초':'없음']; })); H.push('<p class="k">'+esc(P.why)+'</p>');
    H.push('<h3>멜로디 구절, 모닥불, 편종</h3>'); T(['무엇','규칙'], [['멜로디', RULES.melody.insts.join(', ')+'. '+esc(RULES.melody.why)],['멜로디 짓기', '피아노, 하프, 가야금, 거문고, 양금. '+esc(RULES.melody.gen.why)],['생황', '구절을 골라 틈'],['구절', esc(RULES.sumwave.phrase.why)],['모닥불', RULES.fire.db+' dB. '+esc(RULES.fire.why)],['정시 편종', '바탕보다 '+RULES.chime.overBed+' dB 위. '+esc(RULES.chime.why)]]);
    H.push('<h3>자리</h3>'); T(['자리','하는 일'], RULES.spaces.map(function(x){ return [x.ko, esc(x.why)]; }));
    const RF=RULES.refresh; H.push('<h3>리프레시룸</h3>'); T(['무엇','규칙'], [['운영', RF.hours[0]+'~'+RF.hours[1]+(RF.dayOff?', 쉬는 날 끔':', 쉬는 날 없음')],['섞는 비', esc(RF.why)],['자연음', esc(RF.poolWhy)],['핸드팬', '바탕보다 '+(-RF.handpanDb)+' dB 아래. '+esc(RF.handpan.why)],['신호음', '1분에 '+RF.sigPerMin+'번. 새, 개구리, 낙엽 같은 절기 것'],['정시', '편종 한 번과 새 자연음 ('+RF.bedXfade+'초 겹침)'],['심장', '바탕보다 '+(-RF.heartDb)+' dB 아래. '+esc(RF.heart.why)]]);
    T(['날씨','자연음 갈래 (무게)'], Object.keys(RF.pool).map(function(k){ return [RULES.weather[k].ko, RF.pool[k].map(function(p){ return RULES.nat[p[0]]+' '+p[1]; }).join(', ')]; }).concat([['해질녘, 밤에 더함', RF.nightPool.map(function(p){ return RULES.nat[p[0]]+' '+p[1]; }).join(', ')]]));
    H.push('<h3>한 시간 장면</h3>'); T(['분','장면','먹먹','우주','뒤틀림'], RF.scenes.map(function(x){ const mid=(x.a+x.b)/2; const s=sceneOf(mid,'normal'); return [x.a+'~'+x.b, x.ko, s.muffle.toFixed(2), s.cosmos.toFixed(2), s.warp.toFixed(2)]; })); H.push('<p class="k">'+esc(RF.sceneWhy)+'. 세기: '+Object.keys(RF.strength).map(function(k){ return RF.strength[k].ko+' x'+RF.strength[k].k; }).join(', ')+'. 장면 사이는 1~5분에 걸쳐 넘어감</p>');
    const HM=RULES.harmony; H.push('<h3>조와 선법</h3>'); T(['무엇','규칙'], [['조 (시간)', esc(HM.keyWhy)],['선법 (날씨)', esc(HM.modeWhy)],['바닥 쌓기', '드론 '+HM.voice.drone.iv.join(' ')+', 패드 '+HM.voice.pad.iv.join(' ')+' (열린 4도는 '+HM.voice.pad.quartal.join(' ')+'), 숨 스웰 '+HM.voice.swell.iv.join(' ')+' (중심음에서 반음 몇 개 위)'],['바뀌는 때', esc(HM.why)],['화성 진행', '공용공간 '+HM.prog.sec.public+'초, 리프레시룸 '+HM.prog.sec.refresh+'초, 릴렉스룸 '+HM.prog.sec.room+'초마다 화음. '+esc(HM.prog.byPlace.why)]]);
    H.push('<h3>자리마다 바닥 묶음</h3>'); T(['자리','국악기','패드','드론','숨 스웰','까닭'], ['refresh','room','public'].map(function(k){ const B=HM.placeBed[k]; return [({refresh:'리프레시룸',room:'릴렉스룸',public:'공용공간'})[k], (B.gugak||[]).join(', '), (k==='room'?'상태 따라, 못 쓰면 ':'')+(B.pad||['전부']).join(', '), (k==='room'?'상태 따라, 못 쓰면 ':'')+(B.drone||['전부']).join(', '), (B.swell||['전부']).join(', '), esc(B.why)]; })); H.push('<p class="k">'+esc(HM.gkWhy)+'</p>');
    H.push('<h3>호흡 여덟 (호흡 앰비언트)</h3>'); H.push('<p class="k">'+esc(RULES.swell.why)+'. '+esc(RULES.swell.filt.why)+'. 리프레시룸과 로비도 이 여덟 가운데서 고름</p>');
    T(['상태','호흡','패드','드론','곁 포인트'], RULES.sumwave.combos.map(function(c){ const cb=RULES.comboBreath[c.id]; const CT=RULES.breathCats[cb[0]]; return [c.ko, RULES.breaths[cb[1]].ko, CT.pad, CT.drone, CT.points.join(', ')]; }));
    T(['곁 포인트','자리','간격(초)','크기(dB)'], Object.keys(RULES.points).map(function(k){ const p=RULES.points[k]; return [k, esc(p.why), p.gap[0]+'~'+p.gap[1], p.db]; }));
    H.push('<h3>숨웨이브 바닥과 움직임</h3>'); T(['무엇','규칙'], [['돌려 쓰기', esc(RULES.sumwave.swap.why)],['움직임', esc(RULES.motion.why)]]);
    H.push('<h3>날씨 효과 (공용공간 말고)</h3>'); T(['날씨','효과'], Object.keys(RULES.fx.weather).map(function(k){ const f=RULES.fx.weather[k]; return [RULES.weather[k].ko, Object.keys(f).map(function(x){ return ({muffle:'먹먹',cosmos:'우주',warp:'뒤틀림'})[x]+' '+f[x]; }).join(', ')]; }).concat([['밤', '우주 '+RULES.fx.night.cosmos]])); H.push('<p class="k">'+esc(RULES.fx.why)+'</p>');
    const LG=RULES.lobbyGen; H.push('<h3>로비, 지어 트는 음악</h3>'); T(['무엇','규칙'], [['흐름', esc(LG.why)],['구간', Object.keys(LG.sections).map(function(k){ const x=LG.sections[k]; return x.ko+' '+x.bars[0]+'~'+x.bars[1]+'마디'; }).join(', ')],['진행 (장조)', LG.modes.major.prog.map(function(p){ return p.join('-'); }).join(', ')],['진행 (도리안)', LG.modes.dorian.prog.map(function(p){ return p.join('-'); }).join(', ')],['진행 (단조)', LG.modes.aeolian.prog.map(function(p){ return p.join('-'); }).join(', ')],['크기 (dB)', '패드 '+LG.db.pad+', 현 '+LG.db.str+', 베이스 '+LG.db.bass+', 멜로디 '+LG.db.mel+', 하프 펼침 '+LG.db.arp+', 자연음 '+LG.nature+', 숨웨이브 '+LG.swBus+'. 목표 '+LG.dba+' dBA']]);
    H.push('<h3>로비, 곡 폴더</h3>'); T(['폴더','시간'], RULES.lobby.slots.map(function(x){ return [x[0], x[1]+'~'+x[2]]; })); H.push('<p class="k">'+esc(RULES.lobby.why)+'</p>');
    H.push('<h3>숨웨이브, 룸</h3>'); T(['상태','숨'], RULES.sumwave.combos.map(function(c){ return [c.ko, '들숨 '+c.breath[0]+'초 날숨 '+c.breath[1]+'초']; })); H.push('<p class="k">'+esc(RULES.sumwave.room.why)+'</p>');
    return H.join(''); }
  $('rules').innerHTML=rulesHtml();
  /* 돌기 */
  let lastWhy='';
  function tick(){ const inp=inputs(); if(UI.place==='room' && inp.roomT!=null && inp.roomT>UI.roomLen+2){ UI.roomStart=null; inp.roomT=null; }
    let S=resolve(inp);
    if(UI.ref){ S=Object.assign({}, S, {off:false, fast:true, dba:ENG.calib, mask:{water:1, rain:0, wind:0, snowwind:0, fire:0}, natOn:true, natMul:1, sigOn:false, swOn:false, gk:null, tone:20000}); S.why=[['기준 소리','물 바탕만 0 dB 로 냄. 소음계로 잰 값을 기준 칸에 적음']]; }
    if(ENG.ctx) engineApply(S); melKick(melNeeded(S, UI.layers)); UI.S=S;
    const d=inp.date; const H=[]; H.push('<div class="big">'+esc(S.mode?S.mode.ko:'')+(S.off?' <span class="k">소리 없음</span>':'')+'</div>');
    H.push('<div class="k num">'+d.getFullYear()+'.'+pad(d.getMonth()+1)+'.'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())+', '+esc(S.term.name)+', '+esc(RULES.light[S.light].ko)+' (일출 '+hhmm(S.sun.rise)+', 일몰 '+hhmm(S.sun.set)+')</div>');
    $('nowHead').innerHTML=H.join('');
    const w=S.why.map(function(x){ return '<tr><td>'+esc(x[0])+'</td><td>'+esc(x[1])+'</td></tr>'; }).join(''); if(w!==lastWhy){ $('why').innerHTML='<table class="sum">'+w+'</table>'; lastWhy=w; }
    $('roomGo').textContent=(UI.roomStart==null)?'세션 시작':'세션 멈춤'; $('roomBar').style.width=(UI.roomStart==null?0:Math.min(100, 100*(inp.roomT||0)/UI.roomLen))+'%';
    $('adminMsg').textContent=S.off?(S.dayOff?'오늘은 쉬는 날: '+S.dayOff:'지금은 소리 없는 시간'):(S.place==='public'?('목표 '+S.dba+' dBA, '+(S.mode.role==='mask'?'업무시간 마스킹':S.mode.ko+' 신호 시간')):(S.mode.ko+(S.scene?', '+S.scene.ko:'')));
    sceneView(S, d); statusEmit(S);
    const m=meterDb(); $('meter').textContent=ENG.on?('지금 크기 대강 '+(ENG.calib+m+30).toFixed(1)+' dBA (기준 '+ENG.calib+' dBA 일 때), 출력 '+m.toFixed(1)+' dBFS'):'';
    const bp=breathPhase(); const sw=S.swOn&&!S.off&&ENG.on; $('breath').style.opacity=sw?1:0.25; $('breathTxt').textContent=(sw&&bp)?(bp.ph+' '+Math.ceil(bp.left)+'초'):(S.breath?'들숨 '+S.breath[0]+'초 날숨 '+S.breath[1]+'초':''); if(bp){ $('breathDot').style.transform='scale('+(0.55+0.45*bp.sh)+')'; }
    $('events').innerHTML=ENG.log.slice(-6).reverse().map(function(e){ const t=new Date(e[0]); return '<div class="k num">'+pad(t.getHours())+':'+pad(t.getMinutes())+':'+pad(t.getSeconds())+' '+esc(e[1])+' '+esc(e[2])+'</div>'; }).join(''); }
  /* 장면 띠: 한 시간 */
  (function(){ const R=RULES.refresh; $('sceneBar').innerHTML=R.scenes.map(function(x){ return '<i data-s="'+x.id+'" style="width:'+((x.b-x.a)/60*100)+'%">'+x.ko+'</i>'; }).join('')+'<b id="sceneNow"></b>'; })();
  const SCOL={clear:'s0', muffle:'s1', cosmos:'s2', warp:'s3', back:'s4'};
  let dayKey='';
  function dayView(S, d){ let a, b, segs=[]; const R=RULES.refresh;
    if(UI.place==='refresh'){ a=hm(OPS.refreshHours[0]); b=hm(OPS.refreshHours[1]); for(let h=Math.floor(a/60); h*60<b; h++){ R.scenes.forEach(function(x){ const s0=Math.max(a, h*60+x.a), s1=Math.min(b, h*60+x.b); if(s1>s0) segs.push([s0, s1, UI.layers.scene?SCOL[x.id]:'s0', x.ko]); }); } }
    else if(UI.place==='public' || UI.place==='lobby'){ a=hm(RULES.modes[0].from); b=hm(RULES.modes[RULES.modes.length-1].to); if(UI.place==='public') RULES.modes.forEach(function(m){ segs.push([hm(m.from), hm(m.to), m.role==='mask'?'s1':'s3', m.ko]); }); else RULES.lobby.slots.forEach(function(x){ const s0=Math.max(a,hm(x[1])), s1=Math.min(b, x[2]==='24:00'?1440:hm(x[2])); if(s1>s0) segs.push([s0, s1, ['s1','s2','s3','s4'][RULES.lobby.slots.indexOf(x)], x[0]]); }); }
    else { $('daySec').hidden=true; return; }
    $('daySec').hidden=false; const key=UI.place+a+b+UI.layers.scene+JSON.stringify(RULES.modes); const W=b-a;
    if(key!==dayKey){ dayKey=key; const H=[]; segs.forEach(function(s){ H.push('<i class="'+s[2]+'" style="left:'+((s[0]-a)/W*100)+'%;width:'+((s[1]-s[0])/W*100)+'%" title="'+esc(hhmm(s[0])+' '+s[3])+'"></i>'); });
      for(let m=Math.ceil(a/60)*60; m<=b; m+=60) H.push('<u style="left:'+((m-a)/W*100)+'%">'+(m/60)+'</u>'); H.push('<b id="dayNow"></b>'); $('dayBar').innerHTML=H.join('');
      $('dayLeg').innerHTML=UI.place==='refresh'?R.scenes.map(function(x){ return '<span><i class="'+SCOL[x.id]+'"></i>'+x.ko+'</span>'; }).join(''):(UI.place==='public'?'<span><i class="s1"></i>마스킹</span><span><i class="s3"></i>신호</span>':''); $('dayBar').onclick=function(e){ const r=this.getBoundingClientRect(); preview(a+(e.clientX-r.left)/r.width*W); }; }
    const mn=d.getHours()*60+d.getMinutes()+d.getSeconds()/60; const nw=$('dayNow'); if(nw){ nw.style.display=(mn>=a&&mn<=b)?'block':'none'; nw.style.left=((mn-a)/W*100)+'%'; } }
  function sceneView(S, d){ dayView(S, d); if(S.place==='lobby'){ const L=ENG.lg||{}; const G=RULES.lobbyGen; $('lgTxt').textContent=(S.off||!S.genOn||!L.sec)?'':('구간 '+G.sections[L.sec].ko+' ('+(L.secBars-L.barLeft)+'/'+L.secBars+'마디), '+G.modes[L.mode].ko+', 화음 '+(L.chordNow||'')+', 멜로디 '+(L.mel||'')); } if(S.place!=='refresh') return; const mh=d.getMinutes()+d.getSeconds()/60; $('sceneNow').style.left=(mh/60*100)+'%'; $('sceneBar').querySelectorAll('i').forEach(function(el){ el.classList.toggle('on', !!S.scene && el.dataset.s===S.scene.id); });
    const fx=ENG.fxNow||{}; $('sceneTxt').textContent=(S.off?'운영 시간 밖':(S.scene?S.scene.ko:''))+(ENG.rbed&&ENG.rbed.entry?', 자연음 '+ENG.rbed.entry.name:'')+', 효과 먹먹 '+(fx.muffle||0).toFixed(2)+' 우주 '+(fx.cosmos||0).toFixed(2)+' 뒤틀림 '+(fx.warp||0).toFixed(2); }
  /* 재생 기록: 이 기기에 남기고 CSV 로 받음 */
  let PLAY=[]; try{ PLAY=JSON.parse(localStorage.getItem('sw_playlog')||'[]'); }catch(err){ PLAY=[]; } let keptAt=Date.now(), playDirty=false, lastSpace=null;
  window.logKeepHook=function(){ ENG.log.forEach(function(e){ if(e[0]>keptAt){ PLAY.push([e[0], UI.place, e[1], e[2]]); playDirty=true; } }); if(ENG.log.length) keptAt=Math.max(keptAt, ENG.log[ENG.log.length-1][0]); if(PLAY.length>6000) PLAY.splice(0, PLAY.length-5000); };
  setInterval(function(){ if(!playDirty) return; playDirty=false; try{ localStorage.setItem('sw_playlog', JSON.stringify(PLAY)); }catch(err){} $('logMsg').textContent='기록 '+PLAY.length+'줄'; }, 5000);
  const fmt=function(t){ const d=new Date(t); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds()); };
  const dl=function(text, name, type){ const url=URL.createObjectURL(new Blob([text], {type:type})); const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 1500); };
  const csvq=function(x){ x=String(x==null?'':x); return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x; };
  const SPKO={}; RULES.spaces.forEach(function(x){ SPKO[x.id]=x.ko; });
  $('logCsv').onclick=function(){ dl('﻿'+'시각,자리,무엇,이름\n'+PLAY.map(function(r){ return [fmt(r[0]), SPKO[r[1]]||r[1], r[2], r[3]].map(csvq).join(','); }).join('\n'), '숨웨이브_재생기록_'+ymd(new Date())+'.csv', 'text/csv'); };
  let logArm=0; $('logClear').onclick=function(){ if(Date.now()-logArm>4000){ logArm=Date.now(); $('logMsg').textContent='한 번 더 누르면 기록을 비움'; return; } PLAY=[]; try{ localStorage.removeItem('sw_playlog'); }catch(err){} $('logMsg').textContent='비움'; };
  $('logMsg').textContent='기록 '+PLAY.length+'줄';
  /* 들어 보고 적기 */
  let REV=[]; try{ REV=JSON.parse(localStorage.getItem('sw_review')||'[]'); }catch(err){ REV=[]; }
  function revNow(){ const S=UI.S||{}; const last=ENG.log.slice(-3).map(function(e){ return e[1]+' '+e[2]; }).join(', '); return {t:Date.now(), space:SPKO[UI.place], mode:S.mode?S.mode.ko:'', scene:S.scene?S.scene.ko:'', weather:RULES.weather[UI.weather].ko, strength:RULES.refresh.strength[UI.strength].ko, bed:(UI.place==='refresh'&&ENG.rbed&&ENG.rbed.entry)?ENG.rbed.entry.name:(UI.place==='lobby'&&ENG.lbed&&ENG.lbed.entry?ENG.lbed.entry.name:''), fx:ENG.fxNow?JSON.stringify(ENG.fxNow):'', last:last}; }
  function revList(){ $('revList').innerHTML=REV.slice(-8).reverse().map(function(r){ return '<div class="ev"><span class="num k">'+fmt(r.t).slice(5,16)+'</span><span>'+(r.verdict==='good'?'좋음':'고침')+'</span><span class="k">'+esc([r.space, r.scene||r.mode, r.bed].filter(Boolean).join(', '))+'</span><span>'+esc(r.note||'')+'</span></div>'; }).join('')||'<span class="k">적은 것 없음</span>'; $('revN').textContent=REV.length?REV.length+'개':''; }
  ['revGood','revFix'].forEach(function(id){ $(id).onclick=function(){ const r=revNow(); r.verdict=(id==='revGood')?'good':'fix'; r.note=$('revNote').value.trim(); REV.push(r); try{ localStorage.setItem('sw_review', JSON.stringify(REV)); }catch(err){} $('revNote').value=''; revList(); }; });
  $('revJson').onclick=function(){ dl(JSON.stringify(REV, null, 1), '숨웨이브_들어본것_'+ymd(new Date())+'.json', 'application/json'); };
  revList();
  /* 다른 프로그램과 잇기: 주소 뒤 값, window.Sumwave, postMessage, BroadcastChannel('sumwave') */
  const listeners=[]; let lastStat='', inSet=false;
  function status(){ const S=UI.S||{}; return {space:UI.place, spaceKo:SPKO[UI.place], on:!!ENG.on, off:!!S.off, dayOff:S.dayOff||null, mode:S.mode?S.mode.id:null, modeKo:S.mode?S.mode.ko:null, weather:UI.weather, crowd:UI.crowd, strength:UI.strength, scene:S.scene?S.scene.id:null, sceneKo:S.scene?S.scene.ko:null, fx:ENG.fxNow||null, dba:S.dba||null, layers:Object.assign({}, UI.layers),
    bed:(ENG.rbed&&ENG.rbed.entry&&UI.place==='refresh')?ENG.rbed.entry.name:null, track:(ENG.lbed&&ENG.lbed.entry&&UI.place==='lobby')?ENG.lbed.entry.name:null, breath:S.breath||null, roomT:(UI.roomStart==null)?null:Math.round((performance.now()-UI.roomStart)/1000)}; }
  let bc=null; try{ bc=new BroadcastChannel('sumwave'); bc.onmessage=function(e){ const d=e.data||{}; if(d.set) apiSet(d.set); if(d.get) bc.postMessage({status:status()}); }; }catch(err){}
  function statusEmit(){ if(inSet) return; const st=status(); const k=JSON.stringify(st); if(k===lastStat) return; lastStat=k; listeners.forEach(function(f){ try{ f(st); }catch(err){} }); if(window.parent!==window){ try{ window.parent.postMessage({sumwaveStatus:st}, '*'); }catch(err){} } if(bc){ try{ bc.postMessage({status:st}); }catch(err){} } }
  function apiSet(o){ if(!o || typeof o!=='object') return status(); inSet=true; try{ apiSet1(o); } finally { inSet=false; } manual(); tick(); return status(); }
  function apiSet1(o){ if(o.space) placeSet(o.space); if(typeof o.always==='boolean') alwaysSet(o.always); if(o.weather && RULES.weather[o.weather]){ $('weather').querySelector('[data-v="'+o.weather+'"]').click(); } if(o.crowd && /^(quiet|normal|busy)$/.test(o.crowd)) crowdSet(o.crowd);
    if(o.strength && RULES.refresh.strength[o.strength]) $('strength').querySelector('[data-v="'+o.strength+'"]').click(); if(o.combo && RULES.sumwave.combos.some(function(c){ return c.id===o.combo; })){ UI.combo=o.combo; $('combo').value=o.combo; }
    if(o.roomLen && [600,1200,2400].indexOf(+o.roomLen)>=0){ UI.roomLen=+o.roomLen; $('roomLen').value=String(o.roomLen); }
    if(o.layers && typeof o.layers==='object'){ Object.keys(o.layers).forEach(function(k){ if(k in UI.layers) UI.layers[k]=!!o.layers[k]; }); layersSave(); layerBoxes(); }
    if(o.roomStart===true && UI.place==='room' && UI.roomStart==null) $('roomGo').click(); if(o.roomStart===false && UI.roomStart!=null) $('roomGo').click();
    if(typeof o.power==='boolean' && o.power!==ENG.on) power(o.power); if(typeof o.admin==='boolean') adminView(o.admin); }
  window.addEventListener('message', function(e){ const d=e.data; if(!d || typeof d!=='object') return; const o=d.sumwave||(d.type==='sumwave'?d.set:null); if(o){ const st=apiSet(o); try{ if(e.source) e.source.postMessage({sumwaveStatus:st}, e.origin==='null'?'*':e.origin); }catch(err){} } });
  window.Sumwave={ set:apiSet, get:status, on:function(f){ if(typeof f==='function') listeners.push(f); return function(){ const i=listeners.indexOf(f); if(i>=0) listeners.splice(i,1); }; }, rules:RULES, version:'__VER__' };
  /* 저절로 틀기(?autostart=1). 키오스크 크롬은 --autoplay-policy=no-user-gesture-required */
  if(params.get('admin')==='1') adminView(true);
  if(params.get('autostart')==='1'){ power(true); const kick=function(){ if(ENG.ctx && ENG.ctx.state==='suspended') ENG.ctx.resume(); [ENG.rbed, ENG.lbed].forEach(function(B){ if(B && B.paused===false && B.cur>=0) B.v[B.cur].el.play().catch(function(){}); }); if(ENG.mbeds) Object.keys(ENG.mbeds).forEach(function(k){ const B=ENG.mbeds[k]; if(B.cur>=0 && !B.paused) B.v[B.cur].el.play().catch(function(){}); }); };
    document.addEventListener('pointerdown', kick); document.addEventListener('keydown', kick); setTimeout(function(){ if(ENG.ctx && ENG.ctx.state!=='running') $('autoMsg').hidden=false; }, 1500); }
  setInterval(function(){ if(ENG.ctx && ENG.ctx.state==='running') $('autoMsg').hidden=true; }, 1000);
  /* 새 판 알림: 5분마다 사이트의 판 번호를 보고 다르면 아래 띠. 누르면 새로 엶(틀던 자리와 설정은 이 기기에 남아 있음) */
  function verCheck(){ if(!/^https?:$/.test(location.protocol)) return; fetch('./index.html?v='+Date.now(), {cache:'no-store'}).then(function(r){ return r.ok?r.text():''; }).then(function(t){ const m=t.match(/version:'([0-9a-f]{8})'/); if(m && m[1]!==window.Sumwave.version) $('newVer').hidden=false; }).catch(function(){}); }
  $('newVer').onclick=function(){ const u=new URL(location.href); if(ENG.on) u.searchParams.set('autostart','1'); location.replace(u.toString()); };
  setTimeout(verCheck, 20000); setInterval(verCheck, 300000);
  /* 초기화: 층 켬 끔과 크기, 멜로디, 입력(날씨 붐빔 세기 호흡 스웰)을 처음 값으로. 운영 시간표는 그대로 */
  function resetAll(){ manual(); Object.keys(LAYBY).forEach(function(k){ LAYBY[k]=JSON.parse(JSON.stringify(LAYDEF[k])); }); UI.layers=LAYBY[UI.place]; Object.keys(ENG.trims).forEach(function(k){ ENG.trims[k]=0; });
    UI.insts=RULES.melody.insts.slice(); ENG.instOff={}; ENG.gkLeft=0; UI.breathKey='auto'; UI.swell='auto'; UI.combo='BalanceB'; UI.weather='clear';
    try{ ['sw_layers','sw_trims','sw_strength','sw_crowd'].forEach(function(k){ localStorage.removeItem(k); }); }catch(err){}
    const on=function(id, v){ const el=$(id); if(el) el.querySelectorAll('button').forEach(function(q){ q.classList.toggle('on', q.dataset.v===v); }); };
    on('weather','clear'); on('swellSeg','auto'); $('breathSel').value='auto'; if($('combo')) $('combo').value='BalanceB'; crowdSet('normal'); strengthSet('normal');
    layerBoxes(); instChips(); tick(); $('resetMsg').textContent='처음 값으로 돌림'; setTimeout(function(){ $('resetMsg').textContent=''; }, 2500); }
  $('resetAll').onclick=resetAll;
  window.__UI=UI; window.__tick=tick; setInterval(tick, 250); tick();
})();
