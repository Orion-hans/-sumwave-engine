/* 나에게 맞추기(2026-12-31 형 "사용자마다 할 수 있게, 켜고 끄고 커스텀 되게도, 추천해서 맞춤으로도"). 기억은 이 기기에만 남음 */
RULES.me={ like:0.5, skip:-0.3, max:2, part:[['아침',5,11],['낮',11,17],['저녁',17,22],['밤',22,29]],
  why:'"좋아요"는 지금 나는 자연음, 악기, 결, 바닥, 숨에 점수를 더하고 "다르게"는 빼면서 바로 다른 소리로 바꿈. 점수 1에 두 배 자주(위아래로 네 배까지). 하루 때마다 반씩 따로 기억해서 아침에 좋아한 것과 밤에 좋아한 것이 다름' };
RULES.feel={
  tired:{ko:'지쳤어요', combo:['RecoveryA','RecoveryB'], moon:[-0.2,-0.15], w:{'cat:sea':1.8,'cat:water':1.5,'inst:첼로':1.6,'inst:피아노':1.3,'inst:마림바':0.5}, say:'지친 몸을 쉬게'},
  tense:{ko:'긴장돼요', combo:['ReleaseA','ReleaseB'], moon:[-0.25,0.15], w:{'cat:water':1.6,'cat:wind':1.5,'inst:하프':1.5,'inst:비브라폰':1.4,'inst:거문고':0.6}, say:'긴장이 풀리게'},
  low:{ko:'가라앉아요', combo:['EmotionalA','EmotionalB'], moon:[0.25,0.25], w:{'cat:birds':2,'cat:sea':1.3,'inst:피아노':1.6,'inst:나일론기타':1.6,'inst:가야금':1.3}, say:'마음이 밝아지게'},
  calm:{ko:'편안해요', combo:['BalanceA','BalanceB'], moon:[0,0], w:{}, say:'지금 그대로 이어지게'},
  why:'네 상태(안정형, 잠재긴장형, 정서저하형, 회복필요형)의 숨과 바닥, 곁 울림을 그대로 쓰고 자연음과 악기, 달 자리를 함께 맞춤. 저녁과 밤에는 날숨이 긴 B 쪽. 알아서는 때와 그 사람이 전에 고른 것으로 정함',
  auto:{'아침':'calm','낮':'tired','저녁':'tense','밤':'tired'} };
const ME={ cur:'모두', p:{'모두':{w:{}, n:0}} };
try{ const o=JSON.parse(localStorage.getItem('sw_me')||'null'); if(o && o.p && o.p[o.cur]){ ME.cur=o.cur; ME.p=o.p; } }catch(err){}
const meSave=function(){ try{ localStorage.setItem('sw_me', JSON.stringify(ME)); }catch(err){} };
const meP=function(){ return ME.p[ME.cur]||(ME.p[ME.cur]={w:{}, n:0}); };
function mePart(min){ const h=(min==null?new Date().getHours()*60:min)/60; const H=h<5?h+24:h; const x=RULES.me.part.filter(function(q){ return H>=q[1] && H<q[2]; })[0]; return x?x[0]:'낮'; }
/* 고를 때 곱하는 값 */
function meW(kind, name){ const k=kind+':'+name, w=meP().w, pt=mePart(ENG.st&&ENG.st.min); let s=(w[k]||0)*0.5+(w[k+'@'+pt]||0); s=Math.max(-RULES.me.max, Math.min(RULES.me.max, s)); const F=ENG.feel&&RULES.feel[ENG.feel]; return Math.pow(2, s)*((F&&F.w[k])||1); }
function meAdd(k, v){ const w=meP().w, pt=mePart(ENG.st&&ENG.st.min); [k, k+'@'+pt].forEach(function(q){ const x=Math.max(-RULES.me.max, Math.min(RULES.me.max, (w[q]||0)+v)); if(Math.abs(x)<0.01) delete w[q]; else w[q]=Math.round(x*100)/100; }); }
/* 이름 여럿에서 하나(무게는 배운 것과 철) */
function mePick(names, kind, not, extra){ const W={}; names.forEach(function(n){ if(n!==not || names.length===1) W[n]=meW(kind, n)*((extra&&extra(n))||1); }); return idW(Math.random, W); }
/* 지금 나는 것 */
function meNow(){ const S=ENG.st||{}, out=[], now=ENG.ctx?ENG.ctx.currentTime:0; const nat=[]; if(S.mask && ENG.mbeds) Object.keys(ENG.mbeds).forEach(function(k){ const B=ENG.mbeds[k]; if(B.entry && B.target>0.05) nat.push(B.entry); }); else if(ENG.rbed && ENG.rbed.entry && ENG.rbed.target>0.001) nat.push(ENG.rbed.entry);
  nat.forEach(function(e){ out.push(['nat:'+e.name,1]); const c=natCatOf(e); if(c) out.push(['cat:'+c,0.5]); });
  const seen={}; (ENG.noteLog||[]).forEach(function(x){ if(x.t>now-25 && x.t<now+1){ const k=x.inst.replace(/농현|트릴|탁$|울림$/,''); if(RULES.melody.insts.indexOf(k)>=0) seen[k]=1; } }); const ins=Object.keys(seen); ins.forEach(function(k){ out.push(['inst:'+k,1]); }); if(ins.length && ENG.gkMode && ENG.gkMode.id) out.push(['style:'+ENG.gkMode.id,0.8]);
  if(S.swOn && ENG.bedP) ['pad','drone'].forEach(function(c){ if(ENG.bedP[c]) out.push(['bed:'+ENG.bedP[c],0.6]); }); if(S.br && S.br.combo) out.push(['breath:'+S.br.combo,0.5]); return out; }
