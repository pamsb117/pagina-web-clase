# Sitio académico de Omar Agustín Hernández González

Primer prototipo del sitio, hecho a partir de la entrevista con el profesor: simple, elegante, en negro y grises, pensado primero para celular (Android e iOS) y sin anuncios, GIFs ni enlaces intermedios.

## Archivos

```
index.html     → inicio: portada, proyectos, sobre mí y contacto
biblioteca.html → biblioteca: buscador, filtros, materias, QR, impresión y aviso legal
fuentes.html   → fuentes recomendadas por categoría: cursos, datos, revistas y normas
css/styles.css → diseño
js/datos.js    → ⭐ materias, archivos, proyectos y enlaces (lo único que se edita)
js/main.js     → buscador, filtros, menú y formulario
img/           → foto del profe, ícono y vista previa para compartir
fonts/         → tipografías Inter e Instrument Serif (alojadas en el sitio)
js/vendor/     → librería para generar los códigos QR (licencia MIT)
404.html       → página que se muestra si una dirección no existe
sitemap.xml    → mapa del sitio para buscadores
scripts/revisar-enlaces.mjs → revisa que los enlaces funcionen antes de publicar
site.webmanifest → nombre e ícono al agregar el sitio a la pantalla de inicio
sw.js          → modo sin conexión (guarda una copia del sitio en el celular)
```

## Páginas

El sitio tiene tres páginas que comparten encabezado, pie, estilo y `js/datos.js`:

- **Inicio** (`index.html`): portada, accesos rápidos a la biblioteca, proyectos, sobre mí y contacto.
- **Biblioteca** (`biblioteca.html`): todo el material por materia, con buscador, filtros, códigos QR, impresión y el aviso de derechos de autor.
- **Fuentes recomendadas** (`fuentes.html`): los enlaces de `ENLACES`, agrupados por las categorías de `CATEGORIAS_FUENTES` (Videos y cursos, Datos e indicadores, Revistas y artículos, Normatividad y empresa), con un filtro arriba.

En los navegadores que lo permiten (Chrome, Edge y Safari recientes), al pasar de una página a otra el encabezado se queda en su lugar y el contenido cambia con un fundido. Si el dispositivo tiene activado «reducir movimiento», no hay transición.

Los enlaces y códigos QR anteriores a la separación (`…/?materia=finanzas`, `…/#biblioteca`) siguen funcionando: el inicio los manda a la biblioteca con el mismo filtro. Si cambias el encabezado o el pie, cámbialo en las tres páginas.

## Actualizar el material cada 4 meses

Todo se hace en `js/datos.js`:

1. Cambia `actualizado` al periodo nuevo (por ejemplo `'Abril 2027'`).
2. Para agregar un archivo, copia una línea de `ARCHIVOS`, pégala debajo y cambia título, tipo, materia, formato, peso y `url`. No hace falta repetir la materia en el título («Presentaciones», no «Presentaciones de Finanzas»): la biblioteca agrupa cada archivo debajo de su materia.
3. Igual para `MATERIAS`, `PROYECTOS` y `ENLACES`.
4. Borra las líneas que dicen `(ejemplo)`.

El buscador, los filtros y el conteo por materia se actualizan solos. Cada filtro muestra cuántos recursos tiene; los que no darían ningún resultado se desactivan.

### El peso de cada archivo

Escribe el tamaño del archivo en `peso` (por ejemplo `peso: '12 MB'`). Se muestra junto al formato («Libro · PDF · 12 MB») para que el alumno sepa cuánto va a descargar con los datos de su celular. En Drive, el tamaño aparece en el panel de detalles del archivo (ícono ⓘ). En carpetas se puede dejar vacío.

### Páginas web, idioma y etiquetas

- **Página web en vez de archivo:** si `url` lleva a una página (no a un archivo de Drive), pon `formato: 'WEB'`. El botón dice «Abrir» en lugar de «Descargar» y no hace falta `peso`.
- **Idioma:** `idioma: 'En inglés'` se muestra junto al formato («Libro · Web · En inglés»). Déjalo fuera si el material está en español.
- **«Nuevo»:** agrega `nuevo: true` a lo que subas en el cuatrimestre. La fila muestra la etiqueta «Nuevo» y la tarjeta de la materia dice «1 nuevo». Al empezar el siguiente cuatrimestre, quítalo.
- **«Ejemplo»:** `ejemplo: true` marca material de demostración.

### Material de ejemplo (sitio de prueba)

Mientras el sitio es de prueba, cuatro materias tienen un libro abierto y gratuito de OpenStax marcado como «Ejemplo», para que se pueda probar cómo funcionan los botones. Cuando esté el material real, borra esas líneas (las que dicen `ejemplo: true`) o cámbiales `titulo` y `url` y quítales `ejemplo`, `idioma` y `formato: 'WEB'`. El revisor de enlaces avisa mientras quede alguna.

