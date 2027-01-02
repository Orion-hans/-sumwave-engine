/* 자연 녹음이 지금(절기, 빛, 날씨, 비 세기, 자리)에 맞는지. 0 이면 안 틂, 1 이 보통. 형 2026-12-31 "이것도 논리 잘 적용되어 있나??" 점검에서 만듦:
   전에는 한겨울에도 여름 개울, 꽃밭 새소리, 풀벌레가 뽑히고, 업무 시간 바탕에 새소리가 든 물소리가 나왔음 */
RULES.natFit={
  rules:[
    ['해식동굴 파도, 물속, 호수 잔물결, 창문 비, 천 위 비', /해식동굴|^물속$|잔물결|창문 비|천 위 비/, '뺌'],
    ['여름 녹음', /여름/, '망종부터 추분까지만'],
    ['봄, 가을, 겨울 녹음', /봄|가을|겨울/, '봄은 입춘부터 소만, 가을은 입추부터 소설, 겨울은 한로부터 춘분까지만'],
    ['소쩍새, 부엉이', /소쩍|부엉|밤새/, '청명부터 소설까지 밤에만'],
    ['갈매기, 까마귀, 까치, 기러기, 오리', /갈매기|까마귀|까치|기러기|오리/, '비와 눈이 없는 낮에. 업무 시간 바탕, 집중, 잠에서는 뺌'],
    ['천둥, 처마 낙수', /천둥|처마/, '비 올 때만. 천둥은 한 시간 5 mm 넘는 비에, 조용한 방에서는 뺌'],
    ['매미', /매미/, '여름 절기의 맑거나 흐린 낮에만'],
    ['풀벌레가 든 녹음', /풀벌레|귀뚜라미|밤 풀숲/, '망종부터 대설 앞까지, 해질녘과 밤에만'],
    ['눈 녹은 계곡, 눈보라', /_눈|눈보라/, '눈 오는 날. 계곡은 겨울 절기에도 가끔'],
    ['꽃밭, 들꽃', /꽃/, '춘분 무렵부터 추분까지. 가을은 드물게'],
    ['새가 든 녹음', /새|합창|꽃/, '밤, 업무 시간 바탕, 집중과 잠에서는 뺌. 비 오는 날은 비_새 만. 겨울은 드물게'],
    ['새벽 합창', /합창/, '아침 10시 반까지'],
    ['맑은 날, 햇살', /맑은|햇살/, '맑은 낮에만'],
    ['거친, 세게, 어둡게', /거친|세게|어둡게/, '바람 센 날과 큰비에. 다른 날은 거의 안 나옴. 라운지, 웰니스룸, 룸에서는 뺌'],
    ['소나기', /소나기/, '비가 한 시간 3 mm 넘을 때 자주, 약한 비에는 지붕 비']],
  calm:['lounge','room','suite'],
  why:'녹음 이름으로 가림. 새 녹음도 이름에 이 말이 들어 있으면 같은 규칙을 따름' };
function natFit(name, X){ X=X||{}; const g=X.g==null?1:X.g, light=X.light||'day', w=X.weather||'clear', mm=X.mm, night=(light==='night'), dusk=(light==='dusk'); let v=1; if(X.wave && /파도/.test(name) && !/^(먼|잔잔한) 파도/.test(name)) return 0; const has=function(re){ return re.test(name); };
  const snowDay=(w==='snow'), rain=(w==='rain'), calm=RULES.natFit.calm.indexOf(X.place)>=0, steady=(X.role==='mask'||X.role==='sleep');
  if(has(/해식동굴|^물속$|잔물결|창문 비|천 위 비/)) return 0;   /* 형 2026-12-07 목록에서 뺌 */
  if(has(/여름/) && g!==2 && g!==3) return 0;
  if(has(/봄/) && g!==0 && g!==1) return 0; if(has(/가을/) && g!==3 && g!==4) return 0; if(has(/겨울/) && g!==5 && g!==0 && g!==4) return 0;   /* 철을 이름에 적은 새 녹음(2026-12-31 녹음 목록) */
  if(has(/소쩍|부엉|밤새/)) return (night && !steady && !rain && !snowDay && g>=1 && g<=4)?1:0;
  if(has(/천둥/)) return (rain && (mm==null||mm>=5) && !calm && !steady)?0.6:0;
  if(has(/갈매기|까마귀|까치|기러기|오리/) && !has(/새$|새_/)){ if(night || steady || rain || snowDay) return 0; if(dusk) v*=0.3; }
  if(has(/처마/) && !rain) return 0;
  if(has(/매미/) && !((g===2||g===3) && (has(/저녁/)?dusk:light==='day') && (w==='clear'||w==='cloudy'))) return 0;
  if(has(/풀벌레|귀뚜라미|밤 풀숲/)){ if(!(g>=2&&g<=4) || !(night||dusk) || rain || snowDay || X.role==='mask') return 0; }
  if(has(/눈보라|눈 내리/) && !snowDay) return 0;
  if(has(/_눈/)){ if(snowDay) v*=2; else if(g===5) v*=0.5; else return 0; }
  if(has(/꽃/)){ if(g===4||g===5) return 0; if(g===3) v*=0.3; }
  if(has(/새$|새_|새벽|합창|꽃/)){ if(night || steady || snowDay) return 0; if(rain && !has(/^비_새/)) return 0; if(g===5 && !has(/겨울/)) v*=0.35; if(dusk) v*=0.3; }
  if(has(/합창/) && (X.min==null?720:X.min)>630) return 0;
  if(has(/맑은|햇살/) && !(w==='clear' && light==='day')) return 0;
  if(has(/거친|세게|어둡게/)){ if(calm) return 0; v*=(w==='wind')?1.6:((rain && mm>=5)?1.6:(rain?0.2:0.08)); }
  if(calm && has(/크게|아주 가까이|해식동굴/)) return 0;
  if(calm && has(/먼|멀리|부드럽게|약하게|잔잔|잔물결|실개천|개울/)) v*=1.8;
  if(rain && mm!=null){ if(has(/소나기/)) v*=mm>=3?2:0.1; else if(has(/^비_|창문|천 위/)) v*=mm>=3?0.5:1.3; }
  if(X.role==='mask' && has(/습지|잔물결/)) v*=0.2;
  return v; }
function natCtx(S){ return {g:S&&S.term?S.term.group:null, light:S&&S.light, weather:S&&S.weather, mm:S&&S.mm, min:S&&S.min, place:S&&S.place, wave:!!(S&&S.waveOnly), role:(S&&S.natRole)||(S&&S.mode&&S.mode.role==='mask'?'mask':null)}; }
