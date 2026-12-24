// Guarda la app para abrirla sin conexión. Los decks los guarda index.html en la caché "tarjetas-decks".
// Todas tus páginas de github.io comparten cachés: de ahí el prefijo "tarjetas-".
const CACHE = 'tarjetas-app-v1';
const ARCHIVOS = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(claves => Promise.all(claves.filter(k => k.startsWith('tarjetas-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Responde con la copia guardada y la renueva por detrás: los cambios se ven al abrir la app otra vez.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const clave = e.request.mode === 'navigate' ? './' : e.request;
  const red = caches.open(CACHE).then(async c => {
    const r = await fetch(e.request);
    if (r.ok) await c.put(clave, r.clone());
    return r;
  });
  e.waitUntil(red.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(clave)).then(r => r || red));
});
