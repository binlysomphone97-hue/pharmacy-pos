const V='pos-v12',FB='https://www.gstatic.com/firebasejs/10.12.2/',
CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','firebase-config.js'],
EXT=['https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js',FB+'firebase-app-compat.js',FB+'firebase-auth-compat.js',FB+'firebase-firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{
 await Promise.allSettled([...CORE.map(u=>c.add(u)),...EXT.map(u=>c.add(new Request(u,{mode:'no-cors'})))])}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin&&!EXT.includes(e.request.url))return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque'))caches.open(V).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>hit);return hit||net}))});
