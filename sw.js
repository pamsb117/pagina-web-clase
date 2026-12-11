/* =========================================================
   Modo sin conexión (service worker)
   Guarda una copia de Inicio, Biblioteca y Fuentes, con sus estilos,
   fuentes e imágenes, para que el sitio abra aunque no haya internet
   (por ejemplo, si falla la señal en el salón).

   - Las páginas se piden primero a internet; si no hay conexión,
     se muestra la copia guardada.
   - Estilos, código, fuentes e imágenes se muestran desde la copia y
     se actualizan en segundo plano.
   - Los enlaces externos (libros, Drive, otros sitios) no se guardan:
     esos siempre necesitan internet.

   No hace falta editar este archivo al actualizar el material.
   ========================================================= */
const CACHE = 'sitio-omar-v1';
const PAGINAS = ['./', 'index.html', 'biblioteca.html', 'fuentes.html'];
const EXTRA = ['js/vendor/qrcode.min.js', 'site.webmanifest'];
const BASE = new URL('./', self.location.href);

// Archivos que usa una página: href, src y srcset relativos del mismo sitio
function recursosDe(html, pagina) {
  const lista = [];
  for (const m of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    for (const parte of m[1].split(',')) {
      const ruta = parte.trim().split(/\s+/)[0];
      if (!ruta || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(ruta)) continue;
      const u = new URL(ruta, pagina);
      u.hash = '';
      if (u.origin !== BASE.origin || !u.pathname.startsWith(BASE.pathname)) continue;
      if (u.search && !/^\?v=\d+$/.test(u.search)) continue; // filtros como ?materia=… no son archivos
      if (u.pathname.endsWith('/') || u.pathname.endsWith('.html')) continue; // las páginas ya se guardan aparte
      lista.push(u.href);
    }
  }
  return lista;
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const recursos = new Set(EXTRA.map((r) => new URL(r, BASE).href));
    for (const p of PAGINAS) {
      try {
        const url = new URL(p, BASE).href;
        const r = await fetch(url, { cache: 'no-cache' });
        if (!r.ok) continue;
        await cache.put(url, r.clone());
        recursosDe(await r.text(), url).forEach((x) => recursos.add(x));
      } catch (_) { /* sin red durante la instalación: se reintenta en la próxima visita */ }
    }
    await Promise.all([...recursos].map((x) => cache.add(x).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;

  // Páginas: primero internet; sin conexión, la copia guardada
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const r = await fetch(req);
        if (r.ok) cache.put(url.origin + url.pathname, r.clone());
        return r;
      } catch (err) {
        return (await cache.match(req, { ignoreSearch: true }))
          || (await cache.match(new URL('./', BASE).href))
          || Response.error();
      }
    })());
    return;
  }

  // Archivos: la copia guardada de inmediato y se actualiza en segundo plano
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const guardada = await cache.match(req);
    const deRed = fetch(req).then(async (r) => {
      if (r.ok && r.type === 'basic') {
        // Al cambiar de versión (?v=…), se borra la copia vieja del mismo archivo
        if (url.search) {
          for (const k of await cache.keys()) {
            const ku = new URL(k.url);
            if (ku.pathname === url.pathname && ku.search !== url.search) cache.delete(k);
          }
        }
        await cache.put(req, r.clone());
      }
      return r;
    });
    if (guardada) {
      e.waitUntil(deRed.catch(() => {}));
      return guardada;
    }
    return deRed;
  })());
});
