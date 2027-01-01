/* 리듬(2027-01-01 형 "가자"): 라운지에서 결마다 어울리는 베이스와 북이 같은 박으로 받침. 재즈 발라드 왈츠는 콘트라베이스와 브러시, 보사는 콩가 봉고 셰이커를 더하고, 시티팝과 신스웨이브는 일렉 베이스와 린드럼, 로파이는 로파이 북. 그 파일이 없으면 콘트라베이스와 브러시로. 멜로디와 같은 화음 차례를 봄 */
RULES.band={ places:['lounge'], p:0.8, bassDb:-5.5, drumDb:-9.5, percDb:-13, kitDb:{'린드럼':-9.5, '로파이드럼':-8, '빈티지드럼':-9.5}, pzDb:-10, kits:['업라이트','브러시','일렉베이스','린드럼','로파이드럼','퍼커션','빈티지드럼'], enter:4, lo:31, early:{39:0.12, 41:0.2}, human:0.008,
  /* 결마다: d 는 두 마디 꼴(박, 북, 세기, 나올 확률), b 는 베이스 꼴 */
  st:{
    jazz:{b:'two', d:[[[0,41,.5],[1,41,.4],[2,41,.5],[3,41,.4],[1,44,.4],[3,44,.4],[3,38,.25,.5],[0,36,.25,.7]],[[0,41,.5],[1,41,.4],[2,41,.5],[3,41,.4],[1,44,.4],[3,44,.4],[2.5,38,.22,.4],[0,36,.25,.7]]], more:[[0,51,.35],[1,51,.4],[1.5,51,.25],[2,51,.35],[3,51,.4],[3.5,51,.25]]},
    bossa:{b:'bossa', perc:{sh:[.42,.24,.34,.24], h:[[[0.5,64,.3,.5],[1,62,.42],[2,64,.28,.4],[3,63,.42],[3.5,64,.46]],[[0.5,61,.3,.6],[1,62,.42],[1.5,60,.28,.5],[2.5,61,.3,.5],[3,63,.42],[3.5,64,.46]]]}, d:[[[0,37,.4],[1.5,37,.35],[3,37,.4],[0,36,.35],[1.5,36,.22],[2,36,.35],[3.5,36,.22]],[[1,37,.4],[2.5,37,.38],[0,36,.35],[1.5,36,.22],[2,36,.35],[3.5,36,.22]]], hat:.22},
    citypop:{b:'pop', bi:'일렉베이스', di:'린드럼', open:.3, more:[[1,39,.3],[3,39,.34],[0.5,54,.24],[1.5,54,.24],[2.5,54,.24],[3.5,54,.24]], d:[[[0,36,.45],[2.5,36,.35],[1,38,.45],[3,38,.5]],[[0,36,.45],[1.5,36,.25,.5],[2.5,36,.35],[1,38,.45],[3,38,.5],[3.75,38,.18,.35]]], hat:.28},
    lofi:{b:'slow', bi:'일렉베이스', di:'로파이드럼', open:.12, d:[[[0,36,.42],[2.5,36,.32],[1,38,.4],[3,38,.45]],[[0,36,.42],[1.75,36,.22,.4],[2.5,36,.32],[1,38,.4],[3,38,.45]]], hat:.22},
    ballad:{b:'long', d:[[[1,39,.4],[3,39,.4],[0,36,.3]],[[1,39,.4],[3,39,.4],[0,36,.3],[2,36,.2,.5]]]},
    blues:{b:'two', bi:'일렉베이스', di:'빈티지드럼', d:[[[0,36,.35],[2,36,.3],[1,38,.4],[3,38,.42]],[[0,36,.35],[2,36,.3],[1,38,.4],[3,38,.42],[3.5,38,.2,.3]]], more:[[0,51,.3],[1,51,.35],[1.5,51,.22],[2,51,.3],[3,51,.35],[3.5,51,.22]]},
    soul:{b:'soul', bi:'일렉베이스', di:'빈티지드럼', open:.25, d:[[[0,36,.6],[1.75,36,.4,.6],[2.5,36,.56],[1,38,.58],[3,38,.62],[2.25,38,.2,.5],[3.75,38,.2,.4]],[[0,36,.6],[0.75,36,.36,.5],[2.5,36,.56],[1,38,.58],[3,38,.62],[1.75,38,.2,.5]]], hat:.3},
    tango:{b:'tango', pz:[[1,.4],[2,.34],[3,.42]]}, kids:{b:'two', pz:[[1,.4],[3,.4]]}, minimal:{b:'long', perc:{sh:[.3,.18,.26,.18]}},
    anime:{b:'pop', bi:'일렉베이스', di:'빈티지드럼', d:[[[0,36,.56],[2.5,36,.42],[1,37,.5],[3,37,.56]],[[0,36,.56],[2,36,.4,.5],[2.5,36,.42],[1,37,.5],[3,37,.56]]], hat:.26},
    synthwave:{b:'eight', db:-2, bi:'일렉베이스', di:'린드럼', open:.2, d:[[[0,36,.42],[2,36,.38],[1,38,.4],[3,38,.45]],[[0,36,.42],[2,36,.38],[2.5,36,.25,.5],[1,38,.4],[3,38,.45]]], hat:.25},
    waltz:{b:'long'}, folk:{b:'two', perc:{sh:[.36,.2,.3,.2]}},
    hook:{b:'pop', bi:'일렉베이스', di:'린드럼', d:[[[0,36,.42],[2.5,36,.32],[1,39,.34],[3,39,.38]],[[0,36,.42],[2,36,.3],[2.5,36,.3],[1,39,.34],[3,39,.38]]], hat:.2, perc:{sh:[.3,.18,.26,.18]}} },
  why:'첫 구절은 네 마디 혼자 노래하고 그 뒤에 베이스와 브러시가 들어옴. 구절 끝 마디는 북이 쉬고 베이스가 으뜸음을 길게. 결 악기가 바뀔 때마다 80%만 함께하고 나머지는 혼자' };
