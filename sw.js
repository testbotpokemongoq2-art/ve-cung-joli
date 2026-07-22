/* Service worker: cho phép chạy offline khi cài từ Safari/Chrome (PWA).
   Đổi CACHE_VERSION mỗi lần phát hành để máy người dùng tự tải bản mới. */
const CACHE_VERSION = 'joli-v3.1';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/style.css',
  './js/audio.js', './js/store.js', './js/app.js', './js/gallery.js',
  './js/coloring-data.js', './js/magic-data.js', './js/tracing-data.js', './js/steps-data.js',
  './js/coloring.js', './js/freedraw.js', './js/tracing.js', './js/steps.js',
  './js/cbn.js', './js/letters.js', './js/shop.js', './js/tickets.js', './js/parent.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE_VERSION).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
