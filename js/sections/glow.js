/* Cursor-reactive green glare (reference: tibdigital.com), only on the areas that have the glare: the hero and the
   footer (marked data-glow-area). While the pointer is over one:
   - the glare is pulled toward the pointer (--mx/--my, used by the glare's `translate`)
   - the glare brightens by about 10% (--hl 0..1, used by the glare's `filter: brightness()`)
   - the brand squares (hero) light up and grow around the pointer: pattern.js reads --cx/--cy/--hl
   Both ease behind the cursor and settle back when it leaves. Mouse/trackpad only; off for reduced motion. */
import { gsap, MQ } from '../lib/motion.js';
import { $$ } from '../lib/dom.js';

const SHIFT_X = 0.14, SHIFT_Y = 0.10;   // how far the glare follows: share of the area's width / height
const FOLLOW = 0.07, FADE = 0.08;       // easing per frame for the follow and for the brightness

export function initGlow() {
  gsap.matchMedia().add(`${MQ.motionOk} and (hover: hover) and (pointer: fine)`, () => {
    const areas = $$('[data-glow-area]').map((el) => ({ el, tx: 0, ty: 0, x: 0, y: 0, tcx: 0, tcy: 0, cx: 0, cy: 0, thl: 0, hl: 0 }));
    const offs = [];
    areas.forEach((a) => {
      const move = (e) => {
        const r = a.el.getBoundingClientRect();
        if (!r.width || !r.height) return;   // hidden (e.g. the hero after the door opens): nothing to follow
        const px = e.clientX - r.left, py = e.clientY - r.top;
        if (!a.thl) { a.cx = px; a.cy = py; }   // first entry: start where the cursor is
        a.tcx = px; a.tcy = py;
        a.tx = ((e.clientX - r.left) / r.width - 0.5) * 2 * SHIFT_X * r.width;
        a.ty = ((e.clientY - r.top) / r.height - 0.5) * 2 * SHIFT_Y * Math.min(r.height, 900);
        a.thl = 1;
      };
      const leave = () => { a.tx = 0; a.ty = 0; a.thl = 0; };
      a.el.addEventListener('pointermove', move);
      a.el.addEventListener('pointerleave', leave);
      offs.push(() => { a.el.removeEventListener('pointermove', move); a.el.removeEventListener('pointerleave', leave); });
    });
    const tick = () => areas.forEach((a) => {
      if (!Number.isFinite(a.x + a.y + a.hl + a.cx + a.cy)) { a.x = 0; a.y = 0; a.hl = 0; a.cx = a.tcx; a.cy = a.tcy; }   // never let a bad value stick
      if (Math.abs(a.tx - a.x) < 0.1 && Math.abs(a.ty - a.y) < 0.1 && Math.abs(a.thl - a.hl) < 0.002
        && Math.abs(a.tcx - a.cx) < 0.1 && Math.abs(a.tcy - a.cy) < 0.1) return;
      a.x += (a.tx - a.x) * FOLLOW; a.y += (a.ty - a.y) * FOLLOW; a.hl += (a.thl - a.hl) * FADE;
      a.cx += (a.tcx - a.cx) * 0.2; a.cy += (a.tcy - a.cy) * 0.2;
      a.el.style.setProperty('--cx', `${a.cx.toFixed(1)}px`);
      a.el.style.setProperty('--cy', `${a.cy.toFixed(1)}px`);
      a.el.style.setProperty('--mx', `${a.x.toFixed(1)}px`);
      a.el.style.setProperty('--my', `${a.y.toFixed(1)}px`);
      a.el.style.setProperty('--hl', a.hl.toFixed(3));
    });
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick); offs.forEach((f) => f());
      areas.forEach((a) => ['--mx', '--my', '--hl', '--cx', '--cy'].forEach((v) => a.el.style.removeProperty(v)));
    };
  });
}
