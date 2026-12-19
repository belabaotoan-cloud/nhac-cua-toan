const C='nhac-v5';
const FILES=['./','index.html','manifest.webmanifest','jsmediatags.min.js','me.jpg','icon-180.png','icon-192.png','icon-512.png','fonts/playfair-display-latin-600-normal.woff2','fonts/playfair-display-vietnamese-600-normal.woff2','fonts/playfair-display-latin-700-normal.woff2','fonts/playfair-display-vietnamese-700-normal.woff2','fonts/playfair-display-latin-800-normal.woff2','fonts/playfair-display-vietnamese-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nhac-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
e.respondWith(caches.open(C).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net;})));});
