/* Gassenlicht: hält die Seite und schon geladene Stadtteile für unterwegs ohne Empfang bereit. */
const PAGE='gassenlicht-seite-1', MAPS='gassenlicht-karte', MAX=700;
const OWN=['./','manifest.json','icons/icon-32.png','icons/icon-180.png','icons/icon-192.png'];
const TILE=u=>u.href.startsWith('https://s3.amazonaws.com/elevation-tiles-prod/')||u.hostname==='tiles.openfreemap.org'&&u.pathname.endsWith('.pbf');
const FONT=u=>u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';

self.addEventListener('install',e=>e.waitUntil(caches.open(PAGE).then(c=>c.addAll(OWN)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith('gassenlicht-seite-')&&k!==PAGE) await caches.delete(k);
  await self.clients.claim();
})()));

// eigene Dateien: neueste Fassung aus dem Netz, nach 3,5 Sekunden oder ohne Verbindung die gespeicherte
async function fresh(e,key){
  const c=await caches.open(PAGE), old=await c.match(key,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.status===200&&!r.redirected){e.waitUntil(c.put(key,r.clone()));return r;} return old||r;});
  if(!old) return net;
  return Promise.race([net.catch(()=>old),new Promise(q=>setTimeout(()=>q(old.clone()),3500))]);
}
// Kartenteile, Gelände und Schrift ändern sich kaum: einmal laden, danach aus dem Speicher
let puts=0;
async function fixed(e){
  const c=await caches.open(MAPS), old=await c.match(e.request.url); if(old) return old;
  const r=await fetch(e.request);
  if(r.ok&&r.type!=='opaque') e.waitUntil((async()=>{try{await c.put(e.request.url,r.clone()); if(++puts%40===0){const k=await c.keys(); for(const q of k.slice(0,Math.max(0,k.length-MAX))) await c.delete(q);}}catch(_){}})());
  return r.clone();
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin&&u.href.startsWith(self.registration.scope)) e.respondWith(fresh(e,e.request.mode==='navigate'?self.registration.scope:e.request.url));
  else if(TILE(u)||FONT(u)) e.respondWith(fixed(e));
});
