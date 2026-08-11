/* ============================================================
   Service Worker — "Flores para mi Ale" 🌻
   Hace el sitio instalable y disponible sin conexión.

   NOTA IMPORTANTE: el sitio vive en un SUBPATH de GitHub Pages
   (https://sebillasxd2.github.io/Flowers_for_Ale/), por eso TODAS
   las rutas del precache son RELATIVAS (sin "/" inicial). Se
   resuelven contra la ubicación de este sw.js, que está en la raíz.
   ============================================================ */

// Versioná este nombre cada vez que cambien los archivos cacheados.
// Al cambiarlo, "activate" borra las versiones viejas automáticamente.
const CACHE_NAME = 'flores-ale-v2';

// Las 7 fotos que muestran los recuerdos (mismo nombre en web/ y thumbs/).
const FOTOS = [
  '20251231_231459.jpg',
  'IMG_20260212_235614.jpg',
  'IMG_20260214_001211.jpg',
  'IMG_20260214_180453.jpg',
  'IMG_20260216_195629.jpg',
  'IMG_20260221_184940.jpg',
  'IMG_20260222_224549.jpg'
];

// Rutas relativas de todas las fotos (versión grande y miniatura).
const RUTAS_FOTOS = [];
FOTOS.forEach(function (nombre) {
  RUTAS_FOTOS.push('Recuerdos/web/' + nombre);
  RUTAS_FOTOS.push('Recuerdos/thumbs/' + nombre);
});

// App shell: lo mínimo para que la experiencia funcione sin red.
const APP_SHELL = [
  // Página y manifiesto
  './',
  'index.html',
  'manifest.json',

  // CSS base y secciones compartidas
  'css/base-extraido.css',
  'css/modulos/_secciones.css',

  // JS base y navegación
  'js/datos.js',
  'js/flores-app-extraido.js',
  'js/modulos/navegacion.js',

  // JS de cada módulo
  'js/modulos/playlist.js',
  'js/modulos/historia.js',
  'js/modulos/album.js',
  'js/modulos/momentos.js',
  'js/modulos/decoracion.js',
  'js/modulos/aniversario.js',
  'js/modulos/mensaje-dia.js',

  // CSS de cada módulo
  'css/modulos/navegacion.css',
  'css/modulos/playlist.css',
  'css/modulos/historia.css',
  'css/modulos/album.css',
  'css/modulos/momentos.css',
  'css/modulos/decoracion.css',
  'css/modulos/aniversario.css',
  'css/modulos/mensaje-dia.css',

  // Iconos e imagen social
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon.ico',
  'og-image.png'
].concat(RUTAS_FOTOS);

/* ------------------------------------------------------------
   INSTALL: precacheamos el app shell de forma TOLERANTE.
   Si algún recurso falla (no existe, error de red, etc.), NO
   cancelamos toda la instalación: cacheamos uno por uno con
   Promise.allSettled para que los que sí estén queden guardados.
   ------------------------------------------------------------ */
self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(
      APP_SHELL.map(function (ruta) {
        // cache.add hace fetch + put; lo envolvemos para tolerar fallos.
        return cache.add(ruta).catch(function (err) {
          console.warn('[SW] No se pudo precachear:', ruta, err);
        });
      })
    );
    // Activamos esta versión de inmediato, sin esperar a que se cierren pestañas.
    await self.skipWaiting();
  })());
});

/* ------------------------------------------------------------
   ACTIVATE: borramos las caches viejas (todo lo que no sea la
   versión actual) y tomamos control de las páginas ya abiertas.
   ------------------------------------------------------------ */
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const claves = await caches.keys();
    await Promise.all(
      claves
        .filter(function (clave) { return clave !== CACHE_NAME; })
        .map(function (clave) { return caches.delete(clave); })
    );
    await self.clients.claim();
  })());
});

/* ------------------------------------------------------------
   Estrategia general: CACHE-FIRST con respaldo en la red.
   Guarda al vuelo cualquier recurso nuevo del mismo origen
   (por ejemplo fotos que se agreguen más adelante).
   ------------------------------------------------------------ */
async function estrategiaCacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);

  // 1) Si ya está en cache, lo devolvemos (rápido y funciona sin red).
  const cacheado = await cache.match(request);
  if (cacheado) return cacheado;

  // 2) Si no, vamos a la red y guardamos una copia para la próxima.
  try {
    const respuesta = await fetch(request);
    // Solo cacheamos respuestas completas y válidas del mismo origen.
    if (respuesta && respuesta.status === 200 && respuesta.type === 'basic') {
      cache.put(request, respuesta.clone());
    }
    return respuesta;
  } catch (err) {
    // 3) Sin red: si es una navegación, devolvemos el index cacheado.
    if (request.mode === 'navigate') {
      const index = await cache.match('index.html');
      if (index) return index;
    }
    // Último recurso: lo que haya en cache, o un error controlado.
    return (await cache.match(request)) || Response.error();
  }
}

/* ------------------------------------------------------------
   Estrategia para AUDIOS (Songs/*.mp3).
   Los <audio> suelen pedir rangos (cabecera Range -> respuesta 206),
   y una respuesta 206 no se puede guardar en la Cache API.
   Por eso pedimos el archivo COMPLETO (sin Range) para guardarlo
   entero; luego servimos desde cache, donde el navegador puede
   sintetizar el rango que necesita para reproducir/buscar.
   ------------------------------------------------------------ */
async function estrategiaAudio(request) {
  const cache = await caches.open(CACHE_NAME);

  // 1) Si ya tenemos el audio, lo servimos desde cache.
  const cacheado = await cache.match(request);
  if (cacheado) return cacheado;

  // 2) Descargamos el archivo entero (nueva Request sin cabecera Range).
  try {
    const completa = await fetch(new Request(request.url));
    if (completa && completa.status === 200) {
      await cache.put(request.url, completa.clone());
      // Reintentamos desde cache para responder el Range pedido, si lo hubo.
      const reintento = await cache.match(request);
      if (reintento) return reintento;
    }
    return completa;
  } catch (err) {
    // Sin red: intentamos servir lo que haya guardado.
    return (await cache.match(request)) || Response.error();
  }
}

/* ------------------------------------------------------------
   FETCH: interceptamos SOLO peticiones GET del MISMO origen.
   Todo lo cross-origin (Google Fonts, etc.) se deja pasar a la
   red sin tocarlo, para no romper nada.
   ------------------------------------------------------------ */
self.addEventListener('fetch', function (event) {
  const request = event.request;

  // Solo nos interesan las lecturas (GET).
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Dejamos pasar lo de otros orígenes tal cual (no lo interceptamos).
  if (url.origin !== self.location.origin) return;

  // Audios: estrategia especial para poder cachearlos enteros.
  if (/\.mp3$/i.test(url.pathname) || url.pathname.indexOf('/Songs/') !== -1) {
    event.respondWith(estrategiaAudio(request));
    return;
  }

  // Resto de recursos del mismo origen: cache-first con respaldo en red.
  event.respondWith(estrategiaCacheFirst(request));
});
