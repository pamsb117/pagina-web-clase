/* =========================================================
   DATOS DEL SITIO
   Este es el ÚNICO archivo que hay que editar para actualizar
   el material cada 4 meses. No hace falta saber programar:
   copia un bloque { ... }, pega debajo y cambia los textos.

   CÓMO CONECTAR GOOGLE DRIVE
   1. En Drive, clic derecho sobre el archivo o carpeta → Compartir.
   2. En «Acceso general» elige «Cualquier persona con el enlace».
   3. «Copiar enlace» y pégalo entre las comillas de  url: ''  o  drive: ''.
   Se acepta el enlace tal cual lo da Drive: la página lo convierte
   sola en descarga directa. Si un enlace está vacío, el recurso
   aparece como «En preparación».
   ========================================================= */

const SITIO = {
  // EDITAR: periodo de la última actualización
  actualizado: 'Diciembre 2026',

  // EDITAR: correo del profe. El formulario de contacto abre la app de correo
  // del visitante con el mensaje listo para enviarlo a esta dirección.
  // Se escribe con [arroba] en vez de @ para que los robots de spam no lo reconozcan;
  // la página lo muestra normal.
  correo: 'winnieomar [arroba] gmail.com',

  // EDITAR: enlace a la carpeta principal de la biblioteca en Google Drive.
  // Si se llena, aparece el botón «Ver toda la biblioteca en Google Drive».
  driveBiblioteca: ''
};

/* ---------- MATERIAS ----------
   id: palabra corta sin espacios (se usa para filtrar)
   nivel: texto libre, p. ej. "Licenciatura", "Posgrado"
   drive: enlace a la carpeta de Drive de esa materia (opcional)  */
const MATERIAS = [
  { id: 'admin',      nombre: 'Administración',             nivel: 'Licenciatura',             drive: '' },
  { id: 'gestion',    nombre: 'Gestión empresarial',        nivel: 'Licenciatura',             drive: '' },
  { id: 'finanzas',   nombre: 'Finanzas',                   nivel: 'Licenciatura y posgrado',  drive: '' },
  { id: 'estrategia', nombre: 'Planeación estratégica',     nivel: 'Posgrado',                 drive: '' },
  { id: 'liderazgo',  nombre: 'Liderazgo y organizaciones', nivel: 'Posgrado',                 drive: '' },
  { id: 'emprende',   nombre: 'Emprendimiento',             nivel: 'Licenciatura y posgrado',  drive: '' }
];

/* ---------- BIBLIOTECA ----------
   tipo: "libro" | "presentacion" | "curso" | "taller"
   materia: el id de la materia (de la lista de arriba)
   formato: PDF, PPT, DOC, ZIP, CARPETA...
   peso: tamaño del archivo, p. ej. '12 MB'. Se muestra junto al formato
         para que quien usa datos del celular sepa cuánto va a descargar.
   url: enlace de Google Drive (archivo o carpeta). Vacío = «En preparación»
        También acepta una página web (usa formato: 'WEB'): el botón dice «Abrir».
   titulo: no hace falta repetir la materia; aparece agrupado debajo de ella.
   idioma: opcional, solo si NO está en español, p. ej. 'En inglés'.
   nuevo: true → muestra la etiqueta «Nuevo». Quítalo en la siguiente actualización.
   ejemplo: true → muestra la etiqueta «Ejemplo». Es material de muestra para
            probar el sitio: bórralo cuando esté el material real.  */
