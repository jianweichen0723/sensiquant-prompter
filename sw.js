const cacheName='sensiquant-prompter-v1';
const root=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.add(new Request(root,{cache:'reload'}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||!e.request.url.startsWith(root))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  try{
   const r=await fetch(e.request,{signal:AbortSignal.timeout(4500)});
   if(r.ok && (r.headers.get('content-type')||'').includes('text/html')){
    await c.put(root,r.clone());return r;
   }
   return (await c.match(root))||r;
  }catch{ return (await c.match(root))||Response.error(); }
 })());
});
