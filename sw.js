// Toetskikker: werkt ook offline. App-bestanden uit de cache, de pagina zelf eerst via het netwerk (voor updates).
const C='toetskikker-v469';
const SHELL=['./','./index.html','./app/','./app/index.html','./app/app.js','./app/tik.js','./app/content.js','./app/genx.js','./app/genx5.js','./app/uitleg5.js','./app/taal5.js','./app/lezen-g5.js','./app/lezen2.js','./app/taal2.js','./app/lezen4.js','./app/lezen5.js','./app/lezen6.js','./app/taal6.js','./app/genx6.js','./app/lezen3.js','./app/extra.js','./app/stack.js','./manifest.json','./icon.svg','./icon-192.png','./privacy.html','./meta-pixel.js','./voorwaarden/','./veiligheid/','./supabase.min.js','./launch.js','./home.js','./kikker.js','./kikker.css','./nav.js','./vendor/gsap.min.js','./vendor/qrcode.js','./kiezer.js','./fonts/fonts.css','./install.js','./frog3d.js','./hero3d.js','./app/games.js','./spel/vragen.js','./spel/zaklamp.js','./app/daily.js','./app/meldvraag.js','./app/verkeer.js','./favicon.ico','./apple-touch-icon.png','./icon-maskable-192.png','./badge-96.png','./404.html','./404.js','./sfx/kwaak.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||(u.pathname.startsWith('/app')?caches.match('./app/index.html'):caches.match('./404.html')))));return}
  // eerst uit de cache (snel), op de achtergrond verversen zodat een update de volgende keer klaarstaat
  const ok=u.origin===location.origin;
  // scripts, stijlen en pagina's: eerst het netwerk, zodat een update meteen doorkomt; de cache is alleen de terugval offline
  if(ok&&/\.(js|css|html|json)$|\/$/.test(u.pathname)){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match(e.request).then(m=>m||Response.error())));return}
  e.respondWith(caches.open(C).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok&&ok)c.put(e.request,res.clone());return res}).catch(()=>hit);return hit||net})));
});

// Meldingen voor de beheerder: staat beheer open en in beeld, dan speelt de pagina zelf de kwaak. Anders een gewone melding.
async function adminPush(d){
  const ws=await clients.matchAll({type:'window',includeUncontrolled:true});
  const open=ws.filter(w=>new URL(w.url).pathname.startsWith('/beheer'));
  open.forEach(w=>w.postMessage({tkAdmin:1,kind:d.kind,title:d.title,body:d.body,sound:d.sound}));
  if(open.some(w=>w.visibilityState==='visible'))return;
  // Per soort een eigen tag: een betaling wordt nooit weggedrukt door een nieuwe bezoeker. Emoji vooraan weg, de kikker staat al als icoon (scheelt ruimte in de titel).
  const kind=d.kind||'admin',big=kind==='pay_done'||kind==='signup',quiet=kind==='online';
  const title=(d.title||'Toetskikker').replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,'')||'Toetskikker';
  return self.registration.showNotification(title,{body:d.body||'',icon:'/icon-192.png',badge:'/badge-96.png',tag:d.tag||'tk-'+kind,renotify:!quiet,silent:d.sound===false||quiet,timestamp:Date.now(),requireInteraction:big,vibrate:d.sound===false||quiet?undefined:(big?[140,70,140,70,240]:[140,70,140]),data:{url:d.url||'/beheer/'}})}
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Toetskikker',body:e.data?e.data.text():''}}
  if(d.admin){e.waitUntil(adminPush(d));return}
  e.waitUntil(self.registration.showNotification(d.title||'Toetskikker',{body:d.body||'',icon:'./icon-192.png',badge:'./badge-96.png',tag:d.tag||'oefendag',data:{url:d.url||'./app/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./app/',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if(w.url.startsWith(url)&&'focus' in w)return w.focus()}return clients.openWindow(url)}))});
