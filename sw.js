'use strict';
/* Milr service worker: fresh page when the network is fine, instant cached
   page when mobile data is slow. Chat API calls always go to the network.
   Routing fix 3 (2026-12-22): shell fetches bypass the HTTP cache
   (cache:'no-cache' / install cache:'reload') so a deployed index.html
   reliably replaces the old shell instead of the browser re-serving a
   cached copy; index.html registers with updateViaCache:'none', checks
   for updates on load/visible, and reloads once on controllerchange. */
const CACHE = 'milr-v40-sundarban-travel-fix';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'phase25.css', 'phase25.js', 'global.css', 'global.js', 'about.html', 'privacy.html', 'changelog.html'];
const NAV_WAIT_MS = 3500; // navigation: wait this long for fresh HTML, then cached shell
const ASSET_WAIT_MS = 2500; // other shell files: shorter wait, then cache

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => Promise.all(SHELL.map(url =>
      // cache:'reload' bypasses the HTTP cache: the new shell must be
      // the deployed one, not whatever the browser cached earlier.
      // One failed asset must not fail the whole install/update.
      fetch(url, { cache: 'reload' })
        .then(response => { if (response && response.ok) return cache.put(url, response); })
        .catch(() => {})
    ))).then(() => self.skipWaiting())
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

  const isNav = event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') || '').indexOf('text/html') !== -1;

  event.respondWith(
    caches.match(event.request).then(cached => {
      // cache:'no-cache' revalidates with the server instead of trusting
      // the HTTP cache — this is what lets a new deploy replace the shell.
      const network = fetch(event.request, { cache: 'no-cache' })
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy));
          }
          return response;
        });

      if (!cached) return network.catch(() => caches.match('index.html'));

      // Cached copy exists: give the network a short chance to deliver
      // the freshest page; if data is too slow, open the cached copy
      // instead of timing out. The network fetch keeps running and
      // refreshes the cache in the background either way, and a new
      // service worker triggers one reload via controllerchange.
      return Promise.race([
        network.catch(() => cached),
        new Promise(resolve => setTimeout(() => resolve(cached), isNav ? NAV_WAIT_MS : ASSET_WAIT_MS))
      ]);
    })
  );
});
