// Red primero para tener siempre el programa nuevo; copia guardada cuando no hay internet
const C='vm-2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(u=>new Request(u,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vm-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.cache==='no-store'||!/^https?:/.test(q.url))return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(q,{ignoreSearch:q.mode==='navigate'});
  const net=(new URL(q.url).origin===location.origin?fetch(q.url,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r});
  if(!old)return net;return Promise.race([net,new Promise(r=>setTimeout(()=>r(old.clone()),3000))]).catch(()=>old)})())});
