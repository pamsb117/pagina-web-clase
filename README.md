# Sitio académico de Omar Agustín Hernández González

Primer prototipo del sitio, hecho a partir de la entrevista con el profesor: simple, elegante, en negro y grises, pensado primero para celular (Android e iOS) y sin anuncios, GIFs ni enlaces intermedios.

## Archivos

```
index.html     → estructura de la página
css/styles.css → diseño
js/datos.js    → ⭐ materias, archivos, proyectos y enlaces (lo único que se edita)
js/main.js     → buscador, filtros, menú y formulario
img/           → foto del profe, ícono y vista previa para compartir
site.webmanifest → nombre e ícono al agregar el sitio a la pantalla de inicio
```

## Actualizar el material cada 4 meses

Todo se hace en `js/datos.js`:

1. Cambia `actualizado` al periodo nuevo (por ejemplo `'Abril 2027'`).
2. Para agregar un archivo, copia una línea de `ARCHIVOS`, pégala debajo y cambia título, tipo, materia, formato, peso y `url`. No hace falta repetir la materia en el título («Presentaciones», no «Presentaciones de Finanzas»): la biblioteca agrupa cada archivo debajo de su materia.
3. Igual para `MATERIAS`, `PROYECTOS` y `ENLACES`.
4. Borra las líneas que dicen `(ejemplo)`.

El buscador, los filtros y el conteo por materia se actualizan solos.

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

## Periodo de actualización

Debajo del título de la biblioteca aparece un sello con la última actualización y la próxima, por ejemplo «Actualizado: Diciembre 2026 · Próxima actualización: Abril 2027». La próxima se calcula sola: cuatro meses después de lo que diga `actualizado` en `js/datos.js`. También se menciona en Proyectos, en Contacto y en el pie de página.

Para que funcione, `actualizado` debe tener el mes y el año, por ejemplo `'Abril 2027'`.

## Modo oscuro

Si el celular o la computadora del visitante está en modo oscuro, el sitio cambia solo a una versión oscura con la misma paleta azul marino. No hay que configurar nada.

## Imprimir la lista de materiales

Al final de la biblioteca hay un botón «Imprimir la lista de materiales». Imprime (o guarda como PDF) solo la biblioteca, completa, con un encabezado que incluye el nombre del profe, el periodo y la dirección del sitio. Sirve para repartirla en clase.

Si alguien imprime la página entera (Ctrl + P), sale en blanco y negro, sin menús ni botones, y con el aviso legal desplegado.

## Formulario de contacto

El formulario no usa ningún servicio externo: al pulsar «Abrir mi correo para enviar» se abre la app de correo del visitante (Gmail, Outlook, Mail de iPhone…) con el asunto y el mensaje ya escritos. El visitante solo pulsa «Enviar» y el mensaje llega al correo del profe.

Para activarlo, escribe el correo del profe en `js/datos.js`, en `correo: '...'`.

Si el visitante no tiene una app de correo configurada (pasa a veces en computadoras), la página le muestra la dirección y un botón para copiarla.

## Probar en local

Abre `index.html` con doble clic, o cópialo a `htdocs` de XAMPP y entra a `http://localhost/<carpeta>/`.
