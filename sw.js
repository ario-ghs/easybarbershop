const C='salon-kasa-v8';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','xlsx.min.js','jspdf.umd.min.js','jspdf.plugin.autotable.min.js',
'fonts/bricolage-grotesque-latin-400-normal.woff2','fonts/bricolage-grotesque-latin-600-normal.woff2','fonts/bricolage-grotesque-latin-800-normal.woff2',
'fonts/bricolage-grotesque-latin-ext-400-normal.woff2','fonts/bricolage-grotesque-latin-ext-600-normal.woff2','fonts/bricolage-grotesque-latin-ext-800-normal.woff2',
'fonts/ibm-plex-mono-latin-400-normal.woff2','fonts/ibm-plex-mono-latin-600-normal.woff2','fonts/ibm-plex-mono-latin-ext-400-normal.woff2','fonts/ibm-plex-mono-latin-ext-600-normal.woff2',
'fonts/vazirmatn-arabic-400-normal.woff2','fonts/vazirmatn-arabic-700-normal.woff2',
'fonts/manrope-latin-wght-normal.woff2','fonts/manrope-latin-ext-wght-normal.woff2','fonts/fraunces-latin-wght-normal.woff2','fonts/fraunces-latin-ext-wght-normal.woff2',
'fonts/vazirmatn-arabic-wght-normal.woff2','fonts/vazirmatn-latin-wght-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
