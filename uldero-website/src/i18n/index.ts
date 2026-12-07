import { cs } from './cs';
import { en } from './en';
import type { Dictionary, Locale } from './types';

export type { Dictionary, Locale } from './types';

export const locales: Locale[] = ['cs', 'en'];
export const defaultLocale: Locale = 'cs';

const dictionaries: Record<Locale, Dictionary> = { cs, en };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Path of the homepage for a locale. Czech lives at the root. */
export function homePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

export const localeNames: Record<Locale, { short: string; long: string }> = {
  cs: { short: 'CS', long: 'Čeština' },
  en: { short: 'EN', long: 'English' },
};

/**
 * Homepage sections, in order. IDs are stable across locales (used by
 * analytics). On other pages the links point back to the homepage.
 */
export function navItems(locale: Locale, onHome = true) {
  const n = t(locale).nav;
  const prefix = onHome ? '' : homePath(locale);
  return [
    { href: `${prefix}#services`, label: n.services },
    { href: `${prefix}#approach`, label: n.approach },
    { href: `${prefix}#principles`, label: n.principles },
    { href: `${prefix}#status`, label: n.status },
    { href: `${prefix}#contact`, label: n.contact },
  ];
}

/** Link to a homepage section from any page. */
export function sectionHref(locale: Locale, id: string, onHome = true) {
  return `${onHome ? '' : homePath(locale)}#${id}`;
}
