// Lagledaren – enkel offline-cache. Nätet först (så uppdateringar syns direkt), cache som reserv.
// Tar också emot annonser som delas till appen (Android: Dela → Lagledaren). Texten stannar i telefonen.
const CACHE = 'lagledaren-v3';
const SHARED = 'lagledaren-delat';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'fonts/fonts.css', 'vendor/jspdf.umd.min.js', 'vendor/html2canvas.min.js', 'icon-192.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== SHARED).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (e.request.method === 'POST' && u.pathname.endsWith('/dela')) {
    e.respondWith((async () => {
      let txt = '';
      try { const f = await e.request.formData(); txt = ['title', 'text', 'url'].map(k => f.get(k)).filter(Boolean).join('\n'); } catch (err) {}
      const c = await caches.open(SHARED);
      const prev = await c.match('delat').then(r => r ? r.text() : '');
      await c.put('delat', new Response(prev ? prev + '\n\n' + txt : txt));
      return Response.redirect(new URL('./?delat=1', self.registration.scope).href, 303);
    })());
    return;
  }
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
