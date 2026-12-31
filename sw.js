// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later
// Network first, cache as offline fallback: the app keeps working without a connection.
const CACHE = 'fps-v5';
const SHARED = 'fps-shared'; // holds a PDF shared to the app until the page picks it up
const ASSETS = [
  './', 'index.html', 'css/style.css', 'js/app.js', 'js/i18n.js', 'js/update.js', 'js/stats.js', 'icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'manifest.webmanifest',
  'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs', 'vendor/pdf-lib.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SHARED).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method === 'POST' && url.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const file = (await req.formData()).get('pdf');
        if (file) {
          const cache = await caches.open(SHARED);
          await cache.put('shared-pdf', new Response(file, {
            headers: { 'Content-Type': 'application/pdf', 'X-Name': encodeURIComponent(file.name || 'document.pdf') }
          }));
        }
      } catch (err) { /* open the app anyway */ }
      return Response.redirect('./?shared=1', 303);
    })());
    return;
  }
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return; // the update check must always reach the network
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => {
        if (r) return r;
        // A language page (it/, es/, ...) never opened online: offline, fall back to the main page.
        if (req.mode === 'navigate' && url.pathname !== new URL('./', self.location).pathname) return Response.redirect('./', 302);
        return caches.match('index.html');
      }))
  );
});
