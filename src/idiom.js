/* 결 멜로디: 작곡 앱(Makers) 사운드 마스킹의 멜로디 결 28가지를 엔진으로 옮김(IDI 리듬 꼴, 걸음 무게, 선 모양, 꾸밈, 특별 짓기 여섯, 꼴 FORMS, 변주, 악기마다 결 무게 IDW, 시간대마다 악기 무게 TPROF, 악기 음역 INST).
   엔진에 맞춘 것: 음계는 지금 조와 선법(ENG.key, ENG.frame), 화음은 바닥 화성 진행(센박과 긴 음은 화음 음, 반음 부딪힘은 피함, 닫는 음은 으뜸이나 화음 뿌리), 빠르기는 시간대마다, 한 번 부를 때 꼴 하나(75초 안). */
RULES.idiom={
  styles:{
    anime:{ko:'애니 OST 피아노', rh:[[1.5,0.5,1,1],[0.5,0.5,0.5,0.5,2],[1,0.5,0.5,2],[3,0.5,0.5],[0.25,0.25,0.25,0.25,1,2],[2,1,1],[1.5,0.5,2],[1,1,1,0.5,0.5],[-0.5,0.5,0.5,0.5,2],[0.5,1,0.5,2]], st:{'-1':30,'1':26,'-2':12,'2':10,'3':7,'4':6,'5':4,'-3':4,'0':3}, leapUp:0.45, ct:['arch','rise','leap','wave'], amp:4, orn:'oct', pb:[4,4,8]},
    newage:{ko:'뉴에이지 되풀이', gen:'motif', rh:[[0.5,0.5,0.5,0.5,1,1],[1,0.5,0.5,2],[0.5,0.5,1,0.5,0.5,1],[1.5,0.5,1,1],[0.5,1,0.5,2]], ct:['arch'], amp:3, pb:[4]},
    minimal:{ko:'미니멀 반복', gen:'cell', ct:['flat'], amp:2, pb:[4,8], short:0.85},
    cinematic:{ko:'영화 테마', rh:[[4],[2,2],[3,1],[2,1,1],[-1,1,2],[1,3]], st:{'-1':26,'1':22,'-2':10,'2':10,'4':8,'5':6,'3':6,'-3':4,'7':2}, leapUp:0.7, ct:['rise','arch','leap'], amp:5, slow:true, pb:[4,8]},
    folk:{ko:'포크 켈틱 꾸밈', rh:[[0.75,0.25,0.5,0.5,1,1],[0.5,0.25,0.25,1,2],[1,0.75,0.25,2],[0.25,0.25,0.5,1,2],[1,0.5,0.5,1,1],[1.5,0.5,1,1]], leapUp:0.2, ct:['arch','wave'], amp:3, orn:'turn'},
    gugak:{ko:'국악 시김새', rh:[[3,1],[2,1,1],[4],[1.5,0.5,2],[3,0.5,0.5],[1.5,1.5,1],[-1,1,2],[2,2]], st:{'-1':34,'1':22,'-2':12,'2':8,'0':6,'3':4,'-3':5}, leapUp:0.25, ct:['fall','arch','valley'], amp:3, orn:'sigim', slow:true},
    citypop:{ko:'시티팝 당김', rh:[[1.5,1.5,1],[-0.5,1,0.5,2],[0.5,1,0.5,0.5,1.5],[1,0.5,1,1.5],[-0.5,0.5,0.5,0.5,2],[0.5,0.5,1,2],[1.5,0.5,0.5,1.5]], st:{'-1':26,'1':26,'0':14,'-2':10,'2':10,'3':5,'-3':4}, leapUp:0.3, ct:['wave','arch','fall'], amp:3, orn:'slide'},
    disco:{ko:'누디스코', rh:[[0.5,0.5,0.5,0.5,2],[1.5,0.5,0.5,1.5],[-0.5,0.5,0.5,0.5,1,1],[0.75,0.75,0.5,2],[0.5,1,0.5,-2],[1,0.5,0.5,0.5,1.5]], st:{'-1':26,'1':24,'0':18,'-2':10,'2':12,'3':5,'-3':4}, leapUp:0.3, ct:['wave','arch','rise'], amp:3, orn:'slide', pb:[2,4]},
    bossa:{ko:'보사노바', rh:[[1.5,1,1.5],[1,0.5,1,1.5],[0.5,1,0.5,2],[1.5,0.5,2],[-1,1,0.5,1.5]], st:{'-1':30,'1':26,'0':18,'-2':10,'2':8}, leapUp:0.15, ct:['fall','wave'], amp:2},
    baroque:{ko:'바로크 시퀀스', gen:'seq', ct:['fall'], amp:3, pb:[2,4]},
    arp:{ko:'아르페지오 선율', arp:true, rh:[[0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5],[0.25,0.25,0.25,0.25,0.5,0.5,1,1],[0.5,0.5,0.5,0.5,2],[0.75,0.75,0.5,0.5,0.5,1]], st:{'1':30,'-1':30,'2':14,'-2':14,'3':4}, ct:['wave','arch','rise'], amp:4, short:0.8},
    lofi:{ko:'로파이 여백', rh:[[-1,0.5,0.5,2],[1,-3],[-2,1,1],[0.5,0.5,-3],[-1,1.5,1.5],[2,-2]], st:{'-1':28,'1':24,'0':16,'-2':10,'2':8,'3':4}, ct:['fall','flat'], amp:2},
    jazz:{ko:'재즈 스윙', rh:[[0.5,0.5,0.5,0.5,0.5,0.5,1],[1,0.5,0.5,2],[-0.5,0.5,0.5,0.5,2],[0.5,0.5,0.5,0.5,2],[1.5,0.5,1,1]], st:{'-1':30,'1':24,'-2':14,'2':12,'3':6,'-3':6}, leapUp:0.3, ct:['fall','wave','arch'], amp:3, orn:'slide'},
    float:{ko:'앰비언트 떠 있는', rh:[[8],[6,2],[3,1,4],[4,-2,2],[2,2,4],[-2,6],[5,1,2],[1.5,0.5,6],[4,4],[-4,3,1],[2,6]], leapUp:0.2, ct:['arch','fall','valley','flat'], amp:3, slow:true, pb:[4,8]},
    classic:{ko:'클래식 고전파', rh:[[1,1,1,1],[0.5,0.5,0.5,0.5,1,1],[1.5,0.5,2],[2,2],[0.25,0.25,0.25,0.25,0.5,0.5,2],[1,0.5,0.5,1,1],[2,1,1]], st:{'-1':34,'1':30,'-2':10,'2':10,'3':4,'-3':3,'4':2}, leapUp:0.3, ct:['arch','fall','rise'], amp:3, orn:'turn', pb:[2,4]},
    romantic:{ko:'낭만 녹턴', rh:[[3,1],[1.5,0.5,2],[2,1,1],[0.5,0.5,1,2],[1,0.25,0.25,0.5,2],[4],[2.5,0.5,1]], st:{'-1':28,'1':22,'-2':12,'2':10,'4':7,'5':6,'3':6,'-3':4}, leapUp:0.55, ct:['arch','leap','rise'], amp:4, orn:'oct', slow:true, pb:[4,8]},
    impress:{ko:'인상주의 평행', rh:[[3,1],[2,2],[1,1,2],[4],[1.5,0.5,1,1],[-1,1,1,1]], st:{'2':16,'-2':16,'1':20,'-1':20,'3':8,'-3':8,'0':4}, ct:['wave','valley','arch'], amp:3, slow:true},
    chorale:{ko:'찬송 코랄', rh:[[2,2],[1,1,2],[2,1,1],[4],[1,1,1,1]], st:{'-1':34,'1':30,'0':10,'-2':10,'2':8,'3':4}, ct:['arch','fall'], amp:2, pb:[4]},
    waltz:{ko:'왈츠 흔들림', met:3, rh:[[2,1],[1.5,0.5,1],[1,1,1],[3],[1,0.5,0.5,1],[-1,1,1],[2,0.5,0.5],[1.5,0.5,0.5,0.5]], leapUp:0.4, ct:['arch','wave'], amp:3, orn:'turn'},
    tango:{ko:'탱고 하바네라', rh:[[1.5,0.5,1,1],[0.75,0.25,0.5,0.5,2],[1.5,0.5,2],[-0.5,0.5,1,2]], st:{'-1':30,'1':26,'-2':12,'2':10,'3':6,'-3':5}, ct:['fall','wave'], amp:3, orn:'slide'},
    minyo:{ko:'민요 흔들림', rh:[[1.5,1,1.5],[1,0.5,1.5,1],[3,1],[0.5,0.5,0.5,1.5,1],[1.5,1.5,1]], st:{'-1':30,'1':24,'-2':12,'2':10,'0':8,'3':5,'-3':5}, ct:['fall','arch'], amp:3, orn:'sigim'},
    blues:{ko:'블루스 부르고 받기', gen:'callresp', rh:[[1,0.5,0.5,2],[0.5,0.5,1,2],[-0.5,0.5,1,2],[1.5,0.5,2]], ct:['fall'], amp:2, orn:'slide', pb:[4]},
    hook:{ko:'팝 훅', gen:'hook', ct:['arch'], amp:3, pb:[2,4]},
    osti:{ko:'영화 오스티나토', gen:'osti', arp:true, ct:['flat'], amp:2, pb:[4,8], short:0.85},
    exotic:{ko:'이국 선법 굴림', rh:[[3,0.25,0.25,0.5],[0.25,0.25,0.5,3],[2,0.5,0.5,1],[1.5,0.25,0.25,2]], st:{'-1':34,'1':30,'-2':10,'2':8,'0':6}, ct:['fall','valley'], amp:2, orn:'turn'},
    soul:{ko:'소울', rh:[[0.75,0.25,1,2],[-0.5,0.5,0.75,0.25,2],[1.5,0.25,0.25,2],[0.5,0.25,0.25,1,2],[-1,0.75,0.25,2],[1,0.5,0.5,-2],[0.75,0.75,0.5,2]], st:{'-1':30,'1':22,'-2':14,'2':12,'0':10,'3':6,'-3':5}, leapUp:0.35, ct:['fall','arch','wave'], amp:3, orn:'slide', pb:[2,4]},
    kids:{ko:'동요 걸음', rh:[[1,1,1,1],[1,1,2],[2,2],[1,0.5,0.5,2]], st:{'1':30,'-1':30,'0':12,'2':10,'-2':10}, ct:['arch'], amp:2, pb:[2,4]},
    ballad:{ko:'발라드 한숨', rh:[[-0.5,0.5,0.5,0.5,2],[1,0.5,0.5,0.5,1.5],[2,0.5,0.5,1],[-1,0.5,0.5,2],[0.5,0.5,0.5,0.5,2]], st:{'-1':34,'1':22,'-2':12,'2':10,'3':6,'4':4}, leapUp:0.35, ct:['fall','arch'], amp:3, orn:'slide'},
    synthwave:{ko:'신스웨이브 긴 선', rh:[[2,2],[3,1],[1,1,2],[4],[0.5,0.5,1,2]], st:{'-1':24,'1':22,'-2':12,'2':12,'5':6,'-5':4,'3':6,'7':3}, leapUp:0.5, ct:['arch','rise'], amp:4},
    call:{ko:'드문드문 부르는', rh:[[1,-3],[-1,1,-2],[0.5,0.5,-3],[2,-2],[-2,1,1],[1,-1,2],[0.5,1.5,-2],[-3,1],[1.5,0.5,-2]], st:{'-1':28,'1':20,'-2':12,'2':10,'4':6,'-4':6,'0':8}, ct:['fall','arch'], amp:3, orn:'sigim'}},
  stDefault:{'-1':30,'1':30,'-2':12,'2':10,'0':4,'3':5,'-3':4,'4':3,'5':2},
  forms:[['A','A2','B','A3'],['A','B','A2','B2'],['A','A2','B'],['A','B','A2','C'],['A','B','C','B2'],['A','A2','B','B2'],['A','B','C','A2'],['A','B'],['A','A2','A3','B'],['A','B','B2','A2']],
  /* 악기마다 결 무게(작곡 앱 IDW). 피아노 일렉 피아노는 형 12월 4일 "피아노 계열은 장르폭을 확 넓히자"로 넓힘. 아쟁 편경은 엔진에서 정함. breath 는 숨 멜로디(명상 양금 주제) 몫 */
  w:{
    '피아노':{anime:4, romantic:4, classic:3, newage:3, cinematic:3, impress:3, ballad:3, citypop:3, jazz:3, bossa:3, lofi:3, soul:2, waltz:2, tango:2, blues:2, chorale:2, minimal:2, baroque:2, float:2, kids:1.5, hook:1.5, folk:1.5, exotic:1, minyo:1, gugak:1, arp:1},
    '일렉피아노':{disco:3, soul:4, citypop:4, lofi:4, jazz:3, ballad:3, float:3, bossa:3, blues:2, newage:2, hook:2, romantic:2, impress:2, minimal:1.5, synthwave:1.5, anime:1, arp:1, waltz:1, tango:1, chorale:1},
    '하프':{arp:4, classic:3, impress:3, anime:3, romantic:2, folk:2, waltz:2, float:1},
    '비브라폰':{jazz:4, citypop:3, lofi:3, bossa:3, ballad:2, impress:2, minimal:1, blues:1.5, float:1.5, waltz:1},
    '마림바':{minimal:4, arp:3, folk:2, hook:2, kids:1, bossa:1},
    '나일론기타':{bossa:4, tango:3, folk:3, classic:2, romantic:2, ballad:2, waltz:2},
    '일렉기타':{disco:3, soul:3, citypop:4, lofi:4, jazz:3, blues:3, ballad:2, bossa:2, synthwave:1},
    '통기타':{folk:4, ballad:3, hook:3, waltz:2, newage:2, romantic:1, anime:1, kids:1, blues:1},
    '오르간':{soul:4, blues:3, chorale:3, jazz:2, ballad:2, citypop:1, lofi:1},
    '아코디언':{tango:4, waltz:4, folk:3, romantic:1, bossa:1, hook:1},
    '첼레스타':{kids:3, arp:3, impress:2, anime:2, lofi:2, minimal:2, citypop:1, waltz:1},
    '칼림바':{minimal:4, arp:3, folk:3, lofi:2, kids:2, bossa:1},
    '피치카토':{kids:3, classic:3, tango:2, waltz:2, minimal:2, baroque:2, hook:1},
    '플루트':{bossa:4, impress:4, folk:4, classic:3, waltz:3, jazz:2, newage:2, romantic:2, anime:2, baroque:2, kids:1},
    '클라리넷':{jazz:4, classic:4, waltz:3, romantic:3, tango:2, folk:2, kids:2, impress:2, baroque:1, ballad:1, bossa:1},
    '색소폰':{jazz:4, soul:4, bossa:3, citypop:3, ballad:3, blues:3, lofi:3, disco:2},
    '신스플럭':{disco:4, citypop:3, synthwave:3, lofi:3, minimal:2, arp:2, hook:1.5},
    '첼로':{romantic:4, cinematic:4, chorale:2, classic:2, ballad:2, tango:2, float:2, exotic:1},
    '고토':{gugak:3, minyo:3, float:3, minimal:1, folk:1},
    '가야금':{gugak:4, minyo:4, folk:3, anime:2, arp:2, minimal:2, baroque:1, float:1, waltz:1, exotic:1},
    '양금':{minimal:3, arp:3, folk:3, baroque:2, minyo:2, kids:2, anime:1, float:1, waltz:1, classic:1},
    '거문고':{gugak:4, call:4, minyo:3, cinematic:1, lofi:1, float:1, blues:1},
    '편경':{impress:3, minimal:3, gugak:2, float:2, chorale:1}},
  /* 공간 결 무게(작곡 앱 IDCTX amb): 앰비언트 자리에서 덜 쓰는 결 */
  ctx:{arp:0.6, jazz:0.3, bossa:0.6, citypop:0.8, osti:0.2, hook:0.4, blues:0.6, synthwave:0.6, exotic:0.6, kids:0.6},
  /* 숨 멜로디를 고를 몫: 공용공간은 결 멜로디 위주, 웰니스룸은 숨 멜로디 위주. 국악기와 생황은 숨 멜로디를 조금 더 */
  breath:{public:0.2, room:0.7, gugak:1.6, gk:['가야금','거문고','양금','생황','편경']},
  /* 웰니스룸에서 쓰는 결(차분한 것만) */
  roomOk:['float','newage','impress','romantic','gugak','minyo','chorale','cinematic','lofi','ballad','call'],
  /* 시간대(작곡 앱 TPROF 다섯 때): 악기 무게, 빠르기(엔진에서 정함, 앰비언트라 작곡 앱보다 느리게), 결 기울기(엔진에서 정함) */
  slots:[['morning',0,11*60],['noon',11*60,14*60],['afternoon',14*60,17*60],['evening',17*60,19*60],['night',19*60,24*60]],
  time:{
    morning:{inst:{'플루트':3,'클라리넷':2,'색소폰':0.5,'오르간':1,'아코디언':2,'첼레스타':3,'칼림바':3,'피치카토':3,'통기타':2,'일렉기타':1,'신스플럭':1,'피아노':4,'가야금':4,'양금':4,'일렉피아노':2,'거문고':1,'하프':3,'나일론기타':2,'고토':2,'마림바':2,'비브라폰':1,'첼로':1,'편경':2,'생황':2}, bpm:[72,84], lean:{classic:1.5, folk:1.5, kids:1.3, anime:1.3, impress:1.3, newage:1.3, lofi:0.6, blues:0.5, jazz:0.6}},
    noon:{inst:{'플루트':3,'클라리넷':2,'색소폰':2.5,'오르간':2,'아코디언':2,'첼레스타':2,'칼림바':3,'피치카토':3,'통기타':3,'일렉기타':3,'신스플럭':3,'피아노':3,'양금':4,'가야금':3,'일렉피아노':2,'거문고':1,'마림바':3,'나일론기타':3,'비브라폰':2,'하프':2,'고토':2,'편경':1,'생황':2}, bpm:[76,90], lean:{citypop:1.6, disco:1.4, bossa:1.5, hook:1.4, minimal:1.3, arp:1.3, waltz:1.2}},
    afternoon:{inst:{'플루트':2,'클라리넷':3,'색소폰':2.5,'오르간':2,'아코디언':3,'첼레스타':2,'칼림바':2,'피치카토':2,'통기타':3,'일렉기타':3,'신스플럭':2,'피아노':3,'가야금':3,'일렉피아노':3,'양금':2,'거문고':2,'하프':2,'나일론기타':2,'첼로':2,'비브라폰':2,'고토':2,'편경':1,'생황':1}, bpm:[70,84], lean:{lofi:1.4, jazz:1.3, ballad:1.3, bossa:1.3, tango:1.2}},
    evening:{inst:{'플루트':1,'클라리넷':2,'색소폰':4,'오르간':3,'아코디언':3,'첼레스타':2,'칼림바':2,'피치카토':1,'통기타':2,'일렉기타':3,'신스플럭':2,'일렉피아노':4,'피아노':3,'거문고':3,'가야금':3,'양금':1,'첼로':3,'비브라폰':2,'나일론기타':2,'하프':2,'고토':1,'편경':1,'생황':1}, bpm:[64,76], lean:{romantic:1.6, cinematic:1.4, jazz:1.4, blues:1.3, ballad:1.4, chorale:1.2}},
    night:{inst:{'플루트':1,'클라리넷':1.5,'색소폰':3.5,'오르간':3,'아코디언':2,'첼레스타':3,'칼림바':2,'피치카토':1,'통기타':2,'일렉기타':3,'신스플럭':2,'일렉피아노':4,'피아노':3,'거문고':3,'가야금':2,'양금':1,'비브라폰':4,'첼로':3,'나일론기타':2,'하프':1,'편경':1,'생황':1}, bpm:[60,72], lean:{lofi:1.6, jazz:1.6, float:1.5, impress:1.4, ballad:1.2, kids:0.3, hook:0.5}}},
  /* 악기 음역(작곡 앱 INST lo hi, 음판이 있는 자리 안으로) 과 세기(작곡 앱 v) */
  inst:{'피아노':{lo:57, hi:84, v:[46,66]}, '일렉피아노':{lo:55, hi:81, v:[48,66]}, '하프':{lo:50, hi:84, v:[48,70]}, '비브라폰':{lo:55, hi:86, v:[44,64]}, '마림바':{lo:50, hi:84, v:[46,66]}, '나일론기타':{lo:52, hi:79, v:[50,72]}, '일렉기타':{lo:52, hi:79, v:[48,68]}, '통기타':{lo:52, hi:79, v:[48,70]}, '오르간':{lo:55, hi:81, v:[46,62]}, '아코디언':{lo:55, hi:84, v:[46,64]}, '첼레스타':{lo:72, hi:98, v:[44,62]}, '칼림바':{lo:53, hi:82, v:[48,68]}, '피치카토':{lo:52, hi:82, v:[48,68]}, '신스플럭':{lo:60, hi:88, v:[44,64]}, '플루트':{lo:64, hi:88, v:[54,74]}, '클라리넷':{lo:55, hi:82, v:[54,74]}, '색소폰':{lo:50, hi:74, v:[56,78]},
    '첼로':{lo:45, hi:72, v:[60,84]}, '고토':{lo:57, hi:79, v:[50,72]},
    '가야금':{lo:55, hi:79, v:[50,72]}, '양금':{lo:60, hi:79, v:[44,62]}, '거문고':{lo:40, hi:64, v:[56,80]}, '편경':{lo:72, hi:84, v:[50,70]}},
  /* 2026-12-04 16:36 형 "고토는 괜찮은데 너무 음이 몰려. 아시아 계열은 좀 여백이 있어야해", "나일론 기타 장식음이 너무 이상해. 그런건 빼자" */
  space:{'고토':{keep:0.6, bpm:0.9, rest:4, ma:[0.5,1.3], maEnd:[1.2,2.4], rush:0.6, hes:[0.15,0.4], run:0.35, runSp:0.17}, '가야금':{keep:0.75, bpm:0.95, rest:3, ma:[0.4,1.0], maEnd:[1,2], rush:0.65, hes:[0.1,0.3], run:0.3, runSp:0.15}, '거문고':{keep:0.75, bpm:0.95, rest:3, ma:[0.5,1.2], maEnd:[1.2,2.2], rush:0.65, hes:[0.15,0.35], run:0.25, runSp:0.2}, '양금':{keep:0.75, bpm:0.95, rest:3, ma:[0.4,1.0], maEnd:[1,2], rush:0.65, hes:[0.1,0.3], run:0.3, runSp:0.14},
    why:'아시아 악기는 고르게 덜어 내기만 하면 맥이 풀림(형: 고토가 음악적인 느낌이 덜하고 간격에 텐션이 있었으면). 그래서 사이(間)를 고르지 않게 둠. 센박이나 긴 음 뒤에 ma 박만큼 멈추고(구절 끝은 maEnd 박), 그 뒤 센박으로 들어가는 짧은 음들은 rush 배로 몰아 달려 들어가고, 센박 바로 앞에서 hes 박 머뭇거림. 몰아 가는 음은 여리게 시작해 센박에서 세게. 센박 아닌 짧은 음은 keep 몫만 남기고 빠르기는 bpm 배, 구절 뒤 rest 초 더 쉼. 긴 사이 뒤에 오는 센박은 run 확률로 runSp 초 안팎(앞 음일수록 조금 넓게, 달려 들어가듯) 간격의 두세 음이 위나 아래에서 한 칸씩 몰아 달려 들어감(여리게 시작해 센박에서 세게)'},
  noOrn:['나일론기타','통기타'],
  rel:{'피아노':0.7, '일렉피아노':0.5, '비브라폰':1.2, '일렉기타':0.5, '통기타':0.5, '오르간':0.14, '아코디언':0.16},
  maxSec:75,
  why:'결 28가지는 작곡 앱 사운드 마스킹과 같음. 한 번 부를 때 꼴(A A2 B A3 등) 하나를 75초 안에서. 같은 악기로 이어 부르는 동안 결과 DNA(밀도 도약 되풀이 꾸밈 음 높이)는 그대로, 악기가 바뀌면 새로. 시간대마다 악기 무게와 빠르기, 결 기울기가 다름. 선법이 리디안이면 인상주의, 장조 단조면 고전 낭만 코랄 왈츠가 더 자주' };

