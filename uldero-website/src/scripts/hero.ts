import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { createHeroLight } from './hero-light';
import type { HeaderApi } from './header';

export interface HeroApi {
  /** Entrance after the preloader. */
  intro(): void;
}

/**
 * Hero choreography (motion allowed):
 *   0.00–0.25  the wordmark lifts away, the light grows brighter
 *   0.24–0.62  the motto appears word by word above the line
 *   0.72–0.78  the motto withdraws
 *   0.76–1.00  the line opens and floods the screen with light (→ paper)
 * Without motion the hero is a static scene followed by the motto block.
 */
export function initHero(opts: { motion: boolean; lenis: Lenis | null; header: HeaderApi }): HeroApi {
  const { motion, lenis, header } = opts;
  const noop: HeroApi = { intro() {} };
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return noop;

  const pinEl = hero.querySelector<HTMLElement>('[data-hero-pin]')!;
  const canvas = hero.querySelector<HTMLCanvasElement>('[data-hero-canvas]')!;
  const horizon = hero.querySelector<HTMLElement>('[data-hero-horizon]')!;
  const mark = hero.querySelector<HTMLElement>('[data-hero-mark]')!;
  const letters = hero.querySelectorAll<SVGPathElement>('.hero__wordmark .wordmark__letter');
  const fades = hero.querySelectorAll<HTMLElement>('[data-hero-fade]');
  const words = hero.querySelectorAll<HTMLElement>('.hero__motto-word');
  const caption = hero.querySelector<HTMLElement>('.hero__motto-caption');

  const light = createHeroLight(canvas, horizon, { animate: motion });
  if (!light) hero.classList.add('no-webgl');

  if (!motion) return noop;

  const intensity = { v: 1 };
  const open = { v: 0 };
  const setIntensity = () => light?.setIntensity(intensity.v);

  // Scroll timeline. Every tween starts after 0 so nothing is captured before
  // the entrance animation has finished (start values are recorded lazily).
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.to(letters, { yPercent: -22, opacity: 0, duration: 0.2, stagger: 0.012, ease: 'power1.in' }, 0.01)
    .to(fades, { opacity: 0, y: -18, duration: 0.12 }, 0.01)
    .to(intensity, { v: 1.18, duration: 0.5, onUpdate: setIntensity }, 0.05)
    .fromTo(
      words,
      { opacity: 0, y: 16, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.12, stagger: 0.03, ease: 'power2.out' },
      0.24,
    )
    .fromTo(caption, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.5)
    .to(words, { opacity: 0, y: -20, filter: 'blur(6px)', duration: 0.07, stagger: 0.004 }, 0.71)
    .to(caption, { opacity: 0, duration: 0.05 }, 0.71)
    .to(
      open,
      {
        v: 1,
        duration: 0.24,
        ease: 'power2.in',
        onUpdate: () => {
          light?.setOpen(open.v);
          if (!light) hero.style.setProperty('--open', String(open.v));
        },
      },
      0.76,
    );

  ScrollTrigger.create({
    trigger: hero,
    pin: pinEl,
    start: 'top top',
    end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
    scrub: 0.6,
    animation: tl,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => header.setOverride(self.progress > 0.86 ? 'light' : null),
    onLeave: () => header.setOverride(null),
    onLeaveBack: () => header.setOverride(null),
  });

  // The scroll cue plays the whole film at a calm pace instead of jumping.
  hero.querySelector<HTMLAnchorElement>('.hero__scroll')?.addEventListener('click', (e) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo('#intro', { duration: 3.2, easing: (x) => 1 - Math.pow(1 - x, 3) });
  });

  return {
    intro() {
      const enter = gsap.timeline({ onComplete: () => lenis?.start() });
      enter
        .fromTo(intensity, { v: 0.45 }, { v: 1, duration: 2.4, ease: 'power2.out', onUpdate: setIntensity }, 0)
        .set(mark, { opacity: 1 }, 0)
        .from(letters, { yPercent: 26, opacity: 0, duration: 1.7, stagger: 0.07, ease: 'expo.out' }, 0.1)
        .to(fades, { opacity: 1, duration: 1.1, stagger: 0.08, ease: 'power2.out' }, 0.7);
      // Let people scroll before the very last fade finishes.
      gsap.delayedCall(1.2, () => lenis?.start());
    },
  };
}
