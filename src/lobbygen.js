/* 로비: 지어 트는 음악. 화성 진행 위에 패드, 현, 베이스, 가락, 하프 펼침을 구간마다 쌓고 덜어 냄. 자연음과 숨웨이브는 아래에 넓게 */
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
    rest:{ko:'쉼', bars:[8,16], pad:1, str:0.6, bass:0, mel:0, arp:0.5}},
  order:['open','song','grow','rest','song','grow','rest'], loopFrom:1,
  melInsts:['피아노','하프','가야금','양금'], arpInst:'하프',
  db:{pad:-5, str:-7, bass:-8, mel:-2, arp:-11},
  nature:-12, swBus:-14, cosmos:0.3, motion:0.5,
  why:'64 BPM, 화음 하나에 두 마디, 진행 네 화음(여덟 마디). 구간: 열림(패드), 노래(패드 베이스 가락), 커짐(현과 하프 펼침까지), 쉼(패드와 현만). 조와 선법은 엔진 전체 규칙(시간이 조, 날씨가 선법)을 따름. 가락 악기는 노래 구간마다 피아노, 하프, 가야금, 양금 가운데 하나. 큰 공간이라 가락이 앞에 서고 우주 울림 0.3 을 늘 깔아 넓게' };

function lgChord(mode, deg){ const M=RULES.lobbyGen.modes[mode], K=ENG.key; const d=deg-1; const pc=[0,2,4,6].map(function(o){ return (K+M.sc[(d+o)%7])%12; }); return {deg:deg, pcs:pc, root:pc[0]}; }
function lgNear(pc, lo){ let m=lo; while(((m%12)+12)%12!==pc) m++; return m; }
function lgVoice(ch, lo, n){ const out=[]; let m=lgNear(ch.root, lo); out.push(m); for(let i=1;i<n;i++){ let x=lgNear(ch.pcs[i], m+1); out.push(x); m=x; } return out; }
function lgFit(inst, m){ const C=RULES.melody.note[inst]; while(m>C.hi) m-=12; while(m<C.lo) m+=12; return m; }
function lgName(mode, deg){ const N=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B']; const ch=lgChord(mode, deg); const third=((ch.pcs[1]-ch.root)+12)%12; return N[ch.root]+(third===3?'m':''); }
function lgSection(L, S){ const G=RULES.lobbyGen; L.i=(L.i==null)?0:L.i+1; if(L.i>=G.order.length) L.i=G.loopFrom; const id=G.order[L.i]; const sec=G.sections[id];
  const n=sec.bars[0]+8*Math.floor(Math.random()*((sec.bars[1]-sec.bars[0])/8+1)); L.sec=id; L.secBars=n; L.barLeft=n; L.mode=S.lgMode||'major';
  if(id==='song' || !L.prog || L.progMode!==L.mode){ const P=G.modes[L.mode].prog; let p=P[Math.floor(Math.random()*P.length)]; if(P.length>1) while(p===L.prog) p=P[Math.floor(Math.random()*P.length)]; L.prog=p; L.progMode=L.mode; const I=G.melInsts; let mi=I[Math.floor(Math.random()*I.length)]; if(I.length>1) while(mi===L.mel) mi=I[Math.floor(Math.random()*I.length)]; L.mel=mi; L.motif=null; }
  ENG.log.push([Date.now(), '로비', sec.ko+', '+G.modes[L.mode].ko+' '+L.prog.map(function(d){ return lgName(L.mode, d); }).join(' ')+(sec.mel?', 가락 '+L.mel:'')]); }
/* 두 마디 가락 조각: 센박은 화음 음, 나머지는 가락 음계 안에서 이웃 음 */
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
  if(!start) return;
  const db=function(x, k){ return x+20*Math.log10(Math.max(1e-3,k))+tg-6; };
  /* 끝나는 구간의 마지막 화음은 조금 길게 끌어 다음 구간과 겹침 */
  if(sec.pad) lgVoice(ch, 50, 4).forEach(function(m){ playNote('패드', lgFit('패드', m), 0.5, t, N.gate.gen, db(G.db.pad-3, sec.pad), span+0.6, 2.2); });
  if(sec.str) lgVoice(ch, 62, 3).forEach(function(m){ playNote('현', lgFit('현', m), 0.5, t+0.05, N.gate.gen, db(G.db.str-3, sec.str), span+0.4, 1.8); });
  if(sec.bass){ const r=lgNear(ch.root, 33); playNote('베이스', lgFit('베이스', r), 0.5, t, N.gate.gen, db(G.db.bass, sec.bass), span-0.3, 1.0); }
  if(sec.mel){ lgMelody(L, ch, ci, beat).forEach(function(n){ const v=0.38+Math.random()*0.14+(n.d>=2?0.05:0); playNote(L.mel, n.m, v, t+n.b*beat, N.gate.gen, db(G.db.mel, sec.mel)); }); ENG.counts.lg=(ENG.counts.lg||0)+1; }
  if(sec.arp && Math.random()<sec.arp){ const v=lgVoice(ch, 55, 4).concat(lgVoice(ch, 67, 3)); v.forEach(function(m, q){ playNote(G.arpInst, lgFit(G.arpInst, m), 0.32+q*0.02, t+(4*beat)+q*beat/2, N.gate.gen, db(G.db.arp, 1)); }); }
  L.chordNow=lgName(L.mode, L.prog[ci]); }
function lgTick(S, now, on){ const G=RULES.lobbyGen; const L=ENG.lg||(ENG.lg={}); const beat=60/G.bpm, bar=4*beat;
  if(!on){ L.next=0; return; }
  if(!L.next || L.next<now-2){ L.next=now+0.3; L.i=null; L.barLeft=0; L.prog=null; }
  if(L.mode && S.lgMode && L.mode!==S.lgMode && L.barLeft>0 && (L.secBars-L.barLeft)%8===0) L.barLeft=0;   /* 시간대가 바뀌면 진행 한 바퀴가 끝날 때 새 구간 */
  while(L.next<now+1.2){ if(!(L.barLeft>0)) lgSection(L, S); lgBar(L, S, L.next, beat); L.next+=bar; L.barLeft--; } }
