import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles } from '../src/content/articles.ts';
import { industries } from '../src/content/landing.ts';
import { services } from '../src/content/services.ts';
import { settings } from '../src/lib/db.ts';
import { md, plain, words } from '../src/lib/html.ts';
import { render } from '../src/lib/layout.ts';
import { buildPages, notFoundPage } from '../src/lib/pages.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [...buildPages(), notFoundPage()];
const html = new Map(pages.map((p) => [p.path, render(p)]));
const indexable = pages.filter((p) => !p.noindex);
const known = new Set(pages.map((p) => p.path));

// Expected page count: home, about, services index + 9, industries index + 6, hyderabad, work, blog index + 10 articles,
// contact, solutions, assessment, start, careers, internships, research, privacy, terms, and the 404 page.
test('page count', () => {
  assert.equal(pages.length, 42);
  assert.equal(services.length, 9);
  assert.equal(industries.length, 6);
  assert.ok(articles.length >= 8 && articles.length <= 12);
});

test('every page: one h1, lang, canonical, og and twitter tags', () => {
  for (const [path, h] of html) {
    assert.equal((h.match(/<h1[ >]/g) ?? []).length, 1, `${path}: h1 count`);
    assert.match(h, /<html lang="en-IN">/, path);
    assert.match(h, /<link rel="canonical" href="https:\/\/[^"]+">/, path);
    for (const t of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:image']) assert.ok(h.includes(`"${t}"`), `${path}: ${t}`);
  }
});

test('titles under 60 and descriptions under 155 characters, all unique', () => {
  const titles = new Set<string>(), descs = new Set<string>();
  for (const p of pages) {
    assert.ok(p.title.length <= 60, `${p.path} title ${p.title.length}: ${p.title}`);
    assert.ok(p.description.length <= 155 && p.description.length >= 50, `${p.path} description ${p.description.length}`);
    assert.ok(!titles.has(p.title), `duplicate title ${p.title}`);
    assert.ok(!descs.has(p.description), `duplicate description ${p.path}`);
    titles.add(p.title); descs.add(p.description);
  }
});

test('JSON-LD parses; services, articles, breadcrumbs and FAQs are present', () => {
  for (const [path, h] of html) {
    const blocks = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    assert.ok(blocks.length >= 1, path);
    const types = blocks.map((b) => b['@type']);
    assert.ok(types.includes('Organization'), `${path}: Organization`);
    if (path.startsWith('/services/')) { assert.ok(types.includes('Service'), path); assert.ok(types.includes('FAQPage'), path); assert.ok(types.includes('BreadcrumbList'), path); }
    if (path.startsWith('/blog/')) assert.ok(types.includes('Article') && types.includes('BreadcrumbList'), path);
    if (path === '/') assert.ok(types.includes('ProfessionalService'), path);
  }
});

test('service pages: 300-500 word intro, 5-8 FAQs, 3 related services, 2 related articles, WhatsApp link', () => {
  for (const s of services) {
    const n = words(plain(md(s.intro)));
    assert.ok(n >= 300 && n <= 500, `${s.slug} intro ${n} words`);
    assert.ok(s.faqs.length >= 5 && s.faqs.length <= 8, `${s.slug} faqs`);
    assert.equal(s.related.length, 3); assert.equal(s.articles.length, 2);
    assert.ok(!s.related.includes(s.slug));
    const h = html.get(`/services/${s.slug}`)!;
    assert.ok(h.includes(`https://wa.me/${settings.whatsapp}`), s.slug);
    assert.match(h, /Hyderabad/);
    assert.ok(h.includes('See how it works'));
  }
});

test('articles: 700-1200 words, author, date, internal links', () => {
  for (const a of articles) {
    const n = words(plain(md(a.body)));
    assert.ok(n >= 700 && n <= 1200, `${a.slug} ${n} words`);
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(a.date));
    assert.ok(a.description.length <= 155);
    const h = html.get(`/blog/${a.slug}`)!;
    assert.ok(h.includes('By Eject Solutions'));
    assert.ok((h.match(/<h2>/g) ?? []).length >= 4, `${a.slug} h2s`);
    assert.ok(/href="\/services\//.test(h));
  }
});

test('no "illustrative" wording anywhere, and no banned claims', () => {
  for (const [path, h] of html) {
    assert.doesNotMatch(h, /illustrativ/i, path);
    assert.doesNotMatch(h, /No\.\s?1\b|best in India|rank for all keywords|number one/i, path);
  }
});

test('"guarantee" only appears in a negated or disclaiming sentence', () => {
  const neg = /\b(do you|can you|will you|no|not|never|nor|nobody|cannot|can't|don't|do not|without|neither|avoid|wary|cautious|beware|be wary|promise)\b/i;
  for (const [path, h] of html) {
    const text = plain(h.replace(/<script[\s\S]*?<\/script>/g, ' '));
    for (const m of text.matchAll(/[^.?!]*\bguarantee[sd]?\b[^.?!]*[.?!]?/gi)) assert.match(m[0], new RegExp(neg.source + '|\\?$', 'i'), `${path}: "${m[0].trim()}"`);
  }
});

test('proof point: exact wording, only where intended, with permission comment', () => {
  const stmt = 'Eject Solutions served PP Savani University on student admissions and achieved 350+ admissions through digital and offline marketing strategies.';
  const withProof = ['/', '/about', '/work', '/services/education-marketing', '/services/seo-lead-generation', '/services/social-media', '/industries/education'];
  for (const [path, h] of html) {
    const has = h.includes('id="proof-of-work"');
    assert.equal(has, withProof.includes(path), `${path} proof block`);
    if (has) { assert.ok(plain(h).includes(stmt), path); assert.ok(h.includes('Confirm written permission to name PP Savani University')); assert.ok(h.includes('Talk to us about admissions')); }
  }
  assert.ok(html.get('/')!.includes('We have worked across almost every business domain and bring that experience to each new project.'));
});

test('contact details come only from settings', () => {
  const all = [...html.values()].join('\n');
  const phones = new Set([...all.matchAll(/tel:(\+?\d+)/g)].map((m) => m[1]));
  assert.deepEqual([...phones], [settings.phoneTel]);
  const waNums = new Set([...all.matchAll(/wa\.me\/(\d+)/g)].map((m) => m[1]));
  assert.deepEqual([...waNums], [settings.whatsapp]);
  const mails = new Set([...all.matchAll(/mailto:([^"]+)/g)].map((m) => m[1]));
  assert.deepEqual([...mails], [settings.email]);
  assert.ok(!/"sameAs"/.test(all), 'no sameAs while no profiles are confirmed');
});

test('images: alt, width, height; hero is the only fetchpriority=high; others lazy', () => {
  for (const [path, h] of html) {
    const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    for (const i of imgs) { assert.match(i, /\salt="[^"]+"/, `${path} alt`); assert.match(i, /\swidth="\d+"/); assert.match(i, /\sheight="\d+"/); }
    const hi = imgs.filter((i) => i.includes('fetchpriority="high"'));
    assert.ok(hi.length <= 1, `${path}: ${hi.length} high-priority images`);
    for (const i of imgs) if (!i.includes('fetchpriority') && !i.includes('brand/logo.webp"')) assert.ok(i.includes('loading="lazy"'), `${path}: ${i.slice(0, 80)}`);
    for (const m of h.matchAll(/(?:src|srcset)="(\/images\/[^" ]+)/g)) assert.ok(existsSync(join(root, 'public', m[1])), `${path}: missing ${m[1]}`);
  }
});

test('internal links resolve to real pages or files', () => {
  for (const [path, h] of html) {
    for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) {
      const t = m[1];
      if (t === '/' || known.has(t) || existsSync(join(root, 'public', t))) continue;
      assert.fail(`${path}: broken link ${t}`);
    }
  }
});

test('footer has all-services and industries blocks plus back to top; breadcrumbs on inner pages', () => {
  for (const [path, h] of html) {
    assert.ok(h.includes('aria-label="All services"') && h.includes('aria-label="Industries we serve"'), path);
    assert.ok(h.includes('href="#top"'), path);
    if (path !== '/' && path !== '/404') assert.ok(h.includes('aria-label="Breadcrumb"'), `${path} breadcrumb`);
  }
});

test('Google verification slot is empty by default', () => {
  assert.equal(settings.GOOGLE_SITE_VERIFICATION, process.env.GOOGLE_SITE_VERIFICATION ?? '');
  if (!settings.GOOGLE_SITE_VERIFICATION) assert.ok(![...html.values()].some((h) => h.includes('google-site-verification')));
});

test('sitemap list matches indexable pages', () => {
  assert.equal(indexable.length, pages.length - 1);
  for (const p of indexable) assert.match(p.lastmod, /^\d{4}-\d{2}-\d{2}$/);
});
