const CACHE="vertice-fuvest-supabase-v21";
const FILES=["./","./index.html","./styles.css","./script.js","./data.js","./manifest.webmanifest","./assets/vertice-mark.svg","./assets/subjects/portugues.svg","./assets/subjects/matematica.svg","./assets/subjects/fisica.svg","./assets/subjects/quimica.svg","./assets/subjects/biologia.svg","./assets/subjects/geografia.svg","./assets/subjects/historia.svg","./assets/subjects/ingles.svg","./assets/subjects/filosofia.svg","./assets/subjects/sociologia.svg","./assets/subjects/arte.svg","./assets/subjects/educacao-fisica.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  const isAppShell=url.origin===self.location.origin && (url.pathname.endsWith("/script.js")||url.pathname.endsWith("/index.html")||url.pathname.endsWith("/"));
  if(isAppShell){
    event.respondWith(fetch(event.request).then(response=>{
      if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
      return response;
    }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match("./index.html"))));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(()=>caches.match("./index.html"))));
});
