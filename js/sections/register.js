/* Register for Event: a dialog opened by an Upcoming event's Register button (js/sections/upcoming.js).
   Improves the earlier Figma version (IHRC_Sept_26_Stakeholder-Internal, 6711:40003) with the same wording and fields:
   the event it is for (date, time, place and title, copied from the card) sits under the heading; Full Name, Company Name,
   Phone Number (+91) and Email Address are required, and Submit stays disabled until they are valid. Esc, the ×,
   Cancel and a click on the backdrop close it; focus returns to the Register button. After Submit, a confirmation
   with the same badge as "Application received" and a Done button. Phones: a sheet that rises from the bottom. */
import { gsap, EASE, prefersReducedMotion } from '../lib/motion.js';
import { $, $$, esc } from '../lib/dom.js';

const PHONE = /^[6-9]\d{9}$/;                 // Indian mobile number, 10 digits
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let dlg, form, submit, back = null;

function valid() {
  const v = (n) => (form.elements[n].value || '').trim();
  return { name: !!v('name'), company: !!v('company'), phone: PHONE.test(v('phone')), email: EMAIL.test(v('email')) };
}

/* Review 11 Dec: errors show after Submit, as a short line under each wrong field (Submit is never disabled).
   Draft wording, to be confirmed. */
const MSG = {
  name: () => 'Please enter your full name',
  company: () => 'Please enter your company name',
  phone: (v) => (v ? 'Enter a valid 10-digit mobile number' : 'Please enter your phone number'),
  email: (v) => (v ? 'Enter a valid email address' : 'Please enter your email address'),
};

// The error line under a field (made once, after the input), linked to it for screen readers.
function errEl(name) {
  const input = form.elements[name], label = input.closest('.fl');
  let el = label.querySelector('.fl__err');
  if (!el) {
    el = document.createElement('span');
    el.className = 'fl__err';
    el.id = `reg-err-${name}`;
    label.appendChild(el);
    input.setAttribute('aria-describedby', el.id);
  }
  return el;
}

function mark(name, bad) {
  const input = form.elements[name];
  input.toggleAttribute('aria-invalid', bad);
  const el = errEl(name);
  el.textContent = bad ? MSG[name]((input.value || '').trim()) : '';
  el.hidden = !bad;
}

function show(step) {
  $$('[data-reg-pane]', dlg).forEach((p) => { p.hidden = p.dataset.regPane !== step; });
  dlg.dataset.step = step;
}

function close() { if (dlg.open) dlg.close(); }

export function initRegister() {
  dlg = $('[data-reg]');
  if (!dlg) return;
  form = $('[data-reg-form]', dlg);
  submit = $('[data-reg-submit]', dlg);

  $$('[data-reg-close]', dlg).forEach((b) => b.addEventListener('click', close));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });   // the backdrop
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('reg-open');
    if (back) { const b = back; back = null; b.focus({ preventScroll: true }); }
  });

  // Phone: digits only. A field marked wrong clears (border and line) as soon as it is right.
  form.addEventListener('input', (e) => {
    if (e.target.name === 'phone') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
    const ok = valid();
    if (e.target.hasAttribute('aria-invalid') && ok[e.target.name]) mark(e.target.name, false);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = valid(), bad = Object.keys(ok).filter((k) => !ok[k]);
    Object.keys(ok).forEach((k) => mark(k, !ok[k]));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    // TODO(dev): POST name, company, phone and email with the event id to the registration API.
    show('sent');
    const sent = $('[data-reg-pane="sent"]', dlg);
    sent.setAttribute('tabindex', '-1');
    sent.focus({ preventScroll: true });
  });
}

// Open for one event. when: the card's date/time/place line (an element, cloned); title: the event title.
export function openRegister({ when, title, from }) {
  if (!dlg) return;
  back = from || null;
  form.reset();
  Object.keys(MSG).forEach((k) => mark(k, false));
  submit.disabled = false;
  const ev = $('[data-reg-event]', dlg);
  ev.innerHTML = '';
  if (when) { const w = when.cloneNode(true); w.className = 'ucard__when reg__when'; ev.appendChild(w); }
  ev.insertAdjacentHTML('beforeend', `<p class="reg__ev">${esc(title || '')}</p>`);
  show('form');
  document.documentElement.classList.add('reg-open');
  dlg.showModal();
  if (!prefersReducedMotion()) {
    const phone = window.matchMedia('(max-width: 760px)').matches;
    gsap.fromTo($('.reg__box', dlg), phone ? { yPercent: 100 } : { y: 24, opacity: 0, scale: .98 },
      { yPercent: 0, y: 0, opacity: 1, scale: 1, duration: phone ? 0.45 : 0.4, ease: EASE, clearProps: 'transform,opacity' });
  }
  form.elements.name.focus({ preventScroll: true });
}