También son de ejemplo dos proyectos (el catálogo de tesis TESIUNAM y un libro de OpenStax con casos de emprendedores) y el enlace «Clases grabadas» (Khan Academy, en inglés). En `PROYECTOS` y `ENLACES` llevan `ejemplo: true`; los proyectos usan `enlaceTexto` para el texto del botón. Bórralos o cámbialos igual que en la biblioteca.

## Foto del profe

Está en la carpeta `img/` en dos tamaños, cada uno en JPG y WebP (formato más ligero):

- `omar-hernandez.jpg` / `.webp`: retrato de la portada (escritorio) y de «Sobre mí» (celular).
- `omar-hernandez-avatar.jpg` / `.webp`: retrato circular de la portada en celular.

Para cambiarla, reemplaza esos archivos por otros con el mismo nombre (retrato vertical de unos 900 px de ancho y avatar cuadrado de 320 px).

## Ícono y vista previa al compartir

- `favicon-32.png`, `apple-touch-icon.png`, `icono-192.png` e `icono-512.png`: el ícono «OH» de la pestaña y de la pantalla de inicio del celular.
- `compartir.jpg` (1200 × 630): la imagen que aparece al mandar el enlace por WhatsApp, Facebook, LinkedIn o X.

## Enlaces directos a una materia

Al elegir una materia (en el selector «Todas las materias» de la biblioteca) o un tipo, la dirección cambia, por ejemplo:

`https://pamsb117.github.io/pagina-web-clase/?materia=finanzas&tipo=libro`

Ese enlace abre la biblioteca ya filtrada; se puede mandar al grupo con el botón «Compartir». Los nombres válidos de `materia` son los `id` de `MATERIAS` en `js/datos.js`; los de `tipo` son `libro`, `presentacion`, `curso` y `taller`.

Mientras ningún archivo tenga enlace, arriba de la biblioteca aparece el aviso «Estamos subiendo el material de este cuatrimestre». Se oculta solo en cuanto se pega el primer enlace.

## Conectar los archivos con Google Drive

La biblioteca ya está lista para Drive y se muestra **agrupada por materia**.

Mientras una materia no tenga ningún enlace, aparece en versión compacta: lo que tendrá y el sello «En preparación», sin botones. En cuanto se pega su primer enlace, se convierte sola en una lista con botones «Descargar»; los recursos que aún no tengan enlace dicen «En preparación».

Lo mismo pasa con **Proyectos**: mientras ninguno tenga enlace, se muestran juntos en una sola franja «En preparación»; con el primer enlace pasan a tarjetas.

1. Sube los archivos a Google Drive, de preferencia en una carpeta por materia.
2. Clic derecho sobre el archivo o carpeta → **Compartir** → en «Acceso general» elige **Cualquier persona con el enlace** → **Copiar enlace**.
3. En `js/datos.js`, pega el enlace entre las comillas:
   - `url: ''` de cada recurso en `ARCHIVOS` → el botón cambia a **Descargar** (archivo) o **Abrir carpeta** (carpeta).
   - `drive: ''` de cada materia en `MATERIAS` → aparece «Abrir carpeta en Drive» debajo de la materia.
   - `driveBiblioteca: ''` en `SITIO` → aparece el botón «Ver toda la biblioteca en Google Drive».

Se pega el enlace tal como lo da Drive; la página lo convierte sola en descarga directa. Los documentos, hojas y presentaciones de Google se descargan como PDF.

Notas:
- La cuenta gratuita de Google tiene 15 GB. Para más de 20 GB, se puede usar Google One o repartir el material en varias cuentas.
- En archivos de más de 100 MB, Google muestra un aviso de «no se pudo analizar en busca de virus» antes de descargar. Es normal.

## Revisar los enlaces antes de publicar

El script `scripts/revisar-enlaces.mjs` abre cada enlace de `js/datos.js` y avisa si:

- un archivo o carpeta de Drive **pide iniciar sesión** (no está compartido con «Cualquier persona con el enlace»),
- un enlace **ya no existe** (se borró o se movió),
- un recurso usa una materia o un tipo que no existe, o tiene enlace pero le falta el peso.

Se ejecuta solo en GitHub (pestaña **Actions** → «Revisar enlaces») cada vez que cambia `js/datos.js` y además cada lunes, por si algún archivo dejó de estar compartido. Si encuentra un problema, la ejecución sale en rojo y GitHub manda un correo al dueño del repositorio.

