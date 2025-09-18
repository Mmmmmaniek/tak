self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('travel-map-cache').then(cache => {
      return cache.addAll([
        'index.html',
        'earth.png',
        'sw.js',
        'https://unpkg.com/leaflet/dist/leaflet.css',
        'https://unpkg.com/leaflet/dist/leaflet.js'
        // dodaj inne pliki jeśli potrzebne
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
