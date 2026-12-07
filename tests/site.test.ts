import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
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

test('motion: boot script is synchronous in <head>, motion.css linked, no inline scripts except JSON-LD', () => {
  for (const [path, h] of html) {
    const head = h.slice(0, h.indexOf('</head>'));
    assert.ok(head.includes('<link rel="stylesheet" href="/motion.css">'), `${path} motion.css`);
    assert.ok(head.includes('<script src="/boot.js"></script>'), `${path} boot.js sync in head`);
    assert.ok(h.includes('<script src="/motion.js" defer></script>'), `${path} motion.js deferred`);
    for (const m of h.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)) assert.ok(/application\/ld\+json/.test(m[1]), `${path} inline script`);
  }
});

test('motion: hidden initial states exist only behind JS/motion classes', () => {
  const css = readFileSync(join(root, 'public/motion.css'), 'utf8').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
  const allowed = /\.motion|details|header::before|\.dot|\.wa-sticky|\.path|\.rm-big|\.sc-/;
  for (const m of css.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) {
    if (!/(^|[;\s])opacity:0(?![.\d])|visibility:hidden/.test(m[2])) continue;
    assert.ok(allowed.test(m[1]), `ungated hidden state: ${m[1].trim()}`);
  }
  assert.ok(/prefers-reduced-motion:\s*reduce/.test(css));
});

test('motion: 350+ is in the static HTML of the proof counter and JS stays under 60 KB gzipped', () => {
  for (const p of ['/', '/about', '/services/education-marketing']) {
    assert.ok(/<span class="bignum" data-count="350"><span class="n">350\+<\/span><\/span>/.test(html.get(p)!), p);
  }
  let total = 0;
  for (const f of ['boot.js', 'app.js', 'motion.js']) total += gzipSync(readFileSync(join(root, 'public', f))).length;
  assert.ok(total < 60 * 1024, `JS gzip ${total}`);
  for (const [path, h] of html) { const i = h.indexOf('id="proof-of-work"'); if (i > -1) assert.ok(!/\bverified\b/i.test(plain(h.slice(i, h.indexOf('</section>', i)))), `${path} must not call the proof verified`); }
});

test('motion: fonts stay Poppins 600/700 only in the motion layer', () => {
  const css = readFileSync(join(root, 'public/motion.css'), 'utf8');
  for (const m of css.matchAll(/font-weight:\s*(\d+)/g)) assert.ok(['600', '700'].includes(m[1]), `weight ${m[1]}`);
  assert.ok(!/font-family:(?!var\(--font\))/.test(css.replace(/font-family:var\(--font\)/g, '')) );
});

test('mobile: drawer has a close button, hero eyebrow cannot wrap, scroll effects are not gated by screen width', () => {
  for (const [path, h] of html) assert.ok(/<nav id="nav"[^>]*><button class="nav-close"/.test(h), `${path} drawer close button`);
  const css = readFileSync(join(root, 'public/styles.css'), 'utf8') + readFileSync(join(root, 'public/motion.css'), 'utf8');
  assert.ok(/\.eyebrow\{[^}]*white-space:nowrap/.test(css), 'eyebrow nowrap');
  assert.ok(/env\(safe-area-inset-bottom/.test(css), 'safe-area padding for the WhatsApp pill');
  const js = readFileSync(join(root, 'public/motion.js'), 'utf8');
  assert.ok(!/if \(innerWidth\s*<\s*\d+\)\s*return/.test(js), 'no width gate that disables showcase, roadmap or Eject Path');
  assert.ok(/\.motion \.hero-home \.tags li\{[^}]*chip-float/.test(css), 'hero loops live under .motion, which boot.js never sets for reduced motion');
  const home = html.get('/')!;
  assert.equal((home.match(/class="sc-item/g) || []).length, 9, 'nine service cards stay in the HTML');
});

test('contact details are stacked list items, never links run together', () => {
  for (const [path, h] of html) {
    assert.ok(!/contact-links/.test(h), `${path} old inline contact markup`);
    assert.ok(/<footer>[\s\S]*<ul class="contact-list"><li><a href="tel:[^"]+">[^<]+<\/a><\/li><li><a class="mail" href="mailto:[^"]+">[^<]+<\/a><\/li><li class="addr">/.test(h), `${path} footer contact list`);
  }
  assert.ok(html.get('/contact')!.includes(`href="mailto:${settings.email}"`));
});

test('home hero: one-line proof wording, all four chips stay in the HTML', () => {
  const h = html.get('/')!;
  assert.ok(h.includes('<p class="hero-proof">350+ admissions delivered for PP Savani University</p>'));
  for (const t of ['Based in Hyderabad', 'Working across India', 'Technology, marketing and people', 'Plain-language reporting']) assert.ok(h.includes(t), t);
});

test('hero buttons carry the full label in aria-label and a short label for phones', () => {
  const h = html.get('/')!;
  assert.ok(h.includes('aria-label="Let&#39;s Solve Your Challenge"') || h.includes("aria-label=\"Let's Solve Your Challenge\""));
  assert.ok(h.includes('<span class="btn-short" aria-hidden="true">Get Started</span>'));
  assert.ok(h.includes('aria-label="Explore Our Solutions"'));
});

test('hero chips: one wrapper inside the photo container, full text kept for every chip', () => {
  const h = html.get('/')!;
  const m = h.match(/<div class="hero-photo">([\s\S]*?)<\/div><\/div><\/div><\/section>/);
  assert.ok(m && /<ul class="tags hero-chips">/.test(m[1]), 'chips inside .hero-photo');
  for (const t of ['Based in Hyderabad', 'Working across India', 'Technology, marketing and people', 'Plain-language reporting']) assert.ok(h.includes(`<span class="c-long">${t}</span>`), t);
});
