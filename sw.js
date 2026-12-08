// Offline support. Bump VERSION when you change index.html or this file.
const VERSION = 'songbook-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isData = new URL(req.url).pathname.endsWith('songs.json');
  if (isData || req.mode === 'navigate') {
    // Newest copy when online, saved copy when offline.
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(isData ? req : 'index.html', copy));
        return res;
      }).catch(() => caches.match(isData ? req : 'index.html').then(r => r || caches.match('./')).then(r => {
        if (!r || !isData) return r;
        const h = new Headers(r.headers); h.set('x-offline', '1');
        return r.blob().then(b => new Response(b, {status: 200, headers: h}));
      }))
    );
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
