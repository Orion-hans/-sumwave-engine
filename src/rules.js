/* 숨웨이브 엔진 규칙. 이 표 하나가 엔진의 판단과 규칙표 문서의 원본. 숫자는 모두 시작 값(형 귀와 현장에서 고침). */
const RULES={
  site:{name:'BIFC2', lat:35.146, lon:129.066},
  xfadeSec:150,          /* 모든 전환 2~3분 */
  weatherHoldMin:20,     /* 같은 날씨가 이만큼 이어져야 바꿈 */
  order:['시간대가 역할과 크기를 정함','날씨가 바탕 소리를 정함','절기가 신호음 후보를 정함','비, 눈, 강풍은 절기 신호음을 덮음','빛은 밝기(고음)만 바꿈','붐빔은 크기와 신호음 수만 바꿈'],
  modes:[
    {id:'in',   ko:'출근', from:'08:30', to:'09:10', role:'signal', why:'하루를 여는 자리. 톡 튀는 소리로 시간을 알림'},
    {id:'work', ko:'업무', from:'09:10', to:'11:50', role:'mask',   why:'고르게 흐르는 소리로 말소리를 덮음. 튀는 소리는 주의를 끌어서 뺌'},
    {id:'lunch',ko:'점심', from:'11:50', to:'13:10', role:'signal', why:'쉬는 시간이 왔음을 알리고, 그 뒤에는 고른 소리 위에 가끔'},
    {id:'work', ko:'업무', from:'13:10', to:'17:50', role:'mask',   why:'오전 업무와 같음'},
    {id:'out',  ko:'퇴근', from:'17:50', to:'18:30', role:'signal', why:'하루를 닫는 자리'}],
  night:{id:'night', ko:'야간', role:'off', why:'사람이 없는 시간. 정지'},
  /* 쉬는 날: 공용공간만 끔(룸은 세션을 틀면 돎). 공휴일은 우주항공청 월력요항 기준, 대체공휴일과 선거일 포함 */
  calendar:{ weekendOff:true, holidayOff:true, eventOff:true,
    holidays:{
      '2026-01-01':'1월 1일','2026-02-16':'설날 연휴','2026-02-17':'설날','2026-02-18':'설날 연휴','2026-03-01':'삼일절','2026-03-02':'대체공휴일(삼일절)',
      '2026-05-01':'노동절','2026-05-05':'어린이날','2026-05-24':'부처님오신날','2026-05-25':'대체공휴일(부처님오신날)','2026-06-03':'지방선거일','2026-06-06':'현충일',
      '2026-07-17':'제헌절','2026-08-15':'광복절','2026-08-17':'대체공휴일(광복절)','2026-09-24':'추석 연휴','2026-09-25':'추석','2026-09-26':'추석 연휴',
      '2026-10-03':'개천절','2026-10-05':'대체공휴일(개천절)','2026-10-09':'한글날','2026-12-25':'성탄절',
      '2027-01-01':'1월 1일','2027-02-06':'설날 연휴','2027-02-07':'설날','2027-02-08':'설날 연휴','2027-02-09':'대체공휴일(설날)','2027-03-01':'삼일절',
      '2027-05-01':'노동절','2027-05-03':'대체공휴일(노동절)','2027-05-05':'어린이날','2027-05-13':'부처님오신날','2027-06-06':'현충일',
      '2027-07-17':'제헌절','2027-07-19':'대체공휴일(제헌절)','2027-08-15':'광복절','2027-08-16':'대체공휴일(광복절)','2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴',
      '2027-10-03':'개천절','2027-10-04':'대체공휴일(개천절)','2027-10-09':'한글날','2027-10-11':'대체공휴일(한글날)','2027-12-25':'성탄절','2027-12-27':'대체공휴일(성탄절)'},
    years:[2026,2027],
    why:'주말과 공휴일은 사람이 적어서, 1층 공연 날은 공연 소리와 겹쳐서 공용공간 소리를 끔. 임시공휴일과 2028년부터의 공휴일은 공연 날처럼 관리자가 적음'},
  /* 목표 크기 dBA. 붐빔: 한산, 보통, 혼잡 */
  level:{mask:{quiet:42, normal:43.5, busy:45}, signal:{quiet:41, normal:42, busy:43}, cap:48, sigOverBed:3,
    why:'열린 사무실 마스킹 상한 48 dBA(WELL) 아래. 신호 시간에는 바탕을 조금 내려 신호음이 덜 커도 들리게'},
  /* 신호음 수(1분에 몇 번) */
  density:{ in:{from:6, to:3}, lunch:{headMin:5, head:5, rest:1}, out:{from:4, to:4}, work:{from:0, to:0},
    crowd:{quiet:0.6, normal:1, busy:0.7}, why:'출근은 진하게 시작해 옅어짐. 점심은 처음 5분만 진하게. 한산하면 소리가 도드라져서 줄이고, 혼잡하면 고른 소리 비중을 높이려고 줄임'},
  /* 날씨: 바탕 소리 섞는 비(dB), 고음 상한, 신호음 */
  weather:{
    clear:{ko:'맑음', mask:{water:0, wind:-10}, tone:20000, sig:null, sigMul:1, why:'물소리가 말소리 대역을 가장 고르게 덮음. 바람은 얇게 얹는 결'},
    cloudy:{ko:'흐림', mask:{water:0, wind:-12}, tone:7000, sig:null, sigMul:0.5, why:'고음을 덜어 톤을 낮춤. 새소리는 반으로'},
    rain:{ko:'비', mask:{rain:0, water:-12}, tone:20000, sig:[['drip',3]], sigSummer:[['drip',2],['frog',1]], sigMul:1, why:'빗소리도 고르게 덮는 소리라 바탕을 바꿔도 가리는 힘이 남음'},
    snow:{ko:'눈', mask:{snowwind:-4, water:-5}, tone:9000, sig:[['snowstep',1]], sigMul:0.6, why:'바람만으로는 말소리를 못 가려서 물소리 바탕을 아래에 남김'},
    wind:{ko:'강풍', mask:{wind:-3, water:-3}, tone:20000, sig:[['leaves',2],['breeze',1]], sigMul:1, minWind:8, why:'바람 층을 키우되 물소리 바탕은 남김. 풍속 8 m/s 부터'}},
  /* 빛: 일출 일몰 기준. 고음 상한만 바꿈 */
  light:{
    dawn:{ko:'새벽', tone:12000, why:'일출 앞뒤 30분. 고요한 바탕'},
    day:{ko:'낮', tone:20000, why:'밝고 또렷한 결'},
    dusk:{ko:'해질녘', tone:9000, birdMul:0.5, addInsect:true, why:'일몰 앞뒤 30분. 새소리 잦아들고 풀벌레'},
    night:{ko:'밤', tone:5500, birdMul:0, why:'일몰 30분 뒤부터. 낮고 어두운 톤'}},
  /* 절기 묶음 여섯: 신호음 후보와 무게 */
  terms:['입춘','우수','경칩','춘분','청명','곡우','입하','소만','망종','하지','소서','대서','입추','처서','백로','추분','한로','상강','입동','소설','대설','동지','소한','대한'],
  groups:[
    {ko:'입춘 우수 경칩 춘분', sig:[['drip',2],['bird',2],['frog',1]], insect:null, summer:false},
    {ko:'청명 곡우 입하 소만', sig:[['bird',3],['brook',2]], insect:null, summer:false},
    {ko:'망종 하지 소서 대서', sig:[['brook',2],['frog',2],['shower',1]], insect:'insect', summer:true},
    {ko:'입추 처서 백로 추분', sig:[['insect',3],['breeze',1]], insect:'insect', summer:true},
    {ko:'한로 상강 입동 소설', sig:[['cricket',2],['leaves',2],['breeze',1]], insect:'cricket', summer:false},
    {ko:'대설 동지 소한 대한', sig:[['snowstep',1],['breeze',2]], insect:null, summer:false}],
  cats:{bird:'새', frog:'개구리', drip:'물방울', brook:'시냇물', shower:'소나기', insect:'풀벌레', cricket:'귀뚜라미', leaves:'낙엽', breeze:'바람결', snowstep:'눈밟기'},
  masks:{water:'물', rain:'비', wind:'바람', snowwind:'눈바람', fire:'모닥불'},
  fire:{db:-4, why:'손으로 켜는 층. 켜면 바탕 힘의 합에 들어가서 전체 크기는 그대로'},
  chime:{overBed:3, minGapSec:3, why:'정시마다 편종 한 번. 시각을 알리는 가장 또렷한 신호'},
  melody:{insts:['피아노','일렉피아노','하프','나일론기타','통기타','일렉기타','신스플럭','비브라폰','마림바','오르간','아코디언','첼레스타','칼림바','피치카토','플루트','클라리넷','색소폰','고토','첼로','생황','거문고','가야금','양금','편경'], hold:[4,6], ko:{'일렉피아노':'일렉 피아노','나일론기타':'나일론 기타','일렉기타':'일렉 기타','신스플럭':'신스 플럭'}, why:'멜로디는 한 악기로 넷에서 여섯 구절을 이어 가고 그다음 다른 악기로 넘어감. 구절마다 악기가 바뀌면 산만해서',
    /* 치고 뜯는 악기는 음 하나씩 뽑은 음판으로 엔진이 멜로디를 그 자리에서 지음. 음판은 단3도마다 한 음, 여린 것과 센 것 두 겹 */
    step:3, note:{
      '피아노':{lo:48, hi:84, slot:8, vel:[45,80], mlo:62, mhi:81, patch:'Kontakt > Cinematic Studio Piano/CSP Piano'},
      '하프':{lo:48, hi:84, slot:6, vel:[50,90], mlo:60, mhi:84, patch:'Kontakt > Orchestral Essentials/2 Concert Harp'},
      '가야금':{lo:43, hi:79, slot:6, vel:[60,100], mlo:57, mhi:79, patch:'DecentSampler > Gayageum(25strings)', ks:24, cc1:true},
      '거문고':{lo:39, hi:63, slot:6, vel:[60,100], mlo:45, mhi:63, patch:'DecentSampler > Geomungo', ks:24, cc1:true},
      '양금':{lo:55, hi:79, slot:5, vel:[60,100], mlo:62, mhi:81, patch:'DecentSampler > Yanggeum', ks:36, cc1:true},
      /* 2026-12-04 더함(형 "EP좋네. 비브라폰 나일론 기타. 마림바. 고토 추가하자. 첼로도 좋아. 샤쿠하치도", 국악기 향피리 아쟁 산조 편경). 로직 SumwaveMat_Audition 에 숨웨이브_재료_멜로디2.mid 를 가져와 바운스(SumwaveMat_Mel2.wav, 시작 224.0초) */
      '일렉피아노':{lo:48, hi:84, slot:6, vel:[45,80], patch:'SO 플레이 13 건반 Wurlitzer Classic'},
      '비브라폰':{lo:53, hi:89, slot:7, vel:[45,85], patch:'SO 플레이 60 그 밖의 악기 Vibraphone (패치의 Tremolo 효과째)'},
      '마림바':{lo:45, hi:87, slot:5, vel:[45,85], patch:'SO 비트 27 말렛 선율 Marimba'},
      '나일론기타':{lo:43, hi:82, slot:6, vel:[50,85], patch:'SO 플레이 19 기타 선율 Classical Acoustic Guitar'},
      /* 2027-01-01 장르 악기. 로직 SumwaveMat_Genre. 일렉기타는 세기 둘이 같은 녹음(5.5 dB 차이)이라 한 겹. 플럭은 건반보다 한 옥타브 위에서 남(잰 값) */
      '일렉기타':{lo:40, hi:82, slot:6, vel:[92], patch:'SO 플레이 18 기타 Classic Clean'},
      '신스플럭':{lo:48, hi:87, snd:12, slot:4, vel:[55,92], patch:'Warm Intro Plucks'},
      '업라이트':{med:true, lo:28, hi:55, slot:5, vel:[60,96], patch:'SO 플레이 07 베이스 Upright Studio Bass'},
      '브러시':{med:true, keys:[36,37,38,39,40,41,42,44,51], slot:3, vel:[45,90], unp:true, patch:'로직 Studio Brush kit 녹음(킥, 사이드스틱, 탭, 쓸기, 탭 둘, 짧은 쓸기, 하이햇, 하이햇 발, 라이드)'},
      /* 로직 SumwaveMat_Genre2(통기타, 일렉베이스). 세기 둘이 거의 같은 녹음이라(겹침 0.93~1.0) 센 것 한 겹. 통기타 52 는 16센트 낮아 바로잡음. 북은 로직 샘플을 바로 자름 */
      '통기타':{lo:40, hi:82, slot:6, vel:[92], patch:'SO 플레이 18 기타 Steel String Acoustic'},
      '일렉베이스':{med:true, lo:28, hi:55, slot:5, vel:[96], patch:'SO 플레이 07 베이스 Fingerstyle Bass'},
      '린드럼':{med:true, keys:[36,37,38,39,42,46,54,69], slot:2, vel:[45,90], unp:true, patch:'로직 LinnDrum 녹음(킥, 림, 스네어, 손뼉, 하이햇, 연 하이햇, 탬버린, 카바사)'},
      '로파이드럼':{med:true, keys:[36,37,38,42,46], slot:2, vel:[45,90], unp:true, patch:'로직 Lo-Fi Feels Kit 녹음(킥, 림, 스네어, 하이햇, 연 하이햇)'},
      '퍼커션':{med:true, keys:[60,61,62,63,64,70,75], slot:2, vel:[45,90], unp:true, patch:'로직 Percussion 녹음(봉고 높은 것 낮은 것, 콩가 막은 소리 높은 것 낮은 것, 셰이커, 클라베)'},
      /* 로직 SumwaveMat_Genre3. 모두 한 겹, 음정은 잰 만큼 바로잡음(첼레스타 10센트, 칼림바 6~19, 피치카토 9~23). 첼레스타는 건반보다 한 옥타브 위에서 남. 아코디언은 떨림판 둘이 위아래로 10센트쯤 벌어진 제 음색이라 그대로 */
      '오르간':{db:-3, lo:48, hi:84, slot:8, vel:[90], patch:'SO 플레이 14 오르간 Soul Organ'},
      '아코디언':{db:-2.5, lo:53, hi:86, slot:8, vel:[90], patch:'SO 밴드 08 피아노 Polka Accordion'},
      '첼레스타':{lo:60, hi:96, snd:12, slot:5, vel:[90], patch:'SO 원본 플레이 63 Celesta'},
      '칼림바':{lo:48, hi:84, slot:4, vel:[90], patch:'SO 명상 10 민속 악기 선율 African Kalimba'},
      '피치카토':{lo:43, hi:85, slot:3, vel:[90], patch:'SO 플레이 23 현 합주 String Ensemble Pizzicato'},
      /* 2027-01-02 밤 형 "그럼 재료를 더 만들자". 로직 라이브러리 낱소리 녹음(EXS)을 바로 자름. 관악 셋은 이어 붊(leg): 줄 안은 머리를 건너뛰고, 같은 음이 이어지거나 넓게 뛰면 혀로 다시 붊(tg) */
      '플루트':{db:-2, keys:[60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92], lo:60, hi:92, slot:5, vel:[80], leg:true, tg:true, att:0.1, joinOff:0.6, hold:4.2, rel:0.16, noArt:['bup','gup','bdown'], patch:'로직 Flute Solo(z_Legacy Orchestral) 비브라토 긴 음. 느리게 부푸는 머리만 앞당김'},
      '클라리넷':{db:-2.5, keys:[50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86], lo:50, hi:86, slot:5, vel:[80], leg:true, tg:true, att:0.1, joinOff:0.6, hold:4, rel:0.16, noArt:['bup','gup','bdown'], patch:'로직 Clarinet Solo(z_Legacy Orchestral) 긴 음. 머리 앞당김'},
      '색소폰':{db:-3, keys:[44,48,50,52,53,55,57,59,62,64,65,67,69,71,72,74,76], lo:44, hi:76, slot:5, vel:[80], leg:true, tg:true, att:0.08, joinOff:0.5, hold:3.5, rel:0.13, noArt:['gup'], patch:'로직 Tenor Sax(z_Legacy) 긴 음'},
      '금관':{med:true, keys:[46,49,55,58,61,64,67,70,73,76,79], lo:46, hi:79, slot:4, vel:[80], patch:'로직 Funk Horn Section 긴 음(트럼펫 색소폰 트롬본이 옥타브로 겹친 녹음, 높이는 아래 음)'},
      '합창':{med:true, keys:[43,46,49,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80], lo:43, hi:80, slot:6, vel:[80], patch:'로직 Mixed Choir Ah'},
      '뮤트기타':{med:true, keys:[40,43,45,47,48,50,52,55,57,59,60,62,64,67,69,71,72,74,76], lo:40, hi:76, slot:1, vel:[80], patch:'로직 Muted Electric Guitar, 다른 타현 두 벌'},
      '썰매방울':{med:true, keys:[60], slot:2, vel:[45,90], unp:true, patch:'로직 Orchestral Kit Sleigh Bells 여린 것과 센 것'},
      '빈티지드럼':{med:true, keys:[36,37,38,42,46,51], slot:2, vel:[45,90], unp:true, patch:'로직 Seventies Kit 녹음(킥, 사이드스틱, 스네어, 하이햇, 연 하이햇, 라이드). 여린 겹은 여리게 친 녹음'},
      '고토':{lo:55, hi:82, slot:6, vel:[50,90], skip:[55], patch:'Japanese Koto (로직 라이브러리 그대로, SO 패치 없음). 55 는 기음이 옥타브보다 28 dB 작아 한 옥타브 위로 들려 안 씀'},
      /* 2026-12-04 16:36 형 "향피리 샤쿠하치, 아쟁산조는 다 빼야겠어. 첼로의 밴딩같이 위로 올라가는 그런 소리는 빼야겠어": 세 악기 뺌, 첼로 noArt(밑에서 올려 꺾기 bup, 위에서 꾸며 내리기 gup 안 씀) */
      /* 이어 부르는 악기: 두 반음마다, 겹 0 곧은 소리, 겹 1 떠는 소리(첼로 CC14 70 은 떨림 표준편차 3~5 센트, 향피리 38 Vibrato 는 22~65 센트에 가운데가 20~55 센트 낮음, 아쟁 40 Vibrato 는 37~70 센트. 샤쿠하치는 두 겹이 같음. 잰 값 _작업/tunemel.json). att 는 이어 부를 때 건너뛰는 음 머리(그 자리 크기가 버티는 크기와 2 dB 안: 첼로 활 부풀림 0.7초, 아쟁 활 머리 강세 +8 dB 가 1.2초에 가라앉음, 2026-12-04 잼), joinOff 는 긴 음을 이어 붙일 때 표본 안 시작점, hold 는 한 표본으로 버티는 길이 */
      '첼로':{lo:36, hi:72, step:2, slot:5, vel:[80,80], leg:true, att:0.7, joinOff:0.8, noArt:['bup','gup'], hold:2.9, rel:0.6, patch:'SO 플레이 30 첼로 선율 스트라디바리 (Stradivari Cello, 키스위치 12 Virtuoso)'},
      /* 핸드팬은 리프레시룸 것. 반음마다 한 음, 한 겹 */
      /* 로비가 지어 트는 음악의 받침: 한 겹, 길게 끄는 음 */
      '패드':{lo:38, hi:74, slot:12, vel:[80], patch:'SO 중후 02 호흡 패드 (Warm Synth Pad)'},
      '현':{lo:43, hi:79, slot:12, vel:[80], patch:'SO 플레이 23 현 합주 현 아르코', cc1:true},
      '베이스':{lo:28, hi:52, slot:10, vel:[80], patch:'SO 밴드 07 콘트라베이스 현 아르코', cc1:true},
      '싱잉볼':{lo:48, hi:62, slot:12, vel:[70], patch:'SO 공통 14 싱잉볼 (Tibetan Singing Bowls)'},
      '풍경':{lo:79, hi:91, slot:6, vel:[60], patch:'SO 공통 20 풍경 (Mellow Chimes)'},
      '팀파니':{lo:40, hi:54, slot:7, vel:[70], patch:'SO 공통 28 낮은 울림 (Timpani)'},
      '별빛종':{lo:76, hi:91, slot:6, vel:[60], patch:'SO 공통 15 별빛 종 (Gentle Sine Bells)'},
      '방향':{lo:84, hi:96, slot:6, vel:[70], patch:'SO 공통 30 방향 (DecentSampler > Banghyang)'},
      '편종':{lo:60, hi:72, slot:8, vel:[90], patch:'SO 플레이 56 싱잉볼 편종 (DecentSampler > Pyeonjong)'},
      '핸드팬':{keys:[57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96], lo:57, hi:96, slot:7, vel:[72], mlo:57, mhi:84, patch:'SO 공통 06 핸드팬', ks:36, cc11:true},
      /* 명상 악기 음판(로직 SumwaveMat_Pts). snd 는 건반보다 실제로 나는 높이(잰 값), at 은 칸마다 잰 높이(가장 센 부분음) */
      '가야금농현':{lo:43, hi:79, slot:6, vel:[80], patch:'SO 공통 26 가야금 농현', ks:26, cc1:true},
      '거문고농현':{lo:39, hi:63, slot:6, vel:[80], patch:'SO 공통 27 거문고 농현', ks:26, cc1:true},
      '양금트릴':{lo:55, hi:79, slot:5, vel:[80], patch:'SO 공통 07 양금 트릴', ks:40, cc1:true},
      '생황':{lo:69, hi:90, slot:7, vel:[80], mlo:69, mhi:86, patch:'SO 공통 11 생황', ks:60},
      '핸드팬탁':{keys:[57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96], snd:-12, slot:3, vel:[60], patch:'SO 공통 16 핸드팬 탁', ks:36, cc11:true},
      '편경':{med:true, lo:48, hi:60, slot:8, vel:[80], snd:24, patch:'SO 공통 49 편경 멜로디', cc1:true},
      '띵샤':{med:true, keys:[72], slot:8, vel:[80], unp:true, patch:'SO 적당 10 띵샤 신호'},
      '범종':{med:true, lo:33, hi:48, slot:14, vel:[90], patch:'SO 중후 10 띵샤 신호 (Cathedral Bells)'},
      '목탁':{med:true, keys:[77], slot:3, vel:[40,70,100], unp:true, patch:'SO 공통 46 Blocks & Bells Performance'},
      '싱잉볼울림':{med:true, lo:48, hi:72, slot:14, vel:[80], at:[78.3,81.3,91.9,75.9,78.9,91.8,83.7,85.8,89.8], patch:'SO 공통 50 싱잉볼 울림'}},
    /* 멜로디에 붙는 꾸밈 음판: 긴 음은 농현(가야금 거문고), 양금은 트릴 */
    /* 피아노 뉴에이지: 구절마다 화음 넷(마디마다 하나). 왼손 8분 펼침은 근음 5도 8도 9도 12도(3도와 6도 없이 열린 화음). 끝음은 5도 2도 4도, 마지막 구절만 중심음 */
    piano:{prog:{A:[0,5,0,7], A2:[0,5,7,0], B:[5,10,5,7], A3:[0,5,7,0]}, arp:[0,7,12,14,19,14,12,7], eighth:0.5, lhLo:48, lhHi:59, lhVel:[0.22,0.05], endOn:{A:[7,2], A2:[7,5], B:[2,7]}, why:'A I IV I V, A2 I IV V I, B IV bVII IV V, A3 I IV V I. 음계에 없는 화음 근음은 가장 가까운 음계 음으로'},
    /* 공용공간에서 멜로디가 피아노면 짧은 구절 대신 로비 피아노 곡 한 곡(2분 반에서 3분 반)을 통째로. 끝나면 다른 악기로 */
    pianoPiece:{places:['public','lounge'], db:0, p:0.35, why:'형 12월 3일 "바꾸자": 공용공간도 라운지처럼 피아노는 길게. 12월 4일 결 멜로디가 들어와 피아노 차례의 35%만 곡 한 곡, 나머지는 결 멜로디'},
    orn:{'가야금':'가야금농현', '거문고':'거문고농현', '양금':'양금트릴', '핸드팬':'핸드팬탁'}, ornMin:2, tailDb:-60, dropSec:120,
    saeng:{patch:'DecentSampler > Saenghwang', lo:69, hi:88, ks:60, n:12, slot:30},
    gen:{why:'멜로디 짓기: 4마디 구절(1박 1초), 물음 되풀이 높게 닫음 차례. 음은 음계 틀 안에서 한 칸씩 움직이고, 구절 첫 음과 긴 음은 중심음이나 5도, 셋째 마디가 가장 높고, 닫는 구절은 중심음으로 맺음. 세기는 여리게. 시그니처 40분 독주 규칙을 옮긴 것'}},
  /* 숨웨이브 층(드론, 숨 스웰, 깊은 패드)과 국악기 구절 */
  sumwave:{
    lo:0.5, hi:1.0,                      /* 숨 스웰 크기: 날숨 끝 0.5, 들숨 꼭대기 1.0 */
    rel:{swell:0, pad:-6, drone:-4, gugak:0},   /* 숨웨이브 묶음 안에서의 크기(dB). 시그니처 40분의 -8, -14, -12 에서 */
    gugakDb:{public:-2, room:-9},        /* 국악기 구절 크기(dB): 공용공간은 바탕보다 2 dB 아래, 룸은 시그니처 독주 값 */
    public:{ work:{breath:[5,5], bus:-8, gugak:[120,240]}, in:{breath:[4,4], bus:-5, gugak:[40,90]}, lunch:{breath:[4,6], bus:-5, gugak:[40,90]}, out:{breath:[4,6], bus:-5, gugak:[40,90]},
      why:'공용공간에서 숨웨이브는 바탕 아래에 깔림. 업무는 5초 5초(분당 6번), 쉬는 시간은 날숨을 길게. 멜로디 구절은 튀는 소리라 업무시간에는 2~4분에 한 번만'},
    room:{ pool:{clear:[['sea',4],['water',1]], cloudy:[['sea',3],['wind',2]], rain:[['rain',3],['sea',1]], snow:[['snowwind',1],['sea',2]], wind:[['wind',3],['sea',1]]}, natLow:0.30, ambLow:0.45, bus:-8, gugakGap:[8,20], gugakFrom:200, gugakBeforeEnd:160,
      why:'시그니처 40분의 한 장과 같은 흐름. 자연음이 문을 열고 30% 로 물러나면 숨웨이브가 올라오고, 끝에 자연음이 돌아옴'},
    combos:[
      {id:'BalanceA', ko:'안정형 A', breath:[4,4]}, {id:'BalanceB', ko:'안정형 B', breath:[5,5]},
      {id:'ReleaseA', ko:'잠재긴장형 A', breath:[5,5]}, {id:'ReleaseB', ko:'잠재긴장형 B', breath:[4,6]},
      {id:'EmotionalA', ko:'정서저하형 A', breath:[5,5]}, {id:'EmotionalB', ko:'정서저하형 B', breath:[5,7]},
      {id:'RecoveryA', ko:'회복필요형 A', breath:[4,6]}, {id:'RecoveryB', ko:'회복필요형 B', breath:[4,8]}],
    phrase:{noRepeat:5, startOnInhale:true, why:'같은 구절은 다섯 번 안에 다시 안 나옴. 구절은 들숨 첫머리에서 시작. 이름에 여는, 닫는이 있으면 번갈아'}},
  always:{publicAt:'15:00', why:'운영 시간 밖이나 쉬는 날에도 들어 보기용으로 틂. 공용공간은 오후 업무 시간대 소리, 웰니스룸은 세션 없이 세션 한가운데처럼, 리프레시룸과 로비는 시각 그대로'}
};
/* 자리(앱의 장르처럼 고르는 것). 한 기기는 한 자리를 틂 */
RULES.spaces=[
  {id:'lobby', ko:'로비', why:'엔진이 지어 트는 큰 곡. 공용공간 운영 시간과 쉬는 날을 따름'},
  {id:'lounge', ko:'라운지', why:'앉아서 이야기하는 자리. 멜로디가 자주 나오는 음악이 앞, 자연음은 멀리. 운영 시간은 공용공간과 같음'},
  {id:'public', ko:'공용공간', why:'업무 시간 마스킹과 신호음. 위 규칙 그대로'},
  {id:'refresh', ko:'리프레시룸', why:'자연음이 주인공. 숨웨이브는 아래에 얇게, 핸드팬이 가끔 한 음씩. 매시 장면이 바뀜'},
  {id:'room', ko:'웰니스룸', why:'세션(10, 20, 40분)을 틀면 시그니처 한 장의 흐름으로 돎'},
  {id:'suite', ko:'룸', why:'객실이나 혼자 쓰는 방. 쉼, 집중, 잠 가운데 고르면 그대로 이어짐. 하루 내내, 쉬는 날 없음'}];
