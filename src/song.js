/* 곡 짜임(2027-01-01 13:06 형 "음악이 잘 구조나 구간 악기들이 박자나 잘 맞고 구조에 맞는 선율과 받침인지. 리듬꼴 형태 그런거 다 봐").
   라운지에서 결 멜로디 한 번은 완성된 짧은 곡 하나: 네 마디씩 구간, 구간마다 화음 진행, 마디 첫 박에서만 바뀌는 화음, 마지막은 딸림(또는 bVII)에서 으뜸으로 닫고 선율과 베이스와 북이 같은 첫 박에 떨어짐. 바닥은 으뜸음과 5도만 조용히 이어 감 */
RULES.song={ places:['lounge'], maxSec:84, pb:4,
  forms:[['A','A2','B','A3'],['A','A2','B','B2','A3'],['A','B','A2','B2','A3'],['A','A2','B','A3','B2','A4'],['A','A2','B','C','A3'],['A','B','A2','C','A3']],
  /* 센 가락(B)부터 여는 꼴 */
  formsB:[['B','A','A2','B2'],['B','A','B2','A2','B3'],['B','A','C','B2'],['B','A','A2','C','B2']], formsB3:[['B','A','A2','B2','A3','B3'],['B','A','C','B2','A2','B3']],
  /* 왈츠는 마디가 짧아 여섯, 일곱 구간 */
  forms3:[['A','A2','B','B2','A3','A4'],['A','A2','B','A3','C','A4'],['A','A2','B','A3','B2','C','A4'],['A','B','A2','B2','C','A3','A4']],
  /* 빠르기 배(시간대 빠르기에 곱함). 앰비언트 빠르기 그대로면 보사와 탱고와 왈츠가 그 춤으로 안 들려서 */
  pace:{bossa:1.3, tango:1.3, waltz:1.35, jazz:1.2, citypop:1.2, disco:1.35, hook:1.2, kids:1.2, folk:1.15, synthwave:1.15, arp:1.1, anime:1.05},
  /* 구간 세기: 기(A) 승(A2) 전(B) 결(끝 A). 선율과 반주와 리듬이 함께 */
  arc:{A:0.88, A2:0.94, B:1.04, B2:1.06, B3:1.06, C:0.96, A3:1.0, A4:1.02},
  /* 진행(음계 자리, 0 = 으뜸). M 장3도 선법, m 단3도 선법. 줄어든 3화음은 songDeg 가 이웃 화음으로 */
  prog:{
    def:{M:{A:[[0,5,3,4],[0,4,5,3],[0,3,5,4]], B:[[3,4,2,5],[5,3,0,4],[3,0,1,4]]}, m:{A:[[0,5,2,6],[0,6,5,6],[0,3,6,2]], B:[[5,6,0,2],[3,0,5,6],[5,2,3,6]]}},
    jazz:{M:{A:[[1,4,0,5],[0,5,1,4]], B:[[3,4,2,5],[2,5,1,4]]}, m:{A:[[0,3,6,2],[0,5,3,6]], B:[[3,6,2,5],[5,6,0,0]]}},
    bossa:{M:{A:[[0,0,1,4],[0,5,1,4]], B:[[3,3,2,5],[1,4,2,5]]}, m:{A:[[0,0,3,6],[0,3,6,2]], B:[[5,5,2,6],[3,6,2,5]]}},
    citypop:{M:{A:[[3,4,2,5]], B:[[1,2,3,4],[5,3,0,4]]}, m:{A:[[5,6,0,2],[5,6,2,0]], B:[[3,6,2,5]]}},
    disco:{M:{A:[[5,1,4,0],[3,4,2,5]], B:[[1,2,3,4],[3,2,1,4]]}, m:{A:[[0,3,6,2],[5,6,0,0]], B:[[5,6,2,6],[3,6,2,5]]}},
    lofi:{M:{A:[[3,2,1,0],[1,4,0,5]], B:[[3,4,5,5],[5,2,3,4]]}, m:{A:[[5,6,0,0],[0,5,3,6]], B:[[3,0,5,6]]}},
    soul:{M:{A:[[3,2,1,4],[0,2,3,4]], B:[[3,4,5,2],[1,2,3,4]]}, m:{A:[[0,3,0,3],[0,2,3,6]], B:[[5,6,0,0],[3,0,5,6]]}},
    waltz:{M:{A:[[0,5,1,4],[0,2,3,4]], B:[[5,2,3,4],[3,0,1,4]]}, m:{A:[[0,3,6,2],[0,5,3,6]], B:[[2,6,0,3]]}},
    tango:{M:{A:[[0,0,4,0],[0,5,1,4]], B:[[5,2,3,4]]}, m:{A:[[0,0,3,6],[0,3,6,0]], B:[[3,0,5,6],[5,2,3,6]]}},
    kids:{M:{A:[[0,3,4,0],[0,0,4,0]], B:[[3,0,3,4]]}, m:{A:[[0,3,6,0]], B:[[3,0,2,6]]}},
    classic:{M:{A:[[0,3,4,0],[0,1,4,0],[0,5,1,4]], B:[[5,1,4,4],[3,0,1,4]]}, m:{A:[[0,3,6,0]], B:[[2,6,3,6]]}},
    chorale:{M:{A:[[0,3,4,0],[0,5,3,4]], B:[[3,0,5,4]]}, m:{A:[[0,3,6,0]], B:[[5,2,3,6]]}},
    baroque:{M:{A:[[0,4,5,2],[0,3,4,0]], B:[[3,0,3,4]]}, m:{A:[[0,3,6,2],[0,6,5,6]], B:[[5,2,3,6]]}},
    impress:{M:{A:[[0,1,0,1],[3,4,3,4]], B:[[5,2,3,1]]}, m:{A:[[0,6,0,6],[0,3,0,3]], B:[[5,6,5,6]]}},
    minimal:{M:{A:[[0,0,5,5],[0,0,3,3]], B:[[3,3,4,4]]}, m:{A:[[0,0,5,5],[0,0,6,6]], B:[[3,3,6,6]]}},
    float:{M:{A:[[0,0,3,3]], B:[[5,5,3,4]]}, m:{A:[[0,0,5,5]], B:[[3,3,6,6]]}},
    synthwave:{M:{A:[[5,3,0,4],[0,5,3,4]], B:[[3,4,5,4]]}, m:{A:[[0,5,2,6]], B:[[3,5,6,6]]}},
    folk:{M:{A:[[0,3,0,4],[0,5,3,4]], B:[[3,0,5,4],[5,3,0,4]]}, m:{A:[[0,6,0,6],[0,2,6,0]], B:[[5,6,2,6]]}} },
  /* 블루스는 열두 마디: 부르고 되부르고 답함 */
  blues:{form:['A','A2','B','A3','A4','B2'], ch:{A:[0,0,0,0], A2:[3,3,0,0], B:[4,3,0,4], A3:[0,0,0,0], A4:[3,3,0,0], B2:[4,3,0,0]}},
  /* 가락만 부르는 악기(첼로, 마림바, 신스 플럭 등)일 때 화음을 짚어 줄 악기와 꼴. 앞에서부터 풀려 있는 것 */
  comp:{def:[['피아노','block'],['일렉피아노','block'],['오르간','block']], jazz:[['피아노','shell'],['일렉피아노','shell'],['오르간','shell']], bossa:[['나일론기타','shell'],['피아노','shell'],['일렉피아노','shell']], citypop:[['일렉피아노','shell'],['피아노','shell']], disco:[['일렉피아노','shell'],['피아노','shell']], lofi:[['일렉피아노','shell'],['피아노','shell']], soul:[['일렉피아노','shell'],['오르간','shell'],['피아노','shell']], blues:[['오르간','shell'],['피아노','shell'],['일렉피아노','shell']],
    ballad:[['피아노','anime'],['일렉피아노','block']], anime:[['피아노','anime'],['하프','harparp'],['일렉피아노','block']], romantic:[['피아노','anime'],['하프','harparp']], cinematic:[['피아노','anime'],['하프','harparp']], newage:[['피아노','newage'],['하프','harparp']], impress:[['하프','harparp'],['피아노','block']], classic:[['피아노','alberti'],['하프','alberti']], baroque:[['하프','alberti'],['피아노','alberti']],
    folk:[['통기타','finger'],['나일론기타','finger'],['피아노','block']], waltz:[['피아노','oompah'],['나일론기타','oompah'],['하프','oompah'],['일렉피아노','oompah']], hook:[['통기타','finger'],['일렉피아노','block'],['피아노','block']], kids:[['피아노','dyad'],['나일론기타','finger']], minyo:[], gugak:[], exotic:[], call:[]}, compDb:-4.5, compTrim:{'피아노':-1.5,'일렉피아노':-2,'통기타':-7.5,'오르간':-7,'하프':-9.5,'나일론기타':0,'아코디언':-6},   /* 받침 악기끼리 같은 크기로(두 음을 여리게 친 것을 잰 값) */
  why:'예전에는 바닥 화음이 44초마다 시계로 바뀌어 곡 하나에 화음이 둘뿐이고 마디 가운데서 바뀌었음(846곡을 재서 찾음)' };
