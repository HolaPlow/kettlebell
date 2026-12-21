const C='vistazo-v2';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','../gimnasio/rutina.js','../gimnasio/fonts/barlow-condensed-latin-700-normal.woff2','../gimnasio/fonts/barlow-latin-500-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// Borra solo sus versiones viejas, no lo guardado por las otras apps.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vistazo-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Primero la red (rutina nueva), 3 s como máximo; si no, lo guardado.
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,3000))])
    .then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});}return res;})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
