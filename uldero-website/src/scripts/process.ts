import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Process: on wide screens the section pins and the five steps travel
 * horizontally; the line of light follows the centre of the screen and
 * each step lights up as the light reaches it. Narrow screens: vertical.
 */
export function initProcess() {
  const section = document.querySelector<HTMLElement>('[data-process]');
  if (!section) return;
  const pin = section.querySelector<HTMLElement>('[data-process-pin]')!;
  const track = section.querySelector<HTMLElement>('[data-process-track]')!;
  const progress = section.querySelector<HTMLElement>('[data-process-progress]')!;
  const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
  const nodes = steps.map((s) => s.querySelector<HTMLElement>('.step__node')!);

  const mm = gsap.matchMedia();

  mm.add('(min-width: 961px)', () => {
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    let nodeX: number[] = [];
    const measure = () => {
      const trackLeft = track.getBoundingClientRect().left - (gsap.getProperty(track, 'x') as number);
      nodeX = nodes.map((n) => {
        const r = n.getBoundingClientRect();
        return r.left - trackLeft + r.width / 2;
      });
    };

    const update = (p: number) => {
      const width = track.scrollWidth;
      const lit = p * distance() + window.innerWidth * 0.5;
      progress.style.setProperty('--progress', String(Math.min(1, lit / width)));
      steps.forEach((s, i) => s.classList.toggle('is-reached', lit >= nodeX[i]));
    };

    const tween = gsap.to(track, { x: () => -distance(), ease: 'none' });
    const st = ScrollTrigger.create({
      trigger: section,
      pin,
      start: 'top top',
      end: () => `+=${distance()}`,
      scrub: 0.8,
      animation: tween,
      invalidateOnRefresh: true,
      onRefresh: (self) => {
        measure();
        update(self.progress);
      },
      onUpdate: (self) => update(self.progress),
    });
    measure();
    update(0);
    return () => st.kill();
  });

  mm.add('(max-width: 960px)', () => {
    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top 65%',
      end: 'bottom 65%',
      onUpdate: (self) => {
        progress.style.setProperty('--progress', String(self.progress));
        const trackTop = track.getBoundingClientRect().top;
        const lit = self.progress * track.offsetHeight;
        nodes.forEach((n, i) => {
          const y = n.getBoundingClientRect().top - trackTop;
          steps[i].classList.toggle('is-reached', lit >= y);
        });
      },
    });
    return () => st.kill();
  });
}