function bandReady(k){ return !!(ENG.real.notes&&ENG.real.notes[k]&&ENG.real.notes[k].length); }
function bandUse(S, lay){ return RULES.band.places.indexOf(S.place)>=0 && !!lay.rhythm && matHas('업라이트'); }
/* bars 마디짜리 구절 아래에 깔기 */
function bandPlay(id, when, beat, bars, S, gainDb, swing, who){ const B=RULES.band, P=B.st[id]; if(!P || !S.rhythm || bars<2) return; const r=Math.random; if(ENG.bandRun!==ENG.gkRun){ ENG.bandRun=ENG.gkRun; ENG.bandOn=r()<B.p; ENG.bandN=0; } if(!ENG.bandOn) return;
  const VG=vGroup(ENG.N.gate.rhythm), from=(ENG.bandN===0)?Math.min(B.enter, bars-1):0, sc=RULES.harmony.modes[ENG.mode||'major'].sc, K=ENG.key; ENG.bandN++; VG.until=when+bars*4*beat+8; let nb=0, nd=0;
  const at=function(b){ const f=b-Math.floor(b); return when+(b+((swing && Math.abs(f-0.5)<1e-6)?swing:0))*beat; };
  const chord=function(b){ return idChordPcs(idChordAt(when+b*beat+0.02, S.place)); }; const low=function(pc){ return B.lo+((pc-B.lo)%12+12)%12; }; const up=function(pc, m){ let x=m; while(((x%12)+12)%12!==pc) x++; return x; };
  const BI=bandReady(P.bi)?P.bi:'업라이트', DI=(P.di && bandReady(P.di))?P.di:'브러시', KD=(B.kitDb[DI]!=null)?B.kitDb[DI]:B.drumDb, early=(DI==='브러시')?B.early:{}; let np=0;
  const bass=function(b, m, len, v){ if(!bandReady(BI)) return; const t=Math.max(ENG.ctx.currentTime+0.02, at(b)+(r()*2-1)*B.human); playNote(BI, m, v, t, VG.g, gainDb+B.bassDb+(P.db||0), Math.max(0.15, len*beat), 0.12); nb++; };
  const drum=function(b, k, v){ if(!bandReady(DI)) return; const t=Math.max(ENG.ctx.currentTime+0.02, at(b)-(early[k]||0)+(r()*2-1)*B.human); playNote(DI, k, v*(0.88+0.24*r()), t, VG.g, gainDb+KD, 0, 0); nd++; };
  const perc=function(b, k, v){ if(!bandReady('퍼커션')) return; const t=Math.max(ENG.ctx.currentTime+0.02, at(b)+(r()*2-1)*B.human); playNote('퍼커션', k, v*(0.86+0.28*r()), t, VG.g, gainDb+B.percDb, 0, 0); np++; };
  for(let i=from;i<bars;i++){ const b0=i*4, c=chord(b0), c2=chord(b0+2), R=low(c[0]), last=(i===bars-1); const F=up(c2[2], low(c2[0])), F1=(F>R+9)?F-12:F, nx=chord(b0+4)[0], N=low(nx);
    if(last){ bass(b0, R, 3.8, .55); if(P.d && i>from) drum(b0, 36, .3); continue; }
    if(P.b==='long'){ bass(b0, R, 3.4, .5); if(r()<.35) bass(b0+3, up(c[2], R), .9, .36); }
    else if(P.b==='slow'){ bass(b0, R, 2.2, .52); bass(b0+2.5, r()<.6?R:up(c[2], R), 1.3, .42); }
    else if(P.b==='soul'){ bass(b0, R, .7, .56); bass(b0+.75, r()<.5?R:R+12, .2, .32); bass(b0+1.5, up(c[2], R), .45, .42); bass(b0+2.5, low(c2[0]), .7, .52); if(r()<.6) bass(b0+3.25, up(c2[1], low(c2[0])), .2, .34); bass(b0+3.5, r()<.5?up(c2[2], low(c2[0])):low(c2[0]), .42, .4); }
    else if(P.b==='tango'){ bass(b0, R, 1.3, .58); bass(b0+1.5, F1>=28?F1:F, .42, .46); bass(b0+2, F, .8, .52); bass(b0+3, r()<.5?R:low(c2[0]), .8, .48); }
    else if(P.b==='eight'){ for(let q=0;q<8;q++) if(q===0 || r()<.94) bass(b0+q/2, q<4?R:low(c2[0]), .42, q%4===0?.54:(q%2?.36:.44)); }
    else if(P.b==='pop'){ bass(b0, R, 1.3, .55); bass(b0+1.5, R, .45, .4); bass(b0+2, r()<.5?up(c2[2], low(c2[0])):low(c2[0]), .9, .5); bass(b0+3.5, r()<.5?low(c2[0])+12:low(c2[0]), .4, .36); }
    else if(P.b==='bossa'){ bass(b0, R, 1.4, .54); bass(b0+1.5, F1>=28?F1:F, .45, .38); bass(b0+2, F1>=28?F1:F, 1.4, .5); bass(b0+3.5, low(c2[0]), .45, .36); }
    else { bass(b0, R, 1.85, .54); bass(b0+2, (low(c2[0])!==R)?low(c2[0]):F, (N!==R||r()<.4)?1.4:1.85, .48); /* 다음 뿌리로 한 칸 다가감 */ const st=sc.map(function(x){ return (K+x)%12; }); if(N!==R || r()<.3){ const opt=[-2,-1,1,2].map(function(x){ return N+x; }).filter(function(m){ return m>=28 && st.indexOf(((m%12)+12)%12)>=0; }); if(opt.length) bass(b0+3.5, opt[Math.floor(r()*opt.length)], .42, .36); } }
    if(P.d){ P.d[i%2].forEach(function(x){ if(x[3]==null || r()<x[3]) drum(b0+x[0], x[1], x[2]); }); if(P.hat) for(let h=0;h<8;h++) if(r()<.9) drum(b0+h/2, (h===7 && P.open && DI!=='브러시' && r()<P.open)?46:42, P.hat*(h%2?.75:1)); if(P.more && (P.di?DI===P.di:true) && (ENG.bandN>1 || i>=bars/2)) P.more.forEach(function(x){ if(r()<.92) drum(b0+x[0], x[1], x[2]); }); }
    if(P.pz && who!=='피치카토' && bandReady('피치카토')) P.pz.forEach(function(x){ const C2=x[0]<2?c:c2; [up(C2[1],57), up(C2[2],60)].forEach(function(m){ playNote('피치카토', m, x[1]*(0.9+0.2*r()), Math.max(ENG.ctx.currentTime+0.02, at(b0+x[0])+(r()*2-1)*B.human), VG.g, gainDb+B.pzDb, 0, 0); }); np++; });
    if(P.perc){ if(P.perc.sh) for(let h=0;h<8;h++) if(r()<.95) perc(b0+h/2, 70, P.perc.sh[h%4]); if(P.perc.h && (ENG.bandN>1 || i>=from+2)) P.perc.h[i%2].forEach(function(x){ if(x[3]==null || r()<x[3]) perc(b0+x[0], x[1], x[2]); }); } }
  ENG.lastBand={id:id, from:from, bars:bars, bass:nb, drum:nd, perc:np, bi:BI, di:DI}; ENG.log.push([Date.now(), '리듬', (BI==='업라이트'?'콘트라베이스':'일렉 베이스')+' '+nb+'음'+(nd?', '+DI+' '+nd+'번':'')+(np?', 타악 '+np+'번':'')]); }