const ARCHIVOS = [
  { titulo: 'Principles of Management (OpenStax)',        tipo: 'libro',        materia: 'admin',      formato: 'WEB', peso: '', idioma: 'En inglés', url: 'https://openstax.org/details/books/principles-management', ejemplo: true },
  { titulo: 'Presentaciones',                             tipo: 'presentacion', materia: 'admin',      formato: 'PPT', peso: '', url: '' },
  { titulo: 'Introduction to Business (OpenStax)',        tipo: 'libro',        materia: 'gestion',    formato: 'WEB', peso: '', idioma: 'En inglés', url: 'https://openstax.org/details/books/introduction-business-2e', ejemplo: true },
  { titulo: 'Presentaciones',                             tipo: 'presentacion', materia: 'gestion',    formato: 'PPT', peso: '', url: '' },
  { titulo: 'Principles of Finance (OpenStax)',           tipo: 'libro',        materia: 'finanzas',   formato: 'WEB', peso: '', idioma: 'En inglés', url: 'https://openstax.org/details/books/principles-finance', ejemplo: true, nuevo: true },
  { titulo: 'Presentaciones',                             tipo: 'presentacion', materia: 'finanzas',   formato: 'PPT', peso: '', url: '' },
  { titulo: 'Presentaciones',                             tipo: 'presentacion', materia: 'estrategia', formato: 'PPT', peso: '', url: '' },
  { titulo: 'Curso completo',                             tipo: 'curso',        materia: 'estrategia', formato: 'ZIP', peso: '', url: '' },
  { titulo: 'Organizational Behavior (OpenStax)',         tipo: 'libro',        materia: 'liderazgo',  formato: 'WEB', peso: '', idioma: 'En inglés', url: 'https://openstax.org/details/books/organizational-behavior', ejemplo: true, nuevo: true },
  { titulo: 'Taller de liderazgo y trabajo en equipo',    tipo: 'taller',       materia: 'liderazgo',  formato: 'PDF', peso: '', url: '' },
  { titulo: 'Taller de plan de negocios',                 tipo: 'taller',       materia: 'emprende',   formato: 'DOC', peso: '', url: '' },
  { titulo: 'Curso completo',                             tipo: 'curso',        materia: 'emprende',   formato: 'ZIP', peso: '', url: '' }
];

/* ---------- PROYECTOS Y TRABAJOS ----------
   url: enlace a Drive o a otra página (opcional)
   ejemplo: true → etiqueta «Ejemplo» (bórralo cuando esté el material real) */
const PROYECTOS = [
  { titulo: 'Proyectos de licenciatura',       periodo: 'Licenciatura', descripcion: 'Diagnósticos organizacionales, propuestas de mejora y análisis de casos desarrollados por alumnos.', url: 'https://tesiunam.dgb.unam.mx/', enlaceTexto: 'Ver tesis de licenciatura (TESIUNAM)', ejemplo: true },
  { titulo: 'Proyectos de posgrado',           periodo: 'Posgrado',     descripcion: 'Planes de negocio, planeación estratégica y proyectos de investigación aplicada.', url: '' },
  { titulo: 'Consultoría y casos reales',      periodo: 'Consultoría',  descripcion: 'Experiencias de consultoría empresarial trabajadas en clase como estudios de caso.', url: 'https://openstax.org/details/books/entrepreneurship', enlaceTexto: 'Ver casos (OpenStax, en inglés)', ejemplo: true }
];

/* ---------- VIDEOS Y ENLACES ----------
   tipo: "Video" | "Sitio" | "Revista"
   idioma: opcional, p. ej. 'En inglés'
   ejemplo: true → etiqueta «Ejemplo» (bórralo cuando esté el material real)
   Los enlaces vacíos no se muestran.                       */
const ENLACES = [
  { titulo: 'Clases grabadas',                       tipo: 'Video',   fuente: 'Khan Academy', idioma: 'En inglés', url: 'https://www.khanacademy.org/economics-finance-domain/core-finance', ejemplo: true },
  { titulo: 'Indicadores económicos de México',      tipo: 'Sitio',   fuente: 'INEGI',   url: 'https://www.inegi.org.mx/' },
  { titulo: 'Revistas académicas de acceso abierto', tipo: 'Revista', fuente: 'Redalyc', url: 'https://www.redalyc.org/' },
  { titulo: 'Artículos científicos en español',      tipo: 'Revista', fuente: 'SciELO',  url: 'https://scielo.org/es/' }
];
