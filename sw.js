// Bewaart de hele app op de telefoon, zodat hij zonder internet opent. Verhoog VERSIE bij elke wijziging.
const VERSIE = 'kuiten-2';
const ALLES = ['./', 'index.html', 'basis.css', 'extra.css', 'logic.js', 'held.js', 'ui.js', 'manifest.webmanifest', 'icoon-180.png', 'icoon-192.png', 'icoon-512.png',
  ...['Barlow-Regular', 'Barlow-SemiBold', 'ChakraPetch-Bold', 'ChakraPetch-SemiBold'].map(f => 'fonts/' + f + '.ttf'), ...['143-0', '801-0', '772-0', '772-1', '246-0', '246-1', '20-0', '20-1'].map(f => 'foto/' + f + '.webp')];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSIE).then(c => c.addAll(ALLES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('kuiten-') && n !== VERSIE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
