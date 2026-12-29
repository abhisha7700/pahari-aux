const CACHE="pahari-aux-v11";
const SHELL=["./","index.html","assets/manifest.webmanifest","assets/icon-192.png","assets/icon-512.png","assets/icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{
    const c=r.clone(); caches.open(CACHE).then(k=>k.put(e.request,c)); return r;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));
});