function songOn(S, inst){ return !!ENG.dusk || RULES.song.places.indexOf(S.place)>=0 && !RULES.idiom.space[inst]; }
function songDeg(d){ const sc=RULES.harmony.modes[ENG.mode||'major'].sc; for(let g=0;g<3;g++){ const q=(sc[(d+4)%7]-sc[d%7]+12)%12; if(q===7) return d; d=(d+5)%7; } return 0; }
function songComp(id, inst){ const L=RULES.song.comp[id]||RULES.song.comp.def; return L.filter(function(x){ return x[0]!==inst && bandReady(x[0]); })[0]||null; }
/* 닫기 앞 화음: 장3도 딸림이 있으면 V, 없으면 bVII(한 음 아래), 그것도 없으면 IV */
function songCad(){ const sc=RULES.harmony.modes[ENG.mode||'major'].sc, th=function(d){ return (sc[(d+2)%7]-sc[d]+12)%12; }, f=function(d){ return (sc[(d+4)%7]-sc[d]+12)%12===7; }; if(f(4)&&th(4)===4) return 4; if(f(6)&&sc[6]===10) return 6; return 3; }
/* 곡 하나의 얼개: 구간 차례, 마디마다 화음, 첫머리(리듬만 두 마디) */
function songPlan(id, M, beat, r, lead, end, hook){ const SG=RULES.song, pb=SG.pb, maj=RULES.harmony.modes[ENG.mode||'major'].sc[2]===4, bar=M*beat; const tail=(end==='strip')?3:(end==='build')?4:0; const maxB=Math.floor((SG.maxSec+(tail?8:0)-(lead+tail)*bar)/bar); let form, ch=[], secs=[];
  if(id==='blues'){ form=SG.blues.form.slice(0, maxB>=24?6:3); form.forEach(function(n){ ch=ch.concat(SG.blues.ch[n]); }); if(form.length===3){ ch[10]=0; ch[11]=0; } }
  else { let fit=(hook?(M===3?SG.formsB3:SG.formsB):(M===3?SG.forms3:SG.forms)).filter(function(f){ return f.length*pb<=maxB; }); if(fit.length>1) fit=fit.filter(function(f){ return String(f)!==ENG.lastForm; }); form=fit.length?idPick(r, fit):hook?['B','A','B2']:['A','B','A2']; ENG.lastForm=String(form); const Q=(SG.prog[id]||SG.prog.def)[maj?'M':'m']; const a=idPick(r, Q.A), b=idPick(r, Q.B), D=SG.prog.def[maj?'M':'m']; const c=idPick(r, D.B.filter(function(x){ return String(x)!==String(b); })); const cad=songCad();
    form.forEach(function(n, i){ let L=(n[0]==='A'?a:n[0]==='B'?b:c).slice(); const nx=form[i+1]; if(nx && nx[0]==='A' && n[0]!=='A') L[3]=cad; /* 되돌아가기 앞은 열어 둠 */ if(!nx && end==='segue'){ L[3]=cad; if(L[2]===cad) L[2]=(cad===4||cad===6)?3:5; } else if(!nx){ L[2]=cad; L[3]=(end==='build')?5:0; if(L[1]===cad) L[1]=(cad===4||cad===6)?3:5; } ch=ch.concat(L); }); }
  const C0=songCad(); if(end==='strip') ch=ch.concat([3,0,0]); else if(end==='build') ch=ch.concat([C0===3?2:3, C0, C0, 0]);
  ch=ch.map(songDeg); let b0=lead; form.forEach(function(n){ secs.push({n:n, b:b0, bars:pb}); b0+=pb; }); const landBar=b0-1; if(tail){ secs.push({n:end==='strip'?'S':'K', b:b0, bars:tail}); b0+=tail; }
  /* 끝으로 가며 느려짐: W(박) 은 늘어난 박 */ const SL=(end==='rit')?[M*(b0-2), M, 0.5]:(end==='strip')?[M*(b0-2), M, 0.35]:(end==='build')?[M*(b0-1)-2, 2, 0.6]:null; const W=function(b){ if(!SL || b<=SL[0]) return b; const x=Math.min(1, (b-SL[0])/SL[1]); return b+SL[1]*SL[2]*x*x/2; }; const ld=[]; for(let i=0;i<lead;i++) ld.push(i%2?ch[1]:ch[0]); return {form:form, secs:secs, ch:ld.concat(ch), lead:lead, tail:tail, landBar:landBar, end:end, W:W, bars:b0, M:M, beat:beat}; }
