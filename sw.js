/* Mise en cache hors ligne du pupitre et de la télécommande */
const C='saeiv-bus-v1';
const F=['./','index.html','pupitre.html','formateur.html','pupitre.webmanifest','formateur.webmanifest','icon-pupitre-192.png','icon-pupitre-512.png','icon-formateur-180.png','icon-formateur-192.png','icon-formateur-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const n=fetch(e.request).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put(e.request,y))}return x}).catch(()=>r);return r||n}))});
