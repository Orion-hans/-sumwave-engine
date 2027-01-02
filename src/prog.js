/* 프로그램(2027-01-02 형 "명상요가 프로그램이랑 러닝 만들어주고 음악도 그에 맞게", 셀렉터 프리셋을 엔진으로): 정한 길이 동안 단계를 밟음. 단계 이름, 길이 몫, 템포는 셀렉터 표 그대로. 겹치는 것은 합침 */
RULES.progs={
  /* 요가와 명상. 단계: 이름, 몫(%), br 숨, d 크기(dBA), nat 자연음, sw 바닥, gap 가락 사이(초), insts, pts 곁 울림, g 박(0 없음~1), bell 단계 첫머리 울림, every 몇 초마다 울림, fx */
  donggyeong:{k:'yoga', ko:'동경요가', say:'다섯 단계로 이어지는 수업', len:[70], ph:[
    {n:'호흡명상', p:14, br:'BalanceB', d:42, nat:-3, sw:-8, gap:null, pts:['싱잉볼'], g:0, bell:'싱잉볼'},
    {n:'몸풀기', p:29, br:'BalanceB', d:43.5, nat:-7, sw:-9, gap:[14,26], insts:['나일론기타','통기타'], pts:[], g:0.4, bpm:72},
    {n:'본동작', p:36, br:'BalanceB', d:44.5, nat:-9, sw:-10, gap:[6,14], insts:['피아노','가야금','양금'], pts:[], g:0.75, bpm:72, every:30, ring:'편종'},
    {n:'사바사나', p:14, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[26,48], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200},
    {n:'마무리', p:7, br:'BalanceB', d:42.5, nat:-5, sw:-8, gap:[8,16], insts:['피아노','첼로'], pts:['별빛종'], g:0, bell:'띵샤'}]},
  vinyasa:{k:'yoga', ko:'빈야사', say:'숨에 맞춰 움직이는 흐름', len:[30,60,75], ph:[
    {n:'웜업', p:20, br:'BalanceB', d:42.5, nat:-5, sw:-8, gap:[16,30], insts:['나일론기타','피아노'], pts:['싱잉볼'], g:0.25, bpm:72, bell:'싱잉볼'},
    {n:'빌드', p:25, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[10,20], insts:['나일론기타','통기타','칼림바'], pts:[], g:0.6, bpm:72},
    {n:'피크', p:35, br:'BalanceB', d:45.5, nat:-11, sw:-9, gap:[6,14], insts:['일렉기타','피아노','비브라폰','마림바'], pts:[], g:1, bpm:96},
    {n:'쿨다운', p:8, br:'ReleaseB', d:43, nat:-7, sw:-8, gap:[14,26], insts:['나일론기타','피아노'], pts:['풍경'], g:0.2, bpm:72},
    {n:'사바사나', p:12, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[28,50], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200}]},
  hatha:{k:'yoga', ko:'하타', say:'자세를 오래 머무는 느린 요가', len:[45,60], ph:[
    {n:'정렬', p:25, br:'BalanceB', d:42.5, nat:-4, sw:-8, gap:[18,34], insts:['피아노','나일론기타'], pts:['풍경'], g:0, bell:'싱잉볼'},
    {n:'유지', p:45, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[16,30], insts:['첼로','하프','비브라폰'], pts:['별빛종'], g:0.15, bpm:72, every:180, ring:'싱잉볼'},
    {n:'이완', p:30, br:'RecoveryB', d:40.5, nat:-3, sw:-7, gap:[30,55], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.2, tone:4500}]},
  yin:{k:'yoga', ko:'인요가', say:'바닥에서 깊고 길게', len:[45,60], ph:[
    {n:'이완', p:25, br:'ReleaseB', d:41.5, nat:-3, sw:-8, gap:[34,60], insts:['피아노','비브라폰'], pts:[], g:0, bell:'싱잉볼', every:240, ring:'싱잉볼'},
    {n:'침잠', p:40, br:'RecoveryB', d:40.5, nat:-3, sw:-7, gap:null, pts:[], g:0, every:240, ring:'싱잉볼', cos:0.2, tone:4200},
    {n:'정착', p:35, br:'RecoveryB', d:39.5, nat:-3, sw:-7, gap:null, pts:[], g:0, every:240, ring:'싱잉볼', cos:0.3, tone:3200}]},
  mindful:{k:'yoga', ko:'마음챙김 명상', say:'앉아서 숨을 바라보는 시간', len:[5,10,15,20], ph:[
    {n:'안착', p:25, br:'BalanceB', d:42, nat:-3, sw:-9, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'몰입', p:45, br:'ReleaseB', d:41.5, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'고요', p:30, br:'ReleaseB', d:40, nat:-5, sw:-8, gap:null, pts:[], g:0, tone:5000}], end:'싱잉볼'},
  nidra:{k:'yoga', ko:'요가 니드라', say:'누워서 잠 가까이', len:[10,20,30,45], ph:[
    {n:'진입', p:17, br:'BalanceB', d:42, nat:-3, sw:-8, gap:[24,44], insts:['피아노'], pts:[], g:0, bell:'싱잉볼'},
    {n:'이완', p:27, br:'ReleaseB', d:41, nat:-3, sw:-7, gap:[34,60], insts:['피아노'], pts:[], g:0, bell:'싱잉볼', cos:0.15, tone:5000},
    {n:'하강', p:26, br:'RecoveryB', d:39.5, nat:-3, sw:-7, gap:null, pts:[], g:0, bell:'싱잉볼', cos:0.25, tone:3600},
    {n:'니드라', p:30, br:'RecoveryB', d:37, nat:-3, sw:-7, gap:null, pts:[], g:0, cos:0.3, tone:2200}], quiet:true},
  bodyscan:{k:'yoga', ko:'바디스캔', say:'발끝에서 머리까지 천천히', len:[20,30,45], ph:[
    {n:'안착', p:15, br:'ReleaseB', d:41.5, nat:-3, sw:-8, gap:null, pts:[], g:0},
    {n:'스캔', p:70, br:'ReleaseB', d:40.5, nat:-3, sw:-7, gap:null, pts:[], g:0, tone:4500},
    {n:'돌아오기', p:15, br:'BalanceB', d:41.5, nat:-3, sw:-8, gap:null, pts:[], g:0}], quiet:true},
  /* 러닝. 단계: 이름, 몫, from, to (한 걸음이 한 박), e 기운(0~1), t 갈래(w 풀기 m 달림 h 세게 r 숨고르기 c 마침) */
  walkrun:{k:'run', ko:'걷다 뛰다', say:'처음 달리는 사람', len:[20,30], tag:'120, 150', ph:[
    {n:'걷기로 몸풀기', p:12, a:120, b:120, e:.3, t:'r'},{n:'뛰기 1', p:10, a:150, b:150, e:.65, t:'m'},{n:'걷기 1', p:10, a:120, b:120, e:.25, t:'r'},{n:'뛰기 2', p:10, a:150, b:150, e:.7, t:'m'},{n:'걷기 2', p:10, a:120, b:120, e:.25, t:'r'},{n:'뛰기 3', p:10, a:150, b:150, e:.75, t:'m'},{n:'걷기 3', p:10, a:120, b:120, e:.25, t:'r'},{n:'뛰기 4', p:12, a:150, b:150, e:.85, t:'h'},{n:'걷기로 마무리', p:16, a:115, b:115, e:.15, t:'c'}]},
  easy:{k:'run', ko:'편하게 달리기', say:'말하면서 달릴 수 있게', len:[20,30,40,60,90], tag:'160', ph:[
    {n:'몸풀기', p:10, a:145, b:160, e:.35, t:'w'},{n:'편하게', p:80, a:160, b:160, e:.55, t:'m'},{n:'마무리', p:10, a:160, b:140, e:.2, t:'c'}]},
  steady:{k:'run', ko:'꾸준히 달리기', say:'기본 러닝', len:[20,30,40,60], tag:'170', ph:[
    {n:'몸풀기', p:15, a:148, b:170, e:.4, t:'w'},{n:'꾸준히', p:75, a:170, b:170, e:.75, t:'m'},{n:'마무리', p:10, a:170, b:138, e:.2, t:'c'}]},
  tempo:{k:'run', ko:'템포런', say:'힘들지만 이어 갈 수 있게', len:[30,40,60], tag:'175', ph:[
    {n:'몸풀기', p:25, a:150, b:167, e:.45, t:'w'},{n:'템포', p:50, a:175, b:175, e:.9, t:'h'},{n:'마무리', p:25, a:170, b:140, e:.25, t:'c'}]},
  interval:{k:'run', ko:'인터벌', say:'세게, 그리고 숨 고르기', len:[20,30], tag:'152, 180', ph:[
    {n:'몸풀기', p:18, a:150, b:166, e:.45, t:'w'},{n:'질주 1', p:11, a:180, b:180, e:1, t:'h'},{n:'숨 고르기 1', p:11, a:152, b:152, e:.3, t:'r'},{n:'질주 2', p:11, a:180, b:180, e:1, t:'h'},{n:'숨 고르기 2', p:11, a:152, b:152, e:.3, t:'r'},{n:'질주 3', p:11, a:180, b:180, e:1, t:'h'},{n:'마무리', p:27, a:160, b:135, e:.2, t:'c'}]},
  progress:{k:'run', ko:'점점 빠르게', say:'천천히 시작해 세게 끝내기', len:[20,30,40], tag:'145에서 178', ph:[
    {n:'몸풀기', p:15, a:145, b:155, e:.35, t:'w'},{n:'편하게', p:25, a:155, b:162, e:.5, t:'m'},{n:'조금 세게', p:30, a:162, b:170, e:.75, t:'m'},{n:'힘껏', p:20, a:170, b:178, e:1, t:'h'},{n:'마무리', p:10, a:170, b:135, e:.2, t:'c'}]} };