/* 자연 녹음 갈래: 폴더 이름 */
RULES.nat={water:'물', rain:'비', wind:'바람', snowwind:'눈바람', fire:'모닥불', sea:'바다', birds:'숲새', insects:'풀벌레', cicada:'매미'};
RULES.cats.heart='심장';
/* 리프레시룸 */
RULES.refresh={
  hours:['09:00','18:00'], dayOff:false,
  natDb:-4, swBus:-12, breath:[4,6], handpanDb:-8, heartDb:-10, sigPerMin:0.5, bedXfade:30, loopXfade:12,
  why:'자연음 80%, 숨웨이브 20% (바탕보다 12 dB 아래). 자연음은 형이 듣고 4 dB 내림(12-03). 숨은 4초 6초. 쉬는 날 없이 매일 운영 시간에 돎',
  /* 날씨마다 고를 자연음 갈래와 무게. 매시 정각에 새 녹음으로 바뀜 */
  pool:{ clear:[['sea',3],['water',3],['birds',2]], cloudy:[['sea',2],['water',3],['wind',1]], rain:[['rain',4],['water',1]], snow:[['snowwind',2],['water',2]], wind:[['wind',3],['sea',2]] },
  nightPool:[['insects',2],['sea',2],['water',1]],
  summerPool:[['cicada',1]],
  hint:{ bright:['맑은','햇살','밝게','새','꽃','합창'], dark:['밤','어둡게','거친','세게'] },
  poolWhy:'맑으면 바다, 물, 숲새. 흐리면 바람이 섞임. 비는 빗소리. 눈은 눈바람과 물소리. 해질녘 뒤로는 풀벌레. 여름 절기(망종~추분) 낮에는 매미가 가끔. 이름에 맑은, 햇살이 든 녹음은 낮에, 밤, 어둡게가 든 녹음은 흐린 날과 밤에 더 자주',
  handpan:{ pat:{slot:0.5, bars:4, rest:[8,16], span:15, tpl:[[2,4,6],[3,5,6],[2,3,6],[3,4,6],[2,5,7]], vel:{ding:0.5, tone:0.38, ghost:0.25}, ghostP:0.35, ghostDb:-8, why:'마디 = 0.5초 칸 여덟, 구절 = 네 마디(16초) 뒤 8~16초 쉼. 첫 칸 딩, 톤필드 세 음, 빈 칸에 가장자리 탁. 구절마다 톤필드 한 음만 바꿈'}, gap:[1.5,6], run:[3,7], rest:[15,40], vel:[0.35,0.6], mlo:57, mhi:84, why:'한 음씩. 앞 음이 다 사라진 뒤(약 3초) 다음 음. 음계 안에서 한 칸씩 가지 않고 건너뜀. 셋에서 일곱 음 뒤 15~40초 쉼' },
  heart:{ from:60, to:54, why:'먹먹한 장면 10분 동안 심장 소리가 분당 60에서 54로 느려짐' },
  scenes:[{a:0,b:25,id:'clear',ko:'맑게'},{a:25,b:35,id:'muffle',ko:'먹먹'},{a:35,b:45,id:'cosmos',ko:'우주'},{a:45,b:50,id:'warp',ko:'뒤틀림'},{a:50,b:60,id:'back',ko:'돌아옴'}],
  /* 장면 효과 꼭짓점(분, 세기). 사이는 곧게 이음 */
  curve:{ muffle:[[0,0],[25,0],[27,0.6],[35,0.6],[37,0.1],[45,0.1],[47,0]], cosmos:[[0,0],[35,0],[37,0.7],[45,0.7],[46,0.35],[50,0.35],[55,0]], warp:[[0,0],[45,0],[46,0.8],[50,0.8],[53,0]], heart:[[0,0],[25,0],[26,1],[34,1],[35,0]] },
  strength:{ soft:{ko:'약하게', k:0.5}, normal:{ko:'보통', k:1}, strong:{ko:'극적', k:1.5} },
  sceneWhy:'매시 0~25분 맑게, 25~35분 먹먹(심장 소리), 35~45분 우주, 45~50분 뒤틀림, 50분부터 돌아옴. 정각에 편종과 새 자연음' };
