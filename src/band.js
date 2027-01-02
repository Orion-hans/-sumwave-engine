/* 리듬(2027-01-01 형 "가자"): 라운지에서 결마다 어울리는 베이스와 북이 같은 박으로 받침. 재즈 발라드 왈츠는 콘트라베이스와 브러시, 보사는 콩가 봉고 셰이커를 더하고, 시티팝과 신스웨이브는 일렉 베이스와 린드럼, 로파이는 로파이 북. 그 파일이 없으면 콘트라베이스와 브러시로. 멜로디와 같은 화음 차례를 봄 */
RULES.band={ places:['lounge'], p:0.8, bassDb:-5.5, drumDb:-9.5, percDb:-13, kitDb:{'린드럼':-9.5, '로파이드럼':-8, '빈티지드럼':-9.5}, pzDb:-10, brDb:-13, gtDb:-12, chDb:-15, bellDb:-11, kits:['업라이트','브러시','일렉베이스','린드럼','로파이드럼','퍼커션','빈티지드럼'], lo:31, fillVel:[.3,.6], early:{39:0.12, 41:0.2}, human:0.008,
  /* 결마다: d 는 두 마디 꼴(박, 북, 세기, 나올 확률), b 는 베이스 꼴 */
  st:{
    jazz:{b:'two', d:[[[0,41,.5],[1,41,.4],[2,41,.5],[3,41,.4],[1,44,.4],[3,44,.4],[3,38,.25,.5],[0,36,.25,.7]],[[0,41,.5],[1,41,.4],[2,41,.5],[3,41,.4],[1,44,.4],[3,44,.4],[2.5,38,.22,.4],[0,36,.25,.7]]], more:[[0,51,.35],[1,51,.4],[1.5,51,.25],[2,51,.35],[3,51,.4],[3.5,51,.25]]},
    bossa:{b:'bossa', perc:{sh:[.42,.24,.34,.24], h:[[[0.5,64,.3,.5],[1,62,.42],[2,64,.28,.4],[3,63,.42],[3.5,64,.46]],[[0.5,61,.3,.6],[1,62,.42],[1.5,60,.28,.5],[2.5,61,.3,.5],[3,63,.42],[3.5,64,.46]]]}, d:[[[0,37,.4],[1.5,37,.35],[3,37,.4],[0,36,.35],[1.5,36,.22],[2,36,.35],[3.5,36,.22]],[[1,37,.4],[2.5,37,.38],[0,36,.35],[1.5,36,.22],[2,36,.35],[3.5,36,.22]]], hat:.22},
    citypop:{b:'pop', bi:'일렉베이스', di:'린드럼', gt:['x..x..x...x..x..','..x..x..x.x...x.'], br:[[[0,.3,.46]],[[1.5,.22,.42],[2.5,.22,.42],[3.5,.6,.5]]], open:.3, more:[[1,39,.3],[3,39,.34],[0.5,54,.24],[1.5,54,.24],[2.5,54,.24],[3.5,54,.24]], d:[[[0,36,.45],[2.5,36,.35],[1,38,.45],[3,38,.5]],[[0,36,.45],[1.5,36,.25,.5],[2.5,36,.35],[1,38,.45],[3,38,.5],[3.75,38,.18,.35]]], hat:.28},
    disco:{b:'disco', bi:'일렉베이스', di:'린드럼', gt:['x..xx..x..x.x..x','x..xx.x...x.x.x.'], br:[[[0,.22,.5],[.75,.22,.42],[1.5,.4,.5]],[[2.5,.22,.44],[3.5,.7,.54]]], d:[[[0,36,.5],[1,36,.46],[2,36,.5],[3,36,.46],[1,39,.34],[3,39,.38],[0.5,46,.26],[1.5,46,.26],[2.5,46,.26],[3.5,46,.28]],[[0,36,.5],[1,36,.46],[2,36,.5],[3,36,.46],[1,39,.34],[3,39,.38],[0.5,46,.26],[1.5,46,.26],[2.5,46,.26],[3.5,46,.28],[3.75,38,.2,.4]]], hat:.14},
    cinematic:{b:'long', ch:true}, chorale:{b:'long', ch:true},
    lofi:{b:'slow', bi:'일렉베이스', di:'로파이드럼', open:.12, d:[[[0,36,.42],[2.5,36,.32],[1,38,.4],[3,38,.45]],[[0,36,.42],[1.75,36,.22,.4],[2.5,36,.32],[1,38,.4],[3,38,.45]]], hat:.22},
    ballad:{b:'long', ch:true, d:[[[1,39,.4],[3,39,.4],[0,36,.3]],[[1,39,.4],[3,39,.4],[0,36,.3],[2,36,.2,.5]]]},
    blues:{b:'two', bi:'일렉베이스', di:'빈티지드럼', d:[[[0,36,.35],[2,36,.3],[1,38,.4],[3,38,.42]],[[0,36,.35],[2,36,.3],[1,38,.4],[3,38,.42],[3.5,38,.2,.3]]], more:[[0,51,.3],[1,51,.35],[1.5,51,.22],[2,51,.3],[3,51,.35],[3.5,51,.22]]},
    soul:{b:'soul', bi:'일렉베이스', di:'빈티지드럼', gt:['....x..x....x..x','....x.xx....x...'], br:[[[0,.28,.5],[1.5,.22,.42]],[[2.5,.22,.44],[3.5,.6,.5]]], open:.25, d:[[[0,36,.6],[1.75,36,.4,.6],[2.5,36,.56],[1,38,.58],[3,38,.62],[2.25,38,.2,.5],[3.75,38,.2,.4]],[[0,36,.6],[0.75,36,.36,.5],[2.5,36,.56],[1,38,.58],[3,38,.62],[1.75,38,.2,.5]]], hat:.3},
    tango:{b:'tango', pz:[[1,.4],[2,.34],[3,.42]]}, kids:{b:'two', pz:[[1,.4],[3,.4]]}, minimal:{b:'long', perc:{sh:[.3,.18,.26,.18]}},
    anime:{b:'pop', bi:'일렉베이스', di:'빈티지드럼', d:[[[0,36,.56],[2.5,36,.42],[1,37,.5],[3,37,.56]],[[0,36,.56],[2,36,.4,.5],[2.5,36,.42],[1,37,.5],[3,37,.56]]], hat:.26},
    synthwave:{b:'eight', db:-2, bi:'일렉베이스', di:'린드럼', open:.2, d:[[[0,36,.42],[2,36,.38],[1,38,.4],[3,38,.45]],[[0,36,.42],[2,36,.38],[2.5,36,.25,.5],[1,38,.4],[3,38,.45]]], hat:.25},
    dusk:{b:'long', ch:true}, waltz:{b:'waltz', d:[[[1,44,.34],[2,44,.3],[0,36,.24]],[[1,44,.34],[2,44,.3],[0,36,.24],[1,38,.2,.5]]], pz:[[1,.36],[2,.3]]}, folk:{b:'two', perc:{sh:[.36,.2,.3,.2]}},
    hook:{b:'pop', bi:'일렉베이스', di:'린드럼', br:[null,[[3,.22,.4],[3.5,.6,.48]]], d:[[[0,36,.42],[2.5,36,.32],[1,39,.34],[3,39,.38]],[[0,36,.42],[2,36,.3],[2.5,36,.3],[1,39,.34],[3,39,.38]]], hat:.2, perc:{sh:[.3,.18,.26,.18]}} },
  /* 구간을 알고 침: 구간 넘어가기 앞 마디는 북 필과 베이스 이끄는 음, B 와 끝 구간은 겹을 더하고 조금 세게, C 는 덜어 냄 */
  sec:{A:{g:0}, A2:{g:0.5}, B:{g:1.5, more:true}, B2:{g:1.5, more:true}, C:{g:-1, thin:true}, A3:{g:1, more:true}, A4:{g:1, more:true}, B3:{g:1.5, more:true}},
  /* 필: [박(마디 끝에서 거꾸로), 세기 몫]. 한 박, 한 박 반, 두 박 */
  fills:[[[1,.7],[0.5,1]],[[1,.6],[0.75,.7],[0.5,.85],[0.25,1]],[[1.5,.6],[1,.8],[0.5,1]],[[2,.6],[1.5,.5],[1,.8],[0.5,.9],[0.25,1]],[[1,.8],[0.5,.6],[0.25,1]]],
  why:'첫 곡은 첫 구간을 혼자 노래하고 다음 구간 첫머리에 들어옴. 그다음 곡부터는 처음부터 함께이거나 리듬이 두 마디 먼저 나오기도. 마지막 마디는 선율과 같은 첫 박에 다 같이 떨어짐. 결 악기가 바뀔 때마다 80%만 함께하고 나머지는 혼자' };
