/* Join flow, in one card (as on indiahrcommunity.com, without changing page):
   1. login   - "Continue with Google". The Google account picker is skipped in this prototype: the click goes straight on.
   2. details - company, designation and a 10-digit phone number, all required, plus an optional LinkedIn profile.
               Submit stays disabled until the required ones are filled.
   3. sent    - application received; the team verifies the member.
   data-step on .ic__main holds the current step (no step bar is shown). Back returns to step 1.
   The previous single request form is kept in css/backup/invite-form/. */
import { gsap, EASE, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';

const PHONE = /^[6-9]\d{9}$/;   // Indian mobile number, 10 digits

export function initInvite() {
  const box = $('[data-join]');
  if (!box) return;
  const form = $('[data-form]', box), submit = $('[data-submit]', box);
  const val = (n) => (form.elements[n].value || '').trim();
  const valid = () => ({ company: !!val('company'), role: !!val('role'), phone: PHONE.test(val('phone')) });

  function go(step) {
    const from = $(`[data-pane="${box.dataset.step}"]`, box), to = $(`[data-pane="${step}"]`, box);
    box.dataset.step = step;
    $('[data-terms]', box).hidden = step === 'sent';
    from.hidden = true;
    to.hidden = false;
    if (!prefersReducedMotion()) gsap.fromTo(to, { x: step === 'login' ? -24 : 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: EASE });
    const first = step === 'details' ? form.elements.company : step === 'sent' ? to : $('[data-google-login]', box);
    if (step === 'sent') to.setAttribute('tabindex', '-1');
    first.focus({ preventScroll: true });
  }

  // TODO(dev): run the real Google sign-in here, and move on to details only for a new, unverified account.
  $('[data-google-login]', box).addEventListener('click', () => go('details'));
  $('[data-join-back]', box).addEventListener('click', () => go('login'));

  // Phone: digits only. Submit unlocks once every field is valid.
  form.addEventListener('input', (e) => {
    if (e.target.name === 'phone') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
    const ok = valid();
    if (e.target.hasAttribute('aria-invalid') && ok[e.target.name]) e.target.removeAttribute('aria-invalid');
    submit.disabled = !Object.values(ok).every(Boolean);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = valid(), bad = Object.keys(ok).filter((k) => !ok[k]);
    Object.keys(ok).forEach((k) => form.elements[k].toggleAttribute('aria-invalid', !ok[k]));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    // TODO(dev): POST company, designation, phone and LinkedIn (with the Google account) to the membership API.
    go('sent');
  });

  // the benefits burst fans open the first time the card comes into view
  const sec = $('#invite');
  if (sec && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { sec.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(sec);
  } else if (sec) sec.classList.add('is-in');
}
