#!/usr/bin/env node
/* =========================================================
   REVISAR ENLACES
   Revisa que los enlaces de js/datos.js funcionen antes de publicar:
   - que los de Google Drive estén compartidos como «Cualquier persona
     con el enlace» (si piden iniciar sesión, los alumnos no podrán abrirlos);
   - que ningún enlace esté roto (404);
   - que cada recurso use una materia y un tipo que existan.

   Uso (necesita Node 18 o superior):
     node scripts/revisar-enlaces.mjs
   (opcional: otra ruta de datos, p. ej. node scripts/revisar-enlaces.mjs copia/datos.js)

   Termina con error si encuentra un problema que los alumnos notarían.
   Los sitios externos que bloquean revisiones automáticas solo se
   reportan como aviso.
   ========================================================= */

import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const RAIZ = new URL('../', import.meta.url);
const TIPOS = ['libro', 'presentacion', 'curso', 'taller'];
const ESPERA_MS = 15000;

// ---------- Cargar los datos tal como los usa la página ----------
const codigo = await readFile(process.argv[2] || new URL('js/datos.js', RAIZ), 'utf8');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(codigo + "\n;this.__datos = { SITIO, MATERIAS, ARCHIVOS, PROYECTOS, ENLACES, CATEGORIAS_FUENTES: typeof CATEGORIAS_FUENTES !== 'undefined' ? CATEGORIAS_FUENTES : [] };", ctx);
const { SITIO, MATERIAS, ARCHIVOS, PROYECTOS, ENLACES, CATEGORIAS_FUENTES } = ctx.__datos;

const errores = [];
const avisos = [];

// ---------- Revisar que los datos estén completos ----------
const ids = new Set(MATERIAS.map((m) => m.id));
ARCHIVOS.forEach((f, i) => {
  const quien = `Biblioteca, línea ${i + 1} («${f.titulo}»)`;
  if (!ids.has(f.materia)) errores.push(`${quien}: la materia «${f.materia}» no existe en MATERIAS.`);
  if (f.ejemplo) avisos.push(`${quien}: es material de ejemplo; bórralo cuando esté el material real.`);
  if (!TIPOS.includes(f.tipo)) errores.push(`${quien}: el tipo «${f.tipo}» no es válido (usa ${TIPOS.join(', ')}).`);
  if (f.url && !f.peso && !/^(web|carpeta)$/i.test(f.formato || '') && !/\/folders\//.test(f.url)) avisos.push(`${quien}: tiene enlace pero falta el peso (p. ej. '12 MB').`);
});

const categorias = new Set(CATEGORIAS_FUENTES.map((c) => c.id));
ENLACES.forEach((e, i) => {
  if (!categorias.has(e.categoria)) errores.push(`Fuentes, línea ${i + 1} («${e.titulo}»): la categoría «${e.categoria}» no existe en CATEGORIAS_FUENTES.`);
});

// ---------- Juntar todos los enlaces ----------
const enlaces = [];
const agregar = (url, donde) => { if (url && url.trim()) enlaces.push({ url: url.trim(), donde }); };
agregar(SITIO.driveBiblioteca, 'Carpeta principal de la biblioteca');
MATERIAS.forEach((m) => agregar(m.drive, `Materia «${m.nombre}» (carpeta)`));
ARCHIVOS.forEach((f) => agregar(f.url, `Biblioteca: ${f.titulo} · ${(MATERIAS.find((m) => m.id === f.materia) || {}).nombre || f.materia}`));
PROYECTOS.forEach((p) => agregar(p.url, `Proyecto: ${p.titulo}`));
PROYECTOS.forEach((p) => { if (p.ejemplo) avisos.push(`Proyecto «${p.titulo}»: es material de ejemplo; bórralo cuando esté el material real.`); });
ENLACES.forEach((e) => { if (e.ejemplo) avisos.push(`Enlace «${e.titulo}»: es material de ejemplo; bórralo cuando esté el material real.`); });
ENLACES.forEach((e) => agregar(e.url, `Enlace: ${e.titulo}`));

const esDrive = (u) => /(^|\.)google\.com$/.test(u.hostname) && /^(drive|docs)\./.test(u.hostname);
const pideSesion = (loc) => /accounts\.google\.com|ServiceLogin/.test(loc || '');

async function revisar({ url, donde }) {
  let u;
  try { u = new URL(url); } catch { errores.push(`${donde}: no es un enlace válido → ${url}`); return; }
  if (u.protocol !== 'https:') avisos.push(`${donde}: conviene usar https:// → ${url}`);

  const drive = esDrive(u);
  try {
    // Se sigue cada redirección a mano para detectar si Drive manda a iniciar sesión.
    let actual = url;
    for (let saltos = 0; saltos < 6; saltos++) {
      const r = await fetch(actual, {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(ESPERA_MS),
        headers: { 'User-Agent': 'Mozilla/5.0 (revision de enlaces del sitio)', 'Accept-Language': 'es-MX,es;q=0.9' }
      });
      r.body?.cancel().catch(() => {});
      const loc = r.headers.get('location');
      if (r.status >= 300 && r.status < 400 && loc) {
        if (drive && pideSesion(loc)) {
          errores.push(`${donde}: Drive pide iniciar sesión. En Drive → Compartir → «Cualquier persona con el enlace». → ${url}`);
          return;
        }
        actual = new URL(loc, actual).href;
        continue;
      }
      if (r.ok) { console.log(`  ✓ ${donde}`); return; }
      if (r.status === 404 || r.status === 410) {
        errores.push(`${donde}: el enlace no existe (${r.status}). ¿Se borró o movió el archivo? → ${url}`);
      } else if (drive && (r.status === 401 || r.status === 403)) {
        errores.push(`${donde}: Drive no permite abrirlo (${r.status}). Revisa que esté compartido con «Cualquier persona con el enlace». → ${url}`);
      } else {
        avisos.push(`${donde}: respondió ${r.status}; ábrelo a mano para confirmar. → ${url}`);
      }
      return;
    }
    avisos.push(`${donde}: demasiadas redirecciones; ábrelo a mano para confirmar. → ${url}`);
  } catch (e) {
    avisos.push(`${donde}: no respondió (${e.name === 'TimeoutError' ? 'tardó demasiado' : e.message}); ábrelo a mano para confirmar. → ${url}`);
  }
}

console.log(`Revisando ${enlaces.length} enlaces de js/datos.js…\n`);
// De 4 en 4 para no saturar a Drive
for (let i = 0; i < enlaces.length; i += 4) await Promise.all(enlaces.slice(i, i + 4).map(revisar));

const vacios = ARCHIVOS.filter((f) => !f.url).length;
if (vacios) console.log(`\n  · ${vacios} de ${ARCHIVOS.length} recursos de la biblioteca aún no tienen enlace (aparecen como «En preparación»).`);

if (avisos.length) console.log('\nAvisos (no impiden publicar):\n' + avisos.map((a) => '  ! ' + a).join('\n'));
if (errores.length) {
  console.log('\nProblemas que hay que corregir:\n' + errores.map((e) => '  ✗ ' + e).join('\n'));
  process.exit(1);
}
console.log('\nTodo en orden.');
