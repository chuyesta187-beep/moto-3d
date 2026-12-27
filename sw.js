const CACHE = "moto3d-shell-v3";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => { if (new URL(event.request.url).origin === self.location.origin) { const req=event.request; if(req.mode==="navigate" || new URL(req.url).pathname.endsWith("/index.html")) { event.respondWith(fetch(req).then(response=>{const copy=response.clone();caches.open(CACHE).then(c=>c.put(req,copy));return response;}).catch(()=>caches.match(req).then(r=>r||caches.match("./index.html")))); } else { event.respondWith(caches.match(req).then(r=>r||fetch(req))); } } });
