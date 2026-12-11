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

/* ---------- FUENTES RECOMENDADAS ----------
   Se muestran en fuentes.html, agrupadas por categoría.
   CATEGORIAS_FUENTES: el orden de la lista es el orden en la página;
     corto es el nombre del botón de filtro (cabe mejor en el celular).
   En cada enlace:
     categoria: id de una categoría de CATEGORIAS_FUENTES
     tipo: "Video" | "Curso" | "Sitio" | "Revista"
     idioma: opcional, p. ej. 'En inglés'
     ejemplo: true → etiqueta «Ejemplo» (bórralo cuando esté el material real)
   Los enlaces vacíos no se muestran.                       */
const CATEGORIAS_FUENTES = [
  { id: 'cursos',   corto: 'Cursos',   nombre: 'Videos y cursos',        descripcion: 'Clases y cursos abiertos para repasar o ir más allá de lo visto en el aula.' },
  { id: 'datos',    corto: 'Datos',    nombre: 'Datos e indicadores',    descripcion: 'Cifras oficiales para trabajos, análisis y proyectos.' },
  { id: 'revistas', corto: 'Revistas', nombre: 'Revistas y artículos',   descripcion: 'Investigación académica de acceso abierto para consultar y citar.' },
  { id: 'empresa',  corto: 'Normas',   nombre: 'Normatividad y empresa', descripcion: 'Leyes, impuestos y trámites que toda empresa en México debe conocer.' }
];

const ENLACES = [
  // Videos y cursos
  { categoria: 'cursos',   titulo: 'Clases grabadas',                      tipo: 'Video',   fuente: 'Khan Academy',       idioma: 'En inglés', url: 'https://www.khanacademy.org/economics-finance-domain/core-finance', ejemplo: true },
  { categoria: 'cursos',   titulo: 'Cursos abiertos de universidades',     tipo: 'Curso',   fuente: 'MIT OpenCourseWare', idioma: 'En inglés', url: 'https://ocw.mit.edu/' },
  { categoria: 'cursos',   titulo: 'Educación financiera',                 tipo: 'Sitio',   fuente: 'CONDUSEF',           url: 'https://www.condusef.gob.mx/' },
  // Datos e indicadores
  { categoria: 'datos',    titulo: 'Indicadores económicos de México',     tipo: 'Sitio',   fuente: 'INEGI',              url: 'https://www.inegi.org.mx/' },
  { categoria: 'datos',    titulo: 'Tipo de cambio, tasas e inflación',    tipo: 'Sitio',   fuente: 'Banco de México',    url: 'https://www.banxico.org.mx/' },
  { categoria: 'datos',    titulo: 'Directorio de empresas en México',     tipo: 'Sitio',   fuente: 'DENUE · INEGI',      url: 'https://www.inegi.org.mx/app/mapa/denue/' },
  { categoria: 'datos',    titulo: 'Datos económicos por país',            tipo: 'Sitio',   fuente: 'Banco Mundial',      url: 'https://datos.bancomundial.org/' },
  // Revistas y artículos
  { categoria: 'revistas', titulo: 'Revistas académicas de acceso abierto', tipo: 'Revista', fuente: 'Redalyc',           url: 'https://www.redalyc.org/' },
  { categoria: 'revistas', titulo: 'Artículos científicos en español',     tipo: 'Revista', fuente: 'SciELO',             url: 'https://scielo.org/es/' },
  { categoria: 'revistas', titulo: 'Buscador de artículos y tesis',        tipo: 'Revista', fuente: 'Google Académico',   url: 'https://scholar.google.com/?hl=es' },
  { categoria: 'revistas', titulo: 'Artículos de revistas hispanas',       tipo: 'Revista', fuente: 'Dialnet',            url: 'https://dialnet.unirioja.es/' },
  // Normatividad y empresa
  { categoria: 'empresa',  titulo: 'Impuestos y obligaciones fiscales',    tipo: 'Sitio',   fuente: 'SAT',                url: 'https://www.sat.gob.mx/' },
  { categoria: 'empresa',  titulo: 'Leyes federales vigentes',             tipo: 'Sitio',   fuente: 'Cámara de Diputados', url: 'https://www.diputados.gob.mx/LeyesBiblio/index.htm' },
  { categoria: 'empresa',  titulo: 'Normas y decretos publicados',         tipo: 'Sitio',   fuente: 'Diario Oficial de la Federación', url: 'https://www.dof.gob.mx/' },
  { categoria: 'empresa',  titulo: 'Trámites y apoyos para empresas',      tipo: 'Sitio',   fuente: 'Secretaría de Economía', url: 'https://www.gob.mx/se' }
];