/* 날씨 효과(공용공간 말고 모든 자리). 장면 효과와 겹치면 큰 쪽 */
RULES.fx={ weather:{ cloudy:{muffle:0.25}, rain:{muffle:0.35}, snow:{cosmos:0.4, muffle:0.2}, wind:{warp:0.3} }, night:{cosmos:0.2},
  mufMinHz:600, mufComp:4, why:'먹먹은 고음을 걷어 냄(세기 1에서 600 Hz). 우주는 긴 울림. 뒤틀림은 음높이가 살짝 흔들리고 좌우로 흐름. 공용공간은 마스킹이 깨져서 안 씀' };
/* 로비: 시간대 폴더의 곡을 차례로 */
RULES.lobby={ xfade:6, slots:[['아침','00:00','11:00'],['점심','11:00','14:00'],['오후','14:00','17:00'],['저녁','17:00','24:00']], why:'재료/로비/아침, 점심, 오후, 저녁 폴더. 시간대 폴더가 비면 로비 폴더 전체에서 고름. 곡 사이 6초 겹침' };
/* 숨웨이브 바닥 돌려 쓰기와 앰비언트 움직임 */
RULES.sumwave.swap={ xfade:12, why:'드론, 패드, 숨 스웰 폴더에 파일이 여럿이면 하나가 끝날 때 다른 것으로 12초 겹쳐 넘어감. 셋이 따로 돌아서 같은 짝이 잘 안 돌아옴' };
RULES.motion={ centerHz:3200, depthHz:2600, sweepSec:73, panSec:41, pan:0.55, space:{refresh:1, room:0.6, public:0, lobby:0, lounge:0.25, suite:0.5},
  why:'숨웨이브 바닥에만. 73초에 한 번 고음이 열렸다 닫히고(600~5800 Hz), 41초에 한 번 좌우로 흐름. 리프레시룸 1, 웰니스룸 0.6, 공용공간과 로비는 끔' };

