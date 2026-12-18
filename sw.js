const cacheName='knowledge-dino-grade3-pages-v4'
const shell=['./','index.html','battle.html','device.html','catalog.js','core.js','hub.js','hub.css','battle.js','scene.js','voice.js','combat.css','zones.webp','hangar.webp','app.webmanifest','icon.png','island.html','island.js','three.min.js']
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onmessage=e=>{
 if(e.data==='cache')e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['vosk.js','english.tar.gz'])).then(()=>e.ports[0].postMessage(true)).catch(()=>e.ports[0].postMessage(false)))
}
self.onfetch=e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(cacheName).then(async c=>{
 const cached=await c.match(e.request)
 if(!cached&&/\/(vosk.js|english.tar.gz)$/.test(e.request.url)){
 const earlier=await caches.match(e.request)
 if(earlier)return earlier
 }
 if(cached)return cached
 const r=await fetch(e.request)
 if(r.ok&&/\/(vosk.js|english.tar.gz)$/.test(e.request.url))await c.put(e.request,r.clone()).catch(()=>{})
 return r
 }))
}