function bandReady(k){ return !!k && !!ENG.trace || !!(ENG.real.notes&&ENG.real.notes[k]&&ENG.real.notes[k].length); }
function bandUse(S, lay){ return RULES.band.places.indexOf(S.place)>=0 && !!lay.rhythm && matHas('업라이트'); }
/* 이 곡에 리듬이 함께하는지, 언제 들어오는지(악기가 바뀔 때마다 80%만) */
function bandWill(id, S){ if(ENG.dusk) id='dusk'; const B=RULES.band, P=B.st[id], r=Math.random; if(!P || !S.rhythm || !(bandReady('업라이트')||bandReady(P.bi))) return null; if(ENG.bandRun!==ENG.gkRun){ ENG.bandRun=ENG.gkRun; const e=flowE(S), FP=RULES.flow.bandP; ENG.bandOn=ENG.dusk?true:r()<FP[0]+(FP[1]-FP[0])*e; ENG.bandN=0; } if(!ENG.bandOn) return null;
  /* 들어오는 때: 이어지는 곡과 리듬 먼저, 센 가락부터는 처음부터. 느린 동기와 받침 먼저는 가락과 함께거나 둘째 구간. 그 밖은 첫 곡이면 둘째 구간 */
  return {how:'second', set:function(open, n, lead){ this.lead=lead; this.how=(open==='go'||open==='band'||open==='hook')?'start':(open==='comp'||open==='slow')?(r()<0.6?'mel':'second'):(n===0?'second':(r()<0.6?'start':'second')); if(ENG.dusk) this.how=ENG.dusk.i===0?'second':'start'; }, from:function(PL){ return this.how==='second'?PL.secs[Math.min(1, PL.secs.length-1)].b:this.how==='mel'?PL.secs[0].b:0; }}; }
