import { gsap } from 'gsap';
import type Lenis from 'lenis';

/** Continuous marquee whose speed and direction respond to scrolling. */
export function initMarquee(lenis: Lenis | null) {
  const root = document.querySelector<HTMLElement>('[data-marquee]');
  const track = root?.querySelector<HTMLElement>('[data-marquee-track]');
  if (!root || !track) return;

  let runWidth = track.scrollWidth / 2;
  let x = 0;
  let dir = -1;
  let visible = false;
  const base = 0.45; // px per frame at 60fps

  new ResizeObserver(() => {
    runWidth = track.scrollWidth / 2;
  }).observe(track);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  }).observe(root);

  gsap.ticker.add((_time, delta) => {
    if (!visible || runWidth === 0) return;
    const v = lenis?.velocity ?? 0;
    if (Math.abs(v) > 0.4) dir = v > 0 ? -1 : 1;
    const speed = base + Math.min(Math.abs(v) * 0.35, 18);
    x += dir * speed * (delta / 16.667);
    if (x <= -runWidth) x += runWidth;
    if (x > 0) x -= runWidth;
    track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
  });
}
