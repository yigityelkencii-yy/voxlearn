// VoxLearn Service Worker — önce telefondaki kopya (cache-first), sürümle güncellenir.
// Site dosyaları kurulumda bir kerede indirilir ve sonraki açılışlarda ağı beklemeden buradan açılır.
// HER YAYINDA CACHE_NAME sürümünü artır: yeni sürüm ancak böyle iner. Yeni service worker
// tüm dosyaları baştan indirir, sonra eski önbelleği siler; açık sayfa bir sonraki açılışta yenilenir.
// İstisna: VERSIONED_ASSETS'teki büyük kelime dosyaları yalnız parmak izi değiştiyse yeniden iner.
const CACHE_NAME = 'voxlearn-cache-v87';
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
  './data/enrich.js',
  './data/senses.js',
  './data/grammar.js',
  './data/grammar-practice.js',
  './data/patterns.js',
  './data/reading.js'
];

// Büyük veri dosyaları (seviye seviye kelimeler ve örnek çevirileri) ve içeriklerinin parmak izi
// (SHA-256'nın ilk 16 hanesi). Bunları tools/content.py yazar; elle değiştirme. Parmak izi aynı kalan
// dosya eski önbellekten kopyalanır, yalnız değişen dosya ağdan iner.
const VERSIONED_ASSETS = {
  './data/words/a1.js': '46bb64fdd0f3b91c',
  './data/words/a2.js': '3135e58d066d6f01',
  './data/words/b1.js': '757e02b1575a5055',
  './data/words/b2.js': '55e4ce8f8ee7c85c',
  './data/words/c1.js': 'a9401c5369634ce1',
  './data/ex-tr.js': '512bb8ee6fe0954c'
};

async function sha256Prefix(buf) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  return Array.from(d, (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

// Önceki sürümlerin önbelleğinde aynı parmak izli kopya varsa onu döndürür.
async function findPrevious(url, hash) {
  for (const key of await caches.keys()) {
    if (key === CACHE_NAME) continue;
    const old = await (await caches.open(key)).match(url);
    if (old && old.headers.get('X-VX-Hash') === hash) return old;
  }
  return null;
}

// Parmak izli dosyayı indirir ve içeriği gerçekten o sürüm mü diye denetler (yarım kalmış bir yayın
// eski dosyayı verirse kurulum başarısız olur, eski sürüm çalışmaya devam eder).
async function fetchVersioned(url, hash) {
  const res = await fetch(new Request(url + '?v=' + hash, { cache: 'reload' }));
  if (!res.ok) throw new Error('önbelleğe alınamadı: ' + url + ' (' + res.status + ')');
  const buf = await res.arrayBuffer();
  if (await sha256Prefix(buf) !== hash) throw new Error('beklenmeyen içerik: ' + url);
  // Yalnız içerik türü ve parmak izi saklanır (sıkıştırma başlıkları çözülmüş gövdeye uymaz).
  const headers = { 'Content-Type': res.headers.get('Content-Type') || 'text/javascript; charset=utf-8', 'X-VX-Hash': hash };
  return new Response(buf, { status: 200, statusText: 'OK', headers });
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // Her dosya sürüm etiketli adresten indirilir (?sw=<CACHE_NAME>): böylece ne tarayıcının ne de
  // GitHub Pages'in ara önbelleği eski bir kopya verebilir; tek bir yayının dosyaları birlikte kurulur.
  // Önbelleğe etiketsiz adresle yazılır. Bir dosya inmezse hiçbiri yazılmaz, kurulum başarısız olur
  // ve eski sürüm eksiksiz çalışmaya devam eder.
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const plain = ASSETS_TO_CACHE.map(async (url) => {
        const tagged = url + (url.includes('?') ? '&' : '?') + 'sw=' + CACHE_NAME;
        const res = await fetch(new Request(tagged, { cache: 'reload' }));
        if (!res.ok) throw new Error('önbelleğe alınamadı: ' + url + ' (' + res.status + ')');
        return [url, res];
      });
      const versioned = Object.entries(VERSIONED_ASSETS).map(async ([url, hash]) => {
        return [url, (await findPrevious(url, hash)) || (await fetchVersioned(url, hash))];
      });
      const fresh = await Promise.all([...plain, ...versioned]);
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
