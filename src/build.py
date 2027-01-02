import io,hashlib,os,json
FILES=('rules.js','harmony.js','breath.js','core.js','space.js','lock.js','audio.js','sound2.js','melgen.js','idiom.js','song.js','flow.js','tunes.js','bgm.js','band.js','lobbygen.js','fit.js','live.js','soul.js','me.js','stay.js','soak.js','pick.js','noise.js','mom.js','sig.js','prog.js','beat.js','bin.js','ui.js','sky3.js','stage.js','mine.js','link.js')
js='\n'.join(io.open(f,encoding='utf-8').read() for f in FILES)
js+='\nwindow.__ENGX={RULES:RULES, idChordPcs:idChordPcs, idChordAt:idChordAt, ensureMel:ensureMel, bandMore:bandMore, SOAK:SOAK, PROG:PROG, BG:BG, bgmSet:bgmSet, bgmDay:bgmDay, bgmToday:bgmToday, bgmNext:bgmNext, bgmSpan:bgmSpan, tuneOf:tuneOf, playTune:playTune, sigBuild:sigBuild, sigOwn:sigOwn, natDepth:natDepth, PICK:PICK, TUNE:TUNE, tuneMake:tuneMake, tuneNew:tuneNew, tuneGet:tuneGet, tuneBar:tuneBar, SG:SG, stepBase:stepBase, beatBpm:beatBpm, NZ:NZ, nzBuild:nzBuild, progIns:progIns, progMel:progMel, pickMode:pickMode, pickSave:pickSave, yogaBar:yogaBar, MYP:MYP, BIN:BIN, binSet:binSet, myCheck:myCheck, myBuild:myBuild, progDef:progDef, sleepBuild:sleepBuild, progState:progState, BT:BT, STEP:STEP, progAt:progAt, progStart:progStart, progTick:progTick, beatTick:beatTick, runBar:runBar, stepPush:stepPush, stepRate:stepRate, songNew:songNew, soakText:soakText, soakTick:soakTick, playNote:playNote, flowE:flowE, idSlot:idSlot, resolve:resolve, ENG:ENG, engineStart:engineStart, engineApply:engineApply, meterDb:meterDb, sunTimes:sunTimes, solarTerm:solarTerm, placeholders:placeholders, loadFolder:loadFolder, rmsOf:rmsOf, genPhrase:genPhrase, genBreathPhrase:genBreathPhrase, playBreathPhrase:playBreathPhrase, playLegato:playLegato, legRender:legRender, playIdiom:playIdiom, idChoose:idChoose, idSlot:idSlot, harmSet:harmSet, noteSet:noteSet, lgSection:lgSection, vGroup:vGroup, pianoPiece:pianoPiece, lgBar:lgBar, playPhrase:playPhrase, hpPhrase:hpPhrase, noteRange:noteRange, sheetLayout:sheetLayout, sheetMidi:sheetMidi, saengMidi:saengMidi, noteSet:noteSet, sliceSheet:sliceSheet, splitPhrases:splitPhrases, m2f:m2f, sceneOf:sceneOf, natPool:natPool, fxWeather:fxWeather, natPick:natPick, hpScale:hpScale, melNeeded:melNeeded, ensureMel:ensureMel, StreamBed:StreamBed, lgChord:lgChord, lgVoice:lgVoice, harmOf:harmOf, harmSet:harmSet, bedApply:bedApply, natFit:natFit, natFrom:natFrom, MAT:MAT, WX:WX, siteFollow:siteFollow, wxNow:wxNow, wxPack:wxPack, wxCode:wxCode, SENSOR:SENSOR, DOG:DOG, touchNote:touchNote, matSave:matSave, UIX:UIX, LEAD:LEAD, leadBegin:leadBegin, leadPress:leadPress, leadRelease:leadRelease, ME:ME, meW:meW, meAdd:meAdd, meNow:meNow, meLike:meLike, meOther:meOther, feelCombo:feelCombo, feelAuto:feelAuto, breathPhase:breathPhase, seasonW:seasonW, fragOf:fragOf, resoNotes:resoNotes, HEART:HEART, hrPush:hrPush, hrParse:hrParse, REC:REC, quadGain:quadGain, quadTick:quadTick, quadBuild:quadBuild, quadPing:quadPing, stayBegin:stayBegin, stayEnd:stayEnd, lampColor:lampColor, qrMake:qrMake, LOCK:LOCK, lkUse:lkUse, lkRead:lkRead, liteKeep:liteKeep, melInsts:melInsts};'
assert '</script>' not in js
ver=hashlib.md5((js+io.open('shell.html',encoding='utf-8').read()).encode()).hexdigest()[:8]
js=js.replace('__VER__', ver)
h=io.open('shell.html',encoding='utf-8').read().replace('/*__JS__*/','(function(){\n"use strict";\n'+js+'\n})();')
for bad in ('—','·'): assert bad not in h, repr(bad)
io.open('out.html','w',encoding='utf-8').write(h)
os.makedirs('dist',exist_ok=True)
io.open('dist/index.html','w',encoding='utf-8').write(h)
man={"name":"숨웨이브 엔진","short_name":"숨웨이브","description":"사운드오아시스 공간 사운드 자동 재생","lang":"ko","start_url":"./","scope":"./","display":"standalone","background_color":"#26332b","theme_color":"#26332b",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"},{"src":"icon.svg","sizes":"any","type":"image/svg+xml"}]}
io.open('dist/manifest.webmanifest','w',encoding='utf-8').write(json.dumps(man,ensure_ascii=False,indent=1))
sw='''/* 숨웨이브 엔진 앱 껍데기 저장(재료는 기기 저장소 OPFS 에 따로) */
const CACHE='sumwave-%s'; const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{ const r=e.request; const u=new URL(r.url); if(r.method!=='GET' || u.origin!==location.origin || decodeURIComponent(u.pathname).indexOf('/재료/')>=0 || r.headers.has('range')) return;
  e.respondWith(fetch(r, {cache:'no-cache'}).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r, cp)); } return res; }).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')))); });
''' % ver
io.open('dist/sw.js','w',encoding='utf-8').write(sw)
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#1f5f8b"/><circle cx="256" cy="256" r="150" fill="none" stroke="#e8f0f6" stroke-opacity=".35" stroke-width="10"/><circle cx="256" cy="256" r="96" fill="#e8f0f6"/></svg>'
io.open('dist/icon.svg','w').write(svg)
from PIL import Image, ImageDraw
for n in (192,512):
    S=n*4; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,S-1,S-1], radius=int(S*112/512), fill=(31,95,139,255))
    c=S/2; r1=S*150/512; w=int(S*10/512); d.ellipse([c-r1,c-r1,c+r1,c+r1], outline=(232,240,246,96), width=w)
    r2=S*96/512; d.ellipse([c-r2,c-r2,c+r2,c+r2], fill=(232,240,246,255))
    im.resize((n,n), Image.LANCZOS).save('dist/icon-%d.png'%n)
io.open('dist/.nojekyll','w').write('')
print(len(h.encode()), hashlib.md5(h.encode()).hexdigest(), ver)
