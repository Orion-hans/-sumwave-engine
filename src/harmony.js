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
  voice:{ drone:{lo:36, iv:[0,7], deg:[0,4]}, pad:{lo:50, iv:[0,7,14], quartal:[0,5,10], deg:[0,4,9]}, swell:{lo:62, iv:[7,12,19], deg:[4,7,9]}, gugak:{lo:48, iv:[12,16], deg:[7,9]} },
  /* 화음 진행(음계 자리, 0 = 으뜸). 자리마다 화음 하나 길이(초). 화음이 바뀌면 바닥 음이 chordXf 초에 걸쳐 새 음으로 */
  prog:{ places:['public','refresh','room'], sec:{public:60, refresh:48, room:64},
    byMode:{ major:[[0,5,3,4],[0,3,5,4],[0,4,5,3]], dorian:[[0,3,6,3],[0,6,3,0],[0,2,3,6]], aeolian:[[0,5,6,4],[0,5,2,6],[0,3,5,6]], lydian:[[0,1,0,4],[0,1,4,5],[0,5,1,0]], open:[[0,6,3,0],[0,3,6,4]] },
    why:'바닥 드론(뿌리와 5도), 패드(뿌리 5도 10도), 스웰(5도 8도 10도), 국악기(8도와 10도)가 화음을 따라 움직임. 장조 I vi IV V 같은 진행. 로비는 지어 트는 음악이 화성을 맡아 바닥은 으뜸에 머묾. 장3도가 든 패치(물결 들판)는 화음이 바뀌는 자리에서는 안 씀' },
  chordXf:12,
  /* 로직에서 뽑은 바닥 가운데 화음이 들어 있는 패치(2026-12-03 바운스에서 잰 값). third4: 장3도가 뿌리만큼 크게 들어 있음, 장3도가 있는 선법에서만, 음 하나로. noise: 음높이가 흐린 숨 결, 음 하나로 */
  bedTone:{ '물결':{third4:true, single:true, why:'SO 공통 63 바닥 드론 고요: 뿌리와 장3도가 같은 크기'}, '숨결':{single:true, noise:true, why:'SO 공통 64 Breathable Atmosphere: 5도 위가 가장 크고 반음 덩어리가 섞인 숨 결'}, '생황':{gugak:true, why:'생황 스웰은 국악기 몫으로 셈'}, '들판':{third4:true, single:true, why:'Peaceful Meadow: 장3도와 5도가 뿌리보다 크게 든 장화음 패드, 장3도가 있는 선법에서만 음 하나로'}, '아쟁':{fadeIn:12, gugak:true, why:'SO 공통 43 아쟁 지속음: 활 어택이 없게 12초에 걸쳐 들어옴(파일은 숨 3초 키운 뒤부터 자름)'} },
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
/* 바닥 화성 진행: 선법 음계의 몇째 음 위 화음인지(0 = 으뜸). 자리마다 화음 길이. 로비는 지어 트는 음악이 화성을 맡아 바닥은 으뜸에 머묾 */
function chordTick(S, now){ const H=RULES.harmony, PG=H.prog; const on=PG.places.indexOf(S.place)>=0 && !!ENG.mode; const hk=(ENG.key)+'|'+(ENG.mode);
  if(!on){ ENG.chordDeg=0; ENG.chordKey=null; return 0; }
  if(ENG.chordKey!==hk || !ENG.chordProg){ const L=PG.byMode[ENG.mode]||PG.byMode.major; ENG.chordProg=L[Math.floor(Math.random()*L.length)]; ENG.chordI=0; ENG.chordKey=hk; ENG.chordDeg=ENG.chordProg[0]; ENG.chordNext=now+(PG.sec[S.place]||60); return ENG.chordDeg; }
  if(now>=ENG.chordNext){ ENG.chordI++; if(ENG.chordI>=ENG.chordProg.length){ const L=PG.byMode[ENG.mode]||PG.byMode.major; let nx=L[Math.floor(Math.random()*L.length)]; if(L.length>1) while(nx===ENG.chordProg) nx=L[Math.floor(Math.random()*L.length)]; ENG.chordProg=nx; ENG.chordI=0; }
    ENG.chordDeg=ENG.chordProg[ENG.chordI]; ENG.chordNext=now+(PG.sec[S.place]||60); ENG.chordAt=now; ENG.log.push([Date.now(), '화음', chordName(ENG.chordDeg)]); }
  return ENG.chordDeg; }
