const CACHE="1912cities-offline-v1.0.2-r3";
const root=new URL("./",self.location.href);
const shell=new URL("index.html",root).href;
const assets=["mqm-icon.png","mqm-logo.png","manifest.webmanifest?v=2","auth-config.js"].map(x=>new URL(x,root).href).concat(["https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js","https://cdn.jsdelivr.net/npm/@turf/turf@7.2.0/turf.min.js","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.94.1/dist/umd/supabase.min.js","https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.umd.js"]);
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add(new Request(shell,{cache:"reload"}));await Promise.allSettled(assets.map(x=>c.add(x)));await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith("1912cities-")&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;
if(q.mode==="navigate"&&u.origin===root.origin&&(u.pathname===root.pathname||u.pathname===new URL(shell).pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(q,{cache:"no-store"});if(r.ok&&!u.searchParams.has("code")&&!u.searchParams.has("error"))await c.put(shell,r.clone());return r}catch(err){return await c.match(shell)||Response.error()}})());return}
if(!assets.includes(q.url))return;
e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(q);if(r.ok||r.type==="opaque")await c.put(q,r.clone());return r}catch(err){return await c.match(q)||Response.error()}})());
});
