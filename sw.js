/* 숨웨이브 엔진 앱 껍데기 저장(재료는 기기 저장소 OPFS 에 따로) */
const CACHE='sumwave-a5061252'; const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{ const r=e.request; const u=new URL(r.url); if(r.method!=='GET' || u.origin!==location.origin || decodeURIComponent(u.pathname).indexOf('/재료/')>=0 || r.headers.has('range')) return;
  e.respondWith(fetch(r, {cache:'no-cache'}).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r, cp)); } return res; }).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')))); });
