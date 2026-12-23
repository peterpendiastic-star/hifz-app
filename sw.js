const CACHE_NAME = 'tarteel-path-v3-1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './data/qaida_mushaf_final.json',
  './data/quiz_bank.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