function idSlot(S){ const m=(S&&S.min!=null)?S.min:(new Date().getHours()*60); const L=RULES.idiom.slots; for(let i=0;i<L.length;i++) if(m>=L[i][1] && m<L[i][2]) return L[i][0]; return 'night'; }
function idPick(r, a){ return a[Math.floor(r()*a.length)]; }
function idW(r, W){ let t=0; for(const k in W) t+=W[k]; let x=r()*t; for(const k in W){ x-=W[k]; if(x<=0) return k; } return Object.keys(W)[0]; }
const ID_CONT={arch:function(x){ return Math.sin(Math.PI*x); }, fall:function(x){ return 1-x; }, rise:function(x){ return x; }, wave:function(x){ return 0.5+0.5*Math.sin(2*Math.PI*x); }, valley:function(x){ return 1-Math.sin(Math.PI*x); }, flat:function(){ return 0.5; }, leap:function(x){ return x<0.2?x*4:0.8-0.6*(x-0.2); }};
/* 이 악기로 숨 멜로디를 쓸지 결 멜로디를 쓸지, 결이면 무엇인지(악기가 바뀔 때 한 번) */
function idChoose(inst, S){ if(S.bgm) return bgmChoose(inst, S); const I=RULES.idiom, R=Math.random; const slot=idSlot(S); const b=I.breath; let pB=(S.place==='room')?b.room:(S.place==='suite'?0.5:(S.place==='lounge'?0:b.public)); if(b.gk.indexOf(inst)>=0) pB=Math.min(0.9, pB*b.gugak); if(!I.w[inst]) pB=1;
  if(R()<pB && RULES.breathMel.insts.indexOf(inst)>=0) return {mode:'breath'};
  const W=Object.assign({}, I.w[inst]); const CT=(S.place==='lounge')?RULES.lounge.styles:I.ctx; for(const q in CT) if(W[q]) W[q]*=CT[q]; const ln=I.time[slot].lean; for(const q in ln) if(W[q]) W[q]*=ln[q];
  const md=ENG.mode; if(md==='lydian' && W.impress) W.impress*=2; if(md==='major'||md==='aeolian') ['classic','romantic','chorale','waltz'].forEach(function(q){ if(W[q]) W[q]*=1.5; });
  if(S.place==='room'||S.place==='suite') Object.keys(W).forEach(function(q){ if(I.roomOk.indexOf(q)<0) delete W[q]; });
  Object.keys(W).forEach(function(q){ W[q]*=meW('style', q); });
  if(ENG.idPrev && W[ENG.idPrev]) W[ENG.idPrev]*=0.3; Object.keys(W).forEach(function(q){ if(!(W[q]>0)) delete W[q]; }); if(!Object.keys(W).length) return {mode:'breath'};
  if(flowOn(S)) flowStyle(W, S);
  const id=idW(R, W); ENG.idPrev=id; const BP=I.time[slot].bpm; const FB=flowOn(S)?RULES.flow.bpm[0]+(RULES.flow.bpm[1]-RULES.flow.bpm[0])*flowE(S):1; const bpm=Math.round((BP[0]+R()*(BP[1]-BP[0]))*FB);
  const DNA={dens:0.75+0.5*R(), leap:0.6+0.9*R(), rep:0.6+0.9*R(), orn:0.4+1.0*R(), reg:-0.15+0.3*R(), phr:idPick(R,[2,4,4,4,8]), rest:R()*0.12};
  return {mode:'idiom', id:id, bpm:bpm, DNA:DNA, slot:slot}; }
