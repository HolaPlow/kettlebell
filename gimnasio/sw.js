const C='gym-v4';
const FONTS=['barlow-latin-400','barlow-latin-500','barlow-latin-600','barlow-condensed-latin-600','barlow-condensed-latin-700','barlow-condensed-latin-800'].map(f=>'fonts/'+f+'-normal.woff2');
const FILES=['./','index.html','rutina.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',...FONTS];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Primero la red (para recibir la rutina nueva), con 3 s de espera máxima; si no, lo guardado.
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,3000))])
    .then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});}return res;})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
