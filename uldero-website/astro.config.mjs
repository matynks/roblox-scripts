// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL is the public origin (e.g. https://example.com). It is intentionally
// not hard-coded: the production domain has not been decided yet. Canonical
// URLs, hreflang alternates and the sitemap are only emitted when it is set.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  devToolbar: { enabled: false },
});
