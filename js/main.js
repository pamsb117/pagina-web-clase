/* =========================================================
   Omar Hernández · Funcionamiento del sitio
   (No es necesario editar este archivo para actualizar material:
   eso se hace en js/datos.js)
   ========================================================= */
(function () {
  'use strict';

  // Ruta de este archivo, para registrar el modo sin conexión (sw.js está en la raíz)
  const SCRIPT_SRC = document.currentScript ? document.currentScript.src : '';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (t) => String(t).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  // Quita acentos para que "planeacion" encuentre "planeación"
  const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* Convierte un enlace de Google Drive en descarga directa.
     - Archivo (…/file/d/ID/view o …?id=ID) → descarga directa
     - Documentos, hojas o presentaciones de Google → se exportan a PDF
     - Carpetas y otros enlaces se dejan igual                         */
  function enlace(url) {
    url = (url || '').trim();
    if (!url) return '';
    let m = url.match(/docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([\w-]+)/);
    if (m) return `https://docs.google.com/${m[1]}/d/${m[2]}/export?format=pdf`;
    if (/drive\.google\.com\/(drive\/)?(u\/\d+\/)?folders\//.test(url)) return url;
    m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/) || url.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);
    if (m) return `https://drive.google.com/uc?export=download&id=${m[1]}`;
    return url;
  }
  const esCarpeta = (url) => /\/folders\//.test(url || '');

  const TIPOS = { libro: 'Libro', presentacion: 'Presentación', curso: 'Curso', taller: 'Taller' };
  const icon = (name, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const ICONO_ENLACE = { Video: 'video', Curso: 'curso', Sitio: 'sitio', Revista: 'revista' };
  const materiaPorId = Object.fromEntries(MATERIAS.map((m) => [m.id, m]));
  const tieneUrl = (x) => Boolean((x.url || '').trim());
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

  /* ---------- Periodo: última y próxima actualización ----------
     Se calcula sola a partir de SITIO.actualizado (p. ej. «Diciembre 2026»):
     la próxima es cuatro meses después («Abril 2027»).                    */
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function proximaActualizacion(texto) {
    const m = norm(texto || '').match(/([a-z]+)\s+(?:de\s+)?(\d{4})/);
    if (!m) return '';
    const i = MESES.indexOf(m[1] === 'setiembre' ? 'septiembre' : m[1]);
    if (i < 0) return '';
    const mes = MESES[(i + 4) % 12];
    const anio = Number(m[2]) + Math.floor((i + 4) / 12);
    return mes.charAt(0).toUpperCase() + mes.slice(1) + ' ' + anio;
  }
  const actualizado = (SITIO.actualizado || '').trim();
  const proxima = proximaActualizacion(actualizado);

  /* ---------- Pie ---------- */
  $('#year').textContent = new Date().getFullYear();
  $('#updated').textContent = actualizado + (proxima ? ` · Próxima: ${proxima}` : '');

  const period = $('#period');
  if (actualizado && period) {
    period.innerHTML = `${icon('reloj')}<span>Actualizado: <strong>${esc(actualizado)}</strong>` +
      (proxima ? `<span class="period__sep" aria-hidden="true">·</span>Próxima actualización: <strong>${esc(proxima)}</strong>` : '') + '</span>';
    period.hidden = false;
  }
  if (proxima && $('#contactUpdate')) $('#contactUpdate').textContent = `El material se actualiza cada cuatro meses; la próxima vez, en ${proxima.toLowerCase()}.`;

  /* ---------- Menú en celular ---------- */
  const toggle = $('#menuToggle');
  const nav = $('#nav');
  const navLinks = $$('a', nav);
  const menuAbierto = () => nav.classList.contains('is-open');
  const setMenu = (open, { devolverFoco = false } = {}) => {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    // Al abrir, el foco pasa al primer enlace; al cerrar con teclado, vuelve al botón
    if (open) setTimeout(() => navLinks[0].focus({ preventScroll: true }), 60);
    else if (devolverFoco) toggle.focus();
  };
  // Si se agranda la pantalla con el menú abierto, se cierra
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && menuAbierto()) setMenu(false); });
  toggle.addEventListener('click', () => setMenu(!menuAbierto(), { devolverFoco: true }));
  navLinks.forEach((a) => a.addEventListener('click', () => { if (menuAbierto()) setMenu(false); }));
  document.addEventListener('keydown', (e) => {
    if (!menuAbierto()) return;
    if (e.key === 'Escape') { setMenu(false, { devolverFoco: true }); return; }
    // Mantiene el tabulador dentro del menú mientras está abierto
    if (e.key === 'Tab') {
      const orden = [...navLinks, $('#temaBtn'), toggle].filter(Boolean);
      const i = orden.indexOf(document.activeElement);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); orden[orden.length - 1].focus(); }
      else if (!e.shiftKey && (i === orden.length - 1 || i === -1)) { e.preventDefault(); orden[0].focus(); }
    }
  });

  /* ---------- Modo claro / oscuro ----------
     Sin elección, el sitio sigue al dispositivo. Al pulsar el botón se fija
     el tema contrario al que se ve; si coincide con el del dispositivo, se
     vuelve a «seguir al dispositivo». La elección se guarda en el navegador. */
  const raiz = document.documentElement;
  const temaBtn = $('#temaBtn');
  const oscuroSistema = matchMedia('(prefers-color-scheme: dark)');
  const metasTema = $$('meta[name="theme-color"]');
  const coloresOriginales = metasTema.map((m) => m.content);
  const temaSistema = () => (oscuroSistema.matches ? 'oscuro' : 'claro');
  const temaActual = () => raiz.getAttribute('data-tema') || temaSistema();
  function pintarTema() {
    const t = temaActual();
    const fijo = raiz.hasAttribute('data-tema');
    metasTema.forEach((m, i) => { m.content = fijo ? (t === 'oscuro' ? '#0E1420' : '#F1EFEA') : coloresOriginales[i]; });
    if (!temaBtn) return;
    const otro = t === 'oscuro' ? 'claro' : 'oscuro';
    $('.tema-btn__txt', temaBtn).textContent = `Modo ${otro}`;
    temaBtn.setAttribute('aria-label', `Cambiar a modo ${otro}`);
  }
  if (temaBtn) {
    temaBtn.addEventListener('click', () => {
      const nuevo = temaActual() === 'oscuro' ? 'claro' : 'oscuro';
      raiz.classList.add('tema-cambiando');
      try {
        if (nuevo === temaSistema()) { raiz.removeAttribute('data-tema'); localStorage.removeItem('tema'); }
        else { raiz.setAttribute('data-tema', nuevo); localStorage.setItem('tema', nuevo); }
      } catch (e) { raiz.setAttribute('data-tema', nuevo); }
      pintarTema();
      setTimeout(() => raiz.classList.remove('tema-cambiando'), 400);
    });
  }
  oscuroSistema.addEventListener('change', pintarTema);
  pintarTema();

  /* ---------- Línea que se desliza bajo la sección activa (escritorio) ---------- */
  const indicador = document.createElement('span');
  indicador.className = 'nav__ind';
  indicador.setAttribute('aria-hidden', 'true');
  nav.appendChild(indicador);
  const escritorio = matchMedia('(min-width: 1024px)');
  function moverIndicador() {
    const a = navLinks.find((l) => l.hasAttribute('aria-current') && !l.closest('.nav__cta'));
    if (!escritorio.matches || !a) { indicador.style.opacity = '0'; return; }
    const n = nav.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    indicador.style.width = `${r.width}px`;
    indicador.style.transform = `translate(${r.left - n.left}px, ${r.bottom - n.top + 7}px)`;
    indicador.style.opacity = '1';
    // La primera vez se coloca sin deslizarse
    if (!indicador.classList.contains('is-listo')) requestAnimationFrame(() => indicador.classList.add('is-listo'));
  }
  window.addEventListener('resize', moverIndicador);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moverIndicador);

  /* ---------- Sección activa en el menú ---------- */
  moverIndicador();
  if ('IntersectionObserver' in window) {
    // Solo los enlaces a secciones de esta misma página (#…); los de otras
    // páginas llevan aria-current="page" fijo en el HTML
    const porId = {};
    const internos = navLinks.filter((a) => (a.getAttribute('href') || '').startsWith('#'));
    internos.forEach((a) => { porId[a.getAttribute('href').slice(1)] = a; });
    const marcar = (id) => {
      internos.forEach((a) => {
        if (a === porId[id]) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      moverIndicador();
    };
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) marcar(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', ...Object.keys(porId)].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- Conteo en los accesos rápidos ---------- */
  $$('[data-count]').forEach((el) => {
    const n = ARCHIVOS.filter((f) => f.tipo === el.dataset.count).length;
    el.textContent = `${n} ${n === 1 ? 'recurso' : 'recursos'}`;
  });

  /* ---------- Proyectos ----------
     Mientras ningún proyecto tenga enlace, se muestran juntos en una
     sola franja «En preparación». Con el primer enlace, pasan a tarjetas. */
  const projects = $('#projects');
  if (!projects) { /* esta página no tiene proyectos */ }
  else if (PROYECTOS.some(tieneUrl)) {
    projects.innerHTML = PROYECTOS.map((p, i) => `
      <article class="project reveal">
        <div class="project__top">
          <span class="project__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="project__tag">${esc(p.periodo)}</span>
        </div>
        <h3>${esc(p.titulo)}${p.ejemplo ? ' <span class="tag">Ejemplo</span>' : ''}</h3>
        <p>${esc(p.descripcion)}</p>
        ${tieneUrl(p) ? `<a class="project__link" href="${esc(enlace(p.url))}" target="_blank" rel="noopener noreferrer">${esc(p.enlaceTexto || 'Ver proyectos')}${icon('flecha')}</a>` : '<span class="project__soon">En preparación</span>'}
      </article>`).join('');
  } else {
    projects.classList.add('projects--soon');
    projects.innerHTML = `
      <div class="projects-soon reveal">
        <p class="projects-soon__intro">${icon('reloj')}<span><strong>En preparación.</strong> Los proyectos del cuatrimestre se publican en la próxima actualización del sitio${proxima ? ` (${esc(proxima.toLowerCase())})` : ''}.</span></p>
        <ul class="projects-soon__list">
          ${PROYECTOS.map((p) => `
            <li>
              <span class="project__tag">${esc(p.periodo)}</span>
              <div>
                <h3>${esc(p.titulo)}</h3>
                <p>${esc(p.descripcion)}</p>
              </div>
            </li>`).join('')}
        </ul>
      </div>`;
  }

  /* ---------- Fuentes recomendadas (fuentes.html) ---------- */
  const linksBox = $('#links');
  if (linksBox) {
    const cats = (typeof CATEGORIAS_FUENTES !== 'undefined' ? CATEGORIAS_FUENTES : [])
      .map((c) => ({ ...c, enlaces: ENLACES.filter((l) => tieneUrl(l) && l.categoria === c.id) }))
      .filter((c) => c.enlaces.length);
    const total = cats.reduce((n, c) => n + c.enlaces.length, 0);
    const itemEnlace = (l) => `
      <li>
        <a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
          <span class="links__icon">${icon(ICONO_ENLACE[l.tipo] || 'sitio')}</span>
          <span class="links__text"><strong>${esc(l.titulo)}${l.ejemplo ? ' <span class="tag">Ejemplo</span>' : ''}</strong><small>${[l.tipo, l.fuente, l.idioma].filter(Boolean).map(esc).join(' · ')}</small></span>
          <span class="links__go">${icon('externo')}<span class="sr-only"> (se abre en una pestaña nueva)</span></span>
        </a>
      </li>`;
    linksBox.innerHTML = cats.map((c) => `
      <section class="fuentes__grupo" data-cat="${esc(c.id)}" aria-labelledby="cat-${esc(c.id)}">
        <div class="fuentes__head">
          <h2 id="cat-${esc(c.id)}">${esc(c.nombre)} <span class="fuentes__n">${c.enlaces.length}</span></h2>
          <p>${esc(c.descripcion)}</p>
        </div>
        <ul class="links${c.enlaces.length % 3 === 0 ? ' links--3' : ''}">${c.enlaces.map(itemEnlace).join('')}</ul>
      </section>`).join('');

    const catBox = $('#catChips');
    const count = $('#fuentesCount');
    if (catBox && cats.length > 1) {
      catBox.innerHTML = [{ id: '', corto: 'Todas', nombre: 'Todas las categorías', enlaces: { length: total } }, ...cats].map((c) => `
        <button class="chip" type="button" data-cat="${esc(c.id)}" aria-pressed="false"${c.corto && c.corto !== c.nombre ? ` title="${esc(c.nombre)}"` : ''}><span class="chip__label">${esc(c.corto || c.nombre)}</span> <span class="chip__n">${c.enlaces.length}</span></button>`).join('');
      const grupos = $$('.fuentes__grupo', linksBox);
      const setCat = (id, animar) => {
        if (!cats.some((c) => c.id === id)) id = '';
        $$('.chip', catBox).forEach((b) => {
          const on = b.dataset.cat === id;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        let i = 0;
        grupos.forEach((g) => {
          const ver = !id || g.dataset.cat === id;
          g.hidden = !ver;
          g.classList.remove('group--new');
          if (ver && animar) { void g.offsetWidth; g.style.setProperty('--i', i++); g.classList.add('group--new'); }
        });
        const cat = cats.find((c) => c.id === id);
        count.textContent = cat
          ? `${plural(cat.enlaces.length, 'fuente', 'fuentes')} de ${cat.nombre.toLowerCase()}`
          : `${plural(total, 'fuente', 'fuentes')} en ${cats.length} categorías`;
        const url = new URL(location.href);
        if (id) url.searchParams.set('cat', id); else url.searchParams.delete('cat');
        history.replaceState(history.state, '', url);
      };
      catBox.addEventListener('click', (e) => {
        const b = e.target.closest('.chip');
        if (b) setCat(b.dataset.cat, true);
      });
      setCat(new URLSearchParams(location.search).get('cat') || '', false);
    } else if (catBox) {
      catBox.hidden = true;
    }
  }

  /* Todo lo de la biblioteca solo corre en la página que la tiene */
  const header = $('#header');
  let alDesplazar = () => {};
  if ($('#files')) {
    /* =========================================================
       BIBLIOTECA: búsqueda + filtro por tipo + filtro por materia
       ========================================================= */
    const state = { tipo: 'todos', materia: null, texto: '', expandido: false };
    let idsPrevios = null;
    const list = $('#files');
    const count = $('#count');
    const empty = $('#empty');
    const search = $('#search');
    const chips = $$('.chips .chip[data-type]');
    const moreWrap = $('#moreWrap');
    const moreBtn = $('#moreBtn');
    const materiaSel = $('#materiaSel');
    const materiaChip = $('#materiaChip');

    // Selector de materia: se llena solo con la lista de MATERIAS
    materiaSel.insertAdjacentHTML('beforeend', MATERIAS.map((m) => `<option value="${esc(m.id)}">${esc(m.nombre)}</option>`).join(''));
    materiaSel.addEventListener('change', () => { state.materia = materiaSel.value || null; renderFiles(); });

    // El selector mide lo que dice la opción elegida (y no la materia más larga),
    // para no quitarle espacio al buscador
    const regla = document.createElement('canvas').getContext('2d');
    function ajustarSelector() {
      const cs = getComputedStyle(materiaSel);
      regla.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const texto = materiaSel.options[materiaSel.selectedIndex].text;
      const ancho = regla.measureText(texto).width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      materiaSel.style.width = Math.ceil(ancho + 2) + 'px';
      requestAnimationFrame(() => bordesFiltros());
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarSelector);

    // Cuántas materias se muestran antes de «Ver todo»: 6 en pantallas medianas y grandes, 3 en celular
    const mqAncho = window.matchMedia('(min-width: 720px)');
    const limite = () => (mqAncho.matches ? 6 : 3);


    // Agrupa los recursos por materia, en el orden de MATERIAS.
    // Si un recurso trae una materia que no existe, va al grupo «Otros materiales».
    function agrupar(items) {
      const grupos = MATERIAS.map((m) => ({ m, items: items.filter((f) => f.materia === m.id) }));
      const sueltos = items.filter((f) => !materiaPorId[f.materia]);
      if (sueltos.length) grupos.push({ m: { id: '', nombre: 'Otros materiales', nivel: '', drive: '' }, items: sueltos });
      return grupos.filter((g) => g.items.length);
    }

    // Una fila de recurso: ícono, título, tipo y formato, y su botón (o «En preparación»)
    // Una página web (formato 'WEB') se abre; un archivo se descarga
    const esWeb = (f) => /^web$/i.test((f.formato || '').trim());
    function filaRecurso(f, m) {
      const carpeta = esCarpeta(f.url);
      const web = esWeb(f) && !carpeta;
      const formato = web ? 'Web' : f.formato;
      const meta = [TIPOS[f.tipo], formato, f.peso, f.idioma].filter(Boolean).map(esc).join(' · ');
      const accion = carpeta ? 'Abrir carpeta' : web ? 'Abrir' : 'Descargar';
      const detalle = carpeta ? 'carpeta de Google Drive' : web ? ['página web', f.idioma].filter(Boolean).join(', ').toLowerCase() : [f.formato, f.peso, f.idioma].filter(Boolean).join(', ');
      const listo = tieneUrl(f);
      const etiquetas = (listo && f.nuevo ? '<span class="tag tag--nuevo">Nuevo</span>' : '') + (f.ejemplo ? '<span class="tag">Ejemplo</span>' : '');
      return `
        <li class="res${tieneUrl(f) ? '' : ' res--soon'}">
          <span class="res__icon">${icon(carpeta ? 'carpeta' : f.tipo)}</span>
          <span class="res__body">
            <span class="res__title">${esc(f.titulo)}${etiquetas ? ` <span class="res__tags">${etiquetas}</span>` : ''}</span>
            <span class="res__meta">${meta}</span>
          </span>
          ${tieneUrl(f)
            ? `<a class="res__dl" href="${esc(enlace(f.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(`${accion}: ${f.titulo} de ${m.nombre}${detalle ? ` (${detalle})` : ''}`)}">${accion}${icon(carpeta || web ? 'externo' : 'descarga')}</a>`
            : '<span class="res__soon">En preparación</span>'}
        </li>`;
    }

    // Una materia. Si todavía no tiene ningún enlace, se muestra en versión
    // compacta: lo que tendrá y el sello «En preparación», sin botones.
    // orden >= 0: la tarjeta entra con animación, en cascada según su orden
    function tarjetaMateria({ m, items }, orden = -1) {
      const nueva = orden >= 0;
      const listos = items.some(tieneUrl);
      const nuevos = items.filter((f) => f.nuevo && tieneUrl(f)).length;
      const meta = [m.nivel, plural(items.length, 'recurso', 'recursos')].filter(Boolean).map(esc).join(' · ') +
        (nuevos ? ` · <span class="group__nuevos">${plural(nuevos, 'nuevo', 'nuevos')}</span>` : '');
      const cuerpo = listos
        ? `<ul class="group__items">${items.map((f) => filaRecurso(f, m)).join('')}</ul>`
        : `<ul class="group__types">${items.map((f) => `<li>${esc(f.titulo)}</li>`).join('')}</ul>
           <p class="group__badge">${icon('reloj')}En preparación</p>`;
      return `
        <li class="group${listos ? '' : ' group--soon'}${nueva ? ' group--new' : ''}"${nueva ? ` style="--i:${orden}"` : ''}>
          <header class="group__head">
            <span class="group__qr" data-qr="${esc(m.id)}" aria-hidden="true"></span>
            <h2 class="group__name">${esc(m.nombre)}</h2>
            <p class="group__meta">${meta}</p>
          </header>
          ${cuerpo}
          ${m.drive ? `<a class="group__drive" href="${esc(m.drive)}" target="_blank" rel="noopener noreferrer">${icon('carpeta')}Abrir carpeta en Drive</a>` : ''}
        </li>`;
    }

    // ¿El recurso pasa los filtros? (se usa para la lista y para los conteos)
    function coincide(f, tipo, materia, q) {
      if (tipo !== 'todos' && f.tipo !== tipo) return false;
      if (materia && f.materia !== materia) return false;
      if (q) {
        const nombre = materiaPorId[f.materia] ? materiaPorId[f.materia].nombre : '';
        return norm(f.titulo + ' ' + nombre + ' ' + TIPOS[f.tipo]).includes(q);
      }
      return true;
    }
    const contar = (tipo, materia, q) => ARCHIVOS.filter((f) => coincide(f, tipo, materia, q)).length;

    // Cada filtro muestra cuántos resultados daría; los que darían cero se desactivan
    // (salvo el que está activo, para poder quitarlo).
    function actualizarConteos(q) {
      chips.forEach((c) => {
        const n = contar(c.dataset.type, state.materia, q);
        const span = c.querySelector('.chip__n');
        if (span) span.textContent = n;
        const activo = c.dataset.type === state.tipo;
        c.disabled = n === 0 && !activo;
        c.setAttribute('aria-label', `${c.querySelector('.chip__label').textContent}: ${plural(n, 'recurso', 'recursos')}`);
      });
      Array.from(materiaSel.options).forEach((o) => {
        if (!o.value) return;
        const m = materiaPorId[o.value];
        const n = contar(state.tipo, o.value, q);
        o.textContent = `${m.nombre} (${n})`;
        o.disabled = n === 0 && o.value !== state.materia;
      });
    }

    // Cualquier cambio de búsqueda o filtro vuelve a contraer la lista; «keep» conserva el estado
    function renderFiles({ keep = false } = {}) {
      if (!keep) state.expandido = false;
      // El selector siempre refleja la materia activa (venga de donde venga el cambio)
      materiaSel.value = state.materia || '';
      materiaChip.classList.toggle('is-active', Boolean(state.materia));
      ajustarSelector();
      const q = norm(state.texto.trim());
      const items = ARCHIVOS.filter((f) => coincide(f, state.tipo, state.materia, q));
      actualizarConteos(q);

      const total = items.length;
      const grupos = agrupar(items);
      const lim = limite();
      const gruposVisibles = state.expandido ? grupos : grupos.slice(0, lim);
      const visibles = gruposVisibles.reduce((n, g) => n + g.items.length, 0);
      const gruposOcultos = grupos.length - gruposVisibles.length;

      // Animación en cascada solo cuando cambian las materias visibles (no al escribir
      // letras que no cambian el resultado ni en la primera carga). Si solo se agregan
      // materias («Ver más»), entran solo las nuevas.
      // Cada tarjeta se identifica por su materia y los recursos que muestra
      const ids = gruposVisibles.map((g) => [g.m.id, ...g.items.map((f) => f.titulo)].join('|'));
      let animar = new Set();
      if (idsPrevios && ids.join('\n') !== idsPrevios.join('\n')) {
        const soloAgrega = idsPrevios.every((id) => ids.includes(id));
        animar = new Set(soloAgrega ? ids.filter((id) => !idsPrevios.includes(id)) : ids);
      }
      idsPrevios = ids;
      let orden = 0;
      list.innerHTML = gruposVisibles.map((g, i) => tarjetaMateria(g, animar.has(ids[i]) ? orden++ : -1)).join('');

      empty.hidden = total > 0;
      if (!total) mensajeVacio();
      count.hidden = total === 0;
      actualizarURL();

      // Botón para desplegar / contraer
      moreWrap.hidden = grupos.length <= lim;
      moreWrap.classList.toggle('is-collapsed', gruposOcultos > 0);
      moreBtn.setAttribute('aria-expanded', String(state.expandido));
      moreBtn.querySelector('.more__label').textContent = state.expandido
        ? 'Mostrar menos'
        : `Ver ${plural(gruposOcultos, 'materia', 'materias')} más`;

      let txt = `Mostrando <strong>${visibles}</strong> de ${total} ${total === 1 ? 'recurso' : 'recursos'}`;
      if (state.materia && materiaPorId[state.materia]) {
        txt += ` de <strong>${esc(materiaPorId[state.materia].nombre)}</strong> · <button type="button" id="clearMateria">Ver todas las materias</button>`;
        txt += ` · <button type="button" class="share" id="shareMateria">${icon('compartir')}<span>Compartir</span></button>`;
      }
      count.innerHTML = txt;
      const clear = $('#clearMateria');
      if (clear) clear.addEventListener('click', () => { state.materia = null; renderFiles(); });
      const share = $('#shareMateria');
      if (share) share.addEventListener('click', compartir);
    }

    /* Mensaje cuando no hay resultados: explica qué filtro lo provoca
       y ofrece buscar en todo el material */
    const emptyMsg = $('#emptyMsg');
    const emptyReset = $('#emptyReset');
    const PLURAL = { libro: 'libros', presentacion: 'presentaciones', curso: 'cursos', taller: 'talleres' };
    function mensajeVacio() {
      const texto = state.texto.trim();
      const filtros = state.tipo !== 'todos' || Boolean(state.materia);
      const materia = state.materia && materiaPorId[state.materia] ? materiaPorId[state.materia].nombre : '';
      // «presentaciones de Finanzas», «presentaciones», «material de Finanzas»
      const que = (state.tipo !== 'todos' ? PLURAL[state.tipo] : 'material') + (materia ? ' de ' + materia : '');
      let msg;
      if (texto && filtros) msg = `No encontramos «${texto}» en ${que}.`;
      else if (texto) msg = `No encontramos material con «${texto}». Revisa cómo está escrito o prueba con una palabra más general.`;
      else msg = `Aún no hay ${que}.`;
      emptyMsg.textContent = msg;
      emptyReset.hidden = !filtros;
      // Salida: las materias como accesos directos (borran la búsqueda)
      emptySug.hidden = !texto || filtros;
      if (!emptySug.hidden) {
        emptyChips.innerHTML = MATERIAS.map((m) => `<button type="button" class="chip" data-ir-materia="${esc(m.id)}">${esc(m.nombre)}</button>`).join('');
      }
    }
    const emptySug = $('#emptySug');
    const emptyChips = $('#emptyChips');
    emptyChips.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ir-materia]');
      if (!b) return;
      state.materia = b.dataset.irMateria;
      state.texto = '';
      search.value = '';
      setTipo('todos');
      search.focus({ preventScroll: true });
    });
    emptyReset.addEventListener('click', () => {
      state.materia = null;
      setTipo('todos');
    });

    /* ---------- Enlace directo a un filtro: ?materia=finanzas&tipo=libro ---------- */
    function actualizarURL() {
      if (!window.history.replaceState) return;
      const params = new URLSearchParams();
      if (state.materia) params.set('materia', state.materia);
      if (state.tipo !== 'todos') params.set('tipo', state.tipo);
      const qs = params.toString();
      const nueva = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
      if (nueva !== window.location.pathname + window.location.search + window.location.hash) {
        try { window.history.replaceState(null, '', nueva); } catch (err) { /* file:// en algunos navegadores */ }
      }
    }

    async function compartir(e) {
      const btn = e.currentTarget;
      const label = btn.querySelector('span');
      const m = materiaPorId[state.materia];
      const url = window.location.href.split('#')[0];
      const datos = { title: `Material de ${m ? m.nombre : 'la biblioteca'}`, text: `Material de ${m ? m.nombre : 'clase'} · Omar Hernández`, url };
      try {
        if (navigator.share) { await navigator.share(datos); return; }
        await navigator.clipboard.writeText(url);
        label.textContent = 'Enlace copiado ✓';
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        label.textContent = 'No se pudo copiar';
      }
      setTimeout(() => { label.textContent = 'Compartir'; }, 2500);
    }

    moreBtn.addEventListener('click', () => {
      const contraer = state.expandido;
      state.expandido = !state.expandido;
      renderFiles({ keep: true });
      if (contraer) {
        // Regresa al inicio de la lista para no quedar perdido más abajo
        const offset = $('#header').offsetHeight + $('#finder').offsetHeight + 12;
        const y = list.getBoundingClientRect().top + window.scrollY - offset;
        if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        // Lleva el foco al primer recurso nuevo (accesibilidad con teclado)
        const nuevo = list.querySelector('.group--new');
        if (nuevo) {
          nuevo.setAttribute('tabindex', '-1');
          nuevo.focus({ preventScroll: true });
        }
      }
    });

    // Si cambia el tamaño de pantalla (p. ej. al girar el celular), se ajusta el límite
    mqAncho.addEventListener('change', () => renderFiles({ keep: true }));

    function setTipo(tipo) {
      state.tipo = tipo;
      chips.forEach((c) => {
        const on = c.dataset.type === tipo;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      renderFiles();
    }

    chips.forEach((c) => c.addEventListener('click', () => setTipo(c.dataset.type)));

    let timer;
    search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => { state.texto = search.value; renderFiles(); }, 150);
    });

    // Accesos rápidos del inicio
    $$('[data-quick]').forEach((a) => a.addEventListener('click', () => {
      state.materia = null;
      setTipo(a.dataset.quick);
    }));

    /* ---------- Botón a la carpeta general de Drive ---------- */
    const driveAll = $('#driveAll');
    if (SITIO.driveBiblioteca) {
      driveAll.href = SITIO.driveBiblioteca.trim();
      driveAll.hidden = false;
    }

    /* ---------- Filtros deslizables: degradado donde hay más opciones ---------- */
    const filters = $('.filters');
    const bordesFiltros = () => {
      const max = filters.scrollWidth - filters.clientWidth;
      filters.classList.toggle('fade-l', filters.scrollLeft > 4);
      filters.classList.toggle('fade-r', filters.scrollLeft < max - 4);
    };
    filters.addEventListener('scroll', bordesFiltros, { passive: true });
    window.addEventListener('resize', bordesFiltros);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(bordesFiltros);
    // Con teclado, el filtro enfocado se centra para que no quede bajo el desvanecido
    filters.addEventListener('focusin', (e) => {
      if (filters.scrollWidth <= filters.clientWidth) return;
      const el = e.target.closest('.chip');
      if (!el) return;
      const r = el.getBoundingClientRect(), f = filters.getBoundingClientRect();
      if (r.left < f.left + 40 || r.right > f.right - 56) {
        filters.scrollBy({ left: r.left + r.width / 2 - (f.left + f.width / 2), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });

    /* ---------- Imprimir la lista de materiales ----------
       Al imprimir se muestran todas las materias (sin «Ver más»).
       Con el botón se imprime solo la biblioteca, con un encabezado propio. */
    const urlSitio = (($('meta[property="og:url"]') || {}).content || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    $('#printMeta').textContent = [
      [actualizado && `Actualizado: ${actualizado}`, proxima && `Próxima actualización: ${proxima}`].filter(Boolean).join(' · '),
      urlSitio && `Descarga el material en ${urlSitio}`
    ].filter(Boolean).join('\n');

    let expandidoAntes = null;
    let avisosCerrados = [];
    window.addEventListener('beforeprint', () => {
      // El aviso legal se imprime completo
      avisosCerrados = $$('.accordion details:not([open])');
      avisosCerrados.forEach((d) => { d.open = true; });
      expandidoAntes = state.expandido;
      state.expandido = true;
      renderFiles({ keep: true });
      qrParaImprimir();
    });
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('print-lista');
      avisosCerrados.forEach((d) => { d.open = false; });
      avisosCerrados = [];
      if (expandidoAntes !== null) { state.expandido = expandidoAntes; expandidoAntes = null; renderFiles({ keep: true }); }
    });
    $('#libActions').hidden = false;
    if (typeof window.print === 'function') {
      $('#printBtn').hidden = false;
      $('#printBtn').addEventListener('click', async () => {
        await cargarQR().catch(() => {}); // si no hay conexión, se imprime sin códigos QR
        document.body.classList.add('print-lista');
        window.print();
      });
    }

    /* ---------- Códigos QR para la clase ----------
       Se proyectan desde el botón «Código QR para la clase» y salen en la hoja
       impresa (uno general y uno por materia). Siempre llevan al sitio publicado.
       La librería (7 KB) solo se descarga al usarla; en computadora, también
       cuando el navegador está libre, para que Ctrl + P ya los incluya. */
    const urlPublica = (($('meta[property="og:url"]') || {}).content || (location.origin + location.pathname)).replace(/[?#].*$/, '');
    const urlDe = (materia) => urlPublica + (materia ? `?materia=${encodeURIComponent(materia)}` : '');
    let promesaQR = null;
    function cargarQR() {
      if (window.qrcode) return Promise.resolve(window.qrcode);
      if (!promesaQR) {
        promesaQR = new Promise((ok, mal) => {
          const s = document.createElement('script');
          s.src = 'js/vendor/qrcode.min.js?v=1';
          s.onload = () => (window.qrcode ? ok(window.qrcode) : mal(new Error('qr')));
          s.onerror = () => { promesaQR = null; s.remove(); mal(new Error('qr')); };
          document.head.appendChild(s);
        });
      }
      return promesaQR;
    }
    function svgQR(url) {
      const qr = window.qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      return qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
    }
    function qrParaImprimir() {
      if (!window.qrcode) return;
      $('#printQr').innerHTML = svgQR(urlDe(state.materia)) + '<p>Escanea para abrir</p>';
      $$('.group__qr[data-qr]').forEach((el) => { el.innerHTML = svgQR(urlDe(el.dataset.qr)); });
    }
    if (window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) {
      const ocioso = window.requestIdleCallback || ((fn) => setTimeout(fn, 3000));
      window.addEventListener('load', () => ocioso(() => cargarQR().catch(() => {}), { timeout: 6000 }));
    }

    const qrDialog = $('#qrDialog');
    if (qrDialog && typeof qrDialog.showModal === 'function') {
      const qrBtn = $('#qrBtn');
      const qrCode = $('#qrCode');
      qrBtn.hidden = false;
      qrBtn.addEventListener('click', async () => {
        const m = materiaPorId[state.materia];
        const url = urlDe(state.materia);
        $('#qrTitle').textContent = m ? `Escanea para abrir ${m.nombre}` : 'Escanea para abrir la biblioteca';
        $('#qrUrl').textContent = url.replace(/^https?:\/\//, '');
        $('#qrHint').textContent = m
          ? 'Lleva directo a esta materia en la biblioteca.'
          : 'Consejo: elige una materia en la biblioteca y el código llevará directo a ella.';
        qrCode.setAttribute('aria-label', `Código QR que abre ${url}`);
        qrCode.innerHTML = '';
        qrCode.classList.add('is-loading');
        qrDialog.showModal();
        try {
          await cargarQR();
          qrCode.innerHTML = svgQR(url);
        } catch (err) {
          qrCode.innerHTML = '<p class="qr-dialog__error">No se pudo crear el código. Revisa tu conexión e inténtalo de nuevo.</p>';
        }
        qrCode.classList.remove('is-loading');
      });
      // Tocar fuera de la ventana también la cierra
      qrDialog.addEventListener('click', (e) => { if (e.target === qrDialog) qrDialog.close(); });
    }

    /* ---------- Aviso: material en camino ---------- */
    $('#status').hidden = ARCHIVOS.some(tieneUrl);

    // Si la página se abrió con ?materia=… o ?tipo=…, se aplica el filtro
    const inicial = new URLSearchParams(window.location.search);
    const materiaInicial = inicial.get('materia');
    const tipoInicial = inicial.get('tipo');
    if (materiaInicial && materiaPorId[materiaInicial]) state.materia = materiaInicial;
    if (tipoInicial && TIPOS[tipoInicial]) setTipo(tipoInicial);
    else renderFiles();

    /* ---------- Buscador fijo: línea inferior cuando queda pegado ---------- */
    const finder = $('#finder');
    alDesplazar = () => {
      const h = document.body.classList.contains('header-oculto') ? 0 : header.offsetHeight;
      finder.classList.toggle('is-stuck', finder.getBoundingClientRect().top <= h + 1 && $('#biblioteca').getBoundingClientRect().bottom > h + 120);
    };
  }

  /* ---------- Encabezado que se esconde al bajar y botón «Arriba» ---------- */
  const toTop = $('#toTop');
  toTop.hidden = false;
  // Celular y tableta: el encabezado se esconde al bajar y vuelve al subir
  const mqMovil = window.matchMedia('(max-width: 1023px)');
  let ultimoY = window.scrollY;
  const autoOcultar = () => {
    const y = window.scrollY;
    const delta = y - ultimoY;
    if (Math.abs(delta) < 6) return;          // ignora movimientos mínimos del dedo
    const ocultar = mqMovil.matches && delta > 0 && y > header.offsetHeight * 2 && !document.body.classList.contains('menu-open');
    document.body.classList.toggle('header-oculto', ocultar);
    ultimoY = y;
  };
  mqMovil.addEventListener('change', () => document.body.classList.remove('header-oculto'));

  const onScroll = () => {
    autoOcultar();
    alDesplazar();
    toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 1.2);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cifra de la portada que cuenta hasta su valor ---------- */
  const contador = $('.contador');
  if (contador && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fin = Number(contador.dataset.hasta) || 0;
    contador.textContent = '0';
    const completar = () => { contador.textContent = String(fin); };
    window.addEventListener('beforeprint', completar);
    const ioCont = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      ioCont.disconnect();
      // Espera a que termine de entrar la portada
      setTimeout(() => {
        const t0 = performance.now();
        const dur = 1100;
        const paso = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          contador.textContent = String(Math.round(fin * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
      }, 350);
    }, { threshold: 0.6 });
    ioCont.observe(contador);
  }

  /* ---------- Aparición suave al hacer scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* =========================================================
     FORMULARIO: abre la app de correo del visitante con el
     mensaje ya escrito, dirigido al correo de SITIO.correo
     ========================================================= */
  const form = $('#contactForm');
  if (form) {
  const ok = $('#formOk');
  const fail = $('#formFail');
  const correo = (SITIO.correo || '').replace(/\s*\[\s*arroba\s*\]\s*/i, '@').replace(/\s+/g, '');

  const rules = {
    nombre: (v) => v.trim().length >= 3 || 'Escribe tu nombre.',
    motivo: (v) => v !== '' || 'Elige un motivo.',
    mensaje: (v) => v.trim().length >= 10 || 'Escribe un mensaje de al menos 10 caracteres.'
  };

  function show(field, msg) {
    const wrap = field.closest('.field');
    wrap.classList.toggle('has-error', Boolean(msg));
    field.toggleAttribute('aria-invalid', Boolean(msg));
    $('.error', wrap).textContent = msg || '';
  }
  function validate(field) {
    const r = rules[field.name](field.value);
    show(field, r === true ? '' : r);
    return r === true;
  }

  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => { if (field.closest('.field').classList.contains('has-error')) validate(field); });
  });

  // Dirección visible por si el visitante no tiene app de correo
  [$('#mailLink'), $('.mail-direct')].forEach((a) => {
    a.textContent = correo;
    a.href = 'mailto:' + correo;
  });
  if (!correo) $('.contact__mail').hidden = true;

  $$('[data-copy]').forEach((b) => b.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(correo);
      btn.textContent = 'Copiado ✓';
    } catch (err) {
      btn.textContent = 'Mantén presionado el correo para copiarlo';
    }
    setTimeout(() => { btn.textContent = 'Copiar'; }, 2500);
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ok.hidden = true;
    fail.hidden = true;
    const invalid = Object.keys(rules).map((n) => form.elements[n]).filter((f) => !validate(f));
    if (invalid.length) { invalid[0].focus(); return; }

    if (!correo) {
      fail.textContent = 'El contacto aún no está disponible. Intenta más tarde.';
      fail.hidden = false;
      return;
    }

    const nombre = form.elements.nombre.value.trim();
    const motivo = form.elements.motivo.value;
    const asunto = 'Sitio web: ' + motivo;
    const cuerpo = form.elements.mensaje.value.trim() + '\n\n— ' + nombre;

    window.location.href = 'mailto:' + correo +
      '?subject=' + encodeURIComponent(asunto) +
      '&body=' + encodeURIComponent(cuerpo);

    ok.hidden = false;
  });
  }

  /* ---------- Modo sin conexión ----------
     sw.js guarda una copia de las páginas para que abran sin internet.
     Si se pierde la señal, un aviso discreto lo indica.                */
  if ('serviceWorker' in navigator && SCRIPT_SRC && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(new URL('../sw.js', SCRIPT_SRC)).catch(() => {});
    });
  }
  // Listas ya armadas: se libera el espacio reservado (ver .listo en styles.css)
  document.documentElement.classList.add('listo');

  const avisoRed = document.createElement('p');
  avisoRed.className = 'sin-red';
  avisoRed.setAttribute('role', 'status');
  avisoRed.hidden = true;
  avisoRed.textContent = 'Sin conexión: estás viendo la copia guardada.';
  document.body.appendChild(avisoRed);
  const pintarRed = () => { avisoRed.hidden = navigator.onLine; };
  window.addEventListener('online', pintarRed);
  window.addEventListener('offline', pintarRed);
  pintarRed();
})();
