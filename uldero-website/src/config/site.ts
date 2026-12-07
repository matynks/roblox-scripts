/*
  Runtime-independent site configuration. Values that are not decided yet
  (domain, contact channel, analytics) come from environment variables and
  are simply absent until someone sets them — nothing is invented here.
*/

const env = import.meta.env;

function clean(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined;
}

export const site = {
  name: 'ULDERO',
  motto: {
    cs: 'Největší rozhodnutí se dělají na tichých místech.',
    en: 'The biggest decisions are made in quiet places.',
  },
  version: '0.1',
  /** ISO date of the build; used for the honest "updated" stamp. */
  builtAt: new Date().toISOString().slice(0, 10),
} as const;

export const contact = {
  endpoint: clean(env.PUBLIC_CONTACT_ENDPOINT),
  email: clean(env.PUBLIC_CONTACT_EMAIL),
};

export type AnalyticsProvider = 'plausible' | 'umami';

export const analytics = (() => {
  const provider = clean(env.PUBLIC_ANALYTICS_PROVIDER) as AnalyticsProvider | undefined;
  const src = clean(env.PUBLIC_ANALYTICS_SRC);
  const id = clean(env.PUBLIC_ANALYTICS_ID);
  const enabled = (provider === 'plausible' || provider === 'umami') && !!src && !!id;
  return { enabled, provider: enabled ? provider : undefined, src, id };
})();
