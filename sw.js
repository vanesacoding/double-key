const cacheName='double-key-pwa-10';
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(['./','./index.html','./app.webmanifest','./key192.png','./key512.png'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})());
self.onactivate=e=>e.waitUntil((async()=>{await caches.delete('double-key-pwa-9');await self.clients.claim()})());
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope)){
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
};

// Only the running worker holds the non-extractable key. Never cache it on disk.
const sessions=new Map();
self.onmessage=e=>{
 const {type,token,key,deadline}=e.data||{};
 if(!e.source?.url.startsWith(self.registration.scope)||typeof token!=='string'||token.length!==44)return;
 const now=Date.now();
 for(const [t,r] of sessions)if(r.deadline<=now)sessions.delete(t);
 if(type==='hold'&&key?.extractable===false&&deadline>now&&deadline<=now+180000){
  const r={key,deadline};sessions.set(token,r);
  setTimeout(()=>{if(sessions.get(token)===r)sessions.delete(token)},deadline-now)
 }else if(type==='drop')sessions.delete(token);
 else if(type==='take'){
  const r=sessions.get(token);sessions.delete(token);
  e.ports[0]?.postMessage(r||null)
 }
};
