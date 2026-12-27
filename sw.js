const C='meydan-v12',F=['./','index.html','app.js','g2048.js','penalti.js','kosu.js','blok.js','kelime.js','balon.js','golge.js','vapur.js','kilim.js','cay.js','lokum.js','kizil.js','orman.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','manifest.webmanifest','icon192.png','icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
