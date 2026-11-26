/* Ask for a seat. The invitation card fills in as you type; its number is seeded from the name;
   status goes Draft -> Ready to send -> Under review. Name and a valid work email are required.
   Picked "Off the record" topics arrive through the "ihrc:picks" event. */
import { gsap, EASE, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';

const EMAIL = /\S+@\S+\.\S+/;

export function initInvite() {
  const form = $('[data-form]'), err = $('[data-form-err]'), sentEl = $('[data-sent]');
  const cName = $('[data-card-name]'), cLine = $('[data-card-line]'), cNo = $('[data-card-no]'), cStatus = $('[data-card-status]');
  const meter = $('[data-meter]'), meterText = $('[data-meter-text]'), stamp = $('[data-stamp]'), picksBox = $('[data-card-picks]');
  let sent = false, pickedTags = [];
  const val = (n) => form.elements[n].value || '';

  function render() {
    const name = val('name'), email = val('email'), role = val('role'), company = val('company'), linkedin = val('linkedin');
    const emailOk = EMAIL.test(email);
    const filled = [name.trim(), emailOk ? 'y' : '', role.trim(), company.trim(), linkedin.trim()].filter(Boolean).length;
    let seed = 0;
    for (let i = 0; i < name.length; i++) seed = (seed * 31 + name.charCodeAt(i)) % 9000;
    cName.textContent = name || 'Your name';
    cLine.textContent = role && company ? `${role}, ${company}` : (role || company || 'Designation, Company');
    cNo.textContent = String(3001 + seed);
    cStatus.textContent = sent ? 'Under review' : (name.trim() && emailOk ? 'Ready to send' : 'Draft');
    meter.style.width = `${sent ? 100 : filled * 20}%`;
    meterText.textContent = sent ? 'Sent' : `${filled} of 5 details`;
  }

  document.addEventListener('ihrc:picks', (e) => {
    const was = pickedTags.length;
    pickedTags = e.detail.tags;
    picksBox.querySelectorAll('.ticket__chip').forEach((c) => c.remove());
    pickedTags.forEach((t) => { const s = document.createElement('span'); s.className = 'ticket__chip'; s.textContent = t; picksBox.appendChild(s); });
    picksBox.hidden = pickedTags.length === 0;
    if (!was && pickedTags.length && !prefersReducedMotion()) gsap.from(picksBox, { y: 12, opacity: 0, duration: 0.5, ease: 'power1.out' });
  });

  form.addEventListener('input', (e) => {
    if (e.target.name === 'name' || e.target.name === 'email') { err.hidden = true; e.target.removeAttribute('aria-invalid'); }
    render();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameOk = !!val('name').trim(), emailOk = EMAIL.test(val('email'));
    form.elements.name.toggleAttribute('aria-invalid', !nameOk);
    form.elements.email.toggleAttribute('aria-invalid', !emailOk);
    if (!nameOk || !emailOk) { err.hidden = false; (nameOk ? form.elements.email : form.elements.name).focus(); return; }
    // TODO(dev): POST the request to the membership API, including pickedTags.
    sent = true;
    form.hidden = true;
    sentEl.hidden = false;
    stamp.hidden = false;
    render();
    sentEl.setAttribute('tabindex', '-1');
    sentEl.focus();
    if (!prefersReducedMotion()) {
      gsap.from(sentEl, { y: 24, opacity: 0, duration: 0.9, ease: EASE });
      gsap.timeline()
        .fromTo(stamp, { rotation: -14, scale: 2.2, autoAlpha: 0 }, { scale: 0.92, autoAlpha: 1, duration: 0.42, ease: EASE })
        .to(stamp, { scale: 1, duration: 0.28, ease: 'power1.out' });
    } else {
      gsap.set(stamp, { rotation: -14 });
    }
  });

  render();
}
