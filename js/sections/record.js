/* Off the record. Hover or focus reveals the hidden topic. "+ On my table too" marks a question;
   the CTA counts the picks and the picks are announced to the invitation card via the "ihrc:picks" event. */
import { $, $$ } from '../lib/dom.js';
import { FILES } from '../data/content.js';

export function initRecord() {
  const box = $('[data-files]'), cta = $('[data-record-cta]'), note = $('[data-record-note]');
  const picks = [];
  const els = FILES.map((f, i) => {
    const a = document.createElement('article');
    a.className = 'file';
    a.innerHTML = `<div class="file__top"><span class="file__no">FILE ${f.no}</span><span class="file__tag">OFF THE RECORD</span></div><p class="file__q"></p><div class="file__meta"><span></span><span>SPEAKER <span aria-hidden="true">████</span><span class="sr-only">name withheld</span></span></div><button type="button" class="pick" aria-pressed="false">+ On my table too</button>`;
    const q = $('.file__q', a);
    q.append(f.a);
    const x = document.createElement('span'); x.className = 'x'; x.textContent = f.x; q.append(x);
    q.append(f.b);
    $('.file__meta span', a).textContent = `Raised at: ${f.where}`;
    $('.pick', a).addEventListener('click', () => {
      const k = picks.indexOf(i);
      k >= 0 ? picks.splice(k, 1) : picks.push(i);
      render();
    });
    box.appendChild(a);
    return a;
  });

  function render() {
    els.forEach((a, i) => {
      const on = picks.includes(i), b = $('.pick', a);
      a.classList.toggle('is-picked', on);
      b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? '✓ On my table' : '+ On my table too';
    });
    const n = picks.length;
    cta.textContent = n === 0 ? 'Join the conversation →' : n === 1 ? 'Bring this question to the room →' : `Bring these ${n} questions to the room →`;
    note.hidden = n === 0;
    const tags = picks.slice().sort((p, q) => p - q).map((i) => FILES[i].tag);
    document.dispatchEvent(new CustomEvent('ihrc:picks', { detail: { tags } }));
  }
}
