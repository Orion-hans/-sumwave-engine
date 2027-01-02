/* 숨웨이브 대표 일곱(2027-01-02 형 "프리셋을 잘 만들어야... 넘 복잡하진 않아도 되고 우리 숨웨이브를 잘 섞어서 새로운 형태로"). 종류가 아니라 숨을 뼈대로 짬. 법칙 셋:
   1 큰 물결: 바닥, 자연음, 울림, 소음이 다 같이 숨 길이로 커졌다 작아짐. 음악의 크기 물결이 10초 안팎이고 고를 때 듣는 사람의 숨과 심장이 더 따라옴(Cotic 2025)
   2 지금 숨에서 시작: 빠른 숨(내 숨을 쟀으면 그 숨)에서 시작해 분당 5~6번으로 천천히(You 2023 은 5~7번. 느려지는 소리 뒤 미주신경 지표가 올라간 작은 실험은 Wallert 2014, 숨 자체는 안 바뀜)
   3 빈 곳: 음악을 2분 비움. 음악 사이 쉬는 2분에 심박과 혈압과 숨이 처음보다도 내려감(Bernardi 2006)
   단계 값: m 분, bi [들숨 시작, 날숨 시작, 들숨 끝, 날숨 끝], own 내 숨에서 시작, nd 자연음 물결 폭(dB), cat 바닥 갈래 씀, nz [소음, 크기 dB], a b 박 빠르기가 바뀜 */
