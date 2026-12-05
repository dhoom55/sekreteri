const V='sekreteri-v7';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png',
 'vendor/html2canvas.min.js','vendor/jspdf.umd.min.js',
 'vendor/fonts/plex-arabic-400.woff2','vendor/fonts/plex-arabic-500.woff2','vendor/fonts/plex-arabic-700.woff2',
 'vendor/fonts/plex-latin-400.woff2','vendor/fonts/plex-latin-500.woff2','vendor/fonts/plex-latin-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
