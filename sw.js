const almacen='letras-v1'
self.addEventListener('install',evento=>evento.waitUntil(caches.open(almacen).then(cache=>cache.addAll(['./','index.html']))))
self.addEventListener('fetch',evento=>evento.respondWith(caches.match(evento.request).then(guardada=>guardada||fetch(evento.request))))
