/* Lets Letters open without internet. It keeps a copy of the app's own files on the device and
   opens from that copy, quietly fetching a newer version for next time. Your letters are not kept
   here; they live in your GitHub mailboxes and are fetched fresh when you are online. */
const CACHE = 'letters-app-v2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const FONTS = 'fonts-v1';
const url = f => new URL(f, self.registration.scope).href;

async function refresh() {
  const got = await Promise.all(FILES.map(f => fetch(url(f), { cache: 'no-cache' })));
  if (got.some(r => !r.ok || r.redirected)) throw new Error('App files incomplete');
  const cache = await caches.open(CACHE);
  await Promise.all(got.map((r, i) => cache.put(url(FILES[i]), r)));
}
self.addEventListener('install', e => e.waitUntil(refresh().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE && k !== FONTS) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  // Never cache GitHub API calls: letters must always be fetched live.
  if (u.hostname === 'api.github.com') return;
  // Google Fonts: serve from cache if we have it, update in the background (so fonts work offline after first use).
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const cache = await caches.open(FONTS);
      const hit = await cache.match(req);
      const net = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })());
    return;
  }
  // The app's own files: serve from the offline copy.
  if (u.origin === self.location.origin) {
    const page = req.mode === 'navigate';
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return await cache.match(page ? url('./') : req, { ignoreSearch: true }) || fetch(req);
    })());
    if (page) e.waitUntil(new Promise(ok => setTimeout(ok, 3000)).then(refresh).catch(() => {}));
  }
});
