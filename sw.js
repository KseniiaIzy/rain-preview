/* Service worker: отдаёт расшифрованный сайт из Cache Storage под префиксом app/ */
const CACHE = 'rain-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const appBase = new URL('app/', self.registration.scope);
  if (u.origin === appBase.origin && u.pathname.startsWith(appBase.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      let req = e.request;
      if (u.pathname.endsWith('/')) req = new Request(new URL('index.html', u));
      const r = await cache.match(req, { ignoreSearch: true });
      return r || new Response('Locked', { status: 403, headers: { 'Content-Type': 'text/plain' } });
    })());
  }
});
