/* 조와 선법: 시간이 중심음(조), 날씨가 선법(색깔). 바뀌는 것은 정시 편종에서만(손으로 바꾼 것은 바로). 바닥은 음 하나씩 뽑은 파일을 쌓아 어느 조로나 */
RULES.harmony={
  keyByHour:{0:4,1:4,2:4,3:4,4:4,5:4,6:4,7:4,8:4,9:4,10:4,11:2,12:2,13:2,14:0,15:0,16:0,17:9,18:9,19:9,20:9,21:9,22:9,23:9},
  keyWhy:'오전 E, 점심 D(11~14시), 오후 C(14~17시), 퇴근 A(17시부터). 하루가 조금씩 내려가는 흐름',
  modeByWeather:{clear:'major', cloudy:'dorian', rain:'aeolian', snow:'lydian', wind:'open'},
  modes:{
    major:{ko:'장조', sc:[0,2,4,5,7,9,11]},
    dorian:{ko:'도리안', sc:[0,2,3,5,7,9,10]},
    aeolian:{ko:'단조', sc:[0,2,3,5,7,8,10]},
    lydian:{ko:'리디안', sc:[0,2,4,6,7,9,11]},
    open:{ko:'열린 4도', sc:[0,2,4,5,7,9,10], quartal:true}},
  modeWhy:'맑음 장조, 흐림 도리안, 비 단조, 눈 리디안, 강풍 열린 4도(믹솔리디안 음계, 패드는 4도 쌓기). 가락은 모든 악기가 이 음계를 씀',
  /* 바닥 쌓기: 중심음에서 반음 몇 개 위인지. 가장 낮은 음은 lo 위로 */
  voice:{ drone:{lo:36, iv:[0,7]}, pad:{lo:50, iv:[0,7,14], quartal:[0,5,10]}, swell:{lo:62, iv:[7,12,19]} },
  /* 로직에서 뽑은 바닥 가운데 화음이 들어 있는 패치(2026-12-03 바운스에서 잰 값). third4: 장3도가 뿌리만큼 크게 들어 있음, 장3도가 있는 선법에서만, 음 하나로. noise: 음높이가 흐린 숨 결, 음 하나로 */
  bedTone:{ '물결':{third4:true, single:true, why:'SO 공통 63 바닥 드론 고요: 뿌리와 장3도가 같은 크기'}, '숨결':{single:true, noise:true, why:'SO 공통 64 Breathable Atmosphere: 5도 위가 가장 크고 반음 덩어리가 섞인 숨 결'}, '들판':{third4:true, single:true, why:'Peaceful Meadow: 장3도와 5도가 뿌리보다 크게 든 장화음 패드, 장3도가 있는 선법에서만 음 하나로'}, '아쟁':{fadeIn:12, why:'SO 공통 43 아쟁 지속음: 활 어택이 없게 12초에 걸쳐 들어옴(파일은 숨 3초 키운 뒤부터 자름)'} },
  /* 장면 바닥: 리프레시룸 먹먹, 우주 장면(세기 at 넘을 때) 동안 패드 자리를 이 갈래 패치로 */
  sceneBed:{ muffle:{over:'pad', at:0.5}, cosmos:{over:'pad', at:0.5}, why:'먹먹 장면은 물속절, 물속꿈 같은 먹먹한 패드, 우주 장면은 우주, 별무리, 무중력 패드로 바닥이 바뀜. 장면이 끝나면 보통 패드로 돌아옴' },
  bedXfade:20, swbUnder:0.5,
  bedWhy:'바닥 패치가 바뀌거나 장면 바닥으로 넘어갈 때 적어도 20초 겹침(조 바뀜은 40초). 구운 숨 스웰을 틀 때도 스웰 바닥 줄을 반 크기로 깔아 날숨 바닥에서 소리가 끊기지 않음',
  bedSwapMin:[7,12], keyXfade:40, melPause:30, melFade:3,
  why:'조와 선법은 정시에 편종이 울릴 때만 바뀜. 바닥은 40초에 걸쳐 새 음으로 겹쳐 넘어가고 가락은 30초 쉬었다 들어옴. 바닥 악기는 몇 분마다 다른 패치로 바뀜(7~12분). 릴렉스룸은 세션 시작 때 조로 끝까지' };
const KEYNAME=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
function harmOf(date, weather){ const H=RULES.harmony; const k=H.keyByHour[date.getHours()]; return {key:(k==null?2:k), mode:H.modeByWeather[weather]||'major'}; }
function harmName(h){ return h?KEYNAME[h.key]+' '+RULES.harmony.modes[h.mode].ko:''; }
/* 엔진이 새 조를 받는 때: 처음, 손으로 바꿈, 시가 바뀜 */
function harmAdopt(S, now, quick){ const t=S.harm; if(!t || ENG.harmManual) return; const H=ENG.harm; const diff=!H || H.key!==t.key || H.mode!==t.mode; const hourTurn=(S.hourKey && ENG.harmHour && S.hourKey!==ENG.harmHour);
  if(diff && (!H || quick || hourTurn || S.harmNow)) harmSet(t.key, t.mode, now, !H || quick);
  if(S.hourKey) ENG.harmHour=S.hourKey; }
function harmSet(key, mode, now, instant){ const first=!ENG.harm; ENG.key=key; ENG.frame=RULES.harmony.modes[mode].sc.slice(); ENG.mode=mode; ENG.harm={key:key, mode:mode, at:now, xf:instant?6:RULES.harmony.keyXfade};
  if(ENG.ctx && ENG.bufs){ const P=placeholders(ENG.ctx); ENG.bufs.sw=P.sw; ENG.bufs.mel=P.mel; ENG.bufs.chime=P.chime; }
  if(!first){ const p=RULES.harmony.melPause; if(ENG.ctx) vGroupFade(now); ENG.gkBusyUntil=Math.max(ENG.gkBusyUntil||0, now+p); ENG.gkNext=0; ENG.hpNext=now+p; if(ENG.lg){ ENG.lg.barLeft=0; ENG.lg.prog=null; ENG.lg.next=Math.max(ENG.lg.next||0, now+8); } ENG.gkSt={ph:0, mot:null}; }
  ENG.log.push([Date.now(), '조', harmName(ENG.harm)]); }