Para correrlo en la computadora (necesita [Node.js](https://nodejs.org) 18 o superior):

```bash
node scripts/revisar-enlaces.mjs
```

Algunos sitios externos (como INEGI) bloquean las revisiones automáticas; esos solo aparecen como «aviso» y conviene abrirlos a mano.

## Periodo de actualización

Debajo del título de la biblioteca aparece un sello con la última actualización y la próxima, por ejemplo «Actualizado: Diciembre 2026 · Próxima actualización: Abril 2027». La próxima se calcula sola: cuatro meses después de lo que diga `actualizado` en `js/datos.js`. También se menciona en Proyectos, en Contacto y en el pie de página.

Para que funcione, `actualizado` debe tener el mes y el año, por ejemplo `'Abril 2027'`.

## Fuentes recomendadas

Cada enlace de `ENLACES` lleva `categoria`, que debe ser el `id` de una categoría de `CATEGORIAS_FUENTES`. Para agregar una categoría, súmala a esa lista con su `id`, su nombre corto (el del botón de filtro), su nombre completo y una descripción de una línea. Una categoría sin enlaces no se muestra.

Se puede compartir una categoría directamente: `fuentes.html?cat=datos`. El revisor de enlaces avisa si un enlace usa una categoría que no existe.

## Sin conexión

Después de la primera visita, el sitio guarda una copia de Inicio, Biblioteca y Fuentes en el celular o la computadora (`sw.js`). Si se va la señal, las tres páginas siguen abriendo y aparece el aviso «Sin conexión: estás viendo la copia guardada». Los libros y sitios externos sí necesitan internet.

No hay que hacer nada al actualizar el material: las páginas se piden primero a internet y la copia se renueva sola. Solo funciona en el sitio publicado (https) o en `localhost`, no al abrir `index.html` con doble clic.

## Modo oscuro

Si el celular o la computadora del visitante está en modo oscuro, el sitio cambia solo a una versión oscura con la misma paleta azul marino. No hay que configurar nada.

## Imprimir la lista de materiales

Al final de la biblioteca hay un botón «Imprimir la lista de materiales». Imprime (o guarda como PDF) solo la biblioteca, completa, con un encabezado que incluye el nombre del profe, el periodo y la dirección del sitio. Sirve para repartirla en clase.

Si alguien imprime la página entera (Ctrl + P), sale en blanco y negro, sin menús ni botones, y con el aviso legal desplegado.

## Códigos QR para la clase

Debajo de la biblioteca está el botón **«Código QR para la clase»**. Abre un código grande para proyectarlo en el salón: los alumnos lo escanean con la cámara del celular y entran directo al sitio.

- Si antes se elige una materia en la biblioteca, el código lleva directo a esa materia (por ejemplo `?materia=finanzas`).
- La hoja de **«Imprimir la lista de materiales»** también lleva un código general arriba y uno pequeño en cada materia.
- Los códigos se generan dentro de la página (librería `js/vendor/qrcode.min.js`, licencia MIT), sin servicios externos, y siempre apuntan al sitio publicado.

## Buscadores (Google)

La página ya incluye lo necesario para que Google la entienda bien: la dirección oficial (`canonical`), los datos del profe y del sitio en formato schema.org, y el mapa del sitio `sitemap.xml`.

Para que aparezca antes al buscar el nombre del profe, se puede dar de alta en [Google Search Console](https://search.google.com/search-console) con la opción «Prefijo de la URL» (`https://pamsb117.github.io/pagina-web-clase/`) y enviar ahí el mapa del sitio (`sitemap.xml`). Es opcional y gratis.

Cuando se agregue mucho material nuevo, conviene cambiar la fecha de `<lastmod>` en `sitemap.xml`.

## Página de error (404)

`404.html` es la página que muestra GitHub Pages cuando alguien abre una dirección que no existe dentro del sitio (por ejemplo, un enlace mal copiado). Tiene el mismo estilo, un botón a la biblioteca y accesos directos a cada materia, que salen solos de `js/datos.js`. Usa rutas completas (`/pagina-web-clase/…`); si el repositorio cambia de nombre, hay que actualizarlas.

## Formulario de contacto

El formulario no usa ningún servicio externo: al pulsar «Abrir mi correo para enviar» se abre la app de correo del visitante (Gmail, Outlook, Mail de iPhone…) con el asunto y el mensaje ya escritos. El visitante solo pulsa «Enviar» y el mensaje llega al correo del profe.

Para activarlo, escribe el correo del profe en `js/datos.js`, en `correo: '...'`, con `[arroba]` en lugar de `@` (por ejemplo `'nombre [arroba] gmail.com'`). Así los robots que buscan correos en el código para mandar spam no lo reconocen tan fácil; la página lo muestra y lo usa normal. Es una protección parcial: un robot que ejecute la página sí lo ve.

Si el visitante no tiene una app de correo configurada (pasa a veces en computadoras), la página le muestra la dirección y un botón para copiarla.

## Probar en local

Abre `index.html` con doble clic, o cópialo a `htdocs` de XAMPP y entra a `http://localhost/<carpeta>/`.
