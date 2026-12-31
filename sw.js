/* Offline support. Network first, so a fix you push reaches every phone on its next load;
   the saved copy is used when there is no network, or when it takes more than 4 seconds. */
const PREFIX = 'midnight-liars-', CACHE = PREFIX + 'v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const key = r.mode === 'navigate' ? './' : r;
  const net = fetch(r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache' }) : r).then(async res => {
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => { }));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key, { ignoreSearch: true });
    if (!saved) return net;
    const slow = new Promise(f => setTimeout(f, 4000, saved.clone()));
    return Promise.race([net.then(res => res.ok ? res : saved, () => saved), slow]);
  })());
});
