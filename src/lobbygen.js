/* 로비: 지어 트는 음악. 화성 진행 위에 패드, 현, 베이스, 멜로디, 하프 펼침을 구간마다 쌓고 덜어 냄. 자연음과 숨웨이브는 아래에 넓게 */
RULES.lobbyGen={ bpm:64, chordBars:2, dba:45,
  modes:{
    major:{ko:'장조', sc:[0,2,4,5,7,9,11], mel:[0,2,4,5,7,9,11], prog:[[1,5,6,4],[1,4,6,5],[6,4,1,5],[4,1,5,6],[1,6,4,5]]},
    dorian:{ko:'도리안', sc:[0,2,3,5,7,9,10], mel:[0,2,3,5,7,9,10], prog:[[1,4,1,7],[1,7,4,1],[1,2,4,7],[4,1,7,1]]},
    aeolian:{ko:'단조', sc:[0,2,3,5,7,8,10], mel:[0,2,3,5,7,8,10], prog:[[1,6,3,7],[1,6,4,5],[1,4,6,7],[6,7,1,1]]},
    lydian:{ko:'리디안', sc:[0,2,4,6,7,9,11], mel:[0,2,4,6,7,9,11], prog:[[1,2,1,2],[1,2,6,5],[1,5,2,1],[6,2,1,1]]},
    open:{ko:'열린 4도', sc:[0,2,4,5,7,9,10], mel:[0,2,4,5,7,9,10], prog:[[1,7,4,1],[1,4,7,4],[4,7,1,1],[1,5,7,4]]}},
  sections:{
    open:{ko:'열림', bars:[8,8], pad:1, str:0, bass:0, mel:0, arp:0.4},
    song:{ko:'노래', bars:[16,24], pad:1, str:0, bass:1, mel:1, arp:0.3},
    grow:{ko:'커짐', bars:[16,24], pad:1, str:1, bass:1, mel:1, arp:0.9},
    rest:{ko:'쉼', bars:[8,16], pad:1, str:0.6, bass:0, mel:0, arp:0.5},
    piano:{ko:'피아노 곡', bars:[40,56], pad:0.35, str:0, bass:0, mel:0, arp:0, piano:1}},
  order:['open','song','grow','rest','piano','rest','song','grow','rest','piano'], loopFrom:1,
  /* 피아노 곡: 한 곡을 길게(2분 반에서 3분 반). 여는 넉 마디(왼손만), A A2 B A3 (긴 곡은 B2 A4 더), 닫는 넉 마디. 한 부분 여덟 마디 = 화음 넷 */
  piano:{ forms:[['A','A2','B','A3'],['A','A2','B','A3','B2','A4']], intro:4, outro:4, arp:[0,7,12,14,19,14,12,7], lhLo:48, lhHi:59, rh:{A:[62,79], B:[67,84]},
    vel:{intro:0.85, A:0.9, A2:0.95, B:1.05, A3:1, B2:1.08, A4:1, outro:0.75}, cells:[[2,2,4],[3,1,4],[1.5,0.5,2,4],[2,1,1,4],[4,2,2],[2,2,2,2]], lhDb:-7,
    why:'라운지 피아노처럼 한 곡을 길게. 왼손 8분 펼침(근음 5도 8도 9도 12도, 3도 6도 없이), 오른손은 긴 음이 화음음. A2 는 A 앞 네 마디를 되풀이하고 뒤를 바꿈, B 는 다른 진행으로 높게, 마지막 A 는 V 에서 I 로 닫고 닫는 넉 마디에서 잦아듦' },
  melInsts:['피아노','하프','가야금','양금'], arpInst:'하프',
  db:{pad:-5, str:-7, bass:-8, mel:-2, arp:-11},
  nature:-12, swBus:-14, cosmos:0.3, motion:0.5,
  why:'64 BPM, 화음 하나에 두 마디, 진행 네 화음(여덟 마디). 구간: 열림(패드), 노래(패드 베이스 멜로디), 커짐(현과 하프 펼침까지), 쉼(패드와 현만). 조와 선법은 엔진 전체 규칙(시간이 조, 날씨가 선법)을 따름. 멜로디는 노래 구간마다 피아노, 하프, 가야금, 양금 가운데 하나. 큰 공간이라 멜로디가 앞에 서고 우주 울림 0.3 을 늘 깔아 넓게' };

