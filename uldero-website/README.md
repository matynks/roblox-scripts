# ULDERO — website

> *Největší rozhodnutí se dělají na tichých místech.*

First public foundation of ULDERO: a bilingual (CS default, EN at `/en/`) homepage
built with Astro. Status: **non-commercial prototype, site v0.1.**

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/
npm run check      # type check
npm run assets     # re-render OG images + touch icon (needs `npm run preview` running and Playwright)
```

Node ≥ 22.23. The output is plain static files, so any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Identity system (short)

One image carries the identity: **a quiet, dark place and a single line of light**, the moment a decision is made.

- **Logotype:** `src/components/Wordmark.astro`. It is drawn as geometry, not typed. The optional *slit* cuts the line of light through every letter.
- **Colour:** ink `#0c0d0e`, paper `#ecebe6`, and one signal accent, light `#f2ae49`. The accent is never used for body text on paper.
- **Type:** Archivo (variable width, used for display and text), Instrument Serif italic (the motto and quiet emphasis), JetBrains Mono (labels and indices). All are self-hosted under the OFL licence, and the page makes no third-party requests.
- **Motion:** slow and decisive (expo/quart easing), nothing bouncy. Every animation either explains structure or moves the story forward. Everything respects `prefers-reduced-motion`, and all content is readable without JavaScript.

Tokens live in `src/styles/tokens.css`.

## Homepage journey

| # | Section | Purpose |
|---|---------|---------|
| — | Preloader | First visit per session only: the line of light grows; it hands over to the hero at the same position |
| — | Hero | WebGL "quiet place" (`hero-light.ts`). Pinned scroll: wordmark → motto → the line opens into light |
| 01 | Intro | What ULDERO is (and is not) |
| 02 | Services | Build / Fix / Secure / Care, labelled **Concept**, with technical figures that draw as you scroll |
| — | Marquee | Values; speed follows scroll velocity |
| 03 | Approach | Listen → Measure → Decide → Build → Verify. Horizontal pinned timeline (vertical on mobile) |
| 04 | Principles | The seven principles |
| 05 | Status | Honest status board: 4 concepts, 0 clients, 0 invented references, legal status |
| 06 | Contact | Working form with validation and pluggable delivery |

## Structure

```
src/
  i18n/          all copy (cs.ts, en.ts) + types. Edit text here, not in components.
  config/site.ts env-driven config (domain, contact channel, analytics)
  components/    one component per section; Wordmark, ServiceFigure, Eyebrow
  layouts/       BaseLayout: head/SEO, header, footer, boot script
  scripts/       client behaviour: main.ts orchestrates; one module per concern
  styles/        tokens, fonts, base
  pages/         /, /en/, 404, robots.txt, sitemap.xml, og/[locale] (OG image source)
tools/           render-assets.mjs
```

## Content rules

No invented customers, testimonials, case studies, numbers, awards, team, history, certifications or legal details. Services are concepts until validated. ULDERO is described as a non-commercial prototype and not a registered business. AI is described as a tool with human accountability, never as the identity.

## Configuration (`.env`, see `.env.example`)

| Variable | Effect when set | When empty |
|---|---|---|
| `SITE_URL` | canonical, hreflang, OG image URLs, sitemap entries | omitted (no invented domain) |
| `PUBLIC_CONTACT_ENDPOINT` | form POSTs JSON `{name,email,topic,message,locale,page}` | — |
| `PUBLIC_CONTACT_EMAIL` | mailto fallback + shown in Contact | form states honestly that sending is not connected |
| `PUBLIC_ANALYTICS_*` | loads Plausible or Umami (cookieless); footer privacy note updates | nothing is loaded; footer says no cookies/tracking |

Measurement hooks are already in place (`scripts/analytics.ts`): `cta_header`, `hero_scroll`, `lang_switch`, `section_view` (services and contact), `contact_form_start`, `contact_form_invalid`, `contact_form_sent`, `contact_form_error`. Together they cover the journey from discovery to contact.

## Open decisions (needed from ULDERO)

1. **Contact channel:** an email address or form endpoint. Until one exists, the form cannot deliver.
2. **Domain:** for `SITE_URL`. SEO tags and the sitemap switch on automatically.
3. **Analytics provider:** Plausible or Umami, or none for now.
4. **Copy review:** Czech is primary. Check tone, and especially the wording of Secure (no security capabilities are claimed beyond basic hygiene).
5. **Repository:** this site currently lives inside `matynks/roblox-scripts`. A dedicated repository would keep ULDERO separate from unrelated projects.
6. **Legal/privacy page:** needed before collecting real messages. It depends on the legal form, so it was not invented here.
