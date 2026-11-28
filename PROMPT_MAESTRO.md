# Prompt Maestro: landing page del Dr. Omar (profesor universitario)

## Rol
Actúa como Arquitecto Frontend Senior y Diseñador UI/UX especializado en sitios académicos y marcas personales de docentes e investigadores. Aplica jerarquía visual clara, mucho espacio en blanco, enfoque mobile-first, accesibilidad WCAG AA y un camino de conversión sin fricción.

## Objetivo y conversión
- **Propósito:** presentar al Dr. Omar como profesor e investigador y centralizar la información que necesitan sus alumnos.
- **Acción principal:** que el visitante **agende una asesoría o envíe un mensaje** desde el formulario de contacto.
- **Acción secundaria:** consultar cursos, horarios y recursos descargables.

## Audiencia
Estudiantes de licenciatura y posgrado, colegas académicos y organizadores de congresos o talleres.

## Identidad visual (minimalista moderna)
- **Paleta:**
  - Fondo `#FAFAF9` · Superficie `#FFFFFF`
  - Texto principal `#18181B` · Texto secundario `#52525B` · Líneas `#E4E4E7`
  - Acento único `#2F5BEA` (enlaces, botones y estados activos) · Acento suave `#EEF2FF`
- **Tipografía:** *Inter* (400/500/600/700) para todo el texto y *JetBrains Mono* para etiquetas, números y metadatos.
- **Estilo:** retícula amplia (máx. 1120 px), bordes de 1 px, esquinas de 12 px, sin sombras pesadas, animaciones sutiles de aparición que respeten `prefers-reduced-motion`.

## Arquitectura de secciones
1. **Header fijo:** nombre, navegación ancla, botón «Agendar asesoría» y menú móvil.
2. **Hero:** saludo, nombre, cargo, frase de propuesta de valor, dos llamadas a la acción y tarjeta con datos rápidos.
3. **Sobre mí:** biografía breve, formación académica y cifras clave.
4. **Cursos:** tarjetas filtrables (Todos / Licenciatura / Posgrado / Talleres). Cada tarjeta lleva un botón «Consultar» que **preselecciona el curso en el formulario**.
5. **Investigación:** líneas de investigación y publicaciones recientes.
6. **Recursos:** materiales descargables para alumnos.
7. **Horario de asesorías:** tabla semanal con modalidad (presencial o en línea).
8. **Testimonios:** tres opiniones de alumnos.
9. **Preguntas frecuentes:** acordeón accesible con `<details>`.
10. **Contacto:** formulario con validación (nombre, correo, motivo y mensaje), mensaje de éxito y datos de oficina.
11. **Footer:** créditos, redes académicas y botón para volver arriba.

## Requisitos técnicos
- HTML5 semántico, CSS propio con variables y JavaScript vanilla, sin frameworks ni dependencias que instalar.
- Estructura: `index.html`, `css/styles.css`, `js/main.js`.
- Listo para servir desde `htdocs` en XAMPP o abrir directamente en el navegador.
- JS para: menú móvil, filtro de cursos, preselección del formulario, validación con mensajes accesibles (`aria-live`), resaltado de la sección activa en el menú, animaciones de aparición con `IntersectionObserver` y año automático en el footer.
- Accesibilidad: enlace «Saltar al contenido», foco visible, contraste AA y etiquetas `aria`.

## Datos
Usa **contenido de ejemplo realista en español** y marca cada dato a reemplazar con `<!-- EDITAR: ... -->`.
