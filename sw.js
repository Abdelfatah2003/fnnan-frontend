// sw.js
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('fnnan').then((cache) => {
      return cache.addAll(['/', '/index.html', '/register.html', '/login.html', '/artists.html']);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});