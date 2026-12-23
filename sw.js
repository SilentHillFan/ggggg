const almacen='letras-v4'
self.addEventListener('install',evento=>evento.waitUntil(caches.open(almacen).then(cache=>cache.addAll(['./','index.html'].map(ruta=>new Request(ruta,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',evento=>evento.waitUntil(caches.keys().then(nombres=>Promise.all(nombres.filter(nombre=>nombre!==almacen).map(nombre=>caches.delete(nombre))))))
self.addEventListener('fetch',evento=>evento.respondWith(caches.match(evento.request).then(guardada=>guardada||fetch(evento.request))))
