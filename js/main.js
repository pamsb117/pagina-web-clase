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

  const TIPOS = { libro: 'Libro', presentacion: 'Presentación', curso: 'Curso', taller: 'Taller' };
  const materiaPorId = Object.fromEntries(MATERIAS.map((m) => [m.id, m]));

  /* ---------- Pie ---------- */
  $('#year').textContent = new Date().getFullYear();
  $('#updated').textContent = SITIO.actualizado;

  /* ---------- Menú en celular ---------- */
  const toggle = $('#menuToggle');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* =========================================================
     BIBLIOTECA: búsqueda + filtro por tipo + filtro por materia
     ========================================================= */
  const state = { tipo: 'todos', materia: null, texto: '' };
  const list = $('#files');
  const count = $('#count');
  const empty = $('#empty');
  const search = $('#search');
  const chips = $$('.chip');

  function renderFiles() {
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

    list.innerHTML = items.map((f) => {
      const materia = materiaPorId[f.materia];
      return `
        <li class="file">
          <span class="file__badge">${esc(f.formato)}</span>
          <span class="file__title">${esc(f.titulo)}</span>
          <span class="file__meta">${esc(TIPOS[f.tipo] || '')}${materia ? ' · ' + esc(materia.nombre) : ''}${f.peso ? ' · ' + esc(f.peso) : ''}</span>
          <a class="file__dl" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">Descargar <span aria-hidden="true">↓</span></a>
        </li>`;
    }).join('');

    empty.hidden = items.length > 0;
    let txt = `Mostrando ${items.length} de ${ARCHIVOS.length} archivos`;
    if (state.materia && materiaPorId[state.materia]) {
      txt += ` de <strong>${esc(materiaPorId[state.materia].nombre)}</strong> · <button type="button" id="clearMateria">Ver todas las materias</button>`;
    }
    count.innerHTML = txt;
    const clear = $('#clearMateria');
    if (clear) clear.addEventListener('click', () => { state.materia = null; renderFiles(); });
  }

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

  /* ---------- Materias ---------- */
  $('#subjects').innerHTML = MATERIAS.map((m) => {
    const n = ARCHIVOS.filter((f) => f.materia === m.id).length;
    return `
      <li>
        <button class="subject" type="button" data-materia="${esc(m.id)}">
          <span><strong>${esc(m.nombre)}</strong><small>${esc(m.nivel)}</small></span>
          <span class="subject__n">${n} ${n === 1 ? 'archivo' : 'archivos'} →</span>
        </button>
      </li>`;
  }).join('');

  $$('.subject').forEach((b) => b.addEventListener('click', () => {
    state.materia = b.dataset.materia;
    state.texto = '';
    search.value = '';
    setTipo('todos');
    $('#biblioteca').scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------- Proyectos ---------- */
  $('#projects').innerHTML = PROYECTOS.map((p) => `
    <article class="project">
      <span class="project__period">${esc(p.periodo)}</span>
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.descripcion)}</p>
      ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Ver proyecto →</a>` : ''}
    </article>`).join('');

  /* ---------- Videos y enlaces ---------- */
  $('#links').innerHTML = ENLACES.map((l) => `
    <li>
      <a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        <span class="links__type">${esc(l.tipo)}</span>
        <span class="links__text"><strong>${esc(l.titulo)}</strong><small>${esc(l.fuente)}</small></span>
        <span aria-hidden="true">↗</span>
      </a>
    </li>`).join('');

  renderFiles();

  /* =========================================================
     FORMULARIO con validación y protección básica antibots
     ========================================================= */
  const form = $('#contactForm');
  const check = $('#check');
  const a = 2 + Math.floor(Math.random() * 7);
  const b = 1 + Math.floor(Math.random() * 8);
  $('#checkLabel').textContent = `Verificación: ¿cuánto es ${a} + ${b}?`;
  const startedAt = Date.now();

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rules = {
    nombre: (v) => v.trim().length >= 3 || 'Escribe tu nombre.',
    correo: (v) => emailRe.test(v.trim()) || 'Escribe un correo válido.',
    motivo: (v) => v !== '' || 'Elige un motivo.',
    mensaje: (v) => v.trim().length >= 10 || 'Escribe un mensaje de al menos 10 caracteres.',
    check: (v) => Number(v.trim()) === a + b || 'La respuesta no es correcta.'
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

  const ok = $('#formOk');
  const fail = $('#formFail');
  const submitBtn = $('button[type="submit"]', form);

  function done(success, msg) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar mensaje';
    if (success) {
      form.reset();
      ok.hidden = false;
      setTimeout(() => { ok.hidden = true; }, 8000);
    } else {
      fail.textContent = msg;
      fail.hidden = false;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    ok.hidden = true;
    fail.hidden = true;
    const invalid = Object.keys(rules).map((n) => form.elements[n]).filter((f) => !validate(f));
    if (invalid.length) { invalid[0].focus(); return; }

    // Señales de bot: llenó el campo trampa o envió en menos de 3 segundos.
    // Al bot se le muestra "enviado" para que no lo reintente, pero no se manda nada.
    if (form.elements._gotcha.value !== '' || Date.now() - startedAt < 3000) { done(true); return; }

    const id = (SITIO.formspreeId || '').trim();
    if (!id) {
      done(false, 'El formulario aún no está disponible. Intenta más tarde.');
      return;
    }

    const data = new FormData(form);
    data.delete('check');
    data.append('_subject', 'Sitio web: ' + data.get('motivo'));
    data.set('_replyto', data.get('correo'));

    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando…';

    try {
      const res = await fetch('https://formspree.io/f/' + encodeURIComponent(id), {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });
      if (res.ok) { done(true); return; }
      done(false, 'No se pudo enviar el mensaje. Revisa los datos e inténtalo de nuevo.');
    } catch (err) {
      done(false, 'No hay conexión. Revisa tu internet e inténtalo de nuevo.');
    }
  });
})();
