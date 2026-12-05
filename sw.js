const V='pos-v17',FB='https://www.gstatic.com/firebasejs/10.12.2/',
CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','firebase-config.js'],
EXT=['https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js',FB+'firebase-app-compat.js',FB+'firebase-auth-compat.js',FB+'firebase-firestore-compat.js'];
/* GitHub Pages lets the browser reuse a file for 10 minutes. Always ask the server whether the file changed ('reload' / 'no-cache'), otherwise a new version can stay hidden behind the old one. */
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{
 await Promise.allSettled([...CORE.map(u=>c.add(new Request(u,{cache:'reload'}))),...EXT.map(u=>c.add(new Request(u,{mode:'no-cors'})))])}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const fresh=req=>fetch(new Request(req.url,{cache:'no-cache'})).then(r=>{if(r&&r.ok)caches.open(V).then(c=>c.put(req,r.clone()));return r});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin){      /* the app itself: newest version first; saved copy if offline or slower than 2.5 s */
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(hit=>{const net=fresh(q);if(!hit)return net;
   return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),new Promise(res=>setTimeout(()=>res(hit),2500))])}));return}
 if(EXT.includes(q.url)){             /* pinned library versions never change: saved copy first */
  e.respondWith(caches.match(q).then(hit=>hit||fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque'))caches.open(V).then(c=>c.put(q,r.clone()));return r})))}});
