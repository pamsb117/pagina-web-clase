/* =========================================================
   DATOS DEL SITIO
   Este es el ÚNICO archivo que hay que editar para actualizar
   el material cada 4 meses. No hace falta saber programar:
   copia un bloque { ... }, pega debajo y cambia los textos.

   EDITAR: todo lo que dice "(ejemplo)" es contenido de muestra.
   ========================================================= */

const SITIO = {
  // EDITAR: periodo de la última actualización
  actualizado: 'Diciembre 2026',

  // EDITAR: ID del formulario de Formspree (las letras después de /f/).
  // Ejemplo: si tu enlace es https://formspree.io/f/xyzabcde, escribe 'xyzabcde'.
  // Mientras esté vacío, el formulario avisa que aún no está disponible.
  formspreeId: ''
};

/* ---------- MATERIAS ----------
   id: palabra corta sin espacios (se usa para filtrar)
   nivel: "Licenciatura" o "Posgrado"                      */
const MATERIAS = [
  { id: 'admin',      nombre: 'Fundamentos de Administración',     nivel: 'Licenciatura' },
  { id: 'gestion',    nombre: 'Gestión Empresarial',               nivel: 'Licenciatura' },
  { id: 'finanzas',   nombre: 'Finanzas para la Toma de Decisiones', nivel: 'Licenciatura' },
  { id: 'estrategia', nombre: 'Planeación Estratégica',            nivel: 'Posgrado' },
  { id: 'liderazgo',  nombre: 'Liderazgo y Desarrollo Organizacional', nivel: 'Posgrado' },
  { id: 'emprende',   nombre: 'Emprendimiento y Plan de Negocios', nivel: 'Posgrado' }
];

/* ---------- BIBLIOTECA ----------
   tipo: "libro" | "presentacion" | "curso" | "taller"
   materia: el id de la materia (de la lista de arriba)
   formato: PDF, PPT, DOC, ZIP...
   url: enlace DIRECTO al archivo (Google Drive, Internet Archive, etc.)  */
const ARCHIVOS = [
  { titulo: 'Introducción a la administración (ejemplo)',        tipo: 'libro',        materia: 'admin',      formato: 'PDF', peso: '4.2 MB', url: '#' },
  { titulo: 'Proceso administrativo: planeación y control (ejemplo)', tipo: 'presentacion', materia: 'admin', formato: 'PPT', peso: '3.1 MB', url: '#' },
  { titulo: 'Modelos de gestión empresarial (ejemplo)',          tipo: 'libro',        materia: 'gestion',    formato: 'PDF', peso: '6.8 MB', url: '#' },
  { titulo: 'Gestión por procesos (ejemplo)',                    tipo: 'presentacion', materia: 'gestion',    formato: 'PPT', peso: '2.4 MB', url: '#' },
  { titulo: 'Estados financieros básicos (ejemplo)',             tipo: 'presentacion', materia: 'finanzas',   formato: 'PDF', peso: '1.9 MB', url: '#' },
  { titulo: 'Análisis financiero para pymes (ejemplo)',          tipo: 'libro',        materia: 'finanzas',   formato: 'PDF', peso: '8.5 MB', url: '#' },
  { titulo: 'Análisis FODA y matriz estratégica (ejemplo)',      tipo: 'presentacion', materia: 'estrategia', formato: 'PPT', peso: '2.7 MB', url: '#' },
  { titulo: 'Curso: Planeación estratégica en 6 sesiones (ejemplo)', tipo: 'curso',     materia: 'estrategia', formato: 'ZIP', peso: '45 MB',  url: '#' },
  { titulo: 'Liderazgo situacional (ejemplo)',                   tipo: 'libro',        materia: 'liderazgo',  formato: 'PDF', peso: '3.6 MB', url: '#' },
  { titulo: 'Taller: Comunicación efectiva en equipos (ejemplo)', tipo: 'taller',      materia: 'liderazgo',  formato: 'PDF', peso: '1.2 MB', url: '#' },
  { titulo: 'Plantilla de plan de negocios (ejemplo)',           tipo: 'taller',       materia: 'emprende',   formato: 'DOC', peso: '0.4 MB', url: '#' },
  { titulo: 'Curso: De la idea al modelo de negocio (ejemplo)',  tipo: 'curso',        materia: 'emprende',   formato: 'ZIP', peso: '60 MB',  url: '#' }
];

/* ---------- PROYECTOS Y TRABAJOS ---------- */
const PROYECTOS = [
  { titulo: 'Diagnóstico organizacional de una pyme local (ejemplo)', periodo: 'Sep–Dic 2026', descripcion: 'Alumnos de licenciatura analizaron procesos y propusieron mejoras a una empresa familiar.', url: '#' },
  { titulo: 'Planes de negocio de emprendedores (ejemplo)',           periodo: 'May–Ago 2026', descripcion: 'Proyectos finales de posgrado con viabilidad financiera y estrategia de mercado.', url: '#' },
  { titulo: 'Consultoría en gestión de inventarios (ejemplo)',        periodo: 'Ene–Abr 2026', descripcion: 'Caso real de consultoría trabajado en clase como estudio de caso.', url: '#' }
];

/* ---------- VIDEOS Y ENLACES ----------
   tipo: "Video" | "Sitio" | "Revista"                */
const ENLACES = [
  { titulo: 'Clase grabada: el proceso administrativo (ejemplo)', tipo: 'Video',   fuente: 'YouTube', url: '#' },
  { titulo: 'Indicadores económicos de México',                   tipo: 'Sitio',   fuente: 'INEGI',   url: 'https://www.inegi.org.mx/' },
  { titulo: 'Revistas académicas de acceso abierto',              tipo: 'Revista', fuente: 'Redalyc', url: 'https://www.redalyc.org/' },
  { titulo: 'Artículos científicos en español',                   tipo: 'Revista', fuente: 'SciELO', url: 'https://scielo.org/es/' }
];
