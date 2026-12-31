// Network-first: selalu ambil versi terbaru kalau online, pakai cache kalau offline.
// no-cache = selalu tanya server dulu (pakai ETag), supaya cache HTTP 10 menit GitHub tidak menahan versi lama.
const C='temansuci-v46';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','hayya.mp3','doa.js','dzikir2.js','font/jakarta-latin.woff2','font/jakarta-latin-ext.woff2','font/amiri-quran-arab.woff2','font/amiri-quran-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===location.origin;
 const net=same?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request);
 e.respondWith(net.then(r=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:same}).then(m=>m||(same?caches.match('index.html'):Response.error()))))});
