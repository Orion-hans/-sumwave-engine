/* 악기와 선율 고르기(2027-01-02 형 "악기나 멜로디도 다양하게 선택되도록 하자"). 알아서일 때도 시작할 때마다 악기 묶음을 새로 짬 */
RULES.mels={
  breath:{ko:'숨 따라', say:'들숨에 오르고 날숨에 내림', br:true, g:['long']},
  space:{ko:'여백', say:'드문드문 떠 있는 음', st:['float','call','lofi'], g:['long','v']},
  sing:{ko:'노래하듯', say:'발라드와 영화 음악', st:['ballad','romantic','anime','cinematic'], g:['v','c']},
  rep:{ko:'되풀이', say:'짧은 꼴이 조금씩 바뀜', st:['minimal','newage','arp'], g:['rep']},
  classic:{ko:'클래식', say:'고전과 인상주의', st:['classic','baroque','chorale','impress','waltz'], g:['classic']},
  folk:{ko:'포크', say:'켈틱과 동요 걸음', st:['folk','kids','hook'], g:['folk']},
  jazz:{ko:'재즈', say:'재즈, 블루스, 소울', st:['jazz','blues','soul'], g:['jazz']},
  latin:{ko:'보사와 시티팝', say:'보사노바, 탱고, 시티팝', st:['bossa','tango','citypop','disco'], g:['latin']},
  east:{ko:'동양', say:'민요와 시김새', st:['gugak','minyo','exotic'], g:['east']},
  none:{ko:'없이', say:'바탕만', none:true} };
RULES.melsSleep=['breath','space','sing','classic','none'];
RULES.insG=[['건반',['피아노','일렉피아노','오르간','첼레스타']],['줄',['나일론기타','통기타','일렉기타','하프','첼로','피치카토']],['관악',['플루트','클라리넷','색소폰']],['두드림',['비브라폰','마림바','칼림바']],['동양',['가야금','거문고','양금','고토','생황','편경']],['그 밖',['아코디언','신스플럭']]];
/* 알아서 고를 때의 악기 밭: 단계의 힘마다 */
RULES.insPool={ hi:['피아노','일렉피아노','통기타','나일론기타','일렉기타','마림바','비브라폰','칼림바','신스플럭','하프','가야금','양금','피치카토'], mid:['피아노','나일론기타','통기타','칼림바','마림바','하프','비브라폰','일렉피아노','가야금','첼로','양금','아코디언'], low:['피아노','첼로','하프','비브라폰','일렉피아노','나일론기타','거문고','생황','고토','첼레스타','가야금'], on:['피아노','비브라폰','하프','첼로','나일론기타'], am:['피아노','하프','나일론기타','첼레스타','통기타','마림바','칼림바','가야금'] };
const PICK={ ins:[], mel:'', sp:'' }; try{ const o=JSON.parse(localStorage.getItem('sw_pick')||'null'); if(o){ if(Array.isArray(o.ins)) PICK.ins=o.ins.filter(function(k){ return RULES.melody.insts.indexOf(k)>=0; }); ['mel','sp'].forEach(function(k){ if(RULES.mels[o[k]]) PICK[k]=o[k]; }); } }catch(err){}
function pickSave(){ try{ localStorage.setItem('sw_pick', JSON.stringify(PICK)); }catch(err){} ENG.gkLeft=0; ENG.gkNext=0; BT.ym=null; }
const insKo=function(k){ return (RULES.melody.ko||{})[k]||k; };
/* 이 단계의 악기: 단계에서 고른 것, 모두에 고른 것, 알아서(단계의 대표 하나에 밭에서 둘. 바로 앞 시작 때 쓴 것은 피함) */
function progIns(c, i){ const P=c.P, h=P.ph[i]; if(!h) return []; const ok=function(k){ return !!(ENG.files&&ENG.files.mel)?matHas(k):true; }; if(h.ins && h.ins.length){ const L=h.ins.filter(ok); if(L.length) return L; } if(PICK.ins.length && !P.sig){ const L=PICK.ins.filter(ok); if(L.length) return L; } if(P.keep || P.k==='run' || P.sig) return (h.insts||[]).slice();
  const g=h.g||0, W=RULES.insPool[h.st?(h.st==='on'?'on':'am'):(g>=.7?'hi':(g>=.3?'mid':'low'))], r=rngOf(Math.floor((c.seed||0)*1e6)+(i+1)*7919), out=[], av=(c.mus&&c.mus.av)||[]; const take=function(L){ const a=L.filter(function(k){ return out.indexOf(k)<0 && ok(k); }), b=a.filter(function(k){ return av.indexOf(k)<0; }), q=b.length?b:a; if(q.length) out.push(q[Math.floor(r()*q.length)]); }; if(h.insts) take(h.insts); take(W); take(W); return out; }
/* 이 단계의 선율: '' 는 알아서 */
function progMel(c, i){ const h=c.P.ph[i]; let m=(h&&h.mel)||(c.P.sig?'':PICK.mel)||(h&&h.md)||''; if((c.P.k==='sleep'||c.P.dark) && RULES.melsSleep.indexOf(m)<0) m=''; return m; }
/* 고른 선율을 상태에: 쉼표뿐인 단계(바디스캔 등)는 그 단계에서 직접 골랐을 때만 선율이 들어감 */
function pickApply(S, c, i, lay){ const h=c.P.ph[i], M=RULES.mels[progMel(c, i)]; S.insts=progIns(c, i); S.mel=M?progMel(c, i):''; if(M && M.none){ S.gk=null; return; } if(!S.gk && !h.gap && !(h.g>=.3) && ((h.ins&&h.ins.length)||h.mel) && lay && lay.gugak && c.T-c.t>40) S.gk=[24,44]; }
/* 결 멜로디에서 고른 선율 쓰기 */
function pickMode(inst, S){ const I=RULES.idiom, M=RULES.mels[S.mel], slot=idSlot(S), R=Math.random; if(!M) return null; const brOk=RULES.breathMel.insts.indexOf(inst)>=0; if((M.br && brOk) || !I.inst[inst]) return {mode:'breath'}; let L=(M.st||['float']).slice(); if(S.pk==='sleep') L=L.filter(function(q){ return I.roomOk.indexOf(q)>=0; }); if(!L.length) L=['float']; const W={}; L.forEach(function(q){ W[q]=(((I.w[inst]||{})[q])||0.8)*meW('style', q)*(ENG.idPrev===q && L.length>1?0.3:1); }); const id=idW(R, W); ENG.idPrev=id; const BP=I.time[slot].bpm; return {mode:'idiom', id:id, slot:slot, bpm:Math.round(BP[0]+R()*(BP[1]-BP[0])), DNA:{dens:0.75+0.5*R(), leap:0.6+0.9*R(), rep:0.6+0.9*R(), orn:0.4+1.0*R(), reg:-0.15+0.3*R(), phr:idPick(R,[2,4,4,4,8]), rest:R()*0.12}}; }
