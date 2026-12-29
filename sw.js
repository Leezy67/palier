// Garde tout le jeu sur l'appareil : il s'ouvre sans réseau. Une nouvelle version arrive au lancement suivant.
const CACHE = 'palier-02bafb9209', ICI = ['./', 'jeu.bin', 'manifest.webmanifest', 'icone-180.png'], THREE = 'https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.min.js', POLICES = 'https://fonts.googleapis.com/css2?family=Saira+Condensed:ital,wght@0,600;0,800;1,800&family=Saira:wght@400;600;700&display=swap';
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE); await c.addAll([...ICI.map(u => new Request(u, { cache: 'reload' })), THREE]);
  try { const r = await fetch(POLICES), t = await r.clone().text(); await c.put(POLICES, r); await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m => c.add(m[1]))); } catch {} // sans les polices, le jeu marche quand même
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('palier-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith('http')) return;
  e.respondWith((async () => { const c = await caches.open(CACHE), r = await c.match(q.mode === 'navigate' ? './' : q); return r || fetch(q); })());
});