/* 구절 하나(박, 길이, 음계 자리 차이). 작곡 앱 genPhrase 그대로 */
function idGen(id, bars, DNA){ const I=RULES.idiom, D=I.styles[id], r=Math.random; const total=bars*(D.met||4); const out=[]; let b=0, d=0;
  const stepW=Object.assign({}, D.st||I.stDefault); for(const s in stepW){ const a=Math.abs(+s); if(a>=3) stepW[s]*=DNA.leap; if(+s===0) stepW[s]*=DNA.rep; }
  const cont=idPick(r,D.ct); const amp=D.amp*(0.8+0.5*r());
  if(D.gen==='cell'){ const n=3+Math.floor(r()*4); const du=idPick(r,[0.5,0.5,0.25,0.75]); let cell=[]; let dd=0; for(let i=0;i<n;i++){ cell.push(dd); dd+=idPick(r,[-1,1,1,2,-2,0]); }
    while(b<total-1e-6){ cell.forEach(function(x){ if(b>=total-1e-6) return; out.push({b:b, d:Math.min(du,total-b), deg:x}); b+=du; }); if(r()<0.45){ const j=Math.floor(r()*cell.length); cell[j]+=idPick(r,[-1,1,2,-2]); } if(r()<0.25) b+=du; }
    out[out.length-1].end=true; return out; }
  if(D.gen==='seq'){ const mot=[]; let x=0; const RR=idPick(r,[[0.5,0.5,0.5,0.5],[0.25,0.25,0.5,1],[0.5,0.25,0.25,1],[1,0.5,0.5]]); RR.forEach(function(du){ mot.push({d:du, deg:x}); x+=idPick(r,[1,-1,2,-1,1]); });
    const dir=idPick(r,[-1,-1,1]); let sh=0; while(b<total-2-1e-6){ mot.forEach(function(m){ out.push({b:b, d:m.d, deg:m.deg+sh}); b+=m.d; }); sh+=dir; } out.push({b:b, d:total-b, deg:sh, end:true}); return out; }
  if(D.gen==='motif'){ const RR=idPick(r,D.rh); const mot=[]; let x=0; RR.forEach(function(du){ if(du<0){ mot.push({d:-du, rest:true}); return; } mot.push({d:du, deg:x}); x+=idPick(r,[1,-1,1,2,-1,0]); });
    for(let bar=0; bar<bars; bar++){ let bb=bar*4; const last=(bar===bars-1); const tw=(bar%2===1)?idPick(r,[-1,1,2]):0; mot.forEach(function(m,i){ if(m.rest){ bb+=m.d; return; } if(last && i===mot.length-1){ out.push({b:bb, d:4-(bb-bar*4), deg:0, end:true}); bb=bar*4+4; return; } out.push({b:bb, d:m.d, deg:m.deg+(i===mot.length-1?tw:0)+(bar===2?1:0)}); bb+=m.d; }); }
    return out.filter(function(n){ return n.b<total; }); }
  if(D.gen==='callresp'){ const call=[]; let x=0, bb=0; idPick(r,D.rh).forEach(function(du){ if(du<0){ bb+=-du; return; } call.push({b:bb, d:du, deg:x}); x+=idPick(r,[1,-1,2,-1,0]); bb+=du; });
    call.forEach(function(n){ out.push({b:n.b, d:n.d, deg:n.deg}); }); out.push({b:4.5, d:2.5, deg:x-1});
    call.forEach(function(n,i){ out.push({b:8+n.b, d:n.d, deg:n.deg+(i===call.length-1?1:0)}); }); out.push({b:12, d:1, deg:2}); out.push({b:13, d:1, deg:1}); out.push({b:14, d:2, deg:0, end:true});
    return out.filter(function(n){ return n.b<total; }).map(function(n){ n.d=Math.min(n.d,total-n.b); return n; }); }
  if(D.gen==='hook'){ const R2=idPick(r,[[0.5,0.5,1],[0.75,0.75,0.5],[1,0.5,0.5],[0.5,1,0.5],[0.25,0.25,0.5,1]]); const cell=[]; let x=0; R2.forEach(function(du){ cell.push({d:du, deg:x}); x+=idPick(r,[1,-1,2,0,-2]); });
    for(let k2=0;k2*2<total;k2++){ const bb=k2*2; if(k2%4===3){ out.push({b:bb, d:2, deg:cell[0].deg+idPick(r,[2,-1,3]), end:(bb+2>=total)}); continue; } let q=bb; cell.forEach(function(c){ out.push({b:q, d:c.d, deg:c.deg+(k2%4===2?1:0)}); q+=c.d; }); }
    out[out.length-1].end=true; return out; }
  if(D.gen==='osti'){ const pat=idPick(r,[[0,1,0,2],[0,2,1,2],[0,1,2,1],[0,0,1,2],[2,1,0,1]]); for(let q=0;q<total-1e-6;q+=0.5){ out.push({b:q, d:0.5, deg:pat[Math.round(q*2)%pat.length]+(Math.floor(q/8)%2?1:0)}); } out[out.length-1].end=true; return out; }
  let first=true;
  while(b<total-1e-6){ let pat=idPick(r,D.rh); const plen=pat.reduce(function(a,x){ return a+Math.abs(x); },0); if(b+plen>total+1e-6) pat=[total-b];
    pat.forEach(function(x){ if(x<0){ b+=-x; return; } if(r()<DNA.rest && !first && x<=1){ b+=x; return; }
      const want=Math.round(amp*(ID_CONT[cont](b/total)-0.5)*2); let s;
      if(first && r()<(D.leapUp||0)*DNA.leap){ s=idPick(r,[3,4,4,5]); } else { s=+idW(r,stepW); if(want-d>2 && s<0 && r()<0.6) s=-s; if(want-d<-2 && s>0 && r()<0.6) s=-s; }
      if(out.length && Math.abs(out[out.length-1].st||0)>=3 && Math.sign(s)===Math.sign(out[out.length-1].st)) s=-Math.sign(s);
      d+=s; out.push({b:b, d:x, deg:d, st:s}); b+=x; first=false; }); }
  if(out.length) out[out.length-1].end=true; return out; }
