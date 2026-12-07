const F=['./','index.html','manifest.json','logo-192.png','logo-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('nda-v2').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
