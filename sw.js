// VoxLearn Service Worker — önce telefondaki kopya (cache-first), sürümle güncellenir.
// Site dosyaları kurulumda bir kerede indirilir ve sonraki açılışlarda ağı beklemeden buradan açılır.
// HER YAYINDA CACHE_NAME sürümünü artır: yeni sürüm ancak böyle iner. Yeni service worker
// tüm dosyaları baştan indirir, sonra eski önbelleği siler; açık sayfa bir sonraki açılışta yenilenir.
const CACHE_NAME = 'voxlearn-cache-v80';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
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
  // Her dosya sürüm etiketli adresten indirilir (?sw=<CACHE_NAME>): böylece ne tarayıcının ne de
  // GitHub Pages'in ara önbelleği eski bir kopya verebilir; tek bir yayının dosyaları birlikte kurulur.
  // Önbelleğe etiketsiz adresle yazılır. Bir dosya inmezse hiçbiri yazılmaz, kurulum başarısız olur
  // ve eski sürüm eksiksiz çalışmaya devam eder.
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const fresh = await Promise.all(ASSETS_TO_CACHE.map(async (url) => {
        const tagged = url + (url.includes('?') ? '&' : '?') + 'sw=' + CACHE_NAME;
        const res = await fetch(new Request(tagged, { cache: 'reload' }));
        if (!res.ok) throw new Error('önbelleğe alınamadı: ' + url + ' (' + res.status + ')');
        return [url, res];
      }));
      await Promise.all(fresh.map(([url, res]) => cache.put(url, res)));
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

function putInCache(request, response) {
  if (response && response.ok && (response.type === 'basic' || response.type === 'cors')) {
    const copy = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  const isNavigate = request.mode === 'navigate';

  // Önce önbellek: site dosyaları ve yazı tipleri ağı beklemeden açılır; önbellekte yoksa ağdan alınıp saklanır.
  event.respondWith(
    caches.match(request, { ignoreSearch: isNavigate }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => putInCache(request, response))
        .catch(() => (isNavigate ? caches.match('./index.html') : Response.error()));
    })
  );
});