function chordName(deg){ const sc=RULES.harmony.modes[ENG.mode||'major'].sc; const r=(ENG.key+sc[deg%7])%12; const th=(sc[(deg+2)%7]-sc[deg%7]+12)%12; return KEYNAME[r]+(th===3?'m':''); }
/* 화음 안에서 갈래마다 쌓을 음(중심음에서 반음 몇 개 위). 음계 자리 deg+x 의 음 */
function chordOffs(cat, deg, quart){ const H=RULES.harmony, sc=RULES.harmony.modes[ENG.mode||'major'].sc; const at=function(x){ const d=deg+x; return sc[((d%7)+7)%7]+12*Math.floor(d/7); };
  if(cat==='pad' && quart) return [0,5,10].map(function(o){ return at(0)+o; });
  return H.voice[cat].deg.map(at); }
function bedGugak(name){ const T=RULES.harmony.bedTone[name]; return !!(T && T.gugak); }
function bedApply(S, now, swOn){ const H=RULES.harmony, R=RULES.sumwave.rel, BL=RULES.blend; ENG.bedV=ENG.bedV||{}; ENG.bedP=ENG.bedP||{}; ENG.bedSwap=ENG.bedSwap||{}; const key=ENG.key, quart=!!(RULES.harmony.modes[ENG.mode||'major']||{}).quartal; const xf=(ENG.harm&&ENG.harm.xf)||H.keyXfade;
  const deg=chordTick(S, now), progOn=H.prog.places.indexOf(S.place)>=0; const sc=RULES.harmony.modes[ENG.mode||'major'].sc; const third=(sc[(deg+2)%7]-sc[deg%7]+12)%12;
  /* 섞는 비율: 신스 바닥 몫 p(우주 느낌 0 에서 1 따라 0.2 에서 0.5), 국악기 몫 1-p. 국악기 재료가 없으면 신스가 다 */
  const gkHas=bedHas('gugak') && swOn; const cos=Math.max(0, Math.min(1, ((S.fx&&S.fx.cosmos)||0)/BL.cosmosFull)); const scnPad=bedScene(S, 'pad');
  const cmix=Math.max(cos, scnPad==='cosmos'?1:0); const p=gkHas?(BL.synthLo+(BL.synthHi-BL.synthLo)*cmix):1; ENG.blend={synth:p, cosmic:cmix};
  if(!ENG.gkRole || now>(ENG.gkRoleNext||0)){ const prev=ENG.gkRole; ENG.gkRole=(S.place==='public')?'drone':(Math.random()<BL.breathP?'breath':'drone'); ENG.gkRoleNext=now+60*(H.bedSwapMin[0]+Math.random()*(H.bedSwapMin[1]-H.bedSwapMin[0])); if(prev && prev!==ENG.gkRole) ENG.log.push([Date.now(), '국악기 바닥', ENG.gkRole==='breath'?'숨 스웰로':'드론으로']); }
  ['drone','pad','swell','gugak'].forEach(function(cat){ const vkey=(cat==='gugak')?('gugak_'+ENG.gkRole):cat; ['gugak_breath','gugak_drone'].forEach(function(k){ if(cat==='gugak' && k!==vkey && ENG.bedV[k]) ENG.bedV[k].forEach(function(B){ B.to(0,3); B.tick(); }); });
    const vs=ENG.bedV[vkey]=ENG.bedV[vkey]||[]; const swbK=(cat==='swell' && ENG.swbOn)?RULES.harmony.swbUnder:1; if(!bedHas(cat)){ vs.forEach(function(B){ B.to(0,1); B.tick(); }); return; }
    const scn=bedScene(S, cat); const P=ENG.files.swn[scn||cat]; const okT=function(n){ const T=H.bedTone[n]; return !(T && T.third4 && (progOn || sc.indexOf(4)<0)); }; let names=Object.keys(P).filter(okT); if(!names.length) names=Object.keys(P);
    const pref=(!scn&&S.bedPref&&S.bedPref[cat]&&names.indexOf(S.bedPref[cat])>=0)?S.bedPref[cat]:null; if(pref && ENG.bedP[cat]!==pref){ ENG.bedP[cat]=pref; ENG.bedSwap[cat]=now+3600; ENG.log.push([Date.now(), '숨웨이브', cat+' '+pref]); }
    if(!pref && (!ENG.bedP[cat] || names.indexOf(ENG.bedP[cat])<0 || now>ENG.bedSwap[cat])){ let nx=names[Math.floor(Math.random()*names.length)]; if(names.length>1) while(nx===ENG.bedP[cat]) nx=names[Math.floor(Math.random()*names.length)]; if(ENG.bedP[cat]) ENG.log.push([Date.now(), '숨웨이브', (scn||cat)+' '+nx]); ENG.bedP[cat]=nx; ENG.bedSwap[cat]=now+60*(H.bedSwapMin[0]+Math.random()*(H.bedSwapMin[1]-H.bedSwapMin[0])); }
    if(names.indexOf(ENG.bedP[cat])<0){ ENG.bedP[cat]=names[0]; ENG.bedSwap[cat]=now+60*H.bedSwapMin[0]; }
    const list=P[ENG.bedP[cat]]; const V=H.voice[cat], TN=H.bedTone[ENG.bedP[cat]]; let offs=chordOffs(cat, deg, quart); if(TN && TN.single) offs=[offs[0]]; let base=V.lo; while(((base-key)%12+12)%12!==0) base++;
    const share=!gkHas?1:((cat==='gugak'||bedGugak(ENG.bedP[cat]))?Math.sqrt(Math.max(0,1-p)):Math.sqrt(p)); const rel=(cat==='gugak')?R.gugak:R[cat];
    const lvl=share*swbK*(swOn?Math.pow(10,rel/20):0)/Math.sqrt(offs.length);
    const mn=Math.min.apply(null, list.map(function(x){ return x.m; })), mx=Math.max.apply(null, list.map(function(x){ return x.m; }));
    const chordOnly=ENG.chordAt && now-ENG.chordAt<2 && ENG.harm && now-ENG.harm.at>H.chordXf+2;
    offs.forEach(function(d, i){ let m=base+d; while(m>mx+1) m-=12; while(m<mn-1) m+=12; let best=list[0]; list.forEach(function(x){ if(Math.abs(x.m-m)<Math.abs(best.m-m)) best=x; }); const rate=Math.pow(2,(m-best.m-((best.e&&best.e.cents)||0)/100)/12);
      let B=vs[i]; if(!B){ B=vs[i]=new StreamBed(ENG.ctx, (cat==='swell'||vkey==='gugak_breath')?ENG.N.breath:ENG.N.sw, 8, function(prev){ return prev; }); }
      const w=bedWrap(best.e, rate); const fin=(TN&&TN.fadeIn)||0, f0=B.entry?(chordOnly && B.entry.src && bedPatchOf(B.entry.name)===ENG.bedP[cat]?H.chordXf:Math.max(xf, H.bedXfade)):3; if(lvl>0.0005) B.set(w, fin?Math.max(f0,fin):f0); B.to(lvl, fin?fin/3:1.5); B.tick(); });
    for(let i=offs.length;i<vs.length;i++){ vs[i].to(0,2); vs[i].tick(); } }); }
