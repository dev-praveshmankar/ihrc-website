/* Brand square pattern on the dark sections. The squares come from the two Illustrator patterns
   (assets/data/pattern.json, extracted from "Pattern copy-01/02.svg": each square's centre, size and shade).
   They are drawn on a <canvas data-pattern> so thousands of squares stay smooth.

   <canvas data-pattern="wide" data-anchor="top|bottom">  the wide pattern hangs from the top (or rises from the bottom)
   <canvas data-pattern="tall" data-anchor="sides">       the tall pattern runs down both side edges (right one mirrored)
   Optional: data-pitch="18" (px between squares, i.e. the zoom), data-alpha="1" (overall strength),
   data-tone="light" (grey squares for white sections), data-tone="white" (white squares on the light grey sections),
   data-tone="grey" (mid-grey squares, at most 10% strong);
   default is Mint for dark sections.

   Motion: as the section scrolls through the screen the squares grow in, in a wave that starts at the anchored
   edge, the pattern drifts slightly (parallax) and each square shimmers gently. It only animates while visible;
   with reduced motion it is drawn once, still. */
import { ScrollTrigger, MQ } from '../lib/motion.js';
import { $$ } from '../lib/dom.js';

// per Illustrator shade st0/st1/st2. On dark sections the squares are Mint; on light ones (data-tone="light")
// they are the original greys, drawn as ink at low strength.
const TONES = { dark: [0.05, 0.13, 0.15], light: [0.015, 0.07, 0.08], white: [0.35, 0.8, 0.95], grey: [0.04, 0.085, 0.1] };   // grey: the strongest squares at 10%
const COLORS = { dark: '118, 221, 172', light: '10, 12, 11', white: '255, 255, 255', grey: '133, 140, 136' };
let dataPromise = null;
const loadData = () => (dataPromise ||= fetch('assets/data/pattern.json').then((r) => r.json()));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

export function initPattern() {
  const canvases = $$('canvas[data-pattern]');
  if (!canvases.length) return;
  const still = window.matchMedia(MQ.reduce).matches;
  loadData().then((data) => canvases.forEach((c) => setup(c, data[c.dataset.pattern], still)));
}

function setup(canvas, pat, still) {
  if (!pat) return;
  const ctx = canvas.getContext('2d');
  const anchor = canvas.dataset.anchor || 'top';
  const strength = +(canvas.dataset.alpha || 1);
  const tone = TONES[canvas.dataset.tone] ? canvas.dataset.tone : 'dark', TONE = TONES[tone], COLOR = COLORS[tone];
  const section = canvas.parentElement;
  let W = 0, H = 0, dpr = 1, k = 1, progress = 0.5, visible = false, raf = 0;

  // per-square shimmer phase, fixed so the twinkle doesn't reshuffle between frames
  const phase = pat.sq.map((_, i) => ((i * 2654435761) % 1000) / 1000 * Math.PI * 2);

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const pitch = +(canvas.dataset.pitch || (W < 761 ? 12 : 18));   // zoomed in: the source is drawn very small
    k = pitch / pat.pitch;
    draw(performance.now());
  }

  function draw(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const t = now / 1000, drift = (progress - 0.5) * 36;
    const pw = pat.w * k, ph = pat.h * k;
    // cursor (js/sections/glow.js, only where the section is a glow area): squares near the pointer brighten and grow
    const st = section.style, hl = +st.getPropertyValue('--hl') || 0;
    let px = 0, py = 0;
    if (hl > 0.01) {
      const cr = canvas.getBoundingClientRect(), ar = section.getBoundingClientRect();
      px = (parseFloat(st.getPropertyValue('--cx')) || 0) + ar.left - cr.left;
      py = (parseFloat(st.getPropertyValue('--cy')) || 0) + ar.top - cr.top;
    }
    const R = 230;
    // where the pattern sits, per anchor: [offsetX, offsetY, mirrorX, flipY]
    const copies = anchor === 'sides'
      ? [[0, (H - ph) / 2 - drift, false, false], [W, (H - ph) / 2 - drift, true, false]]
      : anchor === 'bottom'
        ? [[(W - pw) / 2, H + drift, false, true]]
        : [[(W - pw) / 2, -drift, false, false]];
    for (const [ox, oy, mx, fy] of copies) {
      for (let i = 0; i < pat.sq.length; i++) {
        const [cx, cy, s, shade] = pat.sq[i];
        const x = mx ? ox - cx * k : ox + cx * k;
        const y = fy ? oy - cy * k : oy + cy * k;
        if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
        // wave: squares nearest the anchored edge grow first
        const d = anchor === 'sides' ? cx / pat.w : cy / pat.h;
        const g = still ? 1 : ease(clamp01((progress * 1.7 - d * 0.9) / 0.45));
        if (g <= 0.01) continue;
        let boost = 0;
        if (hl > 0.01) { const dx = x - px, dy = y - py, dd = dx * dx + dy * dy; if (dd < R * R) { const f = 1 - Math.sqrt(dd) / R; boost = f * f * hl; } }
        const size = s * k * (0.3 + 0.7 * g) * (1 + 0.7 * boost);
        const shimmer = still ? 1 : 0.75 + 0.25 * Math.sin(t * 0.9 + phase[i]);
        const alpha = Math.min(0.6, TONE[shade] * strength * shimmer * (0.4 + 0.6 * g) * (1 + 3 * boost));
        ctx.fillStyle = `rgba(${COLOR}, ${alpha.toFixed(3)})`;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
    }
  }

  function loop(now) { draw(now); raf = visible ? requestAnimationFrame(loop) : 0; }

  new ResizeObserver(resize).observe(canvas);
  if (still) return;
  ScrollTrigger.create({
    trigger: section, start: 'top bottom', end: 'bottom top',
    onUpdate: (self) => { progress = self.progress; }
  });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(section);
}
