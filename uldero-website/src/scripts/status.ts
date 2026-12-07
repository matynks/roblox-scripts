import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Honest figures: digits scramble briefly like an instrument settling,
 * then land on the true value — including the zeros.
 */
export function initStatus(motion: boolean) {
  const values = document.querySelectorAll<HTMLElement>('[data-count-to]');
  if (!motion) return;
  values.forEach((el, i) => {
    const target = Number(el.dataset.countTo ?? 0);
    el.setAttribute('aria-label', String(target));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        const state = { t: 0 };
        gsap.to(state, {
          t: 1,
          duration: 1.3,
          delay: i * 0.12,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = state.t < 0.82 ? String(Math.floor(Math.random() * 10)) : String(target);
          },
          onComplete: () => {
            el.textContent = String(target);
          },
        });
      },
    });
  });
}