/* 음 하나씩 뽑은 바닥 파일: 숨웨이브/드론/물결_38.wav 처럼 이름 끝에 MIDI 음 번호 */
function bedNoteOf(name){ const m=/_(\d{2,3})$/.exec(name); return m?+m[1]:null; }
function bedPatchOf(name){ return name.replace(/_(\d{2,3})$/,''); }
function bedScene(S, cat){ const SB=RULES.harmony.sceneBed, fx=(S&&S.fx)||{}; let r=null; ['muffle','cosmos'].forEach(function(k){ if(!r && SB[k].over===cat && (fx[k]||0)>=SB[k].at && bedHas(k)) r=k; }); return r; }
function bedHas(cat){ const P=ENG.files.swn&&ENG.files.swn[cat]; return !!(P && Object.keys(P).length); }
function bedWrap(e, rate){ ENG.wrapC=ENG.wrapC||{}; const k=e.path+'|'+rate.toFixed(5); let w=ENG.wrapC[k]; if(!w){ w=ENG.wrapC[k]={file:e.file, name:e.name, path:e.path, norm:e.norm, rms:e.rms, rate:rate, src:e}; } w.norm=e.norm; if(!e.url) e.url=(e.file.url||URL.createObjectURL(e.file)); w.url=e.url; return w; }
function bedApply(S, now, swOn){ const H=RULES.harmony, R=RULES.sumwave.rel; ENG.bedV=ENG.bedV||{}; ENG.bedP=ENG.bedP||{}; ENG.bedSwap=ENG.bedSwap||{}; const key=ENG.key, quart=!!(RULES.harmony.modes[ENG.mode||'major']||{}).quartal; const xf=(ENG.harm&&ENG.harm.xf)||H.keyXfade;
  ['drone','pad','swell'].forEach(function(cat){ const vs=ENG.bedV[cat]=ENG.bedV[cat]||[]; const swbK=(cat==='swell' && ENG.swbOn)?RULES.harmony.swbUnder:1; if(!bedHas(cat)){ vs.forEach(function(B){ B.to(0,1); B.tick(); }); return; }
    const scn=bedScene(S, cat); const P=ENG.files.swn[scn||cat], sc=RULES.harmony.modes[ENG.mode||'major'].sc; const okT=function(n){ const T=H.bedTone[n]; return !(T && T.third4 && sc.indexOf(4)<0); }; let names=Object.keys(P).filter(okT); if(!names.length) names=Object.keys(P);
    const pref=(!scn&&S.bedPref&&S.bedPref[cat]&&names.indexOf(S.bedPref[cat])>=0)?S.bedPref[cat]:null; if(pref && ENG.bedP[cat]!==pref){ ENG.bedP[cat]=pref; ENG.bedSwap[cat]=now+3600; ENG.log.push([Date.now(), '숨웨이브', cat+' '+pref]); }
    if(!pref && (!ENG.bedP[cat] || names.indexOf(ENG.bedP[cat])<0 || now>ENG.bedSwap[cat])){ let nx=names[Math.floor(Math.random()*names.length)]; if(names.length>1) while(nx===ENG.bedP[cat]) nx=names[Math.floor(Math.random()*names.length)]; if(ENG.bedP[cat]) ENG.log.push([Date.now(), '숨웨이브', (scn||cat)+' '+nx]); ENG.bedP[cat]=nx; ENG.bedSwap[cat]=now+60*(H.bedSwapMin[0]+Math.random()*(H.bedSwapMin[1]-H.bedSwapMin[0])); }
    if(names.indexOf(ENG.bedP[cat])<0){ ENG.bedP[cat]=names[0]; ENG.bedSwap[cat]=now+60*H.bedSwapMin[0]; }
    const list=P[ENG.bedP[cat]]; const V=H.voice[cat], TN=H.bedTone[ENG.bedP[cat]]; const iv=(TN && TN.single)?[V.iv[0]]:((cat==='pad' && quart)?V.quartal:V.iv); let base=V.lo; while(((base-key)%12+12)%12!==0) base++;
    const lvl=swbK*(swOn?Math.pow(10,R[cat]/20):0)/Math.sqrt(iv.length);
    const mn=Math.min.apply(null, list.map(function(x){ return x.m; })), mx=Math.max.apply(null, list.map(function(x){ return x.m; }));
    iv.forEach(function(d, i){ let m=base+d; while(m>mx+1) m-=12; while(m<mn-1) m+=12; let best=list[0]; list.forEach(function(x){ if(Math.abs(x.m-m)<Math.abs(best.m-m)) best=x; }); const rate=Math.pow(2,(m-best.m)/12);
      let B=vs[i]; if(!B){ B=vs[i]=new StreamBed(ENG.ctx, cat==='swell'?ENG.N.breath:ENG.N.sw, 8, function(prev){ return prev; }); }
      const w=bedWrap(best.e, rate); const fin=(TN&&TN.fadeIn)||0, f0=B.entry?Math.max(xf, H.bedXfade):3; if(lvl>0.0005) B.set(w, fin?Math.max(f0,fin):f0); B.to(lvl, fin?fin/3:1.5); B.tick(); });
    for(let i=iv.length;i<vs.length;i++){ vs[i].to(0,2); vs[i].tick(); } }); }