function idVary(ph, how, bars, M){ const r=Math.random, total=bars*(M||4); let o=ph.map(function(n){ return Object.assign({},n); });
  if(how==='seq'){ const k=idPick(r,[-2,-1,1,2]); o.forEach(function(n){ n.deg+=k; }); }
  else if(how==='inv'){ const p=o[0]?o[0].deg:0; o.forEach(function(n){ n.deg=p-(n.deg-p); }); }
  else if(how==='tail'){ const cut=o.findIndex(function(n){ return n.b>=total/2; }); if(cut>0){ const last=o[cut-1].deg; o=o.slice(0,cut); let b=total/2; let dd=last; while(b<total-0.5){ const x=Math.min(total-b, idPick(r,[0.5,1,1,1.5,2])); dd+=idPick(r,[-1,-1,1,1,2,-2,0]); o.push({b:b,d:x,deg:dd}); b+=x; } o[o.length-1].end=true; } }
  else if(how==='echo'){ const L=o.filter(function(n){ return n.b<total/2; }); const s=L.slice(-2); if(s.length===2){ const lb=total/2; o=L.concat([{b:lb, d:s[0].d, deg:s[0].deg+1},{b:lb+s[0].d, d:Math.max(1,total-lb-s[0].d), deg:s[1].deg+1, end:true}]); } }
  else if(how==='rhy'){ o.forEach(function(n,i){ if(i%3===1 && n.d>=1){ n.d/=2; o.splice(i+1,0,{b:n.b+n.d, d:n.d, deg:n.deg+(r()<0.5?1:-1)}); } }); o.sort(function(a,z){ return a.b-z.b; }); }
  return o; }
