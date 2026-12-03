const CACHE='holoy-a1-v35';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./assets/css/holoy.css?v=28','./assets/js/core.js?v=24','./assets/js/dictionary.js?v=23','./assets/js/grammar.js?v=23','./assets/js/exams.js?v=23','./assets/js/init.js?v=23','./assets/js/skills.js?v=25','./assets/js/personal.js?v=1','./assets/js/ausbildung.js?v=4','./assets/css/ausbildung.css?v=4'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('holoy-a1-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const refresh=event.request.mode==='navigate'||url.pathname.endsWith('.js')||url.pathname.endsWith('.css')||url.pathname.endsWith('.html');
 if(refresh){
  event.respondWith(fetch(event.request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
   return response;
  }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./index.html'))));
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;}).catch(()=>caches.match('./index.html'))));
});
