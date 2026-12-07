import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/**
 * Scroll reveals, declared in markup:
 *   data-reveal="lines"    headline lines rise out of a mask
 *   data-reveal="fade"     element fades up
 *   data-reveal="stagger"  direct children fade up in sequence
 * Initial hidden state comes from CSS (html.motion-ok [data-reveal]).
 */
export function initReveals() {
  document.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'rl',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.25,
          ease: 'expo.out',
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      },
    });
  });

  ScrollTrigger.batch('[data-reveal="fade"]', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true },
      ),
  });

  document.querySelectorAll<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
    gsap.set(el, { visibility: 'visible' });
    gsap.from(el.children, {
      autoAlpha: 0,
      y: 22,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Principle rows: hairline draws across, then the row settles in.
  document.querySelectorAll<HTMLElement>('[data-principle]').forEach((row) => {
    const rule = row.querySelector('.principle__rule');
    const parts = row.querySelectorAll('.principle__num, .principle__title, .principle__text');
    const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } });
    tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform' })
      .from(parts, { autoAlpha: 0, y: 16, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.1)
      .set(rule, { clearProps: 'all' });
  });
}
