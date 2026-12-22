// Abre na hora com a cópia guardada e busca a versão nova por trás, para a próxima vez.
const C='velha-ghael';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const net=fetch(e.request).then(async r=>{
  if(r.ok||r.type==='opaque'){const k=r.clone();await (await caches.open(C)).put(e.request,k)}
  return r;
 });
 e.waitUntil(net.catch(()=>{}));
 // O nome e o ícone do aplicativo vêm sempre da versão nova, se houver internet.
 if(e.request.url.endsWith('.webmanifest'))return e.respondWith(net.catch(()=>caches.match(e.request)));
 e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(r=>r||net));
});
