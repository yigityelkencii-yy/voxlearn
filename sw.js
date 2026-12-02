// VoxLearn Service Worker - Network-First Cache Strategy & PWA Support
const CACHE_NAME = 'voxlearn-cache-v73';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './tw.css',
  './css/base.css',
  './css/site.css',
  './js/core.js',
  './js/nav.js',
  './js/kelimeler.js',
  './js/okuma.js',
  './js/sinav.js',
  './js/ilerleme.js',
  './js/gramer.js',
  './js/pratik.js',
  './js/lab.js',
  './js/baslat.js',
  './data/words.js',
  './data/extras.js',
  './data/idioms.js',
  './data/ex-tr.js',
  './data/enrich.js',
  './data/senses.js',
  './data/grammar.js',
  './data/grammar-practice.js',
  './data/patterns.js',
  './data/reading.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('SW Cache addAll warning:', err);
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Network-First Strategy: Try network first, fallback to cache if offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Network failed (offline), fallback to cache
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
