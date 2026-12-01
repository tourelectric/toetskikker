// Toetskikker: werkt ook offline. App-bestanden uit de cache, de pagina zelf eerst via het netwerk (voor updates).
const C='toetskikker-v5';
const SHELL=['./','./index.html','./app/','./app/index.html','./app/app.js','./app/content.js','./app/stack.js','./manifest.json','./icon.svg','./icon-192.png','./privacy.html','./supabase.min.js','./kikker.js','./kikker.css','./nav.js','./vendor/gsap.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./app/index.html')))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(u.origin===location.origin||u.hostname==='cdn.jsdelivr.net'||u.hostname.endsWith('gstatic.com')||u.hostname==='fonts.googleapis.com')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})));
});