/* 같은 음이 세 번 넘게 이어지면 가운데 것을 옆 음으로 비켜 줌. 센박은 다른 화음 음으로 */
function songUnstick(notes, Sx, when, beat, keep, lo, hi, place){ const N=notes.filter(function(n){ return !n.orn; }).sort(function(a,z){ return a.b-z.b; }); let run=1; for(let i=1;i<N.length;i++){ if(N[i].m!==N[i-1].m){ run=1; continue; } run++; if(run<=keep || N[i].end) continue; const n=N[i], pcs=idChordPcs(idChordAt(when+n.b*beat, place)), nx=N[i+1], j=Sx.indexOf(n.m); if(j<0) continue; const dir=(nx&&nx.m!==n.m)?(nx.m>n.m?1:-1):(Math.random()<0.5?1:-1);
    const ok=function(x){ if(x==null || x<lo || x>hi) return false; const pc=x%12; return pcs.indexOf(pc)>=0 || (!n.strong && !pcs.some(function(q){ return idSemi(q,pc); })); }; for(const k of [dir,-dir,2*dir,-2*dir,3*dir,-3*dir]) if(ok(Sx[j+k])){ n.m=Sx[j+k]; run=1; break; } } }
/* 반주가 선율 위로 올라가면 한 옥타브 내려 선율이 맨 위에 들리게 */
function songUnder(acc, a0, notes, lo){ for(let q=a0;q<acc.length;q++){ const n=acc[q]; let top=null; notes.forEach(function(x){ if(!x.orn && x.b<n.b+Math.min(n.d, 1)-0.02 && x.b+x.d>n.b+0.02) top=(top===null)?x.m:Math.min(top, x.m); }); if(top!==null && n.m>top && n.m-12>=Math.max(45, lo)) n.m-=12; } }
/* 반주가 선율 바로 아래 반음에서 울리면(선율이 뿌리인데 장7도) 그 음을 비켜 줌 */
function songClear(acc, a0, notes){ for(let q=a0;q<acc.length;q++){ const n=acc[q]; const hit=notes.some(function(x){ return !x.orn && x.b<n.b+n.d-0.05 && x.b+x.d>n.b+0.05 && ((((x.m-n.m)%12)+12)%12===1 || (n.m>x.m && (n.m-x.m)%12===1)) && Math.min(x.b+x.d, n.b+n.d)-Math.max(x.b, n.b)>0.45; }); if(!hit) continue; const up=n.m+1; if(!acc.some(function(y, k){ return k>=a0 && k!==q && Math.abs(y.b-n.b)<0.06 && y.m===up; }) && !notes.some(function(x){ return !x.orn && x.b<n.b+n.d && x.b+x.d>n.b && Math.abs((x.m-up)%12)%10===1; })) n.m=up; else acc.splice(q--,1); } }
/* 놓아두면 울리는 악기(하프, 나일론 기타)는 다음 화음과 반음으로 부딪히는 자리에서 손으로 막음. 돌려주는 것: 길이(초), 안 막으면 0 */
function songDamp(n, when, beat){ const SO=ENG.song, bar=Math.floor((n.b+0.02)/SO.M); for(let k=bar+1;k<Math.min(SO.ch.length, bar+5);k++) if(idChordPcs(SO.ch[k]).some(function(q){ return idSemi(q, ((n.m%12)+12)%12); })) return Math.max(0.15, (k*SO.M-n.b)*beat); return 0; }
/* 끝 구간 가락: 마지막 마디 첫 박에 긴 음 하나로 떨어짐. 그 앞은 숨 반 박 */
function songClose(ph, pb, M){ const cut=(pb-1)*M; const o=ph.filter(function(n){ return n.b<cut-1e-6; }).map(function(n){ const q=Object.assign({}, n); q.end=false; if(q.b+q.d>cut-0.25) q.d=Math.max(0.2, cut-0.25-q.b); return q; }); o.push({b:cut, d:M, deg:o.length?o[o.length-1].deg:0, end:true}); return o; }