RULES.sig={
  sig_first:{ko:'첫 숨', say:'5분, 파도에 숨을 맡김', len:[5], wave:true, seq:function(L){ return [
    {n:'지금 숨', m:1, own:true, bi:[3,3,4,4], d:43, nat:-1, sw:-9, nd:9, br:'BalanceB', bell:'싱잉볼'},
    {n:'내려가는 숨', m:1.5, bi:[4,4,5,5], d:43, nat:-1, sw:-8, nd:9, br:'BalanceB'},
    {n:'머무는 숨', m:2, bi:[5,5,5,5], d:42, nat:-2, sw:-7, nd:8, br:'BalanceB', cos:0.2},
    {n:'돌아오기', m:0.5, bi:[5,5,4.5,4.5], d:42, nat:-2, sw:-9, nd:6, br:'BalanceB'}]; }},
  sig_wave:{ko:'물결 쉼', say:'파도, 숨 따라 오르내리는 선율, 2분의 빈 곳', len:[15,20,30], wave:true, seq:function(L){ const R=L-9; return [
    {n:'지금 숨', m:2, own:true, bi:[3,3,4.5,4.5], d:43, nat:-1, sw:-9, nd:9, br:'ReleaseB', bell:'싱잉볼'},
    {n:'내려가는 숨', m:3, bi:[4.5,4.5,4,6], d:43, nat:-3, sw:-8, nd:8, br:'ReleaseB'},
    {n:'첫 물결', m:R*0.5, bi:[4,6,4,6], d:43, nat:-5, sw:-7, nd:7, br:'ReleaseB', gap:[14,26], insts:['하프','양금','가야금'], md:'breath', pts:['싱잉볼']},
    {n:'빈 곳', m:2, bi:[4,6,4,6], d:31, nat:-3, sw:-20, nd:5, br:'ReleaseB', still:true},
    {n:'둘째 물결', m:R*0.5, bi:[4,6,4,6], d:42.5, nat:-5, sw:-6, nd:7, br:'RecoveryB', gap:[16,30], insts:['첼로','생황','피아노'], md:'breath', pts:['별빛종'], cos:0.3},
    {n:'돌아오기', m:2, bi:[4,6,5,5], d:43, nat:-3, sw:-9, nd:6, br:'BalanceB', gap:[10,18], insts:['피아노','하프'], md:'sing', pts:['별빛종'], bell:'띵샤'}]; }},
  sig_yoga:{ko:'숨 요가', say:'박자도 숨의 몇 배로, 한 숨에 한 동작', len:[30,45,60], seq:function(L){ const R=L-4; return [
    {n:'앉은 숨', m:R*0.11, own:true, bi:[3.5,3.5,5,5], d:42, nat:-3, sw:-8, nd:7, br:'BalanceB', bell:'싱잉볼'},
    {n:'깨우기', m:R*0.19, bi:[5,5,5,5], d:43.5, nat:-7, sw:-8, nd:4, br:'BalanceB', gap:[14,26], insts:['나일론기타','칼림바','통기타'], g:0.4, bpm:72},
    {n:'흐름', m:R*0.24, bi:[5,5,5,5], d:44.5, nat:-9, sw:-8, nd:3, br:'BalanceB', gap:[8,16], insts:['통기타','피아노','마림바'], g:0.75, bpm:72},
    {n:'가장 높은 숨', m:R*0.17, bi:[5,5,5,5], d:45.5, nat:-11, sw:-9, nd:3, br:'BalanceB', gap:[6,14], insts:['일렉기타','비브라폰','피아노'], g:1, bpm:96},
    {n:'느려지는 박', m:R*0.13, bi:[5,5,4,6], d:43.5, nat:-6, sw:-8, nd:5, br:'ReleaseB', gap:[14,26], insts:['첼로','하프','나일론기타'], g:0.3, a:84, b:60},
    {n:'사바사나', m:R*0.16, bi:[4,6,4,6], d:41, nat:-4, sw:-6, nd:7, br:'RecoveryB', gap:[28,50], insts:['피아노','첼로'], md:'breath', pts:['싱잉볼'], bell:'싱잉볼', cos:0.3, tone:5000},
    {n:'빈 곳', m:2, bi:[4,6,4,6], d:31, nat:-3, sw:-20, nd:5, br:'RecoveryB', still:true},
    {n:'돌아오기', m:2, bi:[4,6,5,5], d:42.5, nat:-5, sw:-8, nd:5, br:'BalanceB', gap:[8,16], insts:['피아노','하프'], md:'sing', pts:['별빛종'], bell:'띵샤'}]; }},
  sig_run:{k:'run', ko:'달리고 숨', say:'달린 뒤 박자가 느려지다 파도가 됨', len:[20,30,40], run:true, then:'sig_cool', thenMin:6},
  sig_sleep:{ko:'깊은 잠', say:'숨 쉬는 갈색소음에 잠기다 고요해짐', len:[30,45,60], dark:true, quiet:true, seq:function(L){ return [
    {n:'누운 숨', m:3, own:true, bi:[3.5,3.5,4,6], d:41.5, nat:-5, sw:-8, nd:7, br:'RecoveryB', nz:['brown',-8], tone:6000},
    {n:'내려가는 숨', m:L*0.3, bi:[4,6,4,7], d:41, nat:-6, sw:-7, nd:7, br:'RecoveryB', nz:['brown',-5], gap:[24,44], insts:['피아노','하프','첼로'], md:'space', cos:0.15, tone:4200},
    {n:'가라앉기', m:L*0.35, bi:[4,7,4,8], d:38, nat:-8, sw:-7, nd:6, br:'RecoveryB', nz:['brown',-3], tone:2600},
    {n:'사라지기', m:L-3-L*0.65, bi:[4,8,4,8], d:26, nat:-9, sw:-8, nd:5, br:'RecoveryB', nz:['brown',-2], tone:1500}]; }},
  sig_mom:{ko:'품', say:'배 속 아기와 듣는 우리 가락', len:[15,20], to:'mom_song'},
  sig_baby:{ko:'재우는 숨', say:'안은 사람의 숨처럼 커졌다 작아지는 소리', len:[20,30], baby:true, dark:true, quiet:true, tune:true, keep:true, seq:function(L){ return [
    {n:'안고 달래기', m:L*0.35, bi:[2,2,3,3], nd:6, br:'BalanceB', song:'hear', nz:['pink',0]},
    {n:'재우는 숨', m:L*0.4, bi:[3,3,4,5], nd:5, br:'ReleaseB', song:'hear', nz:['pink',0]},
    {n:'조용히', m:L*0.25, bi:[4,5,4,6], nd:4, br:'ReleaseB', nz:['pink',0]}]; }},
  sig_cool:{hid:true, ko:'숨 고르기', say:'천천히 걷다가 멈춤', len:[6], wave:true, seq:function(L){ return [
    {n:'천천히 걷기', m:2, bi:[2.5,2.5,3,3], d:45, nat:-6, sw:-8, nd:5, br:'BalanceB', g:0.35, a:100, b:72, gap:[10,20], insts:['비브라폰','피아노','칼림바']},
    {n:'내려가는 숨', m:2, bi:[3,3,4.5,4.5], d:44, nat:-2, sw:-8, nd:8, br:'BalanceB', cos:0.15},
    {n:'머무는 숨', m:2, bi:[4.5,4.5,5,5], d:42.5, nat:-2, sw:-7, nd:8, br:'BalanceB', cos:0.25}]; }} };
