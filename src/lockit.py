"""재료 잠그기: python3 lockit.py 원본재료폴더 내보낼폴더 열쇠파일. 열쇠파일이 없으면 새로 만듦. 안 바뀐 파일은 늘 같은 바이트로 나옴"""
import sys,os,json,hmac,hashlib,base64,unicodedata,secrets
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
src,dst,kf=sys.argv[1:4]
if not os.path.exists(kf): open(kf,'w').write(base64.urlsafe_b64encode(secrets.token_bytes(32)).decode().rstrip('=')); os.chmod(kf,0o600)
k=base64.urlsafe_b64decode(open(kf).read().strip()+'='); assert len(k)==32; A=AESGCM(k)
def seal(path,b): iv=hmac.new(k,path.encode()+b'\0'+hashlib.sha256(b).digest(),hashlib.sha256).digest()[:12]; return iv+A.encrypt(iv,b,None)
L=[]
for root,_,fs in os.walk(src):
    for f in fs:
        if f=='manifest.json' or f.startswith('.'): continue
        fp=os.path.join(root,f); p=os.path.relpath(fp,src); assert unicodedata.is_normalized('NFC',p); c=seal(p,open(fp,'rb').read()); q=os.path.join(dst,p); os.makedirs(os.path.dirname(q),exist_ok=True); open(q,'wb').write(c); L.append({'p':p,'s':len(c)})
L.sort(key=lambda x:x['p']); chk=base64.urlsafe_b64encode(seal('chk','숨웨이브'.encode())).decode().rstrip('=')
json.dump({'lock':{'v':1,'chk':chk},'files':L},open(os.path.join(dst,'manifest.json'),'w'),ensure_ascii=False)
have={x['p'] for x in L}
for root,_,fs in os.walk(dst):
    for f in fs:
        p=os.path.relpath(os.path.join(root,f),dst)
        if p!='manifest.json' and p not in have: print('남는 파일',p); os.remove(os.path.join(root,f))
print(len(L),sum(x['s'] for x in L)/1e6,'MB')
