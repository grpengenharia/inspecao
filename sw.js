/* GRP – inspeção de cerca elétrica: funciona sem internet */
const C='grp-inspecao-1.1',ARQ=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(fetch(e.request).then(x=>{if(x&&x.ok){const cp=x.clone();caches.open(C).then(c=>c.put('index.html',cp))}return x}).catch(()=>caches.match('index.html').then(r=>r||caches.match('./'))));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const net=fetch(e.request).then(x=>{if(x&&x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(e.request,cp))}return x}).catch(()=>r);return r||net}))});