/* 바닥 화성 진행을 앞으로 내다봄: 시각 t 의 화음(음계 자리) */
function idChordAt(t, place){ const SO=ENG.song; if(SO && t>=SO.when-0.1 && t<SO.when+SO.bars*SO.M*SO.beat+0.1) { const bp=(t-SO.when+0.03)/(SO.M*SO.beat), c=SO.ch[Math.max(0, Math.min(SO.ch.length-1, Math.floor(bp)))]; return c&&c.h?c.h[bp-Math.floor(bp)>=0.5?1:0]:c; } const PG=RULES.harmony.prog; if(PG.places.indexOf(place)<0 || !ENG.chordProg) return 0; let deg=ENG.chordDeg||0, i=ENG.chordI||0, next=ENG.stay?Infinity:(ENG.chordNext||Infinity), pr=ENG.chordProg; const sec=ENG.chordGrid?ENG.chordGrid.sec:(PG.sec[place]||60); let g=0;
  while(t>=next && g<20){ i++; if(i>=pr.length){ i=0; if(ENG.chordGrid && ENG.chordNxt) pr=ENG.chordNxt; } deg=pr[i]; next+=sec; g++; } return deg; }
function idChordPcs(deg){ if(typeof deg==='object'){ const c=deg.h?deg.h[0]:deg, q=BG_Q[c.q]||BG_Q.M; return [0,q[0],q[1]].map(function(x){ return (ENG.key+c.r+x)%12; }); } const sc=RULES.harmony.modes[ENG.mode||'major'].sc, K=ENG.key; return [0,2,4].map(function(x){ return (K+sc[(deg+x)%7])%12; }); }
function idSemi(a,b){ const d=Math.abs(((a-b)%12+12)%12); return d===1||d===11; }
/* 결 멜로디 한 번(꼴 하나). 돌려주는 것: 길이(초) */
function playIdiom(inst, st, when, out, gainDb, S){ if(S.bgm){ if(BG.run!==ENG.gkRun){ BG.run=ENG.gkRun; bgmKey(when); } BG.now=null; const k=bgmTune(S, inst); if(k) return playTune(k, inst, when, out, gainDb, S); } const I=RULES.idiom, D=I.styles[st.id], r=Math.random, DNA=st.DNA, C=RULES.melody.note[inst], IR=I.inst[inst]||{lo:57, hi:81, v:[48,66]};
  const SP=I.space[inst]||null, noOrn=I.noOrn.indexOf(inst)>=0; const M=D.met||4, SONG=songOn(S, inst), beat=60/(st.bpm*(SP?SP.bpm:1)*(SONG?(RULES.song.pace[st.id]||1):1)); const K=ENG.key, F=ENG.frame; const Sx=[]; for(let m=30;m<=100;m++) if(F.indexOf(((m-K)%12+12)%12)>=0) Sx.push(m);
  const idx=function(m){ let b=0; for(let i=0;i<Sx.length;i++) if(Math.abs(Sx[i]-m)<Math.abs(Sx[b]-m)) b=i; return b; }; const lo=idx(IR.lo), hi=idx(IR.hi);
  const center=Math.max(lo+2, Math.min(hi-2, Math.round(lo+(hi-lo)*(0.38+DNA.reg+0.2*r())))); const pb=SONG?RULES.song.pb:D.pb?idPick(r,D.pb):(DNA.phr===8 && D.slow?8:idPick(r,[2,4,4,DNA.phr]));
  /* 이 악기로 몇째 곡인지, 시작과 끝 꼴, 앞 곡과 잇는 동기 */
  if(SONG){ if(ENG.songRun!==ENG.gkRun){ ENG.songRun=ENG.gkRun; ENG.songN=0; ENG.segN=0; } else ENG.songN++; } const segued=SONG && ENG.segAt && Math.abs(ENG.segAt-when)<0.3 && ENG.songN>0; if(!segued) ENG.segN=0; ENG.segAt=0;
  const band=SONG?bandWill(st.id, S):null, FE=SONG?flowEnds(S, ENG.songN, ENG.gkLeft>1, !!band, segued, st.id):null, lead=(FE && ['slow','comp','band'].indexOf(FE.open)>=0)?(M===3?4:2):0; if(band) band.set(FE.open, ENG.songN, lead);
  const PL=SONG?songPlan(st.id, M, beat, r, lead, FE.end, FE.open==='hook'):null; ENG.song=PL?Object.assign(PL, {when:when, id:st.id}):null; const MP=PL?motPlan(st.id, M, pb, DNA, ENG.songN):null;
  const form=PL?PL.form:idPick(r, I.forms); const maxBeats=PL?1e9:Math.floor(I.maxSec/beat); const lib={}; const notes=[], acc=[]; let barB=PL?PL.lead*M:0; const ARC=RULES.song.arc;
  const swing=(st.id==='jazz'||(st.id==='lofi'&&(PL?ENG.gkRun%2:r()<0.5)))?0.14:0, late=(st.id==='lofi')?0.03:0; const vel0=IR.v[0]+Math.floor(r()*6), vel1=IR.v[1];
  let accT=(inst==='피아노')?((st.id==='classic'||st.id==='baroque')?'alberti':(st.id==='romantic'||st.id==='anime'||st.id==='cinematic')?'anime':(st.id==='newage'||st.id==='minimal')?'newage':(st.id==='chorale')?'block':(['jazz','bossa','citypop','lofi','blues','ballad','soul','disco'].indexOf(st.id)>=0)?'shell':idPick(r,['anime','newage','block','none'])):
    (inst==='아코디언')?(st.id==='tango'?'none':idPick(r,['dyad','none'])):(inst==='일렉피아노'||inst==='비브라폰'||inst==='일렉기타'||inst==='오르간')?((['jazz','bossa','citypop','lofi','blues','soul','disco'].indexOf(st.id)>=0)?'shell':idPick(r,['dyad','dyad','none'])):(inst==='가야금'||inst==='고토')?idPick(r,['roll','none']):(inst==='하프' && st.id!=='arp')?'harparp':(inst==='나일론기타'||inst==='통기타')?idPick(r,['finger','finger','none']):'none';
  if(M===3 && ['alberti','anime','newage','finger','shell','dyad','block','harparp'].indexOf(accT)>=0) accT='oompah';   /* 세 박은 쿵 짝 짝 */
  const CP=(PL && accT==='none')?songComp(st.id, inst):null; if(CP) accT=CP[1]; const AC=CP?RULES.melody.note[CP[0]]:C, AR=CP?(I.inst[CP[0]]||IR):IR;   /* 받침을 맡는 악기 */
  const wasNext=ENG.chordNext; if(!PL) chordPin(S, when, M*beat, when+I.maxSec+12);
  const tonPc=K;
  const sing=function(ph, barB, off, arc, len, close, tonic){ ph.forEach(function(n){ const bt=barB+n.b, t=when+bt*beat; let i=Math.max(lo, Math.min(hi, center+off+n.deg)); let m=Sx[i]; const pcs=idChordPcs(idChordAt(t, S.place));
      const strong=(Math.abs(n.b-Math.round(n.b))<1e-6 && Math.round(n.b)%(M===3?3:2)===0)||n.d>=1.5||n.end; const safe=function(x){ const pc=((x%12)+12)%12; return pcs.indexOf(pc)>=0 || !pcs.some(function(q){ return idSemi(q,pc); }); };
      if(D.arp || (strong && pcs.indexOf(m%12)<0)){ let best=m, bd=99; for(let j=Math.max(lo,i-3); j<=Math.min(hi,i+3); j++){ if(pcs.indexOf(Sx[j]%12)<0) continue; const dd=Math.abs(j-i); if(dd<bd){ bd=dd; best=Sx[j]; } } m=best; }
      if(!safe(m)){ for(let j=1;j<4;j++){ if(i+j<=hi && safe(Sx[i+j])){ m=Sx[i+j]; break; } if(i-j>=lo && safe(Sx[i-j])){ m=Sx[i-j]; break; } } }
      if(n.end){ const tg=tonic?[tonPc]:close?[tonPc, pcs[0]]:pcs; let best=m, bd=99; Sx.forEach(function(x){ if(x<IR.lo||x>IR.hi) return; if(tg.indexOf(x%12)<0 || !safe(x)) return; const dd=Math.abs(x-m); if(dd<bd){ bd=dd; best=x; } }); m=best; }
      let bb=bt+late; if(swing && Math.abs((n.b%1)-0.5)<1e-6) bb=bt+swing+late;
      const pos=n.b/len; const v=Math.round((vel0+(vel1-vel0)*(0.35+0.65*Math.sin(Math.PI*pos))+(strong?3:0))*arc+(r()*4-2)); const du=Math.max(0.15, n.d*(D.short||0.96));
      if(!noOrn && D.orn==='sigim' && n.d>=1.5 && r()<0.45*DNA.orn){ const up=Sx[Math.min(Sx.length-1, idx(m)+1)]; if(safe(up)) notes.push({b:bb-0.14, d:0.13, m:up, v:v-8, orn:true}); }
      if(!noOrn && D.orn==='turn' && n.d>=1 && r()<0.25*DNA.orn){ const up=Sx[Math.min(Sx.length-1, idx(m)+1)]; if(safe(up)){ notes.push({b:bb, d:0.12, m:m, v:v}); notes.push({b:bb+0.125, d:0.12, m:up, v:v-6}); notes.push({b:bb+0.25, d:du-0.25, m:m, v:v-2}); return; } }
      if(SP && !strong && !n.end && n.d<1 && r()>SP.keep){ if(notes.length && !notes[notes.length-1].orn) notes[notes.length-1].d+=du; return; }
      notes.push({b:bb, d:du, m:m, v:v, end:!!n.end, strong:strong});
      if(!CP && D.orn==='oct' && (inst==='피아노'||inst==='하프') && pos>0.45 && pos<0.8 && n.d>=1 && m-12>=(C?C.lo:48) && r()<0.6*DNA.orn) acc.push({b:bb+0.01, d:du, m:m-12, v:v-12});
      if(!noOrn && D.orn==='slide' && n.d>=1 && r()<0.3*DNA.orn){ const dn=Sx[Math.max(0, idx(m)-1)]; if(safe(dn)) notes.push({b:bb-0.1, d:0.09, m:dn, v:v-10, orn:true}); } }); };
  /* 반주(같은 악기나 받침 악기, 여리게) */
  /* 화음 한 번 짚기(첫머리, 맺음) */
  const hit=function(b, d, v, deg){ if(accT==='none') return; const pe=idChordPcs(deg), fl=Math.max(40, AC?AC.lo:40); let m0=fl; while(((m0%12)+12)%12!==pe[0]) m0++; const a0=acc.length; [m0, m0+((pe[2]-pe[0]+12)%12), m0+12, m0+12+((pe[1]-pe[0]+12)%12)].forEach(function(mm, j){ acc.push({b:b+j*(d>=2?0.03:0.012), d:d, m:mm, v:v}); }); if(!CP || inst!=='첼로') songUnder(acc, a0, notes, fl); songClear(acc, a0, notes); };
  const back=function(from, n, barB, arc, lastF){ for(let bb=from; bb<from+n; bb++){ if(PL && lastF && bb===PL.landBar){ hit(bb*M, M, PL.end==='build'?36:32, PL.ch[bb]); continue; } const a0=acc.length; const t=when+bb*M*beat; const deg=idChordAt(t, S.place); const pcs=idChordPcs(deg); const sc=RULES.harmony.modes[ENG.mode||'major'].sc; const rt=pcs[0];
      const floor=Math.max(40, AC?AC.lo:40); let R0=floor+((rt-floor)%12+12)%12; const CT=[]; for(let mm=R0; mm<=R0+19; mm++) if(pcs.indexOf(mm%12)>=0) CT.push(mm); const B4=bb*M;
      if(accT==='anime'){ [CT[0],CT[2]||CT[1],CT[3]||CT[0]+12,CT[4]||CT[1]+12,CT[3]||CT[0]+12,CT[2]||CT[1],CT[1],CT[2]||CT[1]].forEach(function(mm,j){ acc.push({b:B4+j*0.5, d:0.9, m:mm, v:32+(j===0?6:0)+Math.floor(r()*4)}); }); }
      else if(accT==='newage'){ const q=[CT[0],CT[2]||CT[1],CT[3]||CT[0]+12,CT[2]||CT[1]]; for(let j=0;j<8;j++) acc.push({b:B4+j*0.5, d:0.45, m:q[j%4], v:30+(j%4===0?5:0)}); }
      else if(accT==='block' && ((bb-barB/M)%2===0||PL)){ [CT[0],CT[1],CT[2]].forEach(function(mm,j){ if(mm) acc.push({b:B4+j*0.02, d:7.8, m:mm, v:30}); }); }
      else if(accT==='dyad' && ((bb-barB/M)%2===0||PL)){ CT.filter(function(x){ return x>=55 && x<=70; }).slice(0,2).forEach(function(mm,j){ acc.push({b:B4+j*0.03, d:7.6, m:mm, v:28}); }); }
      else if(accT==='shell'){ const th=(K+sc[(deg+2)%7])%12, sv=(K+sc[(deg+6)%7])%12; const two=[]; for(let mm=55;mm<=70 && two.length<2;mm++) if(mm%12===th||mm%12===sv) two.push(mm); const pat=(st.id==='bossa'||st.id==='citypop'||st.id==='disco')?[0,1.5,2.5]:(st.id==='jazz')?[0,2.5]:(st.id==='soul')?[0,1.75,2.5]:[0]; pat.forEach(function(x){ two.forEach(function(mm,j){ acc.push({b:B4+x+j*0.02, d:Math.min(1.4,4-x), m:mm, v:28+(x===0?4:0)}); }); }); if(CT[0]) acc.push({b:B4, d:3.6, m:CT[0], v:30}); }
      else if(accT==='alberti'){ const l3=CT[0], md=CT[2]||CT[1]+7, up=(CT[1]+12<=CT[0]+19)?CT[1]+12:CT[1]; [l3,md,up,md,l3,md,up,md].forEach(function(mm,j){ acc.push({b:B4+j*0.5, d:0.45, m:mm, v:28+(j%4===0?5:0)}); }); }
      else if(accT==='harparp' && ((bb-barB/M)%2===0||PL)){ CT.concat(CT.map(function(x){ return x+12; })).filter(function(x){ return x>=AR.lo-6 && x<=AR.lo+18; }).slice(0,6).forEach(function(mm,j){ acc.push({b:B4+j*0.33, d:3, m:mm, v:30+j}); }); }
      else if(accT==='finger'){ const h3=CT.filter(function(x){ return x>=52; }).slice(0,3); [CT[0]].concat(h3).concat(h3.slice(0,2).reverse()).concat([CT[2]||CT[1]]).forEach(function(mm,j){ if(mm) acc.push({b:B4+j*0.5, d:j===0?1.8:0.9, m:mm, v:j===0?36:30}); }); }
      else if(accT==='roll' && bb*M===barB){ [CT[0]+12,CT[1]+12,CT[2]+12].forEach(function(mm,j){ if(mm>=IR.lo-12) acc.push({b:B4+j*0.3, d:2.5, m:mm, v:34-j*3}); }); }
      else if(accT==='oompah'){ const u=CT.filter(function(x){ return x>=55 && x<=74; }).slice(0,3); if(CT[0]) acc.push({b:B4, d:M*0.9, m:CT[0], v:34, lh:true}); [1,2].forEach(function(x){ u.forEach(function(mm,j){ acc.push({b:B4+x+j*0.01, d:0.7, m:mm, v:27-x}); }); }); }
      /* 한 마디치 손질: 마디를 넘는 음은 빼고, 스윙은 선율과 같은 만큼, 리듬이 들어온 뒤에는 낮은 뿌리를 베이스에게 맡김 */
      const on=band && bb>=band.from(PL); for(let q=a0;q<acc.length;q++){ const n=acc[q], f=n.b-B4; if(f>=M-1e-6 || (on && n.m<=CT[0] && (f<0.01 || n.lh))){ acc.splice(q--,1); continue; } n.d=Math.min(n.d, (M-f)*(PL?1:2)); if(swing && Math.abs((f%1)-0.5)<0.07) n.b+=swing; n.v=Math.round(n.v*arc); } if(PL){ if(!CP || inst!=='첼로') songUnder(acc, a0, notes, AC?AC.lo:40); } songClear(acc, a0, notes); } };
  /* 시작 꼴: 느린 동기(첫 마디를 두 배로 늘여 화음 위에 홀로), 받침 먼저, 리듬 먼저 */
  if(PL && PL.lead){ if(FE.open==='slow'){ lib.A=lib.A||(MP&&MP.A)||idGen(st.id, pb, DNA); const L=PL.lead*M, sl=lib.A.filter(function(n){ return n.b*2<L-0.5; }).map(function(n){ return {b:n.b*2, d:Math.min(n.d*2, L-0.5-n.b*2), deg:n.deg}; }); if(sl.length){ sl[sl.length-1].d=Math.max(sl[sl.length-1].d, Math.min(3, L-0.5-sl[sl.length-1].b)); sing(sl, 0, 0, 0.84, L, false, false); } for(let x=0;x<PL.lead;x++) if(M===4 || x%2===0) hit(x*M, M===4?M:M*2, 27, PL.ch[x]); } else if(FE.open==='comp') back(0, PL.lead, 0, 0.9, false); }
  for(let fi=0; fi<form.length; fi++){ if(barB+pb*M>maxBeats && fi>=2) break; const L=form[fi], head=L[0], lastF=(fi===form.length-1), arc=PL?(ARC[L]||1):1; let ph;
    if(!lib[head]){ lib[head]=(MP&&MP[head])||idGen(st.id, pb, DNA); ph=lib[head]; if(PL&&lastF) ph=ph.slice(); } else ph=(!PL&&(D.gen==='cell'||D.gen==='seq'))?idGen(st.id, pb, DNA):idVary(lib[head], (PL&&lastF)?'same':idPick(r, PL?['tail','echo','rhy','tail','seq']:['seq','tail','echo','rhy','inv','tail','seq']), pb, M); if(PL && lastF && PL.end!=='segue') ph=songClose(ph, pb, M);
    const off=(head==='B'?2:head==='C'?-1:0)+(D.gen==='seq'?2:0); const closingForm=lastF||(barB+2*pb*M>maxBeats);
    sing(ph, barB, off, arc, pb*M, PL?lastF:(fi%2===1||closingForm), PL&&lastF&&PL.end!=='segue');
    if(!SP) songUnstick(notes, Sx, when, beat, st.id==='hook'?4:3, IR.lo, IR.hi, S.place);
    back(barB/M, pb, barB, arc, lastF);
    barB+=pb*M; }
  /* 맺음 꼴 */
  if(PL){ motKeep(st.id, M, pb, lib, MP, inst); if(PL.tail){ const t0=PL.landBar+1, H=motHead(lib.A||lib.B, M), hp=H.length?H[0].deg:0; const ho=(lib.A?0:2);
      if(PL.end==='strip'){ const e1=H.length>1?H:[{b:0,d:M,deg:0}]; sing(e1, t0*M, ho, 0.8, M, false, false); const tl=e1[e1.length-1]; sing([{b:M===3?0:1, d:M-(M===3?0.5:1.5), deg:tl.deg+idPick(r,[1,2,-2,4])}], (t0+1)*M, ho, 0.72, M, false, false); sing([{b:0, d:M, deg:hp, end:true}], (t0+2)*M, 0, 0.7, M, true, true); [3,0,0].forEach(function(dg, x){ hit((t0+x)*M, M, 30-x*3, PL.ch[t0+x]); }); }
      else { /* 꼭대기 으뜸음까지 한 칸씩 올라감 */ let top=-1; for(let i=lo;i<=hi;i++) if(((Sx[i]%12)+12)%12===((tonPc%12)+12)%12 && i<=center+8) top=i; if(top<0) top=center; const up=top-center, u0=notes.length; sing([{b:0, d:M-0.25, deg:up-5}], t0*M, 0, 1.05, M, false, false); const q=[]; for(let x=0;x<M;x++) q.push({b:x, d:0.9, deg:up-3-M+1+x}); sing(q, (t0+1)*M, 0, 1.06, M, false, false); const e8=[]; for(let x=0;x<(M===4?4:2);x++) e8.push({b:x*0.5, d:0.45, deg:up-(M===4?4:2)+x}); sing(e8, (t0+2)*M, 0, 1.1, M, false, false); songUnstick(notes.slice(u0), Sx, when, beat, 1, IR.lo, IR.hi, S.place); sing([{b:0, d:M, deg:up, end:true}], (t0+3)*M, 0, 1.1, M, true, true);
        hit(t0*M, M, 35, PL.ch[t0]); for(let x=0;x<M;x++) hit((t0+1)*M+x, 0.85, 31+x*2, PL.ch[t0+1]); for(let x=0;x<(M===4?4:2);x++) hit((t0+2)*M+x*0.5, 0.42, 36+x, PL.ch[t0+2]); hit((t0+3)*M, M, 42, PL.ch[t0+3]); }
      barB=PL.bars*M; } }
  let barW=barB; if(SP && SP.ma){ /* 사이(間): 박 자리를 고르지 않게 다시 놓음 */ const U=function(a){ return a[0]+(a[1]-a[0])*r(); }; const M=notes.filter(function(n){ return !n.orn; }).sort(function(a,z){ return a.b-z.b; }); const K2=[];
    const pick=function(i){ const n=M[i]; if(!n || n.strong || n.end || n.d>=1) return false; for(let j=i+1;j<M.length && M[j].b-n.b<=2;j++){ if(M[j].strong||M[j].end) return true; if(M[j].d>=1) return false; } return false; };
    if(M.length){ let nb=M[0].b; K2.push([M[0].b, nb]); for(let i=1;i<M.length;i++){ const p=M[i-1], c=M[i], dl=c.b-p.b; let f=1, add=0; if(p.end) add=U(SP.maEnd); else if(p.strong||p.d>=1.5) add=U(SP.ma)*(pick(i)?1:0.5); if(pick(i-1)){ f=SP.rush; p.v=Math.max(20,p.v-5); } if((c.strong||c.end) && pick(i-1)){ add+=U(SP.hes); c.v=Math.min(110,c.v+5); } nb+=dl*f+add; K2.push([c.b, nb]); }
      const W=function(b){ if(b<=K2[0][0]) return b; for(let i=1;i<K2.length;i++){ if(b<=K2[i][0]){ const a=K2[i-1], z=K2[i]; return a[1]+(b-a[0])*(z[0]>a[0]?(z[1]-a[1])/(z[0]-a[0]):1); } } const l=K2[K2.length-1]; return l[1]+(b-l[0]); };
      notes.forEach(function(n){ if(n.orn){ let ref=null; M.forEach(function(q){ if(q.b>=n.b-1e-6 && (ref===null||q.b<ref)) ref=q.b; }); n.ref=(ref===null?n.b:ref); } }); notes.forEach(function(n){ if(n.orn){ n.b=W(n.ref)-(n.ref-n.b); return; } const e=W(n.b+n.d); n.b=W(n.b); n.d=Math.max(0.15, e-n.b); }); acc.forEach(function(n){ n.b=W(n.b); }); barW=W(barB);
      /* 긴 사이 뒤 센박은 짧게 몰아 달려 들어가는 두세 음(위나 아래에서 한 칸씩)으로 맞이함 */ if(SP.run){ const sp=SP.runSp/beat; const add=[]; for(let i=1;i<M.length;i++){ const p=M[i-1], c=M[i]; if(!(c.strong||c.end||c.d>=1.5)) continue; const gap=c.b-(p.b); const k=(r()<0.6)?2:3; if(gap<(k+2)*sp+0.8 || r()>SP.run) continue; const ci=idx(c.m), dir=(r()<0.5)?-1:1;
        for(let q=k;q>=1;q--){ const mm=Sx[Math.max(lo, Math.min(hi, ci+dir*q))]; if(mm===c.m) continue; const tq=q*sp*(1+0.12*(q-1)); add.push({b:c.b-tq, d:Math.max(0.15, tq), m:mm, v:Math.max(20, c.v-6-3*q), run:true}); } }
        add.forEach(function(n){ notes.push(n); }); notes.sort(function(a,z){ return a.b-z.b; }); } } }
  if(PL){ notes.forEach(function(n){ const e=PL.W(n.b+n.d); n.b=PL.W(n.b); n.d=e-n.b; }); acc.forEach(function(n){ const e=PL.W(n.b+n.d); n.b=PL.W(n.b); n.d=e-n.b; }); barW=PL.W(barB); }
  const lenS=barW*beat; const out2=[]; if(!PL){ if(ENG.chordGrid) ENG.chordGrid.end=when+lenS; else if(RULES.harmony.prog.places.indexOf(S.place)>=0 && ENG.chordNext===when+I.maxSec+12) ENG.chordNext=Math.max(wasNext||0, when+lenS); }
  if(C && C.leg){ /* 이어 부르는 악기: 쉼(0.25박 넘게)이나 9초 넘는 줄에서 숨 */ const N=notes.filter(function(n){ return !n.orn; }).sort(function(a,z){ return a.b-z.b; }); const lines=[]; let cur=null; const LG=RULES.legato, GAP=LG.breathGap[inst]||0.5;
    N.forEach(function(n, k){ const t=when+n.b*beat; if(!cur || t-(cur.lastEnd)>0.25*beat || t-cur.t0>9){ if(cur){ cur.end=Math.max(cur.ev[cur.ev.length-1].t+0.4, Math.min(cur.lastEnd, t-GAP)); lines.push(cur); } cur={ev:[], t0:t, lastEnd:t}; } cur.ev.push({t:t, m:n.m, v:n.v/110, art:(n.end && r()<0.25)?'bdown':(n.strong && n.d*beat>0.8 && r()<0.15)?'bup':''}); cur.lastEnd=t+n.d*beat; });
    if(cur){ cur.end=cur.lastEnd; lines.push(cur); } if(ENG.trace) lines.forEach(function(l){ l.ev.forEach(function(e, k){ ENG.trace.push({i:inst, m:e.m, t:e.t, d:((l.ev[k+1]&&l.ev[k+1].t)||l.end)-e.t, v:e.v, g:gainDb}); }); }); else legRender(inst, lines, when, out, gainDb); }
  else { const rel=I.rel[inst]; const NR=noteRange(inst); notes.concat(CP?[]:acc.map(function(a){ a.acc=true; return a; })).filter(function(n){ return n.m>=NR.lo-2 && n.m<=NR.hi+2; }).forEach(function(n){ const t=Math.max(when, when+n.b*beat); playNote(inst, n.m, n.v/110, t, out, gainDb+(n.acc?-3:0), rel?Math.max(0.12, n.d*beat):(PL?songDamp(n, when, beat):0), rel||(PL?0.5:rel)); }); }
  if(CP){ const rel=I.rel[CP[0]], NR=noteRange(CP[0]); acc.forEach(function(n){ n.acc=true; if(n.m<NR.lo-2 || n.m>NR.hi+2) return; playNote(CP[0], n.m, n.v/110, Math.max(when, when+n.b*beat), out, gainDb+RULES.song.compDb+(RULES.song.compTrim[CP[0]]||0), rel?Math.max(0.12, n.d*beat):songDamp(n, when, beat), rel||0.5); }); }
  if(S.rhythm && !SP) try{ bandPlay(st.id, when, beat, Math.round(barB/M), S, gainDb, swing, inst, band); }catch(err){ ENG.errs=(ENG.errs||[]).concat(['리듬 '+err]).slice(-10); }
  if(ENG.trace) ENG.dbg={M:M, bars:Math.round(barB/M), beat:beat, when:when, swing:swing, late:late, secs:PL?PL.secs:form.slice(0,Math.round(barB/(pb*M))).map(function(n,i){ return {n:n, b:i*pb, bars:pb}; }), ch:PL?PL.ch:null, lead:PL?PL.lead:0, open:FE?FE.open:null, endT:FE?FE.end:null, how:MP?MP.how:null, n:MP?MP.n:0, landBar:PL?PL.landBar:null, tail:PL?PL.tail:0, lenS:lenS, warp:PL?Array.from({length:(barB)*4+1}, function(x, q){ return PL.W(q/4); }):null, mel:notes.filter(function(n){ return !n.acc && !n.orn; }).map(function(n){ return {b:n.b, d:n.d, m:n.m, v:n.v, end:!!n.end}; }), comp:CP?CP[0]:null, acc:acc.map(function(n){ return {b:n.b, d:n.d, m:n.m, v:n.v}; })};
  ENG.lastPhrase={inst:inst, id:st.id, ko:D.ko, bpm:Math.round(st.bpm*(SP?SP.bpm:1)), form:form.slice(0, Math.round((barB-(PL?PL.lead*M:0))/(pb*M))).join(' '), when:when, n:notes.length, acc:accT, comp:CP?CP[0]:null, ch:PL?PL.ch.join(' '):null, slot:st.slot, open:FE?RULES.opening.ko[FE.open]:null, end:FE?RULES.ending.ko[FE.end]:null, link:MP?MP.how:null, ioi:notes.filter(function(n){ return !n.orn; }).map(function(n){ return n.b*beat; }).sort(function(a,z){ return a-z; }).map(function(t,i,A){ return i?t-A[i-1]:null; }).slice(1)};
  if(ENG.dusk && PL) ENG.dusk.i++; if(PL && FE.end==='segue'){ ENG.segAt=when+lenS; ENG.segN=(ENG.segN||0)+1; return lenS-1; }   /* 이어지는 곡: 다음 곡이 바로 다음 마디 첫 박 */
  return lenS+1.5+(SP?SP.rest:0); }