RULES.progWhy='셀렉터의 요가 명상 일곱과 러닝 여섯. 뺀 것: 카 스트레칭(차 안), 회복주(편하게 달리기에), 파틀렉(인터벌에), 풀 30 과 롱 40(점점 빠르게와 꾸준히에), 뇌파 유도음. 한 걸음이 한 박. 단계가 바뀌기 두 마디 앞에 종과 필로 알림';
const PROG={ cur:null, last:0 };
/* 지금 자리: 단계 번호, 단계 안 몫, 남은 초, 템포 */
function progAt(P, T, t){ let a=0; const sum=P.ph.reduce(function(x,y){ return x+y.p; },0); for(let i=0;i<P.ph.length;i++){ const d=T*P.ph[i].p/sum; if(t<a+d || i===P.ph.length-1){ const k=Math.max(0, Math.min(1, (t-a)/d)), h=P.ph[i]; return {i:i, h:h, k:k, a:a, d:d, left:Math.max(0, a+d-t), next:P.ph[i+1]||null, bpm:h.a?h.a+(h.b-h.a)*k:(h.bpm||0)}; } a+=d; } }
function progStart(id, min){ const P=RULES.progs[id]; if(!P) return false; const L=P.len.indexOf(+min)>=0?+min:P.len[Math.min(1, P.len.length-1)]; PROG.cur={id:id, P:P, T:L*60, t:0, done:false, seed:Math.random()}; PROG.last=0; PROG.rung=null; beatReset(); progKeep(); return true; }
function progStop(){ PROG.cur=null; beatReset(); progKeep(); }
function progKeep(){ try{ const c=PROG.cur; if(c && !c.done) localStorage.setItem('sw_prog', JSON.stringify({id:c.id, T:c.T, t:c.t, at:Date.now()})); else localStorage.removeItem('sw_prog'); }catch(err){} }
/* 시계: 소리가 나는 동안만 감. 멈추면 그 자리에서 기다림 */
function progTick(){ const c=PROG.cur, C=ENG.ctx; if(!c || !C) return; const now=C.currentTime; if(ENG.on && !(LOCK.on && !LOCK.ok) && PROG.last) c.t+=Math.max(0, Math.min(6, now-PROG.last)); PROG.last=now; if(c.t>=c.T) c.done=true; if(now-(PROG.keepAt||0)>5){ PROG.keepAt=now; progKeep(); } }
/* 룸 판단 위에 단계를 얹음 */
function progState(S, lay){ const c=PROG.cur; if(!c) return S; const P=c.P, A=progAt(P, c.T, c.t), h=A.h; S.prog=c.id; S.pk=P.k; S.pa=A; S.chimeOn=false; S.fx=S.fx||{}; S.mode={id:'prog', ko:P.ko+', '+h.n, role:'suite'}; S.why=S.why.filter(function(x){ return x[0]==='날'||x[0]==='조'; }); S.tone=20000; S.natRole=null;
  const edge=Math.min(1, c.t/6), tail=Math.max(0, Math.min(1, (c.T-c.t)/(P.k==='run'?3:(P.quiet?90:25))));
  if(P.k==='run'){ S.run=true; S.dba=ENG.calib+RULES.beat.db; S.natDb=-16; S.ambMul=0; S.swOn=false; S.breathOn=false; S.gk=null; S.points=[]; S.resoOn=false; S.fx={muffle:0,cosmos:0,warp:0}; S.motion=0; S.natMul=edge*tail; S.why.unshift(['러닝', P.ko+' '+(c.T/60)+'분, '+h.n+', 한 걸음에 한 박 '+Math.round(A.bpm)]); return S; }
  const N=P.ph[A.i-1], u=smooth(Math.min(1, A.k*A.d/45)), mx=function(k, d){ const b=h[k]==null?d:h[k], a=N?(N[k]==null?d:N[k]):b; return a+(b-a)*u; };   /* 단계 사이는 45초에 걸쳐 */
  S.dba=mx('d', 42)+20*Math.log10(Math.max(0.01, edge*tail)); S.natDb=mx('nat', -4); S.swBus=mx('sw', -8); S.tone=Math.min(20000, Math.exp(mx0(N, h, u))); S.fx={muffle:0, cosmos:mx('cos', 0), warp:0}; S.motion=h.g?0.2:0.4;
  brCombo(S, h.br, lay, 'normal'); S.bedPref=null; S.points=lay.points?(h.pts||[]).slice():[]; S.gk=(lay.gugak && h.gap && !(h.g>=0.3) && c.T-c.t>40)?h.gap.slice():null; /* 박이 있는 단계의 선율은 박 엔진이 같은 박으로 */ S.gkDb=-5; if(h.insts) S.insts=h.insts.slice(); S.groove=(h.g && lay.gugak)?h.g:0;
  S.bedKey='프로그램|'+c.id+'|'+c.seed+'|'+(A.i>>1); S.pool=S.pool&&S.pool.length?S.pool:[['water',1]]; S.why.unshift([P.k==='yoga'?'요가와 명상':'프로그램', P.ko+' '+(c.T/60)+'분, '+h.n]); return S; }
