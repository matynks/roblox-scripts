import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

export type Theme = 'dark' | 'light';

export interface HeaderApi {
  /** Force a theme (e.g. while the hero floods with light); null releases it. */
  setOverride(theme: Theme | null): void;
  /** Create scroll-driven behaviour. Call after all pinned sections exist. */
  initScroll(): void;
}

export function initHeader(lenis: Lenis | null): HeaderApi {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const toggleLabel = document.querySelector<HTMLElement>('[data-menu-label]');
  const root = document.documentElement;

  let current: Theme = 'dark';
  let override: Theme | null = null;
  const apply = () => {
    if (header) header.dataset.theme = override ?? current;
  };

  // ---- Mobile menu -------------------------------------------------------
  let menuOpen = false;
  const setMenu = (open: boolean, opts: { focus?: boolean } = {}) => {
    if (!menu || !toggle || open === menuOpen) return;
    menuOpen = open;
    toggle.setAttribute('aria-expanded', String(open));
    if (toggleLabel) toggleLabel.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '';
    root.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      lenis?.stop();
      if (!lenis) document.body.style.overflow = 'hidden';
      if (opts.focus !== false) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      lenis?.start();
      document.body.style.overflow = '';
      window.setTimeout(() => {
        if (!menuOpen) menu.hidden = true;
      }, 800);
      if (opts.focus !== false) toggle.focus({ preventScroll: true });
    }
  };

  toggle?.addEventListener('click', () => setMenu(!menuOpen));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) setMenu(false);
  });
  menu?.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash?.startsWith('#')) return;
      e.preventDefault();
      setMenu(false, { focus: false });
      const target = document.querySelector(hash);
      if (!target) return;
      if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
      else target.scrollIntoView();
      history.replaceState(null, '', hash);
    });
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false, { focus: false });
  });

  return {
    setOverride(theme) {
      if (theme === override) return;
      override = theme;
      apply();
    },
    initScroll() {
      if (!header) return;
      const half = () => header.offsetHeight / 2;

      // Theme follows the section under the header.
      document.querySelectorAll<HTMLElement>('main [data-theme], footer[data-theme]').forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: () => `top ${half()}`,
          end: () => `bottom ${half()}`,
          onToggle: (self) => {
            if (!self.isActive) return;
            current = (section.dataset.theme as Theme) ?? 'dark';
            apply();
          },
        });
      });

      // Solid background once scrolled; hide while reading down, show when going up.
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          header.classList.toggle('is-scrolled', y > 24);
          const hide = self.direction === 1 && y > window.innerHeight * 0.6 && !menuOpen;
          header.classList.toggle('is-hidden', hide);
        },
      });

      // Current section in the navigation.
      const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]');
      links.forEach((link) => {
        const href = link.getAttribute('href') ?? '';
        if (!href.startsWith('#')) return; // links to another page
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => link.classList.toggle('is-active', self.isActive),
        });
      });
    },
  };
}
