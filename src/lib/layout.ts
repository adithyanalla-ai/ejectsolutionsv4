import type { IconName } from '../content/services.ts';
import { services } from '../content/services.ts';
import { industries } from '../content/landing.ts';
import { proof } from '../content/site.ts';
import { settings, addressLine } from './db.ts';
import { esc, jsonLd } from './html.ts';

export type Crumb = { name: string; path: string };

export type Page = {
  path: string; // "/" or "/services/x"
  title: string;
  description: string;
  /** Root-relative image path for og:image, e.g. /images/og/seo-lead-generation.jpg */
  ogImage: string;
  ogType?: 'website' | 'article';
  crumbs?: Crumb[];
  ld?: object[];
  main: string;
  lastmod: string;
  noindex?: boolean;
  /** Extra files: paths of preloaded hero images. */
  preload?: string;
};

export const abs = (path: string): string => settings.siteUrl + path;
/** Phone, email and (optionally) address as separate stacked list items. */
export const contactList = (withAddress: boolean): string =>
  `<ul class="contact-list"><li><a href="tel:${settings.phoneTel}">${esc(settings.phoneDisplay)}</a></li><li><a class="mail" href="mailto:${settings.email}">${esc(settings.email)}</a></li>${withAddress ? `<li class="addr">${esc(addressLine)}</li>` : ''}</ul>`;

export const waLink = (text: string): string => `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`;

const P: Record<IconName, string> = {
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.500 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  megaphone: '<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6"/><circle cx="17" cy="9" r="2.500"/><path d="M17 14c2.500 0 4 2 4 5"/>',
  book: '<path d="M4 5c3-1 6-1 8 1v14c-2-2-5-2-8-1z"/><path d="M20 5c-3-1-6-1-8 1v14c2-2 5-2 8-1z"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.500V16c3 2.500 9 2.500 12 0v-4.500"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.500 0l3-3a4 4 0 0 0-5.500-5.500L12 7"/><path d="M14 10a4 4 0 0 0-5.500 0l-3 3a4 4 0 0 0 5.500 5.500L12 17"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  store: '<path d="M4 9 5.500 4h13L20 9"/><path d="M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0"/><path d="M5 11v9h14v-9M10 20v-5h4v5"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>',
};

export const icon = (name: IconName): string =>
  `<svg class="ico" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name]}</svg>`;

const GFONTS = 'https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap';

const orgNode = () => ({
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: settings.name,
  url: abs('/'),
  slogan: settings.tagline,
  description: `${settings.name} is a Hyderabad-based company offering AI and WhatsApp automation, SEO and lead generation, websites, custom software, data protection, social media marketing, HR solutions, research and internship programmes and education marketing. ${proof.statement}`,
  logo: { '@type': 'ImageObject', url: abs('/brand/logo.webp') },
  email: settings.email,
  telephone: settings.phoneTel,
  address: postal(),
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: settings.phoneTel, email: settings.email, areaServed: 'IN' }],
  ...(settings.sameAs.length ? { sameAs: settings.sameAs } : {}),
});

const postal = () => ({
  '@type': 'PostalAddress',
  streetAddress: settings.address.street,
  addressLocality: settings.address.locality,
  addressRegion: settings.address.region,
  postalCode: settings.address.postalCode,
  addressCountry: settings.address.country,
});

export const localBusinessNode = () => ({
  '@type': 'ProfessionalService',
  '@id': abs('/#localbusiness'),
  name: settings.name,
  url: abs('/'),
  image: abs('/images/og/hero.jpg'),
  logo: abs('/brand/logo.webp'),
  telephone: settings.phoneTel,
  email: settings.email,
  address: postal(),
  areaServed: [{ '@type': 'City', name: 'Hyderabad' }, { '@type': 'Country', name: 'India' }],
  parentOrganization: { '@id': abs('/#organization') },
  ...(settings.sameAs.length ? { sameAs: settings.sameAs } : {}),
});

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const breadcrumbHtml = (crumbs: Crumb[]): string =>
  `<nav class="wrap crumbs" aria-label="Breadcrumb"><ol>${crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.path}">${esc(c.name)}</a></li>`))
    .join('')}</ol></nav>`;

const head = (p: Page): string => {
  const url = abs(p.path === '/' ? '/' : p.path);
  const img = abs(p.ogImage);
  const t = esc(p.title), d = esc(p.description);
  const org = { '@context': 'https://schema.org', ...orgNode() };
  const lb = { '@context': 'https://schema.org', ...localBusinessNode() };
  const showLb = ['/', '/about', '/contact', '/hyderabad-and-india'].includes(p.path);
  return `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t}</title><meta name="description" content="${d}">
