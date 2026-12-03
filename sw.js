// Tres Bandas: guarda la app en el teléfono para que funcione sin señal.
// v1: primero lo guardado (abre al instante) y en segundo plano baja la versión nueva.
// v2: lupa flotante al ubicar las bolas.
// v3: ícono nuevo y etiquetas de diamantes que no se montan.
// v4: candado para bloquear las bolas y configuración escondida.
// v5: mi bola puede ser la roja y se puede escoger qué bola tocar primero.
// v6: sin selección de texto al dejar presionado y sin zoom por doble toque.
// v7: sin botones de ubicar ni "ver el tiro otra vez"; candado arriba; tocar la mesa repite el tiro.
// v8: sin botón de ejemplo.
// v9: botón de calcular arriba de "Mi bola".
// v10: bandas calibradas con los sistemas, jugadas con nombre (clásico, cajón, renversé…), sistema S − A = LL y margen que cuenta errores de efecto.
const CACHE = "tres-bandas-v10";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png", "icono.svg"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tres-bandas-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const red = fetch(e.request).then(r => { if (r.ok) caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; });
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(g => g || red.catch(() => caches.match("index.html"))));
  e.waitUntil(red.catch(() => { }));
});
