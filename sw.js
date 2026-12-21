'use strict';
/* Milr service worker: fresh page when the network is fine, instant cached
   page when mobile data is slow. Chat API calls always go to the network. */
const CACHE = 'milr-v30-card-specific-guard';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'phase25.css', 'phase25.js', 'global.css', 'global.js', 'about.html', 'privacy.html', 'changelog.html'];
const NETWORK_WAIT_MS = 2500; // wait this long for a fresh page, then use cache

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/api/') !== -1) return; // API always live, never cached

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy));
          }
          return response;
        });

      if (!cached) return network.catch(() => caches.match('index.html'));

      // Cached copy exists: give the network a short chance to deliver the
      // freshest page; if data is too slow, open the cached copy instead of
      // timing out. The network fetch keeps running and refreshes the cache
      // in the background either way.
      return Promise.race([
        network.catch(() => cached),
        new Promise(resolve => setTimeout(() => resolve(cached), NETWORK_WAIT_MS))
      ]);
    })
  );
});
