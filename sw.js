const cacheName='double-key-pwa-3';
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(['./','./index.html','./app.webmanifest','./key192.png','./key512.png'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})());
self.onactivate=e=>e.waitUntil((async()=>{await caches.delete('double-key-pwa-2');await self.clients.claim()})());
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope)){
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
};