/* 라운지(2026-12-31 형 "라운지 추가하고 룸 추가하자") */
RULES.lounge={ natDb:-10, swBus:-9, gap:[8,24], gkDb:0, insts:['피아노','일렉피아노','나일론기타','통기타','일렉기타','신스플럭','비브라폰','마림바','첼로','하프','오르간','아코디언','첼레스타','칼림바','피치카토','플루트','클라리넷','색소폰'],
  pool:{ clear:[['water',2],['wind',2],['birds',1]], cloudy:[['wind',2],['water',2]], rain:[['rain',3]], snow:[['snowwind',1],['water',1]], wind:[['wind',3]] },
  styles:{jazz:2.2, bossa:2.2, citypop:1.8, lofi:1.6, ballad:1.4, blues:1.3, waltz:1.3, folk:1.2, soul:2, tango:1.4, synthwave:1.2, hook:1.2, disco:1.3},
  why:'피아노, 일렉 피아노, 나일론 기타, 비브라폰, 마림바, 첼로, 하프가 재즈, 보사, 시티팝, 로파이 결로 자주 나옴. 자연음은 바탕보다 10 dB 아래, 멀리서 나는 것 위주. 국악기 바닥은 안 씀' };
/* 룸: 고르는 것 셋 */
RULES.suite={ modes:{
  rest:{ko:'쉼', dba:42, natDb:-5, swBus:-9, gap:[18,45], gkDb:-5, insts:['피아노','하프','비브라폰','첼로','가야금','일렉피아노'], breath:'ReleaseB', swell:'normal', motion:0.5, points:['별빛종','풍경'], why:'날씨 따라 자연음, 4초 6초 숨, 멜로디가 드문드문'},
  focus:{ko:'집중', dba:43.5, natDb:-2, swBus:-12, gap:null, breath:'BalanceB', swell:'soft', motion:0, points:[], role:'mask', pool:{clear:[['water',3]], cloudy:[['water',3]], rain:[['rain',3],['water',1]], snow:[['water',3]], wind:[['water',2],['wind',1]]}, why:'고른 물소리와 빗소리, 얇은 바닥. 멜로디와 새소리처럼 주의를 끄는 소리는 없음'},
  sleep:{ko:'잠', dba:41, dbaEnd:34, fadeMin:45, tone:[5000,1800], natDb:-3, swBus:-8, gap:[25,50], melMin:8, gkDb:-9, insts:['피아노','일렉피아노','비브라폰'], breath:'RecoveryB', swell:'normal', motion:0.3, points:[], role:'sleep', cosmos:0.2, pool:{clear:[['sea',3],['water',1]], cloudy:[['sea',3],['water',1]], rain:[['rain',3],['sea',1]], snow:[['sea',2],['water',1]], wind:[['sea',2]]}, why:'처음 8분만 멜로디. 45분에 걸쳐 7 dB 작아지고 고음이 걷힘. 숨은 4초 8초. 그 뒤로는 작게 그대로'}},
  why:'한 번 고르면 다른 손댈 것이 없음' };