<link rel="canonical" href="${url}">${p.noindex ? '<meta name="robots" content="noindex">' : ''}
${settings.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${esc(settings.GOOGLE_SITE_VERIFICATION)}">\n` : ''}<meta name="theme-color" content="#FFC914">
<meta property="og:site_name" content="${esc(settings.name)}"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${url}"><meta property="og:type" content="${p.ogType ?? 'website'}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${t}"><meta name="twitter:description" content="${d}"><meta name="twitter:image" content="${img}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preload" as="style" href="${GFONTS}"><link rel="stylesheet" href="${GFONTS}"><link rel="preload" as="style" href="/styles.css"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/motion.css"><script src="/boot.js"></script>${p.preload ? `<link rel="preload" as="image" href="${p.preload}" fetchpriority="high">` : ''}<link rel="icon" href="/brand/logo.webp">
${jsonLd(org)}${showLb ? jsonLd(lb) : ''}${(p.ld ?? []).map(jsonLd).join('')}${p.crumbs && p.crumbs.length > 1 ? jsonLd(breadcrumbLd(p.crumbs)) : ''}
<script src="/app.js" defer></script><script src="/motion.js" defer></script></head>`;
};

const nav = (): string => `<nav id="nav" aria-label="Main"><button class="nav-close" type="button" aria-label="Close menu">Close <span aria-hidden="true">✕</span></button><a href="/">Home</a>
<details class="mega"><summary>Services</summary><div class="panel">${services
  .map((s) => `<a href="/services/${s.slug}"><b>${esc(s.name)}</b><small>${esc(s.promise)}</small></a>`)
  .join('')}<a href="/services"><b>All services →</b></a><a href="/solutions"><b>Solution finder →</b></a></div></details>
<details><summary>Industries</summary><div class="panel one">${industries.map((i) => `<a href="/industries/${i.slug}">${esc(i.name)}</a>`).join('')}<a href="/hyderabad-and-india">Hyderabad and across India</a><a href="/industries"><b>All industries →</b></a></div></details>
<a href="/work">Our Work</a><a href="/about">About Us</a><a href="/blog">Resources</a><a href="/contact">Contact</a><a class="btn" href="/start">Let's Solve It</a></nav>`;

const header = (): string => `<header><div class="wrap bar"><a href="/" class="brand"><img src="/brand/logo.webp" alt="Eject Solutions – You Reveal, We Resolve" width="116" height="56"></a>
<button class="burger" aria-controls="nav" aria-expanded="false">Menu ☰</button>
${nav()}</div></header>`;

const footer = (): string => `<footer><div class="wrap foot"><div class="fbrand"><img src="/brand/logo.webp" alt="Eject Solutions" width="116" height="56" loading="lazy"><p><b>${esc(settings.tagline)}</b></p><p>Technology, automation, marketing, software, security, people and research solutions from Hyderabad.</p>
<address>${contactList(true)}</address></div>
<nav aria-label="All services"><h2>All services</h2><ul>${services.map((s) => `<li><a href="/services/${s.slug}">${esc(s.name)}</a></li>`).join('')}</ul></nav>
<nav aria-label="Industries we serve"><h2>Industries we serve</h2><ul>${industries.map((i) => `<li><a href="/industries/${i.slug}">${esc(i.name)}</a></li>`).join('')}<li><a href="/hyderabad-and-india">Hyderabad and across India</a></li></ul></nav>
<nav aria-label="Explore"><h2>Explore</h2><ul><li><a href="/about">About Us</a></li><li><a href="/work">Our Work</a></li><li><a href="/blog">Resources</a></li><li><a href="/solutions">Solution Finder</a></li><li><a href="/assessment">Readiness Assessment</a></li><li><a href="/start">Project Brief</a></li><li><a href="/careers">Careers</a></li><li><a href="/internships">Internship Applications</a></li><li><a href="/research">Research Enquiries</a></li><li><a href="/contact">Contact</a></li><li><a href="/privacy">Privacy Policy</a></li><li><a href="/terms">Terms and Conditions</a></li><li><button class="link" data-cookie type="button">Cookie preferences</button></li></ul></nav></div>
<div class="wrap foot-tagline" aria-hidden="true"><span data-rv="up" style="--i:0">You Reveal.</span> <span data-rv="up" style="--i:2">We Resolve.</span></div>
<div class="wrap closing"><p>Technology made meaningful. Growth made possible.</p><p class="small">© 2026 ${esc(settings.name)} · <a href="#top">Back to top ↑</a></p></div></footer>
<a class="wa-sticky" href="${waLink('Hello Eject Solutions, I would like to discuss my business.')}" rel="noopener">${icon('chat')}<span>WhatsApp us</span><span class="more-label" aria-hidden="true">· chat now</span></a>
<div class="cookie" hidden><p>Allow analytics cookies? The site works without them.</p><button class="btn" data-consent="yes" type="button">Allow</button><button class="btn ghost" data-consent="no" type="button">Decline</button></div>`;

export const render = (p: Page): string =>
  `${head(p)}<body id="top" data-static="1" data-wa="${settings.whatsapp}" data-ga="${esc(settings.gaId)}" data-pixel="${esc(settings.pixelId)}">
<a class="skip" href="#main">Skip to content</a>
${header()}
<main id="main">${p.crumbs && p.crumbs.length > 1 ? breadcrumbHtml(p.crumbs) : ''}${p.main}</main>
${footer()}
</body></html>
`;
