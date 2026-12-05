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

## Formulario de contacto

El formulario no usa ningún servicio externo: al pulsar «Abrir mi correo para enviar» se abre la app de correo del visitante (Gmail, Outlook, Mail de iPhone…) con el asunto y el mensaje ya escritos. El visitante solo pulsa «Enviar» y el mensaje llega al correo del profe.

Para activarlo, escribe el correo del profe en `js/datos.js`, en `correo: '...'`.

Si el visitante no tiene una app de correo configurada (pasa a veces en computadoras), la página le muestra la dirección y un botón para copiarla.

## Probar en local

Abre `index.html` con doble clic, o cópialo a `htdocs` de XAMPP y entra a `http://localhost/<carpeta>/`.