function lgChord(mode, deg){ const M=RULES.lobbyGen.modes[mode], K=ENG.key; const d=deg-1; const pc=[0,2,4,6].map(function(o){ return (K+M.sc[(d+o)%7])%12; }); return {deg:deg, pcs:pc, root:pc[0]}; }
function lgNear(pc, lo){ let m=lo; while(((m%12)+12)%12!==pc) m++; return m; }
function lgVoice(ch, lo, n){ const out=[]; let m=lgNear(ch.root, lo); out.push(m); for(let i=1;i<n;i++){ let x=lgNear(ch.pcs[i], m+1); out.push(x); m=x; } return out; }
function lgFit(inst, m){ const C=RULES.melody.note[inst]; while(m>C.hi) m-=12; while(m<C.lo) m+=12; return m; }
function lgName(mode, deg){ const N=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B']; const ch=lgChord(mode, deg); const third=((ch.pcs[1]-ch.root)+12)%12; return N[ch.root]+(third===3?'m':''); }
function lgSection(L, S){ const G=RULES.lobbyGen; L.i=(L.i==null)?0:L.i+1; if(L.i>=G.order.length) L.i=G.loopFrom; const id=G.order[L.i]; const sec=G.sections[id];
  const n=sec.bars[0]+8*Math.floor(Math.random()*((sec.bars[1]-sec.bars[0])/8+1)); L.sec=id; L.secBars=n; L.barLeft=n; L.mode=S.lgMode||'major';
  if(id==='song' || !L.prog || L.progMode!==L.mode){ const P=G.modes[L.mode].prog; let p=P[Math.floor(Math.random()*P.length)]; if(P.length>1) while(p===L.prog) p=P[Math.floor(Math.random()*P.length)]; L.prog=p; L.progMode=L.mode; const I=G.melInsts; let mi=I[Math.floor(Math.random()*I.length)]; if(I.length>1) while(mi===L.mel) mi=I[Math.floor(Math.random()*I.length)]; L.mel=mi; L.motif=null; }
  if(id==='piano') lgPianoSetup(L, n);
  ENG.log.push([Date.now(), '로비', sec.ko+', '+G.modes[L.mode].ko+' '+L.prog.map(function(d){ return lgName(L.mode, d); }).join(' ')+(sec.mel?', 멜로디 '+L.mel:'')]); }
/* 두 마디 멜로디 조각: 센박은 화음 음, 나머지는 멜로디 음계 안에서 이웃 음 */
function lgMelody(L, ch, ci, beat){ const G=RULES.lobbyGen, M=G.modes[L.mode], K=ENG.key, C=RULES.melody.note[L.mel]; const lo=Math.max(C.lo, C.mlo), hi=Math.min(C.hi, C.mhi);
  const sc=[]; for(let m=lo;m<=hi;m++) if(M.mel.indexOf(((m-K)%12+12)%12)>=0 || ch.pcs.indexOf(((m%12)+12)%12)>=0) sc.push(m);
  const ct=function(m){ return ch.pcs.slice(0,3).indexOf(((m%12)+12)%12)>=0; };
  const near=function(t){ let b=0; for(let i=0;i<sc.length;i++) if(Math.abs(sc[i]-t)<Math.abs(sc[b]-t)) b=i; return b; };
  const RH=[[2,1,1,4],[3,1,2,2],[1,1,2,4],[2,2,3,1],[4,2,2],[1.5,0.5,2,4]];
  if(ci===3) return [{b:0, d:6, m:sc[(function(){ let i=near((lo+hi)/2-2); while(i>0 && !ct(sc[i])) i--; return i; })()]}];   /* 넷째 화음은 길게 하나로 쉼 */
  if(L.motif && ci===2){ const sh=ch.root-L.motif.root; return L.motif.notes.map(function(n){ let m=n.m+((sh+6+120)%12-6); const i=near(m); return {b:n.b, d:n.d, m:sc[i]}; }); }   /* 셋째 화음은 첫 조각을 옮겨 되풀이 */
  const cell=RH[Math.floor(Math.random()*RH.length)]; let cur=near(L.last||((lo+hi)/2)); const notes=[]; let b=0;
  cell.forEach(function(d, k){ let st=[-1,1,-1,1,2,-2,0][Math.floor(Math.random()*7)]; if(ci===1 && k===0) st=Math.abs(st)||1; cur=Math.max(0, Math.min(sc.length-1, cur+st)); if(b%4===0 || d>=2){ let j=cur, best=-1; for(let r=0;r<4;r++){ if(j+r<sc.length && ct(sc[j+r])){ best=j+r; break; } if(j-r>=0 && ct(sc[j-r])){ best=j-r; break; } } if(best>=0) cur=best; } notes.push({b:b, d:d, m:sc[cur]}); b+=d; });
  L.last=notes[notes.length-1].m; if(ci===0) L.motif={root:ch.root, notes:notes}; return notes; }
function lgBar(L, S, t, beat){ const G=RULES.lobbyGen, sec=G.sections[L.sec], N=ENG.N, tr=ENG.trims; const tg=0;   /* 크기는 층 문에서 */
  const barIn=L.secBars-L.barLeft; const ci=Math.floor(barIn/G.chordBars)%L.prog.length; const ch=lgChord(L.mode, L.prog[ci]); const start=(barIn%G.chordBars===0); const span=G.chordBars*4*beat;
  if(sec.piano){ const dbp=function(x, k){ return x+20*Math.log10(Math.max(1e-3,k))-6; }; const P=lgPiano(L, S, t, beat, barIn, dbp);
    if(P.k%2===0 && sec.pad){ const chp=lgChord(L.mode, P.deg); lgVoice(chp, 50, 4).forEach(function(m){ playNote('패드', lgFit('패드', m), 0.5, t, N.gate.gen, dbp(G.db.pad-3, sec.pad), 2*4*beat+0.6, 2.2); }); L.chordNow=lgName(L.mode, P.deg); }
    return; }   /* 피아노 곡은 패드도 피아노 화음을 따름 */
  if(!start) return;
  const db=function(x, k){ return x+20*Math.log10(Math.max(1e-3,k))+tg-6; };
  /* 끝나는 구간의 마지막 화음은 조금 길게 끌어 다음 구간과 겹침 */
  if(sec.pad) lgVoice(ch, 50, 4).forEach(function(m){ playNote('패드', lgFit('패드', m), 0.5, t, N.gate.gen, db(G.db.pad-3, sec.pad), span+0.6, 2.2); });
  if(sec.str) lgVoice(ch, 62, 3).forEach(function(m){ playNote('현', lgFit('현', m), 0.5, t+0.05, N.gate.gen, db(G.db.str-3, sec.str), span+0.4, 1.8); });
  if(sec.bass){ const r=lgNear(ch.root, 33); playNote('베이스', lgFit('베이스', r), 0.5, t, N.gate.gen, db(G.db.bass, sec.bass), span-0.3, 1.0); }
  if(sec.mel){ lgMelody(L, ch, ci, beat).forEach(function(n){ const v=0.38+Math.random()*0.14+(n.d>=2?0.05:0); playNote(L.mel, n.m, v, t+n.b*beat, N.gate.gen, db(G.db.mel, sec.mel)); }); ENG.counts.lg=(ENG.counts.lg||0)+1; }
  if(sec.arp && Math.random()<sec.arp){ const v=lgVoice(ch, 55, 4).concat(lgVoice(ch, 67, 3)); v.forEach(function(m, q){ playNote(G.arpInst, lgFit(G.arpInst, m), 0.32+q*0.02, t+(4*beat)+q*beat/2, N.gate.gen, db(G.db.arp, 1)); }); }
  L.chordNow=lgName(L.mode, L.prog[ci]); }
/* 피아노 곡 짜기: 부분 차례와 B 진행 */
function lgPianoSetup(L, n){ const G=RULES.lobbyGen, PF=G.piano; const parts=PF.forms[(n>=56)?1:0]; const P=G.modes[L.mode].prog; if(!L.prog) L.prog=P[Math.floor(Math.random()*P.length)]; let pb=P[Math.floor(Math.random()*P.length)]; for(let q=0;q<6 && pb===L.prog;q++) pb=P[Math.floor(Math.random()*P.length)];
  L.pf={parts:parts, progB:(pb[0]===1)?[pb[1],pb[2],pb[3],5]:pb, mot:null}; L.secBars=L.barLeft=PF.intro+parts.length*8+PF.outro; L.mel='피아노'; return L.secBars; }
/* 공용공간 멜로디에서 피아노가 걸리면 한 곡을 통째로 걸어 둠. 돌려주는 것: 길이(초) */
function pianoPiece(when, out, gdb){ const G=RULES.lobbyGen; const mode=G.modes[ENG.mode]?ENG.mode:'major'; const n=(Math.random()<0.5)?40:56; const L={mode:mode, prog:null, out:out, dbMel:gdb+6};
  const bars=lgPianoSetup(L, n); const beat=60/G.bpm, bar=4*beat; const dbf=function(x, k){ return x+20*Math.log10(Math.max(1e-3,k))-6; };
  for(let k=0;k<bars;k++) lgPiano(L, null, when+k*bar, beat, k, dbf); ENG.tonicUntil=when+bars*bar+2; ENG.log.push([Date.now(), '멜로디', '피아노 곡 '+bars+'마디, '+G.modes[mode].ko+' '+L.prog.map(function(d){ return lgName(mode, d); }).join(' ')]); return bars*bar+4; }
/* 피아노 곡 한 마디 */
function lgPianoPart(L, barIn){ const PF=RULES.lobbyGen.piano, pf=L.pf; if(barIn<PF.intro) return {part:'intro', k:barIn}; const j=barIn-PF.intro, pi=Math.floor(j/8); if(pi>=pf.parts.length) return {part:'outro', k:j-pf.parts.length*8}; return {part:pf.parts[pi], k:j%8, last:pi===pf.parts.length-1}; }
function lgPianoProg(L, part, last){ const p=(part==='B'||part==='B2')?L.pf.progB:L.prog; return last?[p[0], p[1], 5, 1]:p; }
function lgPianoRH(L, part, prog, last){ const G=RULES.lobbyGen, PF=G.piano, M=G.modes[L.mode], K=ENG.key; const rg=PF.rh[(part[0]==='B')?'B':'A']; const sc=[]; for(let m=rg[0];m<=rg[1];m++) if(M.mel.indexOf(((m-K)%12+12)%12)>=0) sc.push(m);
  const near=function(t){ let b=0; for(let i=0;i<sc.length;i++) if(Math.abs(sc[i]-t)<Math.abs(sc[b]-t)) b=i; return b; }; const R=Math.random; const out=[]; let cur=near(L.pf.lastM||(rg[0]+rg[1])/2);
  const reuse=(part==='A2'||part==='A3'||part==='A4') && L.pf.mot; if(reuse) L.pf.mot.forEach(function(n){ out.push({b:n.b, d:n.d, m:n.m}); });
  for(let c=(reuse?2:0); c<4; c++){ const ch=lgChord(L.mode, prog[c]); const ct=function(m){ return ch.pcs.slice(0,3).indexOf(((m%12)+12)%12)>=0; }; let cell=PF.cells[Math.floor(R()*PF.cells.length)]; if(c===3) cell=[2,6]; let b=c*8;
    cell.forEach(function(d, k){ let st=[-1,1,-1,1,-2,2,0][Math.floor(R()*7)]; if(c===2 && k===0) st=Math.abs(st)||1; cur=Math.max(0, Math.min(sc.length-1, cur+st));
      if(d>=2 || k===0){ let best=-1; for(let r=0;r<5;r++){ if(cur+r<sc.length && ct(sc[cur+r])){ best=cur+r; break; } if(cur-r>=0 && ct(sc[cur-r])){ best=cur-r; break; } } if(best>=0) cur=best; }
      if(c===3 && k===cell.length-1){ const want=last?[0]:[7,2]; let bb=-1, bd=99; sc.forEach(function(m, i){ if(want.indexOf(((m-K)%12+12)%12)>=0 && ct(m) && Math.abs(i-cur)<bd){ bd=Math.abs(i-cur); bb=i; } }); if(bb<0) sc.forEach(function(m, i){ if(ct(m) && Math.abs(i-cur)<bd){ bd=Math.abs(i-cur); bb=i; } }); if(bb>=0) cur=bb; }
      out.push({b:b, d:d, m:sc[cur]}); b+=d; }); }
  if(part==='A') L.pf.mot=out.filter(function(n){ return n.b<16; }).map(function(n){ return {b:n.b, d:n.d, m:n.m}; }); L.pf.lastM=out[out.length-1].m; return out; }
function lgPiano(L, S, t, beat, barIn, db){ const G=RULES.lobbyGen, PF=G.piano, M=G.modes[L.mode], K=ENG.key, N=ENG.N; const OUT=L.out||N.gate.gen, MEL=(L.dbMel!=null)?L.dbMel:G.db.mel; const P=lgPianoPart(L, barIn); const vs=PF.vel[P.part]||1; const R=Math.random;
  let deg=1; if(P.part==='intro') deg=(P.k<2)?1:L.prog[1]; else if(P.part==='outro') deg=1; else { const prog=lgPianoProg(L, P.part, P.last); deg=prog[Math.floor(P.k/2)];
    if(P.k===0){ L.pf.rh=lgPianoRH(L, P.part, prog, P.last); }
    const half=beat/2; (L.pf.rh||[]).forEach(function(n){ if(Math.floor(n.b/4)!==P.k) return; const v=(0.36+R()*0.1+(n.d>=2?0.05:0))*vs; playNote('피아노', n.m, Math.min(0.95,v), t+(n.b%4)*beat+(R()-0.5)*0.02, OUT, db(MEL, 1), n.d*beat+0.3, 1.6); }); }
  const ch=lgChord(L.mode, deg); let r=K+((ch.root-K+12)%12); while(r>PF.lhHi) r-=12; while(r<PF.lhLo) r+=12;
  const fade=(P.part==='outro')?Math.max(0.15, 1-P.k/PF.outro):1; const step=(P.part==='outro'&&P.k>=2)?beat:beat/2;
  PF.arp.forEach(function(iv, q){ const tt=q*beat/2; if(step>beat/2 && q%2) return; const m=r+iv; if(M.sc.indexOf(((m-K)%12+12)%12)<0 && iv!==19) return; if(P.part==='outro' && P.k===PF.outro-1 && q>0) return;
    playNote('피아노', m, (0.26+(q===0?0.05:0)+R()*0.03)*vs*fade, t+tt+(R()-0.5)*0.015, OUT, db(MEL+PF.lhDb, 1)); });
  if(P.part==='outro' && P.k===0){ let m=PF.rh.A[0]; while(((m-K)%12+12)%12) m++; playNote('피아노', m+12>PF.rh.A[1]?m:m+12, 0.4*vs, t, OUT, db(MEL, 1), 4*beat*3, 2.5); }
  if(!L.out && (barIn===0 || (P.part!=='intro' && P.part!=='outro' && P.k===0))) ENG.log.push([Date.now(), '로비', '피아노 곡 '+P.part]);
  return {deg:deg, k:(P.part==='intro'||P.part==='outro')?P.k:P.k, part:P.part}; }
function lgTick(S, now, on){ const G=RULES.lobbyGen; const L=ENG.lg||(ENG.lg={}); const beat=60/G.bpm, bar=4*beat;
  if(!on){ L.next=0; return; }
  if(!L.next || L.next<now-2){ L.next=now+0.3; L.i=null; L.barLeft=0; L.prog=null; }
  if(L.mode && S.lgMode && L.mode!==S.lgMode && L.barLeft>0 && (L.secBars-L.barLeft)%8===0 && !(RULES.lobbyGen.sections[L.sec]||{}).piano) L.barLeft=0;   /* 시간대가 바뀌면 진행 한 바퀴가 끝날 때 새 구간 */
  while(L.next<now+1.2){ if(!(L.barLeft>0)) lgSection(L, S); lgBar(L, S, L.next, beat); L.next+=bar; L.barLeft--; } }