/* 사람 수(센서나 다른 프로그램이 주는 값). 붐빔을 저절로 정함 */
RULES.people={ smoothSec:60, flow:0.35, loungeEmptyMin:3, cap:{lobby:40, lounge:20, public:40}, quiet:0.25, busy:0.65, crowdDb:{quiet:-1.5, normal:0, busy:1.5}, rooms:['refresh','room','suite'], emptyDb:-4, emptyAmb:0.6,
  why:'로비, 라운지, 공용공간은 찬 정도로 한산, 보통, 혼잡을 정함. 방은 사람이 없으면 4 dB 내리고 멜로디를 쉬다가, 들어오면 별빛 종 한 번과 함께 제 크기로 돌아옴. 센서 값은 1분 가운데값으로 씀. 라운지는 찰수록 음악의 기운이 오르고(신나는 결, 짧은 쉼, 리듬), 3분 넘게 비면 4 dB 내리고 새 곡을 쉬다가 누가 들어오면 다시 시작' };
/* 녹음이 아직 없는 신호음: 기계로 만든 소리 대신 음판 악기로. 없으면 쉼 */
RULES.sigSub={ drip:{inst:'별빛종', db:-14}, breeze:{inst:'풍경', db:-14}, snowstep:{inst:'풍경', db:-14}, why:'물방울, 바람결, 눈밟기는 형 녹음이 들어올 때까지 별빛 종과 풍경이 대신함. 시냇물, 소나기, 풀벌레, 귀뚜라미는 녹음이 없으면 쉼' };
/* 달 자리: 끌어서 소리 모양을 바꿈 */
RULES.moon={ cut:24, lift:3, cosmos:0.8, muffle:0.85, why:'왼쪽 끝은 자연음만, 오른쪽 끝은 음악만. 위로 가면 울림이 넓게 열리고 아래로 가면 고음이 걷혀 깊어짐. 가운데가 엔진이 정한 그대로' };
