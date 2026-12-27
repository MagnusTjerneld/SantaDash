// Santa Dash offline: the newest version when there is a connection, the saved one when there is not.
// build.py fills in the version, so every new build gets its own cache.
const NAME='santadash-@@VERSION@@',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// other games live on the same address, so only ever clear our own caches
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('santadash-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
  const page=r.mode=='navigate',saved=()=>caches.open(NAME).then(c=>c.match(page?'./':r,{ignoreSearch:true}));
  if(!page)return e.respondWith(saved().then(m=>m||fetch(r)));
  // a weak connection counts as none after three seconds
  const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(async a=>{if(!a.ok)throw 0;const copy=a.clone();await caches.open(NAME).then(c=>c.put('./',copy)).catch(()=>{});return a});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(async()=>await saved()||net))});