function mx0(N, h, u){ const b=Math.log(h.tone||20000), a=N?Math.log(N.tone||20000):b; return a+(b-a)*u; }
/* 울림: 단계 첫머리, 몇 초마다, 끝 */
function progRing(S, now){ const c=PROG.cur; if(!c || !S.pa || S.run || S.off || !ENG.on) return; const A=S.pa, R=PROG.rung||(PROG.rung={i:-1, n:0}); const ring=function(k, db){ if(!realNotes(k)) return false; const r=noteRange(k); let m=r.lo; const U=RULES.melody.note[k].unp; if(!U) while(((m-ENG.key)%12+12)%12 && m<r.hi) m++; else m=ENG.real.notes[k][0].m; playNote(k, m, 0.6, now+0.1, ENG.N.gkX, db); ENG.log.push([Date.now(), '울림', k]); return true; };
  if(R.i!==A.i){ const first=R.i<0; if(!A.h.bell || A.k*A.d>20 || ring(A.h.bell, -13)){ R.i=A.i; R.n=A.h.every?Math.floor(A.k*A.d/A.h.every):0; if(!first) ENG.log.push([Date.now(), '단계', A.h.n]); } }
  else if(A.h.every){ const n=Math.floor(A.k*A.d/A.h.every); if(n>R.n && A.left>8){ R.n=n; ring(A.h.ring, A.h.ring==='편종'?-15:-14); } }
  if(!c.P.quiet && !R.end && c.T-c.t<9){ R.end=true; ring(c.P.end||'띵샤', -12); } }
function progInsts(S){ const c=PROG.cur; if(!c || !S || !S.pa) return []; const L=[]; if(S.run) return ['신스플럭','피아노','별빛종','린드럼'].filter(matHas); const add=function(h){ if(!h) return; [h.bell, h.ring].concat(h.g?['퍼커션','핸드팬','업라이트']:[], h.pts||[]).forEach(function(k){ if(k && L.indexOf(k)<0 && matHas(k)) L.push(k); }); }; add(S.pa.h); [S.pa.h, S.pa.left<60?S.pa.next:null].forEach(function(h){ if(h && h.g>=0.3) (h.insts||[]).forEach(function(k){ if(L.indexOf(k)<0 && matHas(k)) L.push(k); }); }); if(S.pa.left<60) add(S.pa.next); if(!c.P.quiet && c.T-c.t<120) [c.P.end||'띵샤'].forEach(function(k){ if(L.indexOf(k)<0 && matHas(k)) L.push(k); }); return L; }
