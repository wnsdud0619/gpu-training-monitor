const CACHE_NAME = 'gpu-monitor-pwa-v1';
const STATIC_ASSETS = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('api.github.com') || event.request.url.includes('githubusercontent.com')) {
    return; // Never cache live telemetry API calls
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
