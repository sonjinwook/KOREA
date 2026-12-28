/* K-Trip Guide — service worker (offline-ready web app)
 * Works under /KOREA/ (GitHub Pages project site) and at the domain root:
 * every path below is relative to this script's scope.
 *
 * Strategy:
 *   - App shell (HTML, CSS, JS, JSON, manifest): network-first, falling back to cache when offline,
 *     so a new deployment shows up on the next load while offline still works.
 *   - Images / icons / photos: stale-while-revalidate (fast render, refreshed in the background).
 *   - Bump CACHE_VERSION on every content release; old ktrip-* caches are removed on activate.
 */
const CACHE_PREFIX = 'ktrip-';
const CACHE_VERSION = 'v2026-12-28-sisters-sync';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './submarine.js',
  './walk-transit.js',
  './app.js',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

function isImage(pathname) {
  return /\.(?:png|jpe?g|webp|gif|svg|ico)$/i.test(pathname);
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetch(request, { cache: 'no-cache' });
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    throw err;
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request)
    .then((res) => {
      if (res && res.ok) cache.put(request, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || network;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // let cross-origin requests (e.g. map links) pass through
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
    return;
  }
  if (isImage(url.pathname)) {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }
  event.respondWith(networkFirst(req));
});
