import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SOLID = '.f-draw:not(.f-dash):not(.f-dot):not(.f-dashed-accent)';
const SOFT = '.f-dash, .f-dot, .f-dashed-accent, .f-label, .f-index, .f-node, .f-node-sq';

/** Draw a technical figure: solid strokes are traced, the rest fades in. */
function drawFigure(svg: SVGSVGElement) {
  const solids = svg.querySelectorAll<SVGGeometryElement>(SOLID);
  const soft = svg.querySelectorAll<SVGElement>(SOFT);
  gsap.killTweensOf([...solids, ...soft]);
  solids.forEach((el) => {
    const len = Math.ceil(el.getTotalLength()) + 2;
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
  });
  gsap.to(solids, {
    strokeDashoffset: 0,
    duration: 1.4,
    ease: 'power2.inOut',
    stagger: { amount: 0.6 },
    onComplete: () =>
      solids.forEach((el) => {
        el.style.strokeDasharray = '';
        el.style.strokeDashoffset = '';
      }),
  });
  gsap.fromTo(soft, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out', stagger: { amount: 0.5 }, delay: 0.5 });
}

/**
 * Services: as each service block reaches the middle of the screen it becomes
 * active, the sticky figure panel switches to its drawing, and the caption updates.
 */
export function initServices(motion: boolean) {
  const section = document.querySelector<HTMLElement>('[data-services]');
  if (!section) return;
  const items = [...section.querySelectorAll<HTMLElement>('[data-service]')];
  const figures = [...section.querySelectorAll<HTMLElement>('[data-fig]')];
  const index = section.querySelector<HTMLElement>('[data-fig-index]');
  const caption = section.querySelector<HTMLElement>('[data-fig-caption]');
  const name = section.querySelector<HTMLElement>('[data-fig-name]');
  const wide = window.matchMedia('(min-width: 961px)');

  let active = -1;
  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    items.forEach((el, j) => el.classList.toggle('is-active', j === i));
    figures.forEach((el, j) => el.classList.toggle('is-active', j === i));
    if (index) index.textContent = String(i + 1).padStart(2, '0');
    if (caption) caption.textContent = figures[i]?.dataset.caption ?? '';
    if (name) name.textContent = `ULDERO ${items[i]?.querySelector('.service__word')?.textContent ?? ''}`;
    const svg = figures[i]?.querySelector<SVGSVGElement>('svg');
    if (motion && wide.matches && svg) drawFigure(svg);
  };

  section.classList.add('has-active');
  setActive(0);

  items.forEach((item, i) => {
    ScrollTrigger.create({
      trigger: item,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && setActive(i),
    });
    // Narrow screens: draw the inline figure when it scrolls into view.
    const inline = item.querySelector<SVGSVGElement>('.service__figure-inline svg');
    if (motion && inline) {
      ScrollTrigger.create({
        trigger: inline,
        start: 'top 80%',
        once: true,
        onEnter: () => !wide.matches && drawFigure(inline),
      });
    }
  });
}
