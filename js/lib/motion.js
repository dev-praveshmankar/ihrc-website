/* Shared GSAP setup. GSAP and ScrollTrigger load as globals from assets/vendor/ (local copies, v3.12.5; see index.html). */
export const gsap = window.gsap;
export const ScrollTrigger = window.ScrollTrigger;
gsap.registerPlugin(ScrollTrigger);

/* Eases matched to the reference board's CSS curves. */
export const EASE = 'power3.out';        // cubic-bezier(.2,.7,.2,1)
export const EASE_DOOR = 'power3.inOut'; // cubic-bezier(.7,0,.2,1)

/* Keep these in sync with css/responsive.css. */
export const MQ = {
  desktopPin: '(min-width: 981px) and (min-height: 700px) and (max-height: 1399px)',
  mobile: '(max-width: 760px)',
  reduce: '(prefers-reduced-motion: reduce)',
  motionOk: '(prefers-reduced-motion: no-preference)'
};
export const prefersReducedMotion = () => window.matchMedia(MQ.reduce).matches;
