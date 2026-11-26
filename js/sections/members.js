/* What members get. On desktop the scene is pinned by ScrollTrigger for 1840px of scroll:
   cards rise and stack (each earlier card moves up 44px and shrinks 2.5%), and the room on the right changes per reason.
   Step 0 (Connect) lets visitors connect seats to YOU. Elsewhere the cards show as a plain list. */
import { gsap, ScrollTrigger, MQ } from '../lib/motion.js';
import { $, svg } from '../lib/dom.js';
import { REASONS, REASON_ICONS } from '../data/content.js';

const PIN_DISTANCE = 1840; // reference: 2700px wrapper minus the 860px stage
const SEAT_XY = [[170, 92], [260, 92], [350, 92], [428, 220], [350, 348], [260, 348], [170, 348], [92, 220]];

export function initMembers() {
  /* ---------- cards ---------- */
  const section = $('#members');
  const stack = $('[data-stack]');
  const cards = REASONS.map((r, i) => {
    const a = document.createElement('article');
    a.className = `pcard pcard--${i}`;
    a.innerHTML = `<div class="pcard__tab"><span class="pcard__no">0${i + 1}</span><span class="pcard__cap">${r.name.toUpperCase()}</span><span class="pcard__ico"><svg viewBox="0 0 48 48" aria-hidden="true">${REASON_ICONS[i]}</svg></span></div><h3 class="pcard__t"></h3><p class="pcard__p"></p><ul class="pcard__ul"></ul>`;
    a.querySelector('.pcard__t').textContent = r.title;
    a.querySelector('.pcard__p').textContent = r.text;
    r.points.forEach((p) => { const li = document.createElement('li'); li.textContent = p; a.querySelector('.pcard__ul').appendChild(li); });
    stack.appendChild(a);
    return a;
  });

  /* ---------- the room (built once; render() only changes styles) ---------- */
  const room = $('[data-room]');
  svg('rect', { x: 150, y: 150, width: 260, height: 180, style: 'fill:#141816;stroke:#2E3430;stroke-width:1.5' }, room);
  const ringsG = svg('g', {}, room);
  ['ring', 'ring ring-2', 'ring ring-3'].forEach((c) => svg('rect', { class: c, x: 100, y: -68, width: 360, height: 360, style: 'fill:none;stroke:#76DDAC;stroke-width:1.5' }, ringsG));
  const lines = (defs) => defs.map((d) => svg('line', { x1: d[0], y1: d[1], x2: d[2], y2: d[3], pathLength: 1 }, room));
  const L = lines([[190,112,448,240],[280,112,370,368],[370,112,280,368],[448,240,190,368],[370,368,112,240],[280,368,190,112],[190,368,280,112],[112,240,370,112]]);
  const R = lines([[190,112,280,240],[280,112,280,240],[370,112,280,240],[448,240,280,240],[370,368,280,240],[190,368,280,240],[112,240,280,240]]);
  const O = lines([[190,112,128,80],[190,112,181,43],[280,112,247,50],[280,112,313,50],[370,112,379,43],[370,112,432,80],[448,240,510,207],[448,240,510,273],[370,368,432,400],[370,368,379,437],[280,368,313,430],[280,368,247,430],[190,368,181,437],[190,368,128,400],[112,240,50,273],[112,240,50,207]]);
  const N = [[121,73],[174,36],[240,43],[306,43],[372,36],[425,73],[503,200],[503,266],[425,393],[372,430],[306,423],[240,423],[174,430],[121,393],[43,266],[43,200]].map((p) => svg('rect', { x: p[0], y: p[1], width: 14, height: 14 }, room));
  const Y = lines([[280,240,190,112],[280,240,280,112],[280,240,370,112],[280,240,448,240],[280,240,370,368],[280,240,280,368],[280,240,190,368],[280,240,112,240]]);
  const youG = svg('g', {}, room);
  svg('rect', { class: 'pulse', x: 244, y: 204, width: 72, height: 72, style: 'fill:none;stroke:#76DDAC;stroke-width:1.5' }, youG);
  svg('rect', { x: 256, y: 216, width: 48, height: 48, style: 'fill:#76DDAC' }, youG);
  svg('text', { x: 280, y: 245, 'text-anchor': 'middle', style: 'font-family:Inter,sans-serif;font-size:13px;font-weight:700;letter-spacing:1.5px;fill:#0A0C0B' }, youG).textContent = 'YOU';
  const pulseG = svg('g', {}, room);
  svg('path', { class: 'draw', d: 'M170 240 H232 L246 200 L268 286 L288 214 L300 252 L310 240 H390', pathLength: 1, style: 'fill:none;stroke:#76DDAC;stroke-width:3' }, pulseG);
  const S = [];
  [0, 1, 2, 3, 4, 6, 7, 5].forEach((i) => { // seat 5 drawn last so it sits on top when it moves to the centre
    const r = svg('rect', { width: 40, height: 40, class: 'node' }, room);
    r.addEventListener('click', () => toggleSeat(i));
    S[i] = r;
  });

  const name = $('[data-pin-name]'), no = $('[data-pin-no]'), caption = $('[data-pin-caption]'), source = $('[data-pin-source]');
  const connBox = $('[data-conn]'), nextB = $('[data-conn-next]'), allB = $('[data-conn-all]'), resetB = $('[data-conn-reset]');
  const segsBox = $('[data-segs]');
  const segs = REASONS.map((r, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'seg'; b.setAttribute('aria-label', `Go to ${r.name}`);
    b.innerHTML = '<span></span>';
    b.addEventListener('click', () => jumpTo(i));
    segsBox.appendChild(b);
    return b;
  });

  let step = 0, conn = Array(8).fill(false), pinST = null;

  const lineCss = (on, delay, opacity) => `stroke:#76DDAC;stroke-width:1.5;fill:none;stroke-dasharray:1;stroke-dashoffset:${on ? 0 : 1};opacity:${on ? opacity : 0};transition:stroke-dashoffset .8s ease ${on ? delay : 0}ms,opacity .3s ease;`;
  function render() {
    const n = conn.filter(Boolean).length, all = n === 8, r = REASONS[step];
    name.textContent = r.name;
    no.textContent = `0${step + 1}`;
    room.setAttribute('aria-label', r.alt);
    caption.textContent = step === 0
      ? (n === 0 ? 'Tap a seat to make your first connection.' : all ? 'The whole room, connected. Every seat brings its own network in with it.' : `${n} ${n === 1 ? 'seat' : 'seats'} connected, and each one opens up a wider circle.`)
      : (r.stat || r.quote);
    source.hidden = !(step !== 0 && r.source);
    source.textContent = r.source || '';
    connBox.hidden = step !== 0;
    nextB.hidden = all; allB.hidden = all; resetB.hidden = !all;
    ringsG.style.cssText = `opacity:${step === 1 ? 1 : 0};transition:opacity .4s ease;`;
    pulseG.style.cssText = `opacity:${step === 3 ? 1 : 0};transition:opacity .4s ease;`;
    youG.style.cssText = `opacity:${step === 0 ? 1 : 0};transition:opacity .4s ease;`;
    SEAT_XY.forEach(([x0, y0], i) => {
      let x = x0, y = y0, s = 1;
      const lit = (step === 0 && conn[i]) || step === 3 || (step === 1 && i === 1) || (step === 2 && i === 5);
      if (step === 2 && i === 5) { x = 244; y = 204; s = 1.8; }
      const dl = step === 0 ? 0 : i * 70;
      S[i].style.cssText = `fill:${lit ? '#76DDAC' : '#1C211E'};stroke:${lit ? '#76DDAC' : '#3A403C'};stroke-width:1.5;cursor:${step === 0 ? 'pointer' : 'default'};transform:translate(${x}px,${y}px) scale(${s});transition:transform .7s cubic-bezier(.2,.7,.2,1),fill .45s ease ${dl}ms,stroke .45s ease ${dl}ms;`;
      const onY = step === 0 && conn[i];
      Y[i].style.cssText = `stroke:#76DDAC;stroke-width:2;fill:none;stroke-dasharray:1;stroke-dashoffset:${onY ? 0 : 1};opacity:${onY ? 1 : 0};transition:stroke-dashoffset .6s ease,opacity .3s ease;`;
      for (let h = 0; h < 2; h++) {
        const k = i * 2 + h, dd = onY ? 350 + h * 120 : 0;
        O[k].style.cssText = `stroke:#76DDAC;stroke-width:1;fill:none;stroke-dasharray:1;stroke-dashoffset:${onY ? 0 : 1};opacity:${onY ? 0.5 : 0};transition:stroke-dashoffset .5s ease ${dd}ms,opacity .3s ease;`;
        N[k].style.cssText = `fill:#0A0C0B;stroke:#76DDAC;stroke-width:1.5;transform-box:fill-box;transform-origin:center;transform:scale(${onY ? 1 : 0});opacity:${onY ? 1 : 0};transition:transform .4s cubic-bezier(.2,.7,.2,1) ${dd + 300}ms,opacity .3s ease ${dd + 300}ms;`;
      }
    });
    L.forEach((ln, i) => { ln.style.cssText = lineCss(step === 0 && all, i * 70, 0.8); });
    R.forEach((ln, i) => { ln.style.cssText = lineCss(step === 2, i * 70, 0.8); });
    segs.forEach((b, i) => b.classList.toggle('is-on', i <= step));
  }
  const setConn = (next) => { if (step) return; conn = next; render(); };
  const toggleSeat = (i) => { const c = conn.slice(); c[i] = !c[i]; setConn(c); };
  nextB.addEventListener('click', () => { const c = conn.slice(), j = c.indexOf(false); if (j >= 0) { c[j] = true; setConn(c); } });
  allB.addEventListener('click', () => setConn(Array(8).fill(true)));
  resetB.addEventListener('click', () => setConn(Array(8).fill(false)));

  function jumpTo(i) {
    if (!pinST) return;
    const target = i === 0 ? 0 : (i - 0.2) / 3;
    window.scrollTo({ top: pinST.start + (pinST.end - pinST.start) * target, behavior: 'smooth' });
  }

  /* ---------- scroll: same maths as the reference (3 transitions, 15% lead-in, 60% each) ---------- */
  function update(p) {
    const t = p * 3, qs = [1];
    let s = 0;
    for (let i = 1; i < 4; i++) {
      const q = Math.round(Math.min(1, Math.max(0, (t - (i - 1) - 0.15) / 0.6)) * 25) / 25;
      qs.push(q);
      if (q >= 0.5) s = i;
    }
    cards.forEach((c, i) => {
      let depth = 0;
      for (let k = i + 1; k < 4; k++) depth += qs[k];
      gsap.to(c, { yPercent: (1 - qs[i]) * 175, y: -depth * 44, scale: 1 - depth * 0.025, duration: 0.16, ease: 'none', overwrite: true });
    });
    if (s !== step) { step = s; render(); }
  }

  const mm = gsap.matchMedia();
  mm.add({ pin: `${MQ.desktopPin} and ${MQ.motionOk}` }, (ctx) => {
    if (!ctx.conditions.pin) return;
    section.classList.add('is-pinned');
    gsap.set(cards, { transformOrigin: '50% 0' });
    pinST = ScrollTrigger.create({
      trigger: '[data-pin-view]', start: 'top top', end: `+=${PIN_DISTANCE}`, pin: true, anticipatePin: 1,
      onUpdate: (self) => update(self.progress)
    });
    update(0);
    return () => { section.classList.remove('is-pinned'); pinST = null; gsap.set(cards, { clearProps: 'transform' }); step = 0; render(); };
  });
  render();
}
