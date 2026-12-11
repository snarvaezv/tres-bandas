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
// v10: leer las bolas desde una foto y correcciones (tocar una bola ya no borra el tiro, entre otras).
// v11: salida (roja primero), tiros jalando y escala de fuerza corregida.
// v12: en la revisión de la foto cada bola lleva un aro de su color.
// v13: barra "Cómo pegarle" pegada a la mesa; la foto se borra de la memoria al cerrar la revisión.
// v18: opciones siempre de la más fácil a la más difícil; el nivel sale del mismo puntaje.
// v19: limpieza del código; en la salida se respeta siempre tocar primero la roja.
// v20: sistema 2BP (dos bandas previas, paraguas): Ataque = Salida − Llegada − Bola2.
// v21: 2BP por punto medio (corta y larga, sin efecto): paralela a la línea de la mitad al estrecho.
// v22: física del efecto vertical (se pierde con la distancia), velocidad real y taco levantado junto a la banda.
// v17: sistema de mitades (salida ÷ 2 → esquina) en la ficha y en la mesa, con su escala en morado.
// v16: castiga la bola 1 pegada a la banda y revisa el beso de la bola 1 con mi bola.
// v15: con sistema, las bandas largas se numeran de 10 en 10 desde la corta de referencia y se marca la salida.
// v14: bandas calibradas con los sistemas, jugadas con nombre (clásico, cajón, renversé…), sistema S − A = LL y margen que cuenta errores de efecto.
const CACHE = "tres-bandas-v22";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png", "icono.svg"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tres-bandas-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // la copia se saca de inmediato, antes de que el navegador empiece a leer la respuesta
  const red = fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => { }); } return r; });
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(g => g || red.catch(() => caches.match("index.html"))));
  e.waitUntil(red.catch(() => { }));
});
