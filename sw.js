// Хранит страничку с картой в телефоне, чтобы она открывалась без интернета. При правке поднимать номер
const C='nyachang-2',F=['./','manifest.json','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// если в телефоне была прошлая версия, открытая страничка сама обновляется
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('nyachang-')&&x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
 if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const q=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
