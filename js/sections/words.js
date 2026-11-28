/* Word-by-word reveal, scrubbed to scroll (reference: shootforit.com). Mark a heading with data-words:
   each word fades in, in reading order, as the heading moves up the screen. A highlighted span inside
   (e.g. <span class="hl">) is kept whole so its background block appears with its words. */
import { gsap, MQ } from '../lib/motion.js';

/* Wrap each word of el's text in <span class="word">. Child elements are kept as one unit. */
function splitWords(el) {
  const units = [];
  [...el.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement('span');
        s.className = 'word';
        s.textContent = part;
        frag.appendChild(s);
        units.push(s);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      node.classList.add('word');
      units.push(node);
    }
  });
  return units;
}

export function initWords() {
  const mm = gsap.matchMedia();
  mm.add(MQ.motionOk, () => {
    const els = gsap.utils.toArray('[data-words]');
    const originals = els.map((el) => el.innerHTML);
    els.forEach((el) => {
      const words = splitWords(el);
      gsap.fromTo(words,
        { opacity: 0 },
        { opacity: 1, ease: 'none', stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: true } });
    });
    // Put the original markup back if motion gets turned off.
    return () => els.forEach((el, i) => { el.innerHTML = originals[i]; });
  });
}
