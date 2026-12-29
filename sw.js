const cacheName='double-key-pwa-1';
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./key192.png','./key512.png'])));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='GET'&&u.href.startsWith(self.registration.scope)){
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
};
