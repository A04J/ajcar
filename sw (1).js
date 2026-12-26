const CACHE='ajcar-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Primero la red (siempre la versión nueva); la copia guardada solo sin internet.
// No guarda nada de Supabase ni de otros dominios.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)));}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||Response.error())));
});

self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(self.registration.showNotification(d.title||'AJCAR',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',vibrate:[200,100,200],tag:d.tag,renotify:!!d.tag}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')));});
