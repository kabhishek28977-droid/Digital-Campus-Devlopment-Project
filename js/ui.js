'use strict';

/* Shared helpers, card templates, modal, form validation and global actions.
   Loaded on every page after data.js. */

/* ---------- Helpers ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const byId = (list, id) => list.find((item) => item.id === Number(id));

/* ---------- Card templates ---------- */
function noticeCard(notice) {
  return `
    <article class="card card-hover">
      <div class="meta">
        <span class="chip">${notice.category}</span>
        ${notice.important ? '<span class="chip chip-alert">Important</span>' : ''}
      </div>
      <h3>${notice.title}</h3>
      <p class="muted clamp">${notice.description}</p>
      <p class="small muted">Published ${formatDate(notice.date)}</p>
      <button class="btn btn-outline" data-action="notice" data-id="${notice.id}">Read notice</button>
    </article>`;
}

function eventCard(event) {
  return `
    <article class="card card-hover">
      <span class="event-icon" aria-hidden="true">${event.icon}</span>
      <div class="meta"><span class="chip">${event.category}</span></div>
      <h3>${event.name}</h3>
      <p class="small muted">${formatDate(event.date)}</p>
      <p class="muted">${event.description}</p>
      <div class="btn-row">
        <button class="btn btn-outline" data-action="event-details" data-id="${event.id}">Details</button>
        <button class="btn" data-action="register" data-id="${event.id}">Register</button>
      </div>
    </article>`;
}

function resourceRow(resource) {
  return `
    <article class="card">
      <div class="meta"><span class="chip">${resource.type}</span></div>
      <p class="small muted">${resource.subject} · Semester ${resource.semester} · ${resource.branch}</p>
      <button class="btn" data-action="download" data-id="${resource.id}">Download</button>
    </article>`;
}

/* ---------- Animated progress bars ---------- */
function animateBars() {
  const bars = $$('[data-progress]');
  bars.forEach((bar) => (bar.style.width = '0'));
  requestAnimationFrame(() =>
    requestAnimationFrame(() => bars.forEach((bar) => (bar.style.width = `${bar.dataset.progress}%`)))
  );
}

/* ---------- Modal ---------- */
const modal = $('#modal');
const modalBody = $('#modal-body');

function openModal(html) {
  modalBody.innerHTML = html;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  $('.modal-close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
}

/* ---------- Form validation ---------- */
function fieldHTML(id, label, name, rule, type = 'text') {
  const control = type === 'textarea'
    ? `<textarea id="${id}" name="${name}" rows="4" data-rule="${rule}"></textarea>`
    : `<input id="${id}" name="${name}" type="${type}" data-rule="${rule}">`;
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      ${control}
      <span class="error" role="alert"></span>
    </div>`;
}

function getError(value, rule) {
  if (!value) return 'This field is required.';
  if (rule === 'name' && !/^[A-Za-z][A-Za-z .'-]{2,}$/.test(value)) return 'Use letters only, at least 3 characters.';
  if (rule === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Enter a valid email such as name@example.com.';
  if (rule === 'message' && value.length < 10) return 'Write at least 10 characters.';
  return '';
}

function validateForm(form) {
  let isValid = true;
  $$('[data-rule]', form).forEach((input) => {
    const error = getError(input.value.trim(), input.dataset.rule);
    $('.error', input.closest('.field')).textContent = error;
    input.setAttribute('aria-invalid', String(Boolean(error)));
    if (error) isValid = false;
  });
  return isValid;
}

/* What happens after a form passes validation, keyed by form id. */
const formHandlers = {
  'register-form': (form) => {
    form.outerHTML = `<p class="success">✅ You are registered for ${form.dataset.event}. A confirmation will be sent to your email.</p>`;
  }
};

/* ---------- Global actions (event delegation via data-action) ---------- */
const actions = {
  notice(el) {
    const n = byId(NOTICES, el.dataset.id);
    openModal(`
      <span class="chip">${n.category}</span>
      ${n.important ? '<span class="chip chip-alert">Important</span>' : ''}
      <h3>${n.title}</h3>
      <p class="small muted">Published ${formatDate(n.date)}</p>
      <p>${n.description}</p>`);
  },

  'event-details'(el) {
    const e = byId(EVENTS, el.dataset.id);
    openModal(`
      <span class="event-icon" aria-hidden="true">${e.icon}</span>
      <h3>${e.name}</h3>
      <p class="small muted">${e.category} · ${formatDate(e.date)} · GEC Gopalganj Campus</p>
      <p>${e.description} Open to students of all branches. Certificates for every participant.</p>
      <button class="btn" data-action="register" data-id="${e.id}">Register now</button>`);
  },

  register(el) {
    const e = byId(EVENTS, el.dataset.id);
    openModal(`
      <h3>Register: ${e.name}</h3>
      <form id="register-form" novalidate data-event="${e.name}">
        ${fieldHTML('reg-name', 'Full name', 'name', 'name')}
        ${fieldHTML('reg-email', 'Email address', 'email', 'email', 'email')}
        ${fieldHTML('reg-roll', 'Roll number', 'roll', 'required')}
        <button class="btn" type="submit">Confirm registration</button>
      </form>`);
  },

  download(el) {
    const r = byId(RESOURCES, el.dataset.id);
    const text = `${r.subject} (${r.code})\n${r.type}\nSemester ${r.semester}, ${r.branch}\n\nSample file - Digital Campus, GEC Gopalganj`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${r.code}-${slugify(r.type)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  },

  service(el) {
    openModal(`
      <h3>${el.dataset.name}</h3>
      <p>Your request has been recorded (demo). Visit the college office to collect the document.</p>`);
  },

  gallery(el) {
    const g = byId(GALLERY, el.dataset.id);
    openModal(`
      <div class="tile tile-large" style="--hue:${galleryHue(g.id)}">
        <span class="tile-icon" aria-hidden="true">${g.icon}</span>
      </div>
      <h3>${g.title}</h3>
      <p class="small muted">${g.category}</p>`);
  },

  theme() {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) { /* storage unavailable */ }
  },

  menu(el) {
    const isOpen = $('#site-header').classList.toggle('nav-open');
    el.setAttribute('aria-expanded', String(isOpen));
  },

  'scroll-top'() { window.scrollTo({ top: 0, behavior: 'smooth' }); },
  'close-modal': closeModal
};

const galleryHue = (id) => (id * 47 + 170) % 360;

document.addEventListener('click', (event) => {
  if (event.target === modal) return closeModal();
  const el = event.target.closest('[data-action]');
  if (el && actions[el.dataset.action]) actions[el.dataset.action](el);
});

document.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (validateForm(form) && formHandlers[form.id]) formHandlers[form.id](form);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

window.addEventListener('scroll', () => {
  $('.to-top').hidden = window.scrollY < 400;
});
