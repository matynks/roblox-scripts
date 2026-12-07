import type { APIRoute } from 'astro';
import { homePath, locales } from '@/i18n';

/* Sitemaps need absolute URLs, so entries are only listed once SITE_URL is set. */
export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? locales.map((l) => {
        const loc = new URL(homePath(l), site).href;
        const alts = locales
          .map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${new URL(homePath(a), site).href}"/>`)
          .join('');
        return `<url><loc>${loc}</loc>${alts}</url>`;
      })
    : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
