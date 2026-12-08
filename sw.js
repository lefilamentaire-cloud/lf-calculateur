// Keeps the app usable offline; bump the name to ship an update.
const C='lfcalc-v2',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-32.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Cache-first; the OCR files from the CDN are kept after their first download.
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
  if(res.ok&&/jsdelivr|tessdata/.test(e.request.url)){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy))}
  return res}))));
