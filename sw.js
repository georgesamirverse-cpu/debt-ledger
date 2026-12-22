/* نسخة الكاش — بتتغير مع كل إصدار */
const SW_VERSION = 'v123-2026-12-23';

self.addEventListener('install', function (e) {
    self.skipWaiting();
});

self.addEventListener('activate', function (e) {
    e.waitUntil((async function () {
        try {
            const keys = await caches.keys();
            await Promise.all(keys.map(function (k) { return caches.delete(k); }));
        } catch (err) {}
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', function (e) {
    const req = e.request;
    if (req.method !== 'GET') return;
    if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0) {
        e.respondWith(fetch(req, { cache: 'no-store' }).catch(function () { return caches.match(req); }));
        return;
    }
    if (req.url.indexOf('/version.json') >= 0) {
        e.respondWith(fetch(req, { cache: 'no-store' }));
    }
});
