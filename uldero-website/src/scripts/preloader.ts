import { gsap } from 'gsap';
import type Lenis from 'lenis';

/**
 * First-visit preloader: a line of light grows to full width while a counter
 * runs, then the screen fades to reveal the hero light in the same place.
 * Resolves when the fade begins so the hero intro can overlap it.
 */
export function runPreloader(lenis: Lenis | null): Promise<void> {
  const el = document.querySelector<HTMLElement>('[data-preloader]');
  if (!el || getComputedStyle(el).display === 'none') return Promise.resolve();

  const bar = el.querySelector<HTMLElement>('[data-preloader-bar]')!;
  const count = el.querySelector<HTMLElement>('[data-preloader-count]')!;
  lenis?.stop();
  window.scrollTo(0, 0);

  const p = { v: 0 };
  const render = () => {
    bar.style.transform = `scaleX(${p.v})`;
    count.textContent = String(Math.round(p.v * 100)).padStart(3, '0');
  };

  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  const ready = Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))]);

  return new Promise((resolve) => {
    const first = gsap.to(p, { v: 0.82, duration: 1.1, ease: 'power2.inOut', onUpdate: render });
    ready.then(() => {
      const tl = gsap.timeline({ delay: Math.max(0, first.duration() - first.time()) });
      tl.to(p, { v: 1, duration: 0.5, ease: 'power3.out', onUpdate: render })
        .to(el, { autoAlpha: 0, duration: 0.9, ease: 'power2.inOut', onStart: () => resolve() }, '+=0.12')
        .add(() => el.remove());
    });
  });
}
