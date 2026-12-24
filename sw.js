// Red primero para tener siempre el programa nuevo; copia guardada cuando no hay internet
const C='vm-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vm-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!/^https?:/.test(q.url))return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(q,{ignoreSearch:q.mode==='navigate'});
  const net=fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r});
  if(!old)return net;return Promise.race([net,new Promise(r=>setTimeout(()=>r(old.clone()),3000))]).catch(()=>old)})())});
