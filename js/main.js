/* =========================================================
   Omar Hernández · Funcionamiento del sitio
   (No es necesario editar este archivo para actualizar material:
   eso se hace en js/datos.js)
   ========================================================= */
(function () {
  'use strict';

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
  const ICONO_ENLACE = { Video: 'video', Sitio: 'sitio', Revista: 'revista' };
  const materiaPorId = Object.fromEntries(MATERIAS.map((m) => [m.id, m]));

  /* ---------- Pie ---------- */
  $('#year').textContent = new Date().getFullYear();
  $('#updated').textContent = SITIO.actualizado;

  /* ---------- Menú en celular ---------- */
  const toggle = $('#menuToggle');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  // Si se agranda la pantalla con el menú abierto, se cierra
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024) setMenu(false); });
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* =========================================================
     BIBLIOTECA: búsqueda + filtro por tipo + filtro por materia
     ========================================================= */
  const state = { tipo: 'todos', materia: null, texto: '', expandido: false };
  const list = $('#files');
  const count = $('#count');
  const empty = $('#empty');
  const search = $('#search');
  const chips = $$('.chip');
  const moreWrap = $('#moreWrap');
  const moreBtn = $('#moreBtn');

  // Cuántos recursos se muestran antes de «Ver todo»: 6 en pantallas medianas y grandes, 4 en celular
  const mqAncho = window.matchMedia('(min-width: 720px)');
  const limite = () => (mqAncho.matches ? 6 : 4);

  // Cualquier cambio de búsqueda o filtro vuelve a contraer la lista; «keep» conserva el estado
  function renderFiles({ keep = false } = {}) {
    if (!keep) state.expandido = false;
    const q = norm(state.texto.trim());
    const items = ARCHIVOS.filter((f) => {
      if (state.tipo !== 'todos' && f.tipo !== state.tipo) return false;
      if (state.materia && f.materia !== state.materia) return false;
      if (q) {
        const materia = materiaPorId[f.materia] ? materiaPorId[f.materia].nombre : '';
        return norm(f.titulo + ' ' + materia + ' ' + TIPOS[f.tipo]).includes(q);
      }
      return true;
    });

    const total = items.length;
    const lim = limite();
    const visibles = state.expandido ? items : items.slice(0, lim);
    const ocultos = total - visibles.length;

    list.innerHTML = visibles.map((f, i) => {
      const materia = materiaPorId[f.materia];
      const carpeta = esCarpeta(f.url);
      return `
        <li class="file${state.expandido && i >= lim ? ' file--new' : ''}">
          <div class="file__head">
            <span class="file__icon">${icon(carpeta ? 'carpeta' : f.tipo, 'ico ico--lg')}</span>
            <div class="file__body">
              <span class="file__kicker">${esc(TIPOS[f.tipo] || '')}${materia ? ' · ' + esc(materia.nombre) : ''}</span>
              <span class="file__title">${esc(f.titulo)}</span>
            </div>
          </div>
          <div class="file__foot">
            <span class="file__format">${esc(f.formato)}${f.peso ? ' · ' + esc(f.peso) : ''}</span>
            ${f.url
              ? `<a class="file__dl" href="${esc(enlace(f.url))}" target="_blank" rel="noopener noreferrer">${carpeta ? 'Abrir carpeta' + icon('externo') : 'Descargar' + icon('descarga')}</a>`
              : '<span class="file__dl file__dl--soon">Próximamente</span>'}
          </div>
        </li>`;
    }).join('');

    empty.hidden = total > 0;

    // Botón para desplegar / contraer
    moreWrap.hidden = total <= lim;
    moreWrap.classList.toggle('is-collapsed', ocultos > 0);
    moreBtn.setAttribute('aria-expanded', String(state.expandido));
    moreBtn.querySelector('.more__label').textContent = state.expandido
      ? 'Mostrar menos'
      : `Ver todo el material (${ocultos} más)`;

    let txt = `Mostrando <strong>${visibles.length}</strong> de ${total} ${total === 1 ? 'recurso' : 'recursos'}`;
    if (state.materia && materiaPorId[state.materia]) {
      txt += ` de <strong>${esc(materiaPorId[state.materia].nombre)}</strong> · <button type="button" id="clearMateria">Ver todas las materias</button>`;
    }
    count.innerHTML = txt;
    const clear = $('#clearMateria');
    if (clear) clear.addEventListener('click', () => { state.materia = null; renderFiles(); });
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
      const nuevo = list.querySelector('.file--new');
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

  /* ---------- Materias ---------- */
  $('#subjects').innerHTML = MATERIAS.map((m, i) => {
    const n = ARCHIVOS.filter((f) => f.materia === m.id).length;
    return `
      <li class="subject-item">
        <button class="subject" type="button" data-materia="${esc(m.id)}">
          <span class="subject__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="subject__name"><strong>${esc(m.nombre)}</strong><small>${esc(m.nivel)}</small></span>
          <span class="subject__n">${n} ${n === 1 ? 'recurso' : 'recursos'}${icon('flecha')}</span>
        </button>
        ${m.drive ? `<a class="subject__drive" href="${esc(m.drive)}" target="_blank" rel="noopener noreferrer">${icon('carpeta')}Abrir carpeta en Drive</a>` : ''}
      </li>`;
  }).join('');

  /* ---------- Conteo en los accesos rápidos ---------- */
  $$('[data-count]').forEach((el) => {
    const n = ARCHIVOS.filter((f) => f.tipo === el.dataset.count).length;
    el.textContent = `${n} ${n === 1 ? 'recurso' : 'recursos'}`;
  });

  $$('.subject').forEach((b) => b.addEventListener('click', () => {
    state.materia = b.dataset.materia;
    state.texto = '';
    search.value = '';
    setTipo('todos');
    $('#biblioteca').scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------- Proyectos ---------- */
  $('#projects').innerHTML = PROYECTOS.map((p, i) => `
    <article class="project reveal">
      <div class="project__top">
        <span class="project__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="project__tag">${esc(p.periodo)}</span>
      </div>
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.descripcion)}</p>
      ${p.url ? `<a class="project__link" href="${esc(enlace(p.url))}" target="_blank" rel="noopener noreferrer">Ver proyectos${icon('flecha')}</a>` : '<span class="project__soon">Próximamente</span>'}
    </article>`).join('');

  /* ---------- Videos y enlaces ---------- */
  $('#links').innerHTML = ENLACES.filter((l) => l.url).map((l) => `
    <li>
      <a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        <span class="links__icon">${icon(ICONO_ENLACE[l.tipo] || 'sitio')}</span>
        <span class="links__text"><strong>${esc(l.titulo)}</strong><small>${esc(l.tipo)} · ${esc(l.fuente)}</small></span>
        <span class="links__go">${icon('externo')}</span>
      </a>
    </li>`).join('');

  renderFiles();

  /* ---------- Buscador fijo: línea inferior cuando queda pegado ---------- */
  const finder = $('#finder');
  const header = $('#header');
  const onScroll = () => {
    const h = header.offsetHeight;
    finder.classList.toggle('is-stuck', finder.getBoundingClientRect().top <= h + 1 && $('#biblioteca').getBoundingClientRect().bottom > h + 120);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
  const ok = $('#formOk');
  const fail = $('#formFail');
  const correo = (SITIO.correo || '').trim();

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
  const mailLink = $('#mailLink');
  mailLink.textContent = correo;
  mailLink.href = 'mailto:' + correo;

  $('#copyMail').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(correo);
      btn.textContent = 'Copiado ✓';
    } catch (err) {
      btn.textContent = 'Mantén presionado el correo para copiarlo';
    }
    setTimeout(() => { btn.textContent = 'Copiar'; }, 2500);
  });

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
})();