function meLike(){ const L=meNow(); if(REC.cur) L.forEach(function(x){ if(/^(nat|inst):/.test(x[0])) REC.cur.like=REC.cur.like.filter(function(k){ return k!==x[0]; }).concat([x[0]]); }); L.forEach(function(x){ meAdd(x[0], RULES.me.like*x[1]); }); meP().n++; meSave(); ENG.log.push([Date.now(), '좋아요', L.map(function(x){ return x[0].split(':')[1]; }).slice(0,4).join(', ')]); return L; }
/* 다르게: 지금 것을 조금 덜 나오게 하고 자연음, 바닥, 악기, 화음을 5초에 걸쳐 바꿈 */
function meOther(){ const L=meNow(); L.forEach(function(x){ meAdd(x[0], RULES.me.skip*x[1]); }); meSave(); freshen(); ENG.log.push([Date.now(), '다르게', L.map(function(x){ return x[0].split(':')[1]; }).slice(0,4).join(', ')]); return L; }
function freshen(){ if(!ENG.ctx) return; ENG.stay=null; ENG.segAt=0; ENG.dusk=null; const now=ENG.ctx.currentTime; ENG.fastUntil=now+4; ENG.fresh=now+3; ENG.rbedKey=null; ENG.maskSalt=(ENG.maskSalt||0)+1; ENG.gkLeft=0; ENG.gkNext=0; ENG.gkBusyUntil=Math.min(ENG.gkBusyUntil||0, now+3.2); ENG.gkSoon=true; vGroupFade(now); ENG.hpNext=now+3; ENG.hpField=null; if(ENG.lg){ ENG.lg.barLeft=0; ENG.lg.prog=null; ENG.lg.next=Math.max(ENG.lg.next||0, now+3); } if(ENG.bedSwap) Object.keys(ENG.bedSwap).forEach(function(k){ if(ENG.bedSwap[k]<now+3000) ENG.bedSwap[k]=0; }); ENG.chordNext=Math.min(ENG.chordNext||now, now); }
/* 상태로 고르기 */
function feelCombo(id){ const F=RULES.feel[id], pt=mePart(ENG.st&&ENG.st.min), late=(pt==='저녁'||pt==='밤'); const a=meW('breath', F.combo[0])*(late?0.6:1.2), b=meW('breath', F.combo[1])*(late?1.8:0.8); return b>a?F.combo[1]:F.combo[0]; }
function feelAuto(){ const pt=mePart(ENG.st&&ENG.st.min), f=(meP().feel||{})[pt]||{}; let b=null, n=1; Object.keys(f).forEach(function(k){ if(f[k]>n && RULES.feel[k]){ n=f[k]; b=k; } }); return b||RULES.feel.auto[pt]; }
function feelMark(id){ const pt=mePart(ENG.st&&ENG.st.min), P=meP(); P.feel=P.feel||{}; const f=P.feel[pt]=P.feel[pt]||{}; f[id]=(f[id]||0)+1; meSave(); }
/* 철마다 바닥 음색의 무게(절기 묶음 여섯) */
RULES.harmony.season={ w:2.2, by:[['아침','구름','들판'],['아침','들판','바람길'],['바람길','구름','물결'],['구름','바람길','빛기둥'],['벨벳','호흡패드','황혼'],['성층권','벨벳','달빛','안개']],
  why:'같은 자리 묶음 안에서 그 철 음색이 2.2배 자주. 입춘~춘분, 청명~소만, 망종~대서, 입추~추분, 한로~소설, 대설~대한 차례. 이름 앞에 봄, 여름, 가을, 겨울이 붙은 바닥은 그 철에만' };
const SEASONKO=[['봄'],['봄'],['여름'],['여름','가을'],['가을'],['겨울']];
function seasonW(n){ const g=ENG.st&&ENG.st.term?ENG.st.term.group:null; if(g==null) return 1; const L=RULES.harmony.season.by[g]||[]; if(SEASONKO[g].some(function(s){ return n.indexOf(s)===0; })) return RULES.harmony.season.w*1.4; return L.indexOf(n)>=0?RULES.harmony.season.w:1; }
function seasonOk(n){ const m=/^(봄|여름|가을|겨울)/.exec(n); if(!m) return true; const g=ENG.st&&ENG.st.term?ENG.st.term.group:null; return g==null || SEASONKO[g].indexOf(m[1])>=0; }
