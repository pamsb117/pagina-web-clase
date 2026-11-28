/* =========================================================
   Dr. Omar · Interacciones (JavaScript vanilla)
   ========================================================= */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Año automático ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header con borde al hacer scroll ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menú móvil ---------- */
  const toggle = $('#menuToggle');
  const nav = $('#nav');

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Sección activa en el menú ---------- */
  const links = $$('.nav__link');
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id)
        );
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Animación de aparición ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Filtro de cursos ---------- */
  const filters = $$('.filter');
  const courses = $$('.course');
  const empty = $('#emptyState');

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let visible = 0;
      courses.forEach((c) => {
        const show = cat === 'todos' || c.dataset.category === cat;
        c.classList.toggle('is-hidden', !show);
        if (show) { visible++; c.classList.add('is-visible'); }
      });
      empty.hidden = visible > 0;
    });
  });

  /* ---------- Cursos en el formulario + preselección ---------- */
  const form = $('#contactForm');
  const motivo = $('#motivo');
  const courseGroup = $('#courseOptions');

  $$('[data-course]').forEach((btn) => {
    const opt = document.createElement('option');
    opt.value = 'Curso: ' + btn.dataset.course;
    opt.textContent = btn.dataset.course;
    courseGroup.appendChild(opt);

    btn.addEventListener('click', () => {
      motivo.value = opt.value;
      clearError(motivo);
      $('#contacto').scrollIntoView({ behavior: 'smooth' });
      form.classList.remove('flash');
      void form.offsetWidth; // reinicia la animación
      form.classList.add('flash');
      setTimeout(() => $('#nombre').focus({ preventScroll: true }), 600);
    });
  });

  /* ---------- Validación del formulario ---------- */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rules = {
    nombre: (v) => v.trim().length >= 3 || 'Escribe tu nombre completo.',
    correo: (v) => emailRe.test(v.trim()) || 'Escribe un correo válido.',
    motivo: (v) => v !== '' || 'Selecciona el motivo de tu mensaje.',
    mensaje: (v) => v.trim().length >= 10 || 'El mensaje debe tener al menos 10 caracteres.'
  };

  function setError(field, msg) {
    const wrap = field.closest('.field');
    wrap.classList.add('has-error');
    field.setAttribute('aria-invalid', 'true');
    $('.error', wrap).textContent = msg;
  }
  function clearError(field) {
    const wrap = field.closest('.field');
    wrap.classList.remove('has-error');
    field.removeAttribute('aria-invalid');
    $('.error', wrap).textContent = '';
  }
  function validate(field) {
    const result = rules[field.name](field.value);
    if (result === true) { clearError(field); return true; }
    setError(field, result);
    return false;
  }

  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.closest('.field').classList.contains('has-error')) validate(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) { invalid[0].focus(); return; }

    /* EDITAR: aquí conecta el envío real (PHP en XAMPP, Formspree, etc.).
       Ejemplo con PHP:
       fetch('enviar.php', { method: 'POST', body: new FormData(form) })
    */
    const success = $('#formSuccess');
    const submit = $('button[type="submit"]', form);
    submit.disabled = true;
    submit.textContent = 'Enviando…';

    setTimeout(() => {
      form.reset();
      submit.disabled = false;
      submit.textContent = 'Enviar mensaje';
      success.hidden = false;
      setTimeout(() => { success.hidden = true; }, 6000);
    }, 700);
  });
})();
