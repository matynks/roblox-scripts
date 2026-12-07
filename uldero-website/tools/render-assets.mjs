/*
  Renders static brand assets from the running site:
    public/og/og-cs.jpg, public/og/og-en.jpg   (1200 × 630 Open Graph images)
    public/apple-touch-icon.png                 (180 × 180, from favicon.svg)

  Usage:  npm run build && npm run preview   (in another terminal)
          node tools/render-assets.mjs [baseUrl]
  Requires Playwright (npx playwright install chromium if it is not present).
*/
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

// Prefer a local install; fall back to a global one (CommonJS honours NODE_PATH).
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
}

const base = process.argv[2] ?? 'http://127.0.0.1:4321';
const root = new URL('../public/', import.meta.url);
await mkdir(new URL('og/', root), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

for (const locale of ['cs', 'en']) {
  await page.goto(`${base}/og/${locale}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`og/og-${locale}.jpg`, root).pathname, type: 'jpeg', quality: 88 });
  console.log(`og-${locale}.jpg`);
}

const svg = await readFile(new URL('favicon.svg', root), 'utf8');
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<style>html,body{margin:0;background:#0c0d0e}svg{width:180px;height:180px;display:block}</style>${svg.replace('rx="14"', 'rx="0"')}`);
await page.screenshot({ path: new URL('apple-touch-icon.png', root).pathname });
console.log('apple-touch-icon.png');

await browser.close();
