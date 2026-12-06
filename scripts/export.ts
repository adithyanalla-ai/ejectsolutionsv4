import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { settings } from '../src/lib/db.ts';
import { render } from '../src/lib/layout.ts';
import { buildPages, notFoundPage } from '../src/lib/pages.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'public'), dist, { recursive: true });

const write = (rel: string, data: string) => {
  const file = join(dist, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
};

const pages = buildPages();
for (const p of pages) write(p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`, render(p));
write('404.html', render(notFoundPage()));

const urls = pages.filter((p) => !p.noindex).map((p) => `<url><loc>${settings.siteUrl}${p.path === '/' ? '/' : p.path}</loc><lastmod>${p.lastmod}</lastmod></url>`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${settings.siteUrl}/sitemap.xml\n`);

console.log(`Exported ${pages.length + 1} pages to dist/`);