/* 곡 얼개(ENG.song) 아래에 깔기 */
function bandPlay(id, when, beat, bars, S, gainDb, swing, who, W){ if(ENG.dusk) id='dusk'; const B=RULES.band, P=B.st[id], PL=ENG.song; if(!P || !W || !PL || bars<2) return; const r=Math.random, M=PL.M;
  const VG=vGroup(ENG.N.gate.rhythm), from=W.from(PL), sc=RULES.harmony.modes[ENG.mode||'major'].sc, K=ENG.key; ENG.bandN++; VG.until=when+bars*M*beat+8; let nb=0, nd=0, np=0, nf=0;
  const at=function(b){ const f=b-Math.floor(b); return when+PL.W(b+((swing && Math.abs(f-0.5)<1e-6)?swing:0))*beat; };
  const chord=function(b){ return idChordPcs(idChordAt(when+b*beat+0.02, S.place)); }; const low=function(pc){ return B.lo+((pc-B.lo)%12+12)%12; }; const up=function(pc, m){ let x=m; while(((x%12)+12)%12!==pc) x++; return x; };
  const BI=bandReady(P.bi)?P.bi:'업라이트', DI=(P.di && bandReady(P.di))?P.di:'브러시', KD=(B.kitDb[DI]!=null)?B.kitDb[DI]:B.drumDb, early=(DI==='브러시')?B.early:{}; let sg=0;
  const tt=function(b){ return Math.max(ENG.ctx.currentTime+0.02, at(b)+(r()*2-1)*B.human); };
  const bass=function(b, m, len, v){ if(!bandReady(BI)) return; playNote(BI, m, v, tt(b), VG.g, gainDb+B.bassDb+(P.db||0)+sg*0.6, Math.max(0.15, len*beat), 0.12); nb++; };
  const drum=function(b, k, v){ if(!bandReady(DI)) return; playNote(DI, k, v*(0.88+0.24*r()), Math.max(ENG.ctx.currentTime+0.02, tt(b)-(early[k]||0)), VG.g, gainDb+KD+sg, 0, 0); nd++; };
  const perc=function(b, k, v){ if(!bandReady('퍼커션')) return; playNote('퍼커션', k, v*(0.86+0.28*r()), tt(b), VG.g, gainDb+B.percDb+sg, 0, 0); np++; };
  /* 더한 층(2027-01-02): 금관은 짧게 찌르고, 마디 끝 반 박 앞 찌르기는 다음 화음을 당김. 뮤트 기타는 16분으로 뿌리와 5도와 옥타브. 합창은 마디마다 아 */
  let nh=0; const brass=function(b, len, v, c){ if(!P.br || !bandReady('금관')) return; const m=up(c[0],55), L=[m, up(c[1],m), up(c[2],m)]; L.forEach(function(x){ playNote('금관', x>72?x-12:x, v, tt(b), VG.g, gainDb+B.brDb+sg, len*beat, 0.09); }); nh++; };
  const gtr=function(b0, n, i, c, c2, cut){ if(!P.gt || who==='일렉기타' || !bandReady('뮤트기타')) return; const pt=P.gt[i%2]; for(let q=0;q<4*n;q++) if(pt[q%16]==='x' && q/4<cut-1e-6 && r()<.95){ const C2=q<8?c:c2, root=up(C2[0],52), m=[root, up(C2[2],root), root+12, up(C2[1],root)][q%4===0?0:(q*7+i)%4]; playNote('뮤트기타', m>71?m-12:m, .3+.16*(q%4===0?1:r()), tt(b0+q/4+(swing&&q%2?swing*.5:0)), VG.g, gainDb+B.gtDb+sg, 0, 0); nh++; } };
  let cv=null; const choir=function(b, len, v, c){ if(!P.ch || (PL.form && PL.form.indexOf('선율')>=0) || !bandReady('합창')) return; let best=null, bd=1e9; for(let a=55;a<=66;a++){ if(c.indexOf(((a%12)+12)%12)<0) continue; const s=[]; for(let m=a;s.length<3;m++) if(c.indexOf(m%12)>=0) s.push(m); const d=cv?s.reduce(function(q,m,j){ return q+Math.abs(m-cv[j]); },0):Math.abs(s[1]-64); if(d<bd){ bd=d; best=s; } } cv=best; best.forEach(function(m){ playNote('합창', m, v, Math.max(ENG.ctx.currentTime+0.02, at(b)-0.1), VG.g, gainDb+B.chDb+sg, Math.max(0.4, (at(b+len)-at(b))-0.1), 0.7); }); nh++; };
  const TUNE=!!PL.form && PL.form.indexOf('선율')>=0; const bellOn=!TUNE && !!(S.bgm&&S.bgm.bell) && bandReady('썰매방울') && id!=='ballad' && id!=='newage' && r()<.6;
  const secAt=function(i){ let x=null; PL.secs.forEach(function(q){ if(i>=q.b && i<q.b+q.bars) x=q; }); return x; };
  if(from>0 && P.d){ /* 들어오기 앞: 북이 한 박 이끎 */ const b1=from*M; drum(b1-1, 38, .3); drum(b1-0.5, 38, .4); }
  for(let i=from;i<bars;i++){ const q=secAt(i), SC=(q&&B.sec[q.n])||{g:0}; sg=SC.g; const b0=i*M, c=chord(b0), c2=(M===4)?chord(b0+2):c, R=low(c[0]), last=(i===bars-1); const F=up(c2[2], low(c2[0])), F1=(F>R+9)?F-12:F, nx=chord(b0+M)[0], N=low(nx);
    /* 맺음: 하나씩 빠짐은 북이 먼저 빠지고 베이스만, 쌓는 맺음은 다 같이 짚다가 몰고 숨 쉬고 빰 */
    const pzHit=function(x, v){ if(P.pz && who!=='피치카토' && bandReady('피치카토')) [up(c[0],55), up(c[1],57), up(c[2],60)].forEach(function(m){ playNote('피치카토', m, v, tt(b0+x), VG.g, gainDb+B.pzDb, 0, 0); }); }; const CR=(DI==='브러시'||DI==='빈티지드럼')?51:46;
    if(PL.end==='strip' && i>=PL.landBar){ bass(b0, R, M-0.2, .5-(i-PL.landBar)*.05); if(i===PL.landBar){ if(P.d){ drum(b0, 36, .46); drum(b0, CR, .32); } if(P.perc && P.perc.h) perc(b0, 64, .42); } else if(i===PL.landBar+1 && P.d) drum(b0, CR, .24); if(last) pzHit(0, .3); continue; }
    if(PL.end==='build' && i>=PL.landBar && !last){ const k=i-PL.landBar, HT=(DI==='브러시')?38:38; sg=1; if(k<=1){ bass(b0, R, M-0.3, .6); if(P.d){ drum(b0, 36, .56); drum(b0, CR, .44); if(k===1) drum(b0+M-1, HT, .36), drum(b0+M-0.5, HT, .44); } if(P.perc) perc(b0, 64, .5); pzHit(0, .46); brass(b0, .5, .52, c); choir(b0, M-0.1, .42, c); }
      else if(k===2){ for(let x=0;x<M;x++){ bass(b0+x, R, .8, .5+x*.04); if(P.d){ drum(b0+x, 36, .46+x*.03); drum(b0+x, HT, .36+x*.06); } pzHit(x, .38+x*.04); brass(b0+x, .3, .46+x*.03, c); if(P.perc) perc(b0+x, 64, .4+x*.04); } }
      else { const n=(M===4)?4:2; choir(b0, 1.5, .46, c); for(let x=0;x<n;x++){ brass(b0+x*.5, .2, .5+x*.03, c); bass(b0+x*.5, R, .4, .56+x*.03); if(P.d){ drum(b0+x*.5, HT, .44+x*.06); if(x<n-1) drum(b0+x*.5+.25, HT, .34+x*.05); } if(P.perc) perc(b0+x*.5, 64, .46+x*.04); } /* 숨, 그 끝에 두 꾸 */ if(P.d){ drum(b0+M-1, 36, .3); drum(b0+M-0.5, 36, .4); } } continue; }
    if(last && PL.end!=='segue'){ bass(b0, R, M-0.2, .58); brass(b0, PL.end==='build'?M*0.8:.4, .56, c); choir(b0, M-0.2, .46, c); if(P.d){ drum(b0, 36, .5); drum(b0, DI==='브러시'||DI==='빈티지드럼'?51:46, .36); } if(P.perc && P.perc.h) perc(b0, 64, .5); if(P.pz && who!=='피치카토' && bandReady('피치카토')) [up(c[0],55), up(c[1],57), up(c[2],60)].forEach(function(m){ playNote('피치카토', m, .45, tt(b0), VG.g, gainDb+B.pzDb, 0, 0); }); continue; }
    const turn=!!(q && i===q.b+q.bars-1), FL=(turn && P.d)?idPick(r, B.fills):null, cut=FL?M-FL[0][0]:M; if(FL){ nf++; }
    if(P.b==='waltz'){ bass(b0, (i>from && chord(b0-M)[0]===c[0] && r()<.6)?F1:R, 0.95, .56); if(turn || r()<.25){ const st=sc.map(function(x){ return (K+x)%12; }); const o=[-2,-1,1,2].map(function(x){ return N+x; }).filter(function(m){ return m>=28 && st.indexOf(((m%12)+12)%12)>=0; }); if(o.length) bass(b0+2, o[Math.floor(r()*o.length)], .8, .38); } }
    else if(P.b==='long'){ bass(b0, R, 3.4, .5); if(r()<.35) bass(b0+3, up(c[2], R), .9, .36); }
    else if(P.b==='slow'){ bass(b0, R, 2.2, .52); bass(b0+2.5, r()<.6?R:up(c[2], R), 1.3, .42); }
    else if(P.b==='soul'){ bass(b0, R, .7, .56); bass(b0+.75, r()<.5?R:R+12, .2, .32); bass(b0+1.5, up(c[2], R), .45, .42); bass(b0+2.5, low(c2[0]), .7, .52); if(r()<.6) bass(b0+3.25, up(c2[1], low(c2[0])), .2, .34); bass(b0+3.5, r()<.5?up(c2[2], low(c2[0])):low(c2[0]), .42, .4); }
    else if(P.b==='tango'){ bass(b0, R, 1.3, .58); bass(b0+1.5, F1>=28?F1:F, .42, .46); bass(b0+2, F, .8, .52); bass(b0+3, r()<.5?R:low(c2[0]), .8, .48); }
    else if(P.b==='eight'){ for(let q=0;q<8;q++) if(q===0 || r()<.94) bass(b0+q/2, q<4?R:low(c2[0]), .42, q%4===0?.54:(q%2?.36:.44)); }
    else if(P.b==='disco'){ for(let q=0;q<8;q++){ const x=q<4?R:low(c2[0]); if(q%2===0 || r()<.95) bass(b0+q/2, q%2?x+12:x, q%2?.3:.4, q%2?.44:.54); } }
    else if(P.b==='pop'){ bass(b0, R, 1.3, .55); bass(b0+1.5, R, .45, .4); bass(b0+2, r()<.5?up(c2[2], low(c2[0])):low(c2[0]), .9, .5); bass(b0+3.5, r()<.5?low(c2[0])+12:low(c2[0]), .4, .36); }
    else if(P.b==='bossa'){ bass(b0, R, 1.4, .54); bass(b0+1.5, F1>=28?F1:F, .45, .38); bass(b0+2, F1>=28?F1:F, 1.4, .5); bass(b0+3.5, low(c2[0]), .45, .36); }
    else { bass(b0, R, 1.85, .54); bass(b0+2, (low(c2[0])!==R)?low(c2[0]):F, (N!==R||r()<.4)?1.4:1.85, .48); /* 다음 뿌리로 한 칸 다가감 */ const st=sc.map(function(x){ return (K+x)%12; }); if(N!==R || r()<.3){ const opt=[-2,-1,1,2].map(function(x){ return N+x; }).filter(function(m){ return m>=28 && st.indexOf(((m%12)+12)%12)>=0; }); if(opt.length) bass(b0+3.5, opt[Math.floor(r()*opt.length)], .42, .36); } }
    if(P.d){ P.d[i%2].forEach(function(x){ if(x[0]>=cut-1e-6 && x[1]!==36) return; if(SC.thin && x[1]!==36 && x[1]!==42 && x[1]!==39 && x[1]!==41) return; if(x[3]==null || r()<x[3]) drum(b0+x[0], x[1], x[2]); });
      if(P.hat) for(let h=0;h<2*M;h++) if(h/2<cut-1e-6 && !(SC.thin && h%2) && r()<.96) drum(b0+h/2, (h===2*M-1 && P.open && DI!=='브러시' && r()<P.open)?46:42, P.hat*(h%2?.75:1)*(SC.more?1.1:1));
      if(SC.more && P.more && (P.di?DI===P.di:true)) P.more.forEach(function(x){ if(x[0]<cut-1e-6 && r()<.95) drum(b0+x[0], x[1], x[2]); });
      if(FL){ const sp=(DI==='브러시')?38:38; FL.forEach(function(x){ drum(b0+M-x[0], sp, B.fillVel[0]+(B.fillVel[1]-B.fillVel[0])*(x[1]-0.5)*1.6); }); }
      if(q && i===q.b && i>from && SC.more) drum(b0, DI==='브러시'||DI==='빈티지드럼'?51:46, .42); }   /* 새 구간 첫 박 */
    if(P.br && M===4 && (SC.more || (turn && ENG.bandN>1))){ const H=P.br[i%2]; if(H) H.forEach(function(x){ if(x[0]<cut-1e-6 || x[0]>=3.5) brass(b0+x[0], x[1], x[2], x[0]>=3.4?chord(b0+M):x[0]>=2?c2:c); }); }
    if(M===4 && !SC.thin) gtr(b0, M, i, c, c2, cut);
    if(P.ch && (SC.more || (q&&q.n==='A2'&&ENG.bandN>1))) choir(b0, M, .36+(SC.more?.05:0), c);
    if(bellOn) for(let h=0;h<2*M;h++) if(!(h%2) || SC.more) playNote('썰매방울', 60, h%2?.3:(h%4===0?.58:.5), tt(b0+h/2), VG.g, gainDb+B.bellDb+sg, 0, 0);
    if(P.pz && who!=='피치카토' && bandReady('피치카토')) P.pz.forEach(function(x){ const C2=x[0]<2?c:c2; [up(C2[1],57), up(C2[2],60)].forEach(function(m){ playNote('피치카토', m, x[1]*(0.9+0.2*r()), tt(b0+x[0]), VG.g, gainDb+B.pzDb+sg, 0, 0); }); np++; });
    if(P.perc){ if(P.perc.sh) for(let h=0;h<2*M;h++) if(!(SC.thin && h%2) && r()<.96) perc(b0+h/2, 70, P.perc.sh[h%4]); if(P.perc.h && !SC.thin && (ENG.bandN>1 || i>=from+2)) P.perc.h[i%2].forEach(function(x){ if(x[3]==null || r()<x[3]) perc(b0+x[0], x[1], x[2]); }); } }
  ENG.lastBand={how:W.how, id:id, from:from, bars:bars, bass:nb, drum:nd, perc:np, plus:nh, fill:nf, bi:BI, di:DI}; ENG.log.push([Date.now(), '리듬', (BI==='업라이트'?'콘트라베이스':'일렉 베이스')+' '+nb+'음'+(nd?', '+DI+' '+nd+'번':'')+(np?', 타악 '+np+'번':'')]); }

/* 결에 따라 더 풀어 둘 층: 금관과 뮤트 기타는 시티팝 소울 누디스코 팝 훅, 합창은 발라드와 영화 음악과 코랄(휴대폰은 뺌), 썰매방울은 크리스마스 */
function bandMore(S){ const st=(S.bgm&&S.bgm.st)||RULES.lounge.styles, ST=RULES.band.st, has=function(k){ return Object.keys(st).some(function(x){ return st[x]>0 && ST[x] && ST[x][k]; }); }, L=[]; if(has('br')) L.push('금관'); if(has('gt')) L.push('뮤트기타'); if((has('ch')||(S.bgm&&S.bgm.choir)) && !ENG.lite) L.push('합창'); if(S.bgm&&S.bgm.bell) L.unshift('썰매방울'); return L; }
