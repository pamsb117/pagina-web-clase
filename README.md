# Landing page del Dr. Omar

Sitio académico de una sola página con estilo minimalista moderno. Usa HTML, CSS y JavaScript vanilla, sin dependencias que instalar.

## Estructura

```
index.html          → contenido y secciones
css/styles.css      → estilos (colores y fuentes en :root)
js/main.js          → menú móvil, filtro de cursos, formulario y animaciones
PROMPT_MAESTRO.md   → prompt usado para generar el sitio
```

## Probar en local con XAMPP

1. Copia la carpeta del proyecto en `C:\xampp\htdocs\` (en macOS: `/Applications/XAMPP/htdocs/`).
2. Abre el panel de XAMPP e inicia **Apache**.
3. Entra a `http://localhost/pagina-web-clase/`.

También puedes abrir `index.html` directamente con doble clic.

## Reemplazar el contenido de ejemplo

- Busca `EDITAR` en `index.html`: cada comentario `<!-- EDITAR: ... -->` marca un dato de ejemplo.
- **Foto:** crea la carpeta `img/` y, dentro de `.avatar`, reemplaza `<span>DO</span>` por `<img src="img/foto.jpg" alt="Foto del Dr. Omar">`.
- **Cursos:** cada `<article class="course">` lleva `data-category` (`licenciatura`, `posgrado` o `taller`) y un botón con `data-course`. El curso aparece solo en el selector del formulario.
- **Recursos:** cambia `href="#"` por la ruta del archivo, por ejemplo `docs/temario.pdf`.
- **Colores y fuentes:** edita las variables en `:root` de `css/styles.css`.
- **Envío real del formulario:** en `js/main.js`, busca `EDITAR` y conecta un script PHP o un servicio como Formspree.
