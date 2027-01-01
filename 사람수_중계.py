#!/usr/bin/env python3
# 사람 수 센서와 숨웨이브 엔진 사이를 잇는 작은 다리. 엔진을 트는 컴퓨터에서 켜 둠(파이썬만 있으면 됨).
#   python3 사람수_중계.py            센서가 보내 주는 것을 받음(Milesight VS121-P 의 HTTP 보내기 주소를 http://이컴퓨터:8787/in 으로)
#   python3 사람수_중계.py --읽기 http://센서주소/sensor/이름      5초마다 읽어 옴({"state":"3"} 이나 {"people":3} 꼴)
#   python3 사람수_중계.py --읽기 'http://이름:비번@센서주소/vb.htm?getppccurnumber'   VS121-P 에 직접 물음
# 엔진 주소 뒤에 &sensor=http://127.0.0.1:8787/people
import http.server,json,re,sys,threading,time,urllib.parse,urllib.request
ST={'n':None,'at':0}
def count(j):
    """센서마다 다른 꼴에서 지금 사람 수를 찾음. 구역이 여럿이면 합"""
    if isinstance(j,list): v=[count(x) for x in j]; v=[x for x in v if x is not None]; return sum(v) if v else None
    if not isinstance(j,dict): return None
    for k in ('people','current_total','total_count','current_count','state','value'):
        try:
            if k in j and j[k] is not None: return max(0,int(float(j[k])))
        except (TypeError,ValueError): pass
    c=j.get('current_counted')
    if isinstance(c,list): return sum(int(x) for x in c if isinstance(x,(int,float)))
    if isinstance(c,(int,float)): return int(c)
    for k in ('data','region_data','region_trigger_data'):
        if k in j:
            v=count(j[k])
            if v is not None: return v
    return None
def put(n):
    if n is None: return
    if n!=ST['n']: print(time.strftime('%H:%M:%S'),n,'명',flush=True)
    ST['n']=n; ST['at']=time.time()
class H(http.server.BaseHTTPRequestHandler):
    def log_message(s,*a): pass
    def out(s,code,o):
        b=json.dumps(o).encode(); s.send_response(code)
        for k,v in (('Content-Type','application/json'),('Content-Length',str(len(b))),('Cache-Control','no-store'),('Access-Control-Allow-Origin','*'),('Access-Control-Allow-Headers','*'),('Access-Control-Allow-Private-Network','true'),('Access-Control-Allow-Local-Network','true')): s.send_header(k,v)
        s.end_headers(); s.wfile.write(b)
    def do_OPTIONS(s): s.out(200,{})
    def do_GET(s): s.out(200,{'people':ST['n'] if time.time()-ST['at']<180 else None})   # 3분 넘게 소식이 없으면 모름
    def do_POST(s):
        try: put(count(json.loads(s.rfile.read(min(int(s.headers.get('Content-Length') or 0),2000000)))))
        except Exception as e: print('못 읽음',e,flush=True)
        s.out(200,{'ok':True})
def opener(u):
    # 주소에 이름:비번@ 이 있으면 다이제스트 인증으로 물음(VS121-P)
    p=urllib.parse.urlsplit(u); h=[]
    if p.username:
        u=urllib.parse.urlunsplit((p.scheme,p.netloc.rsplit('@',1)[1],p.path,p.query,'')); m=urllib.request.HTTPPasswordMgrWithDefaultRealm(); m.add_password(None,u,urllib.parse.unquote(p.username),urllib.parse.unquote(p.password or '')); h=[urllib.request.HTTPDigestAuthHandler(m)]
    return urllib.request.build_opener(*h),u
def read(op,u):
    t=op.open(u,timeout=4).read().decode('utf-8','replace'); m=re.search(r'getppccurnumber\s*=\s*(\d+)',t)
    return int(m.group(1)) if m else count(json.loads(t))
def poll(u):
    op,u=opener(u)
    while True:
        try: put(read(op,u))
        except Exception as e: print('센서에서 못 읽음',e,flush=True)
        time.sleep(5)
if __name__=='__main__':
    if '--읽기' in sys.argv: threading.Thread(target=poll,args=(sys.argv[sys.argv.index('--읽기')+1],),daemon=True).start()
    print('엔진 주소 뒤에  &sensor=http://127.0.0.1:8787/people',flush=True); http.server.ThreadingHTTPServer(('0.0.0.0',8787),H).serve_forever()
