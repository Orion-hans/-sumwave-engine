/* 재료 잠금(2027-01-01 형 "응 그러자. 가자"): 저장소의 재료는 AES-GCM 256 으로 잠가 두고, 열쇠가 있는 기기에서만 풀어서 씀. 파일 앞 12바이트는 파일마다 다른 시작값. 열쇠는 주소 끝 #k= 로 한 번 받아 이 기기에만 남기고 주소에서 지움(서버로는 안 감). 폴더를 골라 넣은 재료는 잠금과 상관없음 */
const LOCK={ on:false, chk:'', raw:null, ck:null, ok:false, urls:new Map(), beds:[], err:'' };
const lkB64=function(s){ const b=atob(s.replace(/-/g,'+').replace(/_/g,'/')); const u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; };
/* 주소 전체를 붙여 넣어도, 열쇠만 넣어도 됨 */
function lkRead(s){ const m=/(?:^|[#&]k=)([\w-]{43})(?![\w-])/.exec(String(s||'').trim()); return m?m[1]:null; }
/* 주소 끝의 열쇠를 집어 들고 주소에서는 바로 지움 */
function lkTake(){ const k=lkRead(location.hash); if(!k) return false; LOCK.pend=k; try{ history.replaceState(null, '', location.pathname+location.search+location.hash.replace(/([#&])k=[\w-]{43}&?/, '$1').replace(/[#&]$/, '')); }catch(err){} return true; }
async function lkUse(k){ try{ LOCK.raw=k; LOCK.ck=await crypto.subtle.importKey('raw', lkB64(k), 'AES-GCM', false, ['decrypt']); if(LOCK.chk) await lkOpen(lkB64(LOCK.chk).buffer); LOCK.ok=true; LOCK.err=''; try{ localStorage.setItem('sw_key', k); }catch(err){} return true; }catch(err){ LOCK.ck=null; LOCK.ok=false; LOCK.err='열쇠가 안 맞아요'; return false; } }
async function lkOpen(ab){ if(!LOCK.ck) throw new Error('열쇠 없음'); const u=new Uint8Array(ab); return crypto.subtle.decrypt({name:'AES-GCM', iv:u.subarray(0,12)}, LOCK.ck, u.subarray(12)); }
/* 목록을 받은 뒤: 잠긴 재료면 주소나 이 기기에 둔 열쇠로 엶 */
async function lkStart(m){ LOCK.on=!!(m && m.lock); if(!LOCK.on) return true; LOCK.chk=m.lock.chk; if(LOCK.ok) return true; let k=LOCK.pend; LOCK.pend=null; if(k && await lkUse(k)) return true;
  try{ k=localStorage.getItem('sw_key'); }catch(err){ k=null; } return k?lkUse(k):false; }
/* 흘려 트는 녹음: 통째로 받아 풀고 이 기기 안 주소로 만듦. 오래 안 쓴 것부터 내려놓음 */
function lkUrl(f){ const x=LOCK.urls.get(f); if(x && x.url){ x.t=Date.now(); return x.url; } return null; }
function lkLoad(f){ let x=LOCK.urls.get(f); if(x) return x.p; x={url:null, t:Date.now(), n:0}; LOCK.urls.set(f, x); x.p=f.arrayBuffer().then(function(ab){ x.n=ab.byteLength; x.url=URL.createObjectURL(new Blob([ab], {type:'audio/mp4'})); x.t=Date.now(); lkTrim(); return x.url; }, function(err){ LOCK.urls.delete(f); throw err; }); return x.p; }
function lkTrim(){ const max=(ENG.lite?70:200)*1048576; let sum=0; LOCK.urls.forEach(function(x){ sum+=x.n; }); if(sum<=max) return; const used={}; LOCK.beds.forEach(function(B){ B.v.forEach(function(v){ if(v.el.src) used[v.el.src]=1; }); });
  Array.from(LOCK.urls.entries()).filter(function(a){ return a[1].url && !used[a[1].url] && Date.now()-a[1].t>20000; }).sort(function(a,b){ return a[1].t-b[1].t; }).forEach(function(a){ if(sum<=max) return; URL.revokeObjectURL(a[1].url); LOCK.urls.delete(a[0]); sum-=a[1].n; }); }
lkTake();
