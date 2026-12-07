/*
  Measurement hook for the visitor journey (discovery → contact).
  Sends events to a privacy-friendly provider only if one is configured
  (see .env.example); otherwise it does nothing (and logs in development).
*/

type Props = Record<string, string | number | boolean>;

interface AnalyticsWindow extends Window {
  plausible?: (event: string, options?: { props?: Props }) => void;
  umami?: { track: (event: string, props?: Props) => void };
}

export function track(event: string, props?: Props) {
  const w = window as AnalyticsWindow;
  try {
    if (typeof w.plausible === 'function') w.plausible(event, props ? { props } : undefined);
    else if (w.umami && typeof w.umami.track === 'function') w.umami.track(event, props);
  } catch {
    /* measurement must never break the page */
  }
  if (import.meta.env.DEV) console.debug('[track]', event, props ?? '');
}

/** Elements with data-track="event_name" report clicks; sections with data-track-view report first view. */
export function initAnalytics() {
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!el) return;
    track(el.dataset.track!, { locale: document.documentElement.lang });
  });

  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        track('section_view', { section: (entry.target as HTMLElement).id, locale: document.documentElement.lang });
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.3 },
  );
  document.querySelectorAll('[data-track-view][id]').forEach((el) => io.observe(el));
}
