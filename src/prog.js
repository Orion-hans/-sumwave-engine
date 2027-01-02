/* 프로그램(2027-01-02 형 "명상요가 프로그램이랑 러닝 만들어주고 음악도 그에 맞게", 셀렉터 프리셋을 엔진으로): 정한 길이 동안 단계를 밟음. 단계 이름, 길이 몫, 템포는 셀렉터 표 그대로. 겹치는 것은 합침 */
RULES.progs={
  /* 요가와 명상. 단계: 이름, 몫(%), br 숨, d 크기(dBA), nat 자연음, sw 바닥, gap 가락 사이(초), insts, pts 곁 울림, g 박(0 없음~1), bell 단계 첫머리 울림, every 몇 초마다 울림, fx */
  donggyeong:{keep:true, k:'yoga', ko:'동경요가', say:'다섯 단계로 이어지는 수업', len:[70], ph:[
    {n:'호흡명상', p:14, hz:10, br:'BalanceB', d:42, nat:-3, sw:-8, gap:null, pts:['싱잉볼'], g:0, bell:'싱잉볼'},
    {n:'몸풀기', p:29, hz:12, br:'BalanceB', d:43.5, nat:-7, sw:-9, gap:[14,26], insts:['나일론기타','통기타'], pts:[], g:0.4, bpm:72},
    {n:'본동작', p:36, hz:11, br:'BalanceB', d:44.5, nat:-9, sw:-10, gap:[6,14], insts:['피아노','가야금','양금'], pts:[], g:0.75, bpm:72, every:30, ring:'편종'},
    {n:'사바사나', p:14, hz:3, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[26,48], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200},
    {n:'마무리', p:7, hz:13, br:'BalanceB', d:42.5, nat:-5, sw:-8, gap:[8,16], insts:['피아노','첼로'], pts:['별빛종'], g:0, bell:'띵샤'}]},
  vinyasa:{k:'yoga', ko:'빈야사', say:'숨에 맞춰 움직이는 흐름', len:[30,60,75], ph:[
    {n:'웜업', p:20, hz:10, br:'BalanceB', d:42.5, nat:-5, sw:-8, gap:[16,30], insts:['나일론기타','피아노'], pts:['싱잉볼'], g:0.25, bpm:72, bell:'싱잉볼'},
    {n:'빌드', p:25, hz:13, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[10,20], insts:['나일론기타','통기타','칼림바'], pts:[], g:0.6, bpm:72},
    {n:'피크', p:35, hz:16, br:'BalanceB', d:45.5, nat:-11, sw:-9, gap:[6,14], insts:['일렉기타','피아노','비브라폰','마림바'], pts:[], g:1, bpm:96},
    {n:'쿨다운', p:8, hz:9, br:'ReleaseB', d:43, nat:-7, sw:-8, gap:[14,26], insts:['나일론기타','피아노'], pts:['풍경'], g:0.2, bpm:72},
    {n:'사바사나', p:12, hz:4, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[28,50], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200}]},
  hatha:{k:'yoga', ko:'하타', say:'자세를 오래 머무는 느린 요가', len:[45,60], ph:[
    {n:'정렬', p:25, hz:11, br:'BalanceB', d:42.5, nat:-4, sw:-8, gap:[18,34], insts:['피아노','나일론기타'], pts:['풍경'], g:0, bell:'싱잉볼'},
    {n:'유지', p:45, hz:10, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[16,30], insts:['첼로','하프','비브라폰'], pts:['별빛종'], g:0.15, bpm:72, every:180, ring:'싱잉볼'},
    {n:'이완', p:30, hz:8, br:'RecoveryB', d:40.5, nat:-3, sw:-7, gap:[30,55], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.2, tone:4500}]},
  yin:{k:'yoga', ko:'인요가', say:'바닥에서 깊고 길게', len:[45,60], ph:[
    {n:'이완', p:25, hz:9, br:'ReleaseB', d:41.5, nat:-3, sw:-8, gap:[34,60], insts:['피아노','비브라폰'], pts:[], g:0, bell:'싱잉볼', every:240, ring:'싱잉볼'},
    {n:'침잠', p:40, hz:7, br:'RecoveryB', d:40.5, nat:-3, sw:-7, gap:null, pts:[], g:0, every:240, ring:'싱잉볼', cos:0.2, tone:4200},
    {n:'정착', p:35, hz:6, br:'RecoveryB', d:39.5, nat:-3, sw:-7, gap:null, pts:[], g:0, every:240, ring:'싱잉볼', cos:0.3, tone:3200}]},
  mindful:{k:'yoga', ko:'마음챙김 명상', say:'앉아서 숨을 바라보는 시간', len:[5,10,15,20], ph:[
    {n:'안착', p:25, hz:11, br:'BalanceB', d:42, nat:-3, sw:-9, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'몰입', p:45, hz:10, br:'ReleaseB', d:41.5, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'고요', p:30, hz:7, br:'ReleaseB', d:40, nat:-5, sw:-8, gap:null, pts:[], g:0, tone:5000}], end:'싱잉볼'},
/* 유파마다 정해진 차례(2027-01-02 찾아봄). 아쉬탕가: 태양경배, 서기 15~20분, 앉기, 마무리 10~15분, 이끄는 수업 90분. 시바난다: 첫 휴식, 호흡, 태양경배, 열두 자세(물구나무에서 시작해 서는 자세로 끝남, 사이마다 쉼), 깊은 휴식, 90분. 쿤달리니: 여는 말 5, 몸풀기 5, 크리야 30, 휴식 7~10, 명상 3~11, 닫기 3~5분(KRI). 리스토러티브: 한 자세 5~20분. 니드라: 사티아난다 여덟 단계 */
  ashtanga:{k:'yoga', ko:'아쉬탕가', say:'정해진 차례를 한 호흡에 한 동작', len:[60,90], ph:[
    {n:'여는 숨', p:3, hz:10, br:'BalanceB', d:42, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'태양경배', p:15, hz:13, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[10,20], insts:['통기타','마림바','칼림바'], pts:[], g:0.6, bpm:72},
    {n:'서서 하는 자세', p:18, hz:13, br:'BalanceB', d:44.5, nat:-9, sw:-9, gap:[8,16], insts:['피아노','통기타','비브라폰'], pts:[], g:0.75, bpm:72},
    {n:'앉은 자세', p:32, hz:12, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[8,16], insts:['나일론기타','피아노','하프'], pts:[], g:0.5, bpm:72},
    {n:'뒤로 젖히기', p:6, hz:13, br:'BalanceB', d:44.5, nat:-9, sw:-9, gap:[6,14], insts:['피아노','일렉기타','비브라폰'], pts:[], g:0.75, bpm:72},
    {n:'마무리 자세', p:10, hz:9, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[16,30], insts:['첼로','피아노'], pts:['풍경'], g:0.15, bpm:72},
    {n:'휴식', p:6, hz:4, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[28,50], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200}]},
  sivananda:{k:'yoga', ko:'시바난다', say:'호흡, 태양경배, 열두 자세와 쉼', len:[60,90], ph:[
    {n:'첫 휴식', p:5, hz:9, br:'ReleaseB', d:41, nat:-3, sw:-7, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'호흡 수련', p:15, hz:10, br:'BalanceB', d:42, nat:-4, sw:-8, gap:null, pts:['싱잉볼'], g:0},
    {n:'태양경배', p:10, hz:13, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[8,16], insts:['통기타','나일론기타','마림바'], pts:[], g:0.5, bpm:72},
    {n:'거꾸로 서기와 굽히기', p:18, hz:10, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[18,32], insts:['첼로','하프','피아노'], pts:[], g:0.15, bpm:72, every:180, ring:'싱잉볼'},
    {n:'젖히기와 비틀기', p:15, hz:11, br:'BalanceB', d:43, nat:-6, sw:-8, gap:[14,26], insts:['나일론기타','비브라폰','피아노'], pts:[], g:0.3, bpm:72, every:180, ring:'싱잉볼'},
    {n:'서서 하는 자세', p:9, hz:11, br:'BalanceB', d:43, nat:-6, sw:-8, gap:[14,26], insts:['피아노','통기타'], pts:[], g:0.3, bpm:72},
    {n:'깊은 휴식', p:14, hz:4, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[28,50], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200},
    {n:'닫는 숨', p:4, hz:11, br:'BalanceB', d:42, nat:-5, sw:-8, gap:[10,20], insts:['피아노','첼로'], pts:['별빛종'], g:0, bell:'띵샤'}]},
  kundalini:{k:'yoga', ko:'쿤달리니', say:'크리야 뒤에 쉬고 명상', len:[60,90], ph:[
    {n:'여는 시간', p:5, hz:10, br:'ReleaseB', d:42, nat:-4, sw:-8, gap:null, pts:['싱잉볼'], g:0, bell:'싱잉볼'},
    {n:'몸풀기', p:5, hz:12, br:'BalanceB', d:43.5, nat:-7, sw:-9, gap:[14,26], insts:['통기타','칼림바'], pts:[], g:0.45, bpm:72},
    {n:'크리야', p:30, hz:15, br:'BalanceB', d:45, nat:-10, sw:-9, gap:[6,14], insts:['일렉피아노','마림바','신스플럭'], pts:[], g:0.95, bpm:96},
    {n:'깊은 휴식', p:9, hz:5, br:'RecoveryB', d:41, nat:-4, sw:-7, gap:[30,55], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.3, tone:4500},
    {n:'명상', p:8, hz:8, br:'ReleaseB', d:41, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'닫기', p:3, hz:11, br:'BalanceB', d:42.5, nat:-5, sw:-8, gap:[8,16], insts:['피아노','첼로'], pts:['별빛종'], g:0, bell:'띵샤'}]},
  restore:{k:'yoga', ko:'리스토러티브', say:'받치고 기대어 오래 쉼, 10분마다 울림', len:[45,60,75], ph:[
    {n:'안착', p:10, hz:10, br:'ReleaseB', d:41.5, nat:-3, sw:-8, gap:[34,60], insts:['피아노','하프'], pts:[], g:0, bell:'싱잉볼'},
    {n:'받쳐 쉬기', p:66, hz:7, br:'RecoveryB', d:41, nat:-3, sw:-7, gap:[50,90], insts:['첼로','비브라폰','피아노'], pts:[], g:0, every:600, ring:'싱잉볼', cos:0.15, tone:5500},
    {n:'사바사나', p:19, hz:4, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:null, pts:[], g:0, bell:'싱잉볼', cos:0.25, tone:4200},
    {n:'돌아오기', p:5, hz:11, br:'BalanceB', d:42, nat:-5, sw:-8, gap:[10,20], insts:['피아노','나일론기타'], pts:['별빛종'], g:0, bell:'띵샤'}]},
  nidra8:{k:'yoga', quiet:true, ko:'니드라 여덟 단계', say:'마음을 세우고 몸을 돌아 그려 보고 돌아옴', len:[25,35,45], ph:[
    {n:'준비', p:10, hz:12, br:'BalanceB', d:42, nat:-3, sw:-8, gap:[24,44], insts:['피아노'], pts:[], g:0, bell:'싱잉볼'},
    {n:'마음 세우기', p:4, hz:11, br:'ReleaseB', d:41.5, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
    {n:'몸 돌아보기', p:26, hz:9, br:'ReleaseB', d:41, nat:-3, sw:-7, gap:null, pts:[], g:0, tone:6000},
    {n:'숨 바라보기', p:14, hz:7, br:'RecoveryB', d:40.5, nat:-3, sw:-7, gap:null, pts:[], g:0, tone:5000},
    {n:'반대 느낌', p:16, hz:6, br:'RecoveryB', d:40.5, nat:-5, sw:-7, gap:[40,70], insts:['첼로','비브라폰'], pts:[], g:0, cos:0.25, tone:4500},
    {n:'그려 보기', p:18, hz:5, br:'RecoveryB', d:40.5, nat:-2, sw:-8, gap:[40,70], insts:['하프','첼레스타','피아노'], pts:[], g:0, cos:0.35, tone:5500},
    {n:'마음 세우기', p:4, hz:7, br:'ReleaseB', d:41, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼', tone:7000},
    {n:'돌아오기', p:8, hz:11, br:'BalanceB', d:42, nat:-4, sw:-8, gap:[16,30], insts:['피아노','나일론기타'], pts:['별빛종'], g:0, bell:'띵샤'}]},
  nidra:{k:'yoga', ko:'요가 니드라', say:'누워서 잠 가까이', len:[10,20,30,45], ph:[
    {n:'진입', p:17, hz:15, br:'BalanceB', d:42, nat:-3, sw:-8, gap:[24,44], insts:['피아노'], pts:[], g:0, bell:'싱잉볼'},
    {n:'이완', p:27, hz:10, br:'ReleaseB', d:41, nat:-3, sw:-7, gap:[34,60], insts:['피아노'], pts:[], g:0, bell:'싱잉볼', cos:0.15, tone:5000},
    {n:'하강', p:26, hz:6, br:'RecoveryB', d:39.5, nat:-3, sw:-7, gap:null, pts:[], g:0, bell:'싱잉볼', cos:0.25, tone:3600},
    {n:'니드라', p:30, hz:3, br:'RecoveryB', d:37, nat:-3, sw:-7, gap:null, pts:[], g:0, cos:0.3, tone:2200}], quiet:true},
  bodyscan:{k:'yoga', ko:'바디스캔', say:'발끝에서 머리까지 천천히', len:[20,30,45], ph:[
    {n:'안착', p:15, hz:9, br:'ReleaseB', d:41.5, nat:-3, sw:-8, gap:null, pts:[], g:0},
    {n:'스캔', p:70, hz:6, br:'ReleaseB', d:40.5, nat:-3, sw:-7, gap:null, pts:[], g:0, tone:4500},
    {n:'돌아오기', p:15, hz:9, br:'BalanceB', d:41.5, nat:-3, sw:-8, gap:null, pts:[], g:0}], quiet:true},
  /* 러닝. 단계: 이름, 몫, from, to (한 걸음이 한 박), e 기운(0~1), t 갈래(w 풀기 m 달림 h 세게 r 숨고르기 c 마침) */
  walkrun:{k:'run', ko:'걷다 뛰다', say:'처음 달리는 사람', len:[20,30], tag:'120, 150', ph:[
    {n:'걷기로 몸풀기', p:12, a:120, b:120, e:.3, t:'r'},{n:'뛰기 1', p:10, a:150, b:150, e:.65, t:'m'},{n:'걷기 1', p:10, a:120, b:120, e:.25, t:'r'},{n:'뛰기 2', p:10, a:150, b:150, e:.7, t:'m'},{n:'걷기 2', p:10, a:120, b:120, e:.25, t:'r'},{n:'뛰기 3', p:10, a:150, b:150, e:.75, t:'m'},{n:'걷기 3', p:10, a:120, b:120, e:.25, t:'r'},{n:'뛰기 4', p:12, a:150, b:150, e:.85, t:'h'},{n:'걷기로 마무리', p:16, a:115, b:115, e:.15, t:'c'}]},
  easy:{k:'run', ko:'편하게 달리기', say:'말하면서 달릴 수 있게', len:[20,30,40,60,90], tag:'160', ph:[
    {n:'몸풀기', p:10, a:145, b:160, e:.35, t:'w'},{n:'편하게', p:80, a:160, b:160, e:.55, t:'m'},{n:'마무리', p:10, a:160, b:140, e:.2, t:'c'}]},
  steady:{k:'run', ko:'꾸준히 달리기', say:'기본 러닝', len:[20,30,40,60], tag:'170', ph:[
    {n:'몸풀기', p:15, a:148, b:170, e:.4, t:'w'},{n:'꾸준히', p:75, a:170, b:170, e:.75, t:'m'},{n:'마무리', p:10, a:170, b:138, e:.2, t:'c'}]},
  tempo:{k:'run', ko:'템포런', say:'힘들지만 이어 갈 수 있게', len:[30,40,60], tag:'175', ph:[
    {n:'몸풀기', p:25, a:150, b:167, e:.45, t:'w'},{n:'템포', p:50, a:175, b:175, e:.9, t:'h'},{n:'마무리', p:25, a:170, b:140, e:.25, t:'c'}]},
  interval:{k:'run', ko:'인터벌', say:'세게, 그리고 숨 고르기', len:[20,30], tag:'152, 180', ph:[
    {n:'몸풀기', p:18, a:150, b:166, e:.45, t:'w'},{n:'질주 1', p:11, a:180, b:180, e:1, t:'h'},{n:'숨 고르기 1', p:11, a:152, b:152, e:.3, t:'r'},{n:'질주 2', p:11, a:180, b:180, e:1, t:'h'},{n:'숨 고르기 2', p:11, a:152, b:152, e:.3, t:'r'},{n:'질주 3', p:11, a:180, b:180, e:1, t:'h'},{n:'마무리', p:27, a:160, b:135, e:.2, t:'c'}]},
  progress:{k:'run', ko:'점점 빠르게', say:'천천히 시작해 세게 끝내기', len:[20,30,40], tag:'145에서 178', ph:[
    {n:'몸풀기', p:15, a:145, b:155, e:.35, t:'w'},{n:'편하게', p:25, a:155, b:162, e:.5, t:'m'},{n:'조금 세게', p:30, a:162, b:170, e:.75, t:'m'},{n:'힘껏', p:20, a:170, b:178, e:1, t:'h'},{n:'마무리', p:10, a:170, b:135, e:.2, t:'c'}]} };
RULES.progWhy='셀렉터의 요가 명상 일곱과 러닝 여섯. 뺀 것: 카 스트레칭(차 안), 회복주(편하게 달리기에), 파틀렉(인터벌에), 풀 30 과 롱 40(점점 빠르게와 꾸준히에), 뇌파 유도음. 한 걸음이 한 박. 단계가 바뀌기 두 마디 앞에 종과 필로 알림';
/* 내가 짜는 요가와 명상(2027-01-02 형 "사바사나 뭐 이런것들 있는데 순서를 사용자가 선택해서 구조 만들게. 음악을 그거에 맞게"): 단계마다 음악 값이 붙어 있어 어떤 차례로 놓아도 그 단계 음악이 나옴. m 은 처음 길이(분) */
RULES.blocks={
  breath:{n:'호흡명상', m:5, hz:10, br:'ReleaseB', d:42, nat:-3, sw:-8, gap:null, pts:['싱잉볼'], g:0, bell:'싱잉볼'},
  sit:{n:'앉은 명상', m:10, hz:10, br:'ReleaseB', d:41.5, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
  warm:{n:'몸풀기', m:8, hz:12, br:'BalanceB', d:43.5, nat:-7, sw:-9, gap:[14,26], insts:['나일론기타','통기타','칼림바'], pts:[], g:0.4, bpm:72},
  pranayama:{n:'호흡 수련', m:10, hz:10, br:'BalanceB', d:42, nat:-4, sw:-8, gap:null, pts:['싱잉볼'], g:0, bell:'싱잉볼'},
  intent:{n:'마음 세우기', m:2, hz:11, br:'ReleaseB', d:41.5, nat:-4, sw:-8, gap:null, pts:[], g:0, bell:'싱잉볼'},
  kriya:{n:'크리야', m:20, hz:15, br:'BalanceB', d:45, nat:-10, sw:-9, gap:[6,14], insts:['일렉피아노','마림바','신스플럭'], pts:[], g:0.95, bpm:96},
  seated:{n:'앉은 자세', m:12, hz:12, br:'BalanceB', d:43.5, nat:-7, sw:-8, gap:[10,20], insts:['나일론기타','피아노','하프'], pts:[], g:0.35, bpm:72},
  back:{n:'뒤로 젖히기', m:6, hz:13, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[8,16], insts:['피아노','일렉기타','비브라폰'], pts:[], g:0.6, bpm:72},
  twist:{n:'비틀기', m:5, hz:10, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[18,32], insts:['비브라폰','첼로','나일론기타'], pts:['풍경'], g:0.15, bpm:72},
  invert:{n:'거꾸로 서기', m:6, hz:10, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[18,32], insts:['첼로','하프'], pts:[], g:0.15, bpm:72},
  prop:{n:'받쳐 쉬기', m:20, hz:7, br:'RecoveryB', d:41, nat:-3, sw:-7, gap:[50,90], insts:['첼로','비브라폰','피아노'], pts:[], g:0, every:600, ring:'싱잉볼', cos:0.15, tone:5500},
  sun:{n:'태양경배', m:8, hz:13, br:'BalanceB', d:44.5, nat:-9, sw:-9, gap:[8,16], insts:['통기타','나일론기타','마림바'], pts:[], g:0.75, bpm:72},
  stand:{n:'서서 하는 자세', m:10, hz:13, br:'BalanceB', d:44, nat:-8, sw:-9, gap:[8,16], insts:['피아노','통기타','비브라폰'], pts:[], g:0.6, bpm:72},
  balance:{n:'균형 자세', m:5, hz:12, br:'BalanceB', d:43, nat:-6, sw:-8, gap:[16,28], insts:['하프','비브라폰','칼림바'], pts:['별빛종'], g:0.2, bpm:72},
  peak:{n:'피크', m:12, hz:16, br:'BalanceB', d:45.5, nat:-11, sw:-9, gap:[6,14], insts:['일렉기타','피아노','비브라폰','마림바'], pts:[], g:1, bpm:96},
  floor:{n:'바닥 자세', m:8, hz:10, br:'ReleaseB', d:42.5, nat:-5, sw:-8, gap:[18,32], insts:['첼로','피아노','나일론기타'], pts:['풍경'], g:0.15, bpm:72},
  hold:{n:'길게 머물기', m:10, hz:7, br:'RecoveryB', d:41, nat:-3, sw:-7, gap:null, pts:[], g:0, every:240, ring:'싱잉볼', cos:0.2, tone:4500},
  cool:{n:'쿨다운', m:5, hz:9, br:'ReleaseB', d:42.5, nat:-6, sw:-8, gap:[14,26], insts:['나일론기타','피아노'], pts:['풍경'], g:0, bell:'싱잉볼'},
  scan:{n:'바디스캔', m:10, hz:6, br:'ReleaseB', d:40.5, nat:-3, sw:-7, gap:null, pts:[], g:0, tone:4500},
  shava:{n:'사바사나', m:8, hz:4, br:'RecoveryB', d:40.5, nat:-4, sw:-7, gap:[28,50], insts:['피아노'], pts:['싱잉볼'], g:0, bell:'싱잉볼', cos:0.25, tone:4200},
  close:{n:'마무리', m:3, hz:12, br:'BalanceB', d:42.5, nat:-5, sw:-8, gap:[8,16], insts:['피아노','첼로'], pts:['별빛종'], g:0, bell:'띵샤'} };
RULES.blockG=[['숨과 앉기',['breath','pranayama','sit','intent']],['움직이기',['warm','sun','stand','balance','peak','kriya']],['바닥',['seated','back','twist','invert','floor','hold','prop']],['쉬기',['cool','scan','shava','close']]];
RULES.blockMax={ n:20, min:1, one:60, total:150 };
const MYP={ p:{} }; try{ const o=JSON.parse(localStorage.getItem('sw_my')||'null'); if(o && typeof o==='object') Object.keys(o).slice(0,12).forEach(function(k){ if(/^my\d+$/.test(k) && Array.isArray(o[k].ph)) MYP.p[k]=o[k]; }); }catch(err){} const mySave=function(){ try{ localStorage.setItem('sw_my', JSON.stringify(MYP.p)); }catch(err){} };
/* 단계 하나: {b:'shava', m:8} 은 단계 상자에서, {f:'vinyasa', i:2, m:20} 은 있는 프로그램의 그 단계 */
function myPh(x){ const s=x.b?RULES.blocks[x.b]:(RULES.progs[x.f]&&RULES.progs[x.f].ph[x.i]); if(!s) return null; const o=Object.assign({}, s, {bk:x.b||'', p:Math.max(RULES.blockMax.min, Math.min(RULES.blockMax.one, +x.m||1))}); if(Array.isArray(x.ins) && x.ins.length) o.ins=x.ins.slice(0,4); if(RULES.mels[x.mel]) o.mel=x.mel; if(x.ev!=null){ o.every=x.ev>0?x.ev*60:0; if(o.every && !o.ring) o.ring='싱잉볼'; } return o; }
function myBuild(q, id){ const ph=q.ph.map(myPh).filter(Boolean); const T=ph.reduce(function(a,x){ return a+x.p; },0); return {k:'yoga', my:id, ko:q.ko||'내 순서', say:ph.map(function(x){ return x.n; }).slice(0,3).join(', ')+(ph.length>3?' 외':''), len:[T], ph:ph}; }
/* 차례를 보고 어색한 곳을 알려 줌(막지는 않음) */
function myCheck(L){ const ph=L.map(myPh).filter(Boolean), out=[]; if(!ph.length) return ['단계를 하나 더해 보세요']; const T=ph.reduce(function(a,x){ return a+x.p; },0); if(T>RULES.blockMax.total) out.push('모두 '+T+'분이에요. '+RULES.blockMax.total+'분 안으로 줄여 주세요'); ph.forEach(function(x, i){ const a=ph[i-1]; if(a && (x.g||0)-(a.g||0)>0.6) out.push(a.n+'에서 '+x.n+'로 갑자기 세져요. 사이에 몸풀기가 있으면 자연스러워요'); if(!a && (x.g||0)>=0.7) out.push('처음부터 '+x.n+'예요. 앞에 몸풀기가 있으면 좋아요'); if(a && a.n==='사바사나' && (x.g||0)>=0.3) out.push('사바사나 다음에 다시 움직여요. 사바사나는 끝쪽이 잘 맞아요'); if((x.g||0)>=0.3 && x.p<3) out.push(x.n+' '+x.p+'분은 음악이 자리 잡기에 짧아요. 3분부터가 좋아요'); const b=ph[i+1]; if(/젖히기/.test(x.n) && (!b || b.n==='사바사나' || b.n==='마무리')) out.push('뒤로 젖히기 다음에 비틀기나 앉은 자세로 허리를 풀면 편해요'); if(x.bk==='prop' && x.p<5) out.push('받쳐 쉬기는 한 자세에 5분부터가 좋아요'); if(x.bk==='hold' && x.p<3) out.push('길게 머물기는 한 자세에 3분부터가 좋아요'); if(x.n==='사바사나' && i===ph.length-1 && x.p<5 && T>=40) out.push('마지막 사바사나는 5분부터가 좋아요'); if(x.n==='거꾸로 서기' && !ph.slice(0, i).some(function(q){ return (q.g||0)>=0.3; })) out.push('거꾸로 서기 앞에 몸을 덥히는 단계가 있으면 좋아요'); }); if((ph[ph.length-1].g||0)>=0.3) out.push('움직이다가 끝나요. 끝에 쿨다운이나 사바사나가 있으면 부드러워요'); return out.slice(0,3); }
/* 수면(2027-01-02 형 "램수면이나 그런 단계가 있으니 그걸 반영하자"): 90분 안팎 한 바퀴가 너덧 번. 앞쪽은 깊은 잠이 길고 뒤로 갈수록 렘이 길어짐. 몇 분인지는 어른 평균이고 그날 그 사람의 실제 단계는 모름(재는 기기가 이어지면 바꿀 것)
   소리: 잠들 때까지만 음악. 그 뒤는 처음 값이 고요(펜실베이니아대 2026: 50 dB 핑크 잡음을 밤새 틀면 렘이 19분쯤 줄었음). 밤새를 골라도 아주 작게, 렘에서는 자연음을 더 내리고 얇은 바닥만. 새 소리나 종은 밤에 없음 */
RULES.sleep={ onset:15, wake:12, after:8, fadeMin:30, cycle:[[5,33,42,10],[0,40,34,16],[0,48,18,24],[0,58,0,32],[0,52,0,38],[0,50,0,40]], night:{n1:33, n2:32, n3:30, rem:28.5},
  ph:{ on:{n:'잠들기', hz:8, br:'RecoveryB', d:40.5, nat:-3, sw:-7, gap:[24,44], insts:['피아노','하프','첼로'], pts:[], g:0, tone:3600, cos:0.15},
    n1:{n:'얕은 잠', hz:6, br:'RecoveryB', nat:-3, sw:-8, gap:null, pts:[], g:0, tone:2600}, n2:{n:'얕은 잠', hz:5, br:'RecoveryB', nat:-3, sw:-8, gap:null, pts:[], g:0, tone:2400}, n3:{n:'깊은 잠', hz:3, br:'RecoveryB', nat:-5, sw:-6, gap:null, pts:[], g:0, tone:1600, cos:0.1}, rem:{n:'꿈꾸는 잠', hz:0, br:'RecoveryB', nat:-12, sw:-5, gap:null, pts:[], g:0, tone:2200},
    wake:{n:'깨우기', hz:0, br:'BalanceB', d:43.5, nat:-3, sw:-8, gap:[10,20], insts:['피아노','하프','나일론기타','첼레스타'], pts:['별빛종'], g:0, tone:16000}, up:{n:'좋은 아침', hz:0, br:'BalanceB', d:45, nat:-5, sw:-8, gap:[5,10], insts:['피아노','통기타','마림바','첼레스타'], pts:['별빛종'], g:0, tone:20000} } };
RULES.sleeps={ nap20:{ko:'짧은 낮잠', say:'깊이 잠들기 전에 깸', min:20}, nap90:{ko:'긴 낮잠', say:'잠 한 바퀴', min:105}, night:{ko:'밤잠', say:'잠드는 동안 음악, 아침에 새소리', len:[375,465,555]}, off:{ko:'잠들기만', say:'잠들면 꺼지고 안 깨움', len:[30,45,60]} };
function sleepBuild(id, min, allNight){ const R=RULES.sleep, Q=RULES.sleeps[id], ph=[]; const add=function(k, m){ if(m>0) ph.push(Object.assign({st:k}, R.ph[k], {p:m})); }; const B={k:'sleep', sl:id, ko:Q.ko, say:Q.say, ph:ph, xf:150, night:!!allNight};
  if(id==='off'){ add('on', 15); add('n2', min-15); B.len=Q.len; B.quiet=true; B.fade=min-15; return B; }
  if(id==='nap20'){ add('on', 8); add('n2', 9); add('up', 3); B.len=[20]; B.fade=6; return B; }
  const T=Math.max(30, min), N=Math.max(1, Math.round((T-R.onset-R.wake)/90)), L=(T-R.onset-R.wake)/N; add('on', R.onset); for(let c=0;c<N;c++){ const q=R.cycle[Math.min(c, R.cycle.length-1)], k=L/90; const n1=q[0]*k, n3=q[2]*k, r=q[3]*k, n2=q[1]*k; add('n1', n1); if(n3>0){ add('n2', n2*0.65); add('n3', n3); add('n2', n2*0.35); } else add('n2', n2); add('rem', r); } add('wake', R.wake); add('up', R.after); B.len=Q.len||[Q.min]; B.fade=R.fadeMin; B.wakeAt=T; return B; }
function progDef(id, min){ if(RULES.progs[id]) return RULES.progs[id]; if(RULES.mom[id]) return RULES.mom[id]; if(RULES.sig[id]) return sigBuild(id, min); if(MYP.p[id]) return myBuild(MYP.p[id], id); if(RULES.sleeps[id]) return sleepBuild(id, min||(RULES.sleeps[id].len?RULES.sleeps[id].len[Math.min(1, RULES.sleeps[id].len.length-1)]:RULES.sleeps[id].min), PROG.night); if(RULES.noises[String(id).slice(3)] && String(id).indexOf('nz_')===0) return noiseBuild(String(id).slice(3), min||(PROG.baby?30:180)); return null; }
/* 늘 새 음악: 시작할 때마다 조와 선법을 새로 고르되 요즘 것은 피함. 긴 것은 단계 둘마다 가까운 조로 옮겨 감 */
function musNew(k){ let H=[]; try{ H=JSON.parse(localStorage.getItem('sw_mus')||'[]'); }catch(err){} const ks=[0,2,4,5,7,9,10].filter(function(x){ return H.slice(-4).every(function(h){ return h[0]!==x; }); }), ms=(k==='sleep'?['major','lydian','open']:['major','lydian','dorian','open','aeolian']).filter(function(x){ return !H.length || H[H.length-1][1]!==x; }); const key=ks[Math.floor(Math.random()*ks.length)], mode=ms[Math.floor(Math.random()*ms.length)]; H=H.concat([[key, mode]]).slice(-6); try{ localStorage.setItem('sw_mus', JSON.stringify(H)); }catch(err){} const mv=[0]; for(let i=1;i<9;i++) mv.push((mv[i-1]+[5,7,2,10][Math.floor(Math.random()*4)])%12); let av=[]; try{ av=JSON.parse(localStorage.getItem('sw_band')||'[]'); }catch(err){} return {key:key, mode:mode, mv:mv, av:av}; }
const PROG={ cur:null, last:0, night:false, baby:true }; try{ PROG.baby=localStorage.getItem('sw_baby')!=='0'; }catch(err){} try{ PROG.night=localStorage.getItem('sw_night')==='1'; }catch(err){}
/* 지금 자리: 단계 번호, 단계 안 몫, 남은 초, 템포 */
function progAt(P, T, t){ let a=0; const sum=P.ph.reduce(function(x,y){ return x+y.p; },0); for(let i=0;i<P.ph.length;i++){ const d=T*P.ph[i].p/sum; if(t<a+d || i===P.ph.length-1){ const k=Math.max(0, Math.min(1, (t-a)/d)), h=P.ph[i]; return {i:i, h:h, k:k, a:a, d:d, left:Math.max(0, a+d-t), next:P.ph[i+1]||null, bpm:h.a?h.a+(h.b-h.a)*k:(h.bpm||0)}; } a+=d; } }
function progStart(id, min){ let P=progDef(id, +min); if(!P || !P.ph.length) return false; const sl=P.k==='sleep'||P.k==='noise'||P.k==='sig'; const L=(sl && id==='night' && +min>=30)?+min:(P.len.indexOf(+min)>=0?+min:P.len[Math.min(1, P.len.length-1)]); if(sl) P=progDef(id, L); const T=P.k==='sleep'?P.ph.reduce(function(a,x){ return a+x.p; },0):L; PROG.cur={id:id, P:P, min:L, T:T*60, t:0, done:false, seed:Math.random(), own:sigOwn(), mus:musNew(P.k)}; if(P.k==='yoga'||P.k==='sleep'||P.k==='mom'||P.k==='sig'){ const c=PROG.cur, used=[]; P.ph.forEach(function(h, i){ if(h.gap||h.g) progIns(c, i).forEach(function(k){ if(used.indexOf(k)<0) used.push(k); }); }); try{ localStorage.setItem('sw_band', JSON.stringify(used.slice(0,7))); }catch(err){} } PROG.last=0; PROG.rung=null; beatReset(); progKeep(); return true; }
/* 다시 열었을 때 이어 감 */
function progBack(o){ const P=progDef(o.id, o.min); if(!P || !P.ph.length || !(o.t>=0)) return false; PROG.cur={id:o.id, P:P, min:o.min, T:o.T, t:o.t, ep:o.ep||0, cnt:o.cnt||0, own:o.own||null, done:false, seed:o.seed||Math.random(), mus:o.mus||musNew(P.k)}; return true; }
function progStop(){ PROG.cur=null; beatReset(); progKeep(); }
function progKeep(){ try{ const c=PROG.cur; if(c && !c.done) localStorage.setItem('sw_prog', JSON.stringify({id:c.id, min:c.min, T:c.T, t:c.t, ep:c.ep||0, cnt:c.cnt||0, own:c.own||null, seed:c.seed, mus:c.mus, at:Date.now()})); else localStorage.removeItem('sw_prog'); }catch(err){} }
/* 시계: 소리가 나는 동안만 감. 멈추면 그 자리에서 기다림 */
function progTick(){ const c=PROG.cur, C=ENG.ctx; if(!c || !C) return; const now=C.currentTime; if(ENG.on && !(LOCK.on && !LOCK.ok) && PROG.last) c.t+=Math.max(0, Math.min(6, now-PROG.last)); PROG.last=now; /* 깨우는 수면은 벽시계를 따름: 폰이 멈췄다 와도, 밤에 잠깐 꺼도 깨울 시각은 그대로 */ if(c.P.wakeAt && c.t>0){ if(!c.ep) c.ep=Date.now()-c.t*1000; const w=(Date.now()-c.ep)/1000; if(Math.abs(w-c.t)>5) c.t=Math.max(0, w); } if((c.id==='mom_song'||c.id==='sig_mom') && !c.cnt && c.t>c.T*0.6){ c.cnt=1; TUNE.days=TUNE.days.concat([Date.now()]).slice(-40); tuneSave(); } if(c.t>=c.T) c.done=true; if(now-(PROG.keepAt||0)>5){ PROG.keepAt=now; progKeep(); } }
/* 룸 판단 위에 단계를 얹음 */
function progState(S, lay){ const c=PROG.cur; if(!c) return S; const P=c.P, A=progAt(P, c.T, c.t), h=A.h; S.prog=c.id; S.pk=P.k; S.pa=A; S.chimeOn=false; S.fx=S.fx||{}; S.mode={id:'prog', ko:P.ko+', '+h.n, role:'suite'}; S.why=S.why.filter(function(x){ return x[0]==='날'||x[0]==='조'; }); S.tone=20000; S.natRole=null;
  if(P.tune && P.k==='mom') S.harm={key:tuneGet().key, mode:'major'}; if(P.k==='noise'){ if(TUNE.on && P.baby && A.h.st!=='c'){ S.harm={key:tuneGet().key, mode:'major'}; S.harmNow=true; S.song='hear'; } return noiseState(S, c, P, A); }
  if(P.k!=='run'){ const M=c.mus; S.harm={key:(M.key+((P.k==='yoga'||P.k==='sig')&&c.T>1500?M.mv[Math.min(8, A.i>>1)]:0))%12, mode:M.mode}; S.harmNow=true; } if(P.tune){ S.harm={key:tuneGet().key, mode:'major'}; } if(P.baby){ lullState(S, c, P, A); if(P.sig){ brCombo(S, h.br, {}, 'normal'); S.points=[]; sigApply(S, c, h, A); S.song=h.song||''; S.natMul=1; S.natDb=-120; S.swBus=-60; if(A.i===2) S.dba-=6*A.k; } return S; } if(P.k==='sleep') return sleepState(S, lay, c, P, A);
  const edge=Math.min(1, c.t/6), tail=Math.max(0, Math.min(1, (c.T-c.t)/(P.k==='run'?3:(P.quiet?90:25))));
  if(P.k==='run'){ S.run=true; S.dba=ENG.calib+RULES.beat.db; S.natDb=-16; S.ambMul=0; S.swOn=false; S.breathOn=false; S.gk=null; S.points=[]; S.resoOn=false; S.fx={muffle:0,cosmos:0,warp:0}; S.motion=0; S.natMul=edge*tail; S.why.unshift(['러닝', P.ko+' '+(c.T/60)+'분, '+h.n+', 한 걸음에 한 박 '+Math.round(A.bpm)]); return S; }
  const N=P.ph[A.i-1], u=smooth(Math.min(1, A.k*A.d/(P.k==='sig'&&(h.still||(N&&N.still)||c.T<=420)?20:45))), mx=function(k, d){ const b=h[k]==null?d:h[k], a=N?(N[k]==null?d:N[k]):b; return a+(b-a)*u; };   /* 단계 사이는 45초에 걸쳐. 대표 프리셋의 빈 곳과 짧은 것은 20초 */
  S.dba=mx('d', 42)+20*Math.log10(Math.max(0.01, edge*tail)); S.natDb=mx('nat', -4); S.swBus=mx('sw', -8); S.tone=Math.min(20000, Math.exp(mx0(N, h, u))); S.fx={muffle:0, cosmos:mx('cos', 0), warp:0}; S.motion=h.g?0.2:0.4;
  brCombo(S, h.br, lay, 'normal'); S.bedPref=null; S.points=lay.points?(h.pts||[]).slice():[]; S.gk=(lay.gugak && h.gap && !(h.g>=0.3) && c.T-c.t>40)?h.gap.slice():null; /* 박이 있는 단계의 선율은 박 엔진이 같은 박으로 */ S.gkDb=-5; pickApply(S, c, A.i, lay); if(h.song){ S.song=h.song; S.gk=null; } if(P.k==='sig') sigApply(S, c, h, A); S.groove=(h.g && lay.gugak)?h.g:0;
  S.bedKey='프로그램|'+c.id+'|'+c.seed+'|'+(P.wave?0:A.i>>1); S.pool=P.pool?P.pool.map(function(x){ return x.slice(); }):(S.pool&&S.pool.length?S.pool:[['water',1]]); S.why.unshift([P.k==='yoga'?'요가와 명상':'프로그램', P.ko+' '+(c.T/60)+'분, '+h.n]); return S; }
/* 수면의 소리: 크기는 밤새 아래로만, 아침에만 위로 */
function sleepState(S, lay, c, P, A){ const R=RULES.sleep, h=A.h, N=P.ph[A.i-1], u=smooth(Math.min(1, A.k*A.d/Math.min(P.xf, A.d*0.6))), mx=function(k, d){ const b=h[k]==null?d:h[k], a=N?(N[k]==null?d:N[k]):b; return a+(b-a)*u; }; const on=P.ph[0].p*60, am=h.st==='wake'||h.st==='up', f=P.fade*60; let dba;
  const lowQ=function(t){ const x=Math.max(0, Math.min(1, (t-on)/f)); return R.ph.on.d-3-(R.ph.on.d-3-22)*smooth(x); }, lowN=function(){ const b=R.night[h.st]||32, a=N&&R.night[N.st]?R.night[N.st]:R.ph.on.d-3; return a+(b-a)*u; };
  if(h.st==='on') dba=h.d-3*smooth(A.k)+20*Math.log10(Math.max(0.01, Math.min(1, c.t/6))); else if(am){ const lo=P.night?29:24, W=P.ph.findIndex(function(x){ return x.st==='wake'||x.st==='up'; }), first=P.ph[W]; const t0=P.ph.slice(0, W).reduce(function(a,x){ return a+x.p; },0)/P.ph.reduce(function(a,x){ return a+x.p; },0)*c.T; dba=h.st==='wake'?lo+(h.d-lo)*smooth(A.k):(first.st==='up'?lo+(h.d-lo)*smooth(Math.min(1, A.k*1.6)):R.ph.wake.d+(h.d-R.ph.wake.d)*smooth(A.k)); } else dba=P.night?lowN():lowQ(c.t);
  const tail=Math.max(0, Math.min(1, (c.T-c.t)/(P.quiet?120:20))); S.hush=!am && h.st!=='on' && !P.night && c.t-on>f; S.dba=S.hush?-40:dba+20*Math.log10(Math.max(0.01, tail)); S.natOn=!!lay.nature && !S.hush; S.swOn=!!lay.sumwave; S.natDb=mx('nat', -4); S.swBus=mx('sw', -8); S.tone=Math.min(20000, Math.exp(mx0(N, h, u))); S.fx={muffle:0, cosmos:mx('cos', 0), warp:0}; S.motion=0.2; S.sleepSt=h.st; S.natRole=am?null:'sleep';
  brCombo(S, h.br, lay, 'normal'); S.bedPref=null; S.points=am&&lay.points?(h.pts||[]).slice():[]; S.gk=(lay.gugak && h.gap && !(h.st==='on' && A.k>0.9) && c.T-c.t>30)?h.gap.slice():null; S.gkDb=h.st==='on'?-7:-5; if(h.insts) pickApply(S, c, A.i, lay); S.groove=0;
  S.pool=am?[['birds',3],['water',1]]:(c.seed<0.34?[['sea',1]]:(c.seed<0.67?[['water',1]]:[['sea',1],['rain',1]])); S.bedKey='수면|'+c.seed+'|'+(am?'아침':'밤'); S.why.unshift(['수면', P.ko+', '+h.n+(S.hush?', 고요':'')+(P.night?', 밤새 작게':'')]); return S; }
function mx0(N, h, u){ const b=Math.log(h.tone||20000), a=N?Math.log(N.tone||20000):b; return a+(b-a)*u; }
/* 울림: 단계 첫머리, 몇 초마다, 끝 */
function progRing(S, now){ const c=PROG.cur; if(!c || !S.pa || S.run || S.off || !ENG.on || S.pk==='sleep' || S.noise || c.P.baby) return; const A=S.pa, R=PROG.rung||(PROG.rung={i:-1, n:0}); const ring=function(k, db){ if(!realNotes(k)) return false; const r=noteRange(k); let m=r.lo; const U=RULES.melody.note[k].unp; if(!U) while(((m-ENG.key)%12+12)%12 && m<r.hi) m++; else m=ENG.real.notes[k][0].m; playNote(k, m, 0.6, now+0.1, ENG.N.gkX, db); ENG.log.push([Date.now(), '울림', k]); return true; };
  if(R.i!==A.i){ const first=R.i<0; if(!A.h.bell || A.k*A.d>20 || ring(A.h.bell, -13)){ R.i=A.i; R.n=A.h.every?Math.floor(A.k*A.d/A.h.every):0; if(!first) ENG.log.push([Date.now(), '단계', A.h.n]); } }
  else if(A.h.every){ const n=Math.floor(A.k*A.d/A.h.every); if(n>R.n && A.left>8){ R.n=n; ring(A.h.ring, A.h.ring==='편종'?-15:-14); } }
  if(!c.P.quiet && !R.end && c.T-c.t<9){ R.end=true; ring(c.P.end||'띵샤', -12); } }
function progInsts(S){ const c=PROG.cur; if(!c || !S || !S.pa || (S.noise && !S.song)) return []; if(S.song || (c.P.tune && !S.run)){ return [tuneGet().inst].concat(tuneAcc(c), c.P.baby?[]:['별빛종','띵샤']).filter(matHas); } if(S.noise) return []; const L=[]; if(S.run) return ['신스플럭','피아노','별빛종','린드럼'].filter(matHas); const add=function(h){ if(!h) return; [h.bell, h.ring].concat(h.g?['퍼커션','핸드팬','업라이트']:[], h.pts||[]).forEach(function(k){ if(k && L.indexOf(k)<0 && matHas(k)) L.push(k); }); }; add(S.pa.h); [S.pa.i, S.pa.left<60?S.pa.i+1:-1].forEach(function(i){ const h=c.P.ph[i]; if(h && (h.g>=0.3 || i!==S.pa.i)) progIns(c, i).forEach(function(k){ if(L.indexOf(k)<0 && matHas(k)) L.push(k); }); }); if(S.pa.left<60) add(S.pa.next); if(!c.P.quiet && c.T-c.t<120) [c.P.end||'띵샤'].forEach(function(k){ if(L.indexOf(k)<0 && matHas(k)) L.push(k); }); return L; }
