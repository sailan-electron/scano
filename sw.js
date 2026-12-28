const CACHE='fasal360-c3736b86';
const SHELL=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./privacy.html'];
const CDN=['cdn.jsdelivr.net','cdn.tailwindcss.com','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
const EXTRA=['https://cdn.tailwindcss.com','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(SHELL);await Promise.allSettled(EXTRA.map(u=>fetch(u,{mode:u.includes('tailwind')?'no-cors':'cors'}).then(r=>c.put(u,r))));await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fasal360-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const own=u.origin===location.origin,lib=CDN.includes(u.hostname);if(!own&&!lib)return; // ESP32, Gemini and payments go straight to the network
  const save=r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(q,copy))}return r};
  e.respondWith(lib?caches.match(q).then(h=>h||fetch(q).then(save))
    :fetch(q).then(save).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'))));
});