RULES.sigLast={ i:1.5, o:6, why:'내 숨을 쟀으면 그 숨에서 시작. 너무 빠르거나 느린 값은 이 안으로' };
function sigBuild(id, min){ const Q=RULES.sig[id]; if(!Q) return null; if(Q.to) return Object.assign({}, RULES.mom[Q.to], {ko:Q.ko, say:Q.say, sig:true}); const L=Q.len.indexOf(+min)>=0?+min:Q.len[Math.min(1, Q.len.length-1)]; if(Q.run) return Object.assign({}, RULES.progs.easy, {ko:Q.ko, say:Q.say, len:Q.len, tag:'160', then:Q.then, thenMin:Q.thenMin, sig:true}); const ph=Q.seq(L).map(function(x){ return Object.assign({pts:[], g:0, gap:null, hz:0}, x, {p:x.m}); }); return {k:'sig', sig:true, ko:Q.ko, say:Q.say, len:Q.len, wave:!!Q.wave, pool:Q.wave?[['sea',1]]:(id==='sig_sleep'?[['sea',2],['water',1]]:null), dark:!!Q.dark, quiet:!!Q.quiet, baby:!!Q.baby, tune:!!Q.tune, keep:!!Q.keep, ph:ph}; }
/* 내가 잰 숨(14일 안) */
function sigOwn(){ try{ const o=JSON.parse(localStorage.getItem('sw_br')||'null'); if(o && Date.now()-o.at<14*86400000 && o.i>0 && o.o>0){ const c=function(v){ return Math.max(RULES.sigLast.i, Math.min(RULES.sigLast.o, v)); }; return [c(o.i), c(o.o)]; } }catch(err){} return null; }
/* 단계의 숨과 물결을 상태에 얹음 */
function sigApply(S, c, h, A){ if(!h.bi) return; const u=Math.min(1, A.k*1.2), w=(h.own && c.own)||null, b=h.bi, i0=w?w[0]:b[0], o0=w?w[1]:b[1]; const i=i0+(b[2]-i0)*u, o=o0+(b[3]-o0)*u; S.br=Object.assign({}, S.br, {key:'sig', i:i, o:o, h1:0, h2:0}); S.breath=[i, o]; S.natDeep=h.nd||5; S.waveOnly=!!c.P.wave; if(c.P.wave) S.natRole='sleep'; if(h.br){ const CT=RULES.breathCats[RULES.comboBreath[h.br][0]]; S.bedPref={pad:CT.pad, drone:CT.drone, swell:null}; } S.swellDepth='normal'; S.still=!!h.still; if(h.nz) S.nzMix={id:h.nz[0], db:h.nz[1]}; }
RULES.ev.sig=[['음악의 크기 물결이 10초 안팎으로 고를 때 듣는 사람의 숨과 심장이 더 따라왔어요','Cotic 2025','https://doi.org/10.1109/EMBC58623.2025.11253655'],['분당 5~7번 느린 숨에서 심장의 미주신경 지표가 올라갔어요','You 2023','https://doi.org/10.1007/s10484-023-09605-2'],['음악 사이 2분을 비우자 심박과 혈압과 숨이 처음보다도 내려갔어요. 24명 실험이에요','Bernardi 2006','https://doi.org/10.1136/hrt.2005.064600']];
RULES.ev.sig_first=[['하루 5분 숨 연습을 한 달 하자 명상만 한 쪽보다 기분이 더 나아졌어요. 내쉬는 숨을 길게 하는 연습이 가장 뚜렷했어요','Balban 2023','https://doi.org/10.1016/j.xcrm.2022.100895']].concat(RULES.ev.sig.slice(0,2));
RULES.ev.sig_run=[['달린 뒤 점점 느려지는 소리를 들으면 회복할 때 미주신경 지표가 더 높았어요. 12명 실험이에요','Wallert 2014','https://doi.org/10.3389/fnhum.2014.00738'],RULES.ev.run[0]];
RULES.ev.sig_sleep=[RULES.ev.sleep[0], RULES.ev.sleep[2], RULES.ev.sig[1]]; RULES.ev.sig_mom=RULES.ev.mom_song; RULES.ev.sig_baby=[RULES.ev.noise[0], RULES.ev.lull[0], RULES.ev.noise[1]];
