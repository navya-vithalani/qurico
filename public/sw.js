const CACHE_VERSION = 'qurico-store-v1';

const PRECACHE_URLS = [
  '/store',
  '/store/offline',
  '/brand/logo-wordmark-iris.png',
  '/brand/wordmark.png',
  '/brand/icon-192.png',
  '/brand/icon-512.png',
  '/placeholders/cipher-ring.svg',
  '/placeholders/constellation-pendant.svg',
  '/placeholders/morse-code-bracelet.svg',
  '/placeholders/wax-seal-kit.svg',
  '/placeholders/decoder-coin.svg',
  '/placeholders/whisker-compass-tray.svg',
  '/placeholders/secret-letter-kit.svg',
  '/placeholders/trinity-knot-puzzle.svg',
  '/placeholders/brass-page-finder-bookmark.svg',
  '/store/product/keyhole-locket-bracelet',
  '/store/product/cheshire-labyrinth-keychain',
  '/store/product/nine-lives-puzzle-box',
  '/store/product/cipher-ring',
  '/store/product/constellation-pendant',
  '/store/product/morse-code-bracelet',
  '/store/product/wax-seal-kit',
  '/store/product/decoder-coin',
  '/store/product/whisker-compass-tray',
  '/store/product/secret-letter-kit',
  '/store/product/trinity-knot-puzzle',
  '/store/product/brass-page-finder-bookmark',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })),
        ),
      );
    }),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key)),
      ),
    ),
  );
  self.clients.claim();
});

function isNeverCachedPath(pathname) {
  return pathname.startsWith('/frames/') || pathname.startsWith('/video/');
}

function isCacheFirstAsset(pathname) {
  return (
    pathname.startsWith('/_next/static/') ||
    pathname.startsWith('/brand/') ||
    pathname.startsWith('/placeholders/') ||
    pathname.startsWith('/products/')
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // TRD Section 9: Never cache the landing frames or video.
  if (isNeverCachedPath(url.pathname)) {
    return;
  }

  // Cache-first for hashed Next assets, brand marks, and catalog illustrations/photos.
  if (isCacheFirstAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      }),
    );
    return;
  }

  // Network-first for store pages; fall back to cached page or offline shell.
  if (request.mode === 'navigate' || url.pathname.startsWith('/store')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          if (request.mode === 'navigate') {
            const offline = await caches.match('/store/offline');
            if (offline) return offline;
          }
          return new Response('Offline', {
            status: 503,
            statusText: 'Offline',
          });
        }),
    );
  }
});
