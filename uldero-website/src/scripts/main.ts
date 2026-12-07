/*
  Entry point. Order matters: ScrollTriggers that pin (hero, process) are
  created first, in page order, so every later trigger measures positions
  with the pin spacing already in place.
*/
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { initAnalytics } from './analytics';
import { initContactForm } from './contact-form';
import { initHeader } from './header';
import { initHero } from './hero';
import { initMarquee } from './marquee';
import { runPreloader } from './preloader';
import { initProcess } from './process';
import { initReveals } from './reveal';
import { initServices } from './services';
import { initSmoothScroll } from './smooth-scroll';
import { initStatus } from './status';

declare global {
  interface Window {
    __uldero?: boolean;
  }
}
window.__uldero = true;

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const motion = root.classList.contains('motion-ok');
const firstView = motion && !root.classList.contains('seen');

if ('scrollRestoration' in history && firstView) history.scrollRestoration = 'manual';

initAnalytics();
initContactForm();

const lenis = motion ? initSmoothScroll() : null;
const header = initHeader(lenis);

// Pinned sections first, in page order.
const hero = initHero({ motion, lenis, header });
initServices(motion);
if (motion) initProcess();

// Everything that measures positions after the pins.
header.initScroll();
initStatus(motion);
if (motion) {
  initReveals();
  initMarquee(lenis);
}

if (firstView) {
  runPreloader(lenis).then(() => hero.intro());
}

try {
  sessionStorage.setItem('uldero:seen', '1');
} catch {
  /* private mode */
}

// Fonts change line lengths and section heights: re-measure once they are in.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
  // Arriving with #section from another page: the browser jumped before the
  // pinned sections added their scroll length, so go to the real position now.
  const target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
  if (!target) return;
  // Absolute position from the real scroll offset (Lenis may not have seen the
  // browser's own jump yet, so its internal offset can be stale).
  const y = target.getBoundingClientRect().top + window.scrollY;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
});
