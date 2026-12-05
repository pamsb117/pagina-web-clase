# Sitio académico de Omar Agustín Hernández González

Primer prototipo del sitio, hecho a partir de la entrevista con el profesor: simple, elegante, en negro y grises, pensado primero para celular (Android e iOS) y sin anuncios, GIFs ni enlaces intermedios.

## Archivos

```
index.html     → estructura de la página
css/styles.css → diseño
js/datos.js    → ⭐ materias, archivos, proyectos y enlaces (lo único que se edita)
js/main.js     → buscador, filtros, menú y formulario
```

## Actualizar el material cada 4 meses

Todo se hace en `js/datos.js`:

1. Cambia `actualizado` al periodo nuevo (por ejemplo `'Abril 2027'`).
2. Para agregar un archivo, copia una línea de `ARCHIVOS`, pégala debajo y cambia título, tipo, materia, formato, peso y `url`.
3. Igual para `MATERIAS`, `PROYECTOS` y `ENLACES`.
4. Borra las líneas que dicen `(ejemplo)`.

El buscador, los filtros y el conteo por materia se actualizan solos.

## Dónde guardar los archivos (más de 20 GB, gratis)

No conviene subir los libros a este repositorio, porque GitHub limita el tamaño. Opciones gratuitas que no cobran después:

- **Internet Archive (archive.org):** gratis, sin límite práctico de espacio y pensado para bibliotecas.
- **Zenodo (zenodo.org):** gratis, académico, hasta 50 GB por publicación y con DOI.
- **Google Drive:** 15 GB gratis; usa el enlace «Cualquier persona con el enlace».

Copia el enlace directo de cada archivo en el campo `url` de `js/datos.js`.

## Protección antibots

- El formulario tiene un campo trampa invisible, una suma de verificación y bloquea envíos hechos en menos de 3 segundos.
- La lista de descargas se genera con JavaScript, lo que frena a los bots más simples.
- Para una protección más fuerte (captcha real), conecta el formulario a Formspree o usa Cloudflare Turnstile. Ambos son gratuitos.

## Probar en local

Abre `index.html` con doble clic, o cópialo a `htdocs` de XAMPP y entra a `http://localhost/<carpeta>/`.
