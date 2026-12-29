// Réseau d'abord, copie locale hors connexion (application, horaires et sourates déjà vus)
const C='gardech-web-83223172', F=['./','icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.pathname.endsWith('.bin')||(u.origin===location.origin&&u.pathname.startsWith('/api/'))||(u.origin!==location.origin&&!['api.alquran.cloud','api.aladhan.com'].includes(u.host)))return;
  const nav=e.request.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname), cle=nav?'./':e.request;   // ne garde pas les demandes ?q= en mémoire
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(cle,k)))}return r})
    .catch(()=>caches.match(cle).then(r=>r||Response.error())));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():clients.openWindow('./')))});
