import { serviceArt } from './art.ts';
import { articles, articleBySlug } from '../content/articles.ts';
import type { Article } from '../content/articles.ts';
import { industries, hyderabadPage } from '../content/landing.ts';
import type { Landing } from '../content/landing.ts';
import { services, serviceBySlug } from '../content/services.ts';
import type { Service } from '../content/services.ts';
import {
  aboutStory, beforeAfter, budgetOptions, challenges, domains, experienceLine, finderFirstSteps, finderNeeds,
  homeFaqs, proof, timeline, timelineOptions, why,
} from '../content/site.ts';
import { settings, addressLine } from './db.ts';
import { esc, fmtDate, inline, md, plain, words } from './html.ts';
import { abs, breadcrumbHtml, contactList, icon, localBusinessNode, waLink } from './layout.ts';
import type { Crumb, Page } from './layout.ts';

const og = (img: string) => `/images/og/${img}.jpg`;

/* ---------- components ---------- */

type PhotoOpts = { hero?: boolean; caption?: string; tall?: boolean };
export const photo = (img: string, alt: string, o: PhotoOpts = {}): string => {
  const h = img === 'hero' ? 1080 : 813;
  const attrs = o.hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<figure class="shot${o.tall ? ' tall' : ''}"><img src="/images/${img}.webp" srcset="/images/${img}-720.webp 720w, /images/${img}.webp 1440w" sizes="(max-width: 900px) 100vw, 50vw" alt="${esc(alt)}" width="1440" height="${h}" ${attrs}>${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ''}</figure>`;
};

/** Button link with a full label and a short one for narrow screens. aria-label always carries the full text. */
const btnA = (cls: string, href: string, long: string, short: string): string =>
  `<a class="${cls}" href="${href}" aria-label="${esc(long)}"><span class="btn-long">${esc(long)}</span><span class="btn-short" aria-hidden="true">${esc(short)}</span></a>`;

const sec = (cls: string, inner: string, id = '', label = ''): string =>
  `<section class="${cls}"${id ? ` id="${id}"` : ''}${label ? ` aria-label="${esc(label)}"` : ''}><div class="wrap reveal">${inner}</div></section>`;
const heading = (h2: string, lead = ''): string => `<div class="head"><h2>${esc(h2)}</h2>${lead ? `<p class="lead">${inline(lead)}</p>` : ''}</div>`;

const faqBlock = (faqs: [string, string][], title = 'Frequently asked questions'): string =>
  sec('soft', `${heading(title)}<div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${inline(a)}</p></details>`).join('')}</div>`, 'faq');
const faqLd = (faqs: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

const serviceCard = (s: Service): string =>
  `<article class="card tile ${s.tint}">${photo(s.image, s.alt)}<h3>${esc(s.promise)}</h3><p class="name">${esc(s.name)}</p><p>${esc(s.summary)}</p><ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul><p class="more-row"><a class="more" href="/services/${s.slug}">Explore ${esc(s.name)}&nbsp;<span class="arr" aria-hidden="true">→</span></a></p></article>`;
const showcase = (list: Service[]): string =>
  `<div class="showcase"><div class="sc-stage" aria-hidden="true">${list.map((s, i) => `<div class="sc-panel${i ? '' : ' on'}" data-i="${i}">${photo(s.image, s.alt)}</div>`).join('')}<div class="sc-count"><span class="sc-col">${list.map((_, i) => `<b>0${i + 1}</b>`).join('')}</span></div></div>` +
  `<ol class="sc-list">${list.map((s, i) => `<li class="sc-item${i ? '' : ' on'}" data-i="${i}"><div class="sc-photo">${photo(s.image, s.alt)}</div><div><span class="sc-num">0${i + 1}</span><h3>${esc(s.promise)}</h3><p class="name">${esc(s.name)}</p><p>${esc(s.summary)}</p><ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul><p class="more-row"><a class="more" href="/services/${s.slug}">Explore ${esc(s.name)}&nbsp;<span class="arr" aria-hidden="true">→</span></a></p></div><div class="sc-art">${serviceArt(s.slug)}</div></li>`).join('')}</ol></div>`;
const serviceGrid = (list: Service[]): string => `<div class="cards">${list.map(serviceCard).join('')}</div>`;

const readMins = (a: Article) => Math.max(1, Math.round(words(plain(md(a.body))) / 200));
const articleCard = (a: Article): string =>
  `<article class="card post" data-search="${esc((a.title + ' ' + a.description + ' ' + a.category).toLowerCase())}">${photo(a.image, a.alt)}<p class="meta"><span class="chip">${esc(a.category)}</span> <time datetime="${a.date}">${fmtDate(a.date)}</time> · ${readMins(a)} min read</p><h3><a href="/blog/${a.slug}">${esc(a.title)}</a></h3><p>${esc(a.description)}</p><p class="more-row"><a class="more" href="/blog/${a.slug}">Read the article<span class="sr">: ${esc(a.title)}</span>&nbsp;<span class="arr" aria-hidden="true">→</span></a></p></article>`;

const relatedBlocks = (svc: string[], arts: string[]): string =>
  sec('', `${heading('Related services')}${serviceGrid(svc.map(serviceBySlug))}`, 'related') +
  sec('soft', `${heading('Helpful reading')}<div class="cards two">${arts.map((s) => articleCard(articleBySlug(s))).join('')}</div>`, 'reading');

const ctaBand = (title: string, text: string, wa: string, formLabel = 'Send an enquiry', formHref = '/contact', formShort = formLabel === 'Send an enquiry' ? 'Enquiry' : 'Solution finder'): string =>
  `<section class="yellow cta"><div class="wrap reveal"><div class="split"><div><h2 class="huge">${esc(title)}</h2><p>${esc(text)}</p></div><p class="btn-row row">${btnA('btn dark', waLink(wa), 'Message us on WhatsApp', 'WhatsApp us')}${btnA('btn ghost', formHref, formLabel, formShort)}</p></div></div></section>`;

export const proofBlock = (): string =>
  sec('cream proof', `<!-- Confirm written permission to name PP Savani University and keep supporting records (admission data, campaign reports) before publishing. -->
${heading('Proof of work', proof.statement)}<div class="proof-hero"><div class="bigstat" aria-hidden="true"><span class="bignum" data-count="350"><span class="n">350+</span></span><span class="biglabel">admissions<br>PP Savani University</span></div><ul class="proofgrid">${([['The challenge', proof.challenge], ['The approach', proof.approach], ['The outcome', proof.outcome]] as const).map(([k, v], i) => `<li data-rv="up" style="--i:${i}"><span class="k">${k}</span><b>${esc(v)}</b></li>`).join('')}</ul></div><p class="btn-row row"><a class="btn" href="${waLink(proof.waText)}">${esc(proof.button)}</a></p><p class="fine note">${esc(proof.note)}</p>`, 'proof-of-work');

export const domainsStrip = (): string =>
  sec('', `${heading('Experience across domains', experienceLine)}<ul class="chips">${domains.map((d) => `<li>${d.href ? `<a class="chip" href="${d.href}">${esc(d.name)}</a>` : `<span class="chip">${esc(d.name)}</span>`}</li>`).join('')}</ul><p class="fine">This describes our experience, not a client list.</p>`, 'domains');

const hero = (o: { eyebrow: string; h1: string; lead: string; img: string; alt: string; waText: string; how?: string; tint?: string }): string =>
  `<section class="hero ${o.tint ?? 'cream'}"><div class="wrap split"><div><p class="eyebrow">${esc(o.eyebrow)}</p><h1>${esc(o.h1)}</h1><p class="lead">${esc(o.lead)}</p><p class="btn-row row">${btnA('btn', waLink(o.waText), 'Chat on WhatsApp', 'WhatsApp')}${btnA('btn ghost', o.how ?? '#how', 'See how it works', 'How it works')}</p></div>${photo(o.img, o.alt, { hero: true })}</div></section>`;

const aside = (wa: string): string =>
  `<aside class="aside card" aria-label="Talk to us"><h3>Talk to us</h3><p>Tell us what you are working on and we will suggest a sensible first step.</p><p class="btn-row row">${btnA('btn', waLink(wa), 'Chat on WhatsApp', 'WhatsApp')}${btnA('btn ghost', '/contact', 'Send an enquiry', 'Enquiry')}</p><div class="fine">${contactList(false)}</div></aside>`;

const steps = (list: [string, string][]): string => `<ol class="steps">${list.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`;

/* ---------- forms ---------- */

const servicesFieldset = (): string =>
  `<fieldset><legend>Services required</legend>${services.map((s) => `<label class="check"><input type="checkbox" name="services" value="${esc(s.name)}"> <span>${esc(s.name)}</span></label>`).join('')}</fieldset>`;
const sel = (name: string, label: string, opts: string[]) => `<label>${label}<select name="${name}">${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const field = (name: string, label: string, type = 'text', req = true, auto = '') =>
  `<label>${label}<input name="${name}" type="${type}"${req ? ' required' : ''} maxlength="200"${auto ? ` autocomplete="${auto}"` : ''}></label>`;
const area = (name: string, label: string, req = true) => `<label>${label}<textarea name="${name}" rows="4" maxlength="3000"${req ? ' required' : ''}></textarea></label>`;
const consent = `<label class="check"><input type="checkbox" name="privacy" value="yes" required> <span>I have read the <a href="/privacy">privacy notice</a> and agree to be contacted.</span></label>
<label class="hp" aria-hidden="true">Leave empty<input name="website" tabindex="-1" autocomplete="off"></label>`;
const status = `<p class="status" role="status" aria-live="polite"></p>`;
const contactFields = `${field('name', 'Full name', 'text', true, 'name')}${field('email', 'Email', 'email', true, 'email')}${field('phone', 'Phone number', 'tel', true, 'tel')}`;

const shortForm = (source: string, label: string, cta: string) =>
  `<form class="form" data-form method="post" action="/api/lead"><input type="hidden" name="source" value="${source}">${contactFields}${area('message', label)}${consent}<button class="btn" type="submit">${cta}</button>${status}</form>`;
const fullForm = (source: string) =>
  `<form class="form" data-form method="post" action="/api/lead"><input type="hidden" name="source" value="${source}">${contactFields}${field('business', 'Business name', 'text', false)}${servicesFieldset()}${area('message', 'Business challenge')}
${sel('budget', 'Budget range', budgetOptions)}${sel('timeline', 'Project timeline', timelineOptions)}${sel('preference', 'Contact preference', ['Phone', 'Email', 'WhatsApp'])}${consent}<button class="btn" type="submit">Send enquiry</button>${status}</form>`;
const applyForm = (role: string) =>
  `<form class="form" data-form method="post" action="/api/application" enctype="multipart/form-data"><input type="hidden" name="role" value="${role}">${contactFields}${area('skills', 'Skills')}${area('experience', 'Experience', false)}
<p>After WhatsApp opens, attach your resume in the chat before or after sending.</p>${consent}<button class="btn" type="submit">Send application</button>${status}</form>`;


/** Before/after illustration: disconnected sheets, cards and chat bubbles that drift into one connected set of nodes. No names, no numbers. */
const baArt = (): string => {
  const card = '<rect x="-50" y="-32" width="100" height="64" rx="12"/><circle cx="-28" cy="-8" r="8" class="y"/><path d="M-12 -12h46M-12 0h30M-34 14h68"/>';
  const sheet = '<rect x="-50" y="-32" width="100" height="64" rx="8"/><path d="M-50 -12h100M-50 8h100M-16 -32v64M18 -32v64"/><rect x="-50" y="-32" width="100" height="20" rx="8" class="y"/>';
  const bubble = '<path d="M-50 -26a10 10 0 0 1 10-10h80a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10h-52l-18 16v-16h-10a10 10 0 0 1-10-10z"/><path d="M-32 -16h50M-32 -2h30"/>';
  const items = [card, sheet, bubble, card, sheet, bubble];
  const after = [[110, 70], [110, 210], [320, 36], [320, 244], [530, 70], [530, 210]];
  const lines = after.map(([x, y], i) => `<path class="cn" pathLength="1" style="--i:${i}" d="M320 140L${x} ${y}"/>`).join('');
  return `<g class="lines">${lines}</g>${items.map((it, i) => `<g class="it i${i + 1}"><g class="sh">${it}</g></g>`).join('')}<g transform="translate(320 140)"><g class="hub"><circle r="26"/><circle r="9" class="d"/></g></g>`;
};

/* ---------- page builders ---------- */

const D = settings.lastmod;
const homeCrumb: Crumb = { name: 'Home', path: '/' };

const servicePage = (s: Service): Page => {
  const crumbs = [homeCrumb, { name: 'Services', path: '/services' }, { name: s.name, path: `/services/${s.slug}` }];
  const wa = `Hello Eject Solutions, I am interested in ${s.name}.`;
  const main =
    hero({ eyebrow: s.name, h1: s.h1, lead: s.promise + ' ' + s.summary, img: s.image, alt: s.alt, waText: wa, tint: s.tint }) +
    `<section class="glance" aria-label="At a glance"><div class="wrap"><ul class="tiles4">${s.includes.slice(0, 4).map(([t, , ic]) => `<li>${icon(ic)}<b>${esc(t)}</b></li>`).join('')}</ul></div></section>` +
    sec('', `<div class="intro"><div class="prose"><h2>What to expect from our ${esc(s.name)} service</h2>${md(s.intro)}</div>${aside(wa)}</div>`, 'overview') +
    sec('soft', `${heading('What is included')}<div class="cards three">${s.includes.map(([t, d, ic]) => `<div class="card feat">${icon(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`, 'included') +
    sec('', `<div class="two"><div class="card col" id="how"><h2>How we work</h2>${steps(s.steps)}</div><div class="card col"><h2>Who it is for</h2><ul class="ticklist">${s.who.map((w) => `<li>${esc(w)}</li>`).join('')}</ul><p class="btn-row row">${btnA('btn', waLink(wa), 'Chat on WhatsApp', 'WhatsApp')}${btnA('btn ghost', `/contact?service=${s.slug}`, 'Send an enquiry', 'Enquiry')}</p></div></div>`) +
    (s.proof ? proofBlock() : '') +
    domainsStrip() +
    faqBlock(s.faqs, `${s.name}: frequently asked questions`) +
    relatedBlocks(s.related, s.articles) +
    ctaBand(`Ready to talk about ${s.name}?`, 'Tell us where you are today. We will reply with questions and a sensible first step.', wa);
  return {
    path: `/services/${s.slug}`, title: s.title, description: s.description, ogImage: og(s.image), crumbs, main, lastmod: D,
    ld: [
      {
        '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, url: abs(`/services/${s.slug}`),
        description: s.description + (s.proof ? ' ' + proof.statement : ''), image: abs(og(s.image)),
        provider: { '@id': abs('/#organization') },
        areaServed: [{ '@type': 'City', name: 'Hyderabad' }, { '@type': 'Country', name: 'India' }],
      },
      faqLd(s.faqs),
    ],
  };
};

const landingPage = (l: Landing): Page => {
  const crumbs = [homeCrumb, { name: 'Industries', path: '/industries' }, { name: l.name, path: `/industries/${l.slug}` }];
  const wa = `Hello Eject Solutions, I would like to talk about marketing for ${l.name.toLowerCase()}.`;
  const main =
    hero({ eyebrow: `Industries · ${l.name}`, h1: l.h1, lead: l.lead, img: l.image, alt: l.alt, waText: wa, how: '#moments', tint: l.tint }) +
    sec('', `<div class="intro"><div class="prose">${md(l.intro)}</div>${aside(wa)}</div>`, 'overview') +
    sec('soft', `${heading(l.momentsTitle)}<div class="cards three">${l.moments.map(([t, d], i) => `<div class="card feat"><span class="num">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`, 'moments') +
    sec('', `<div class="two"><div class="card col"><h2>${esc(l.planTitle)}</h2>${steps(l.plan)}</div><div class="card col"><h2>${esc(l.watchTitle)}</h2><ul class="ticklist">${l.watch.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></div></div>`) +
    (l.proof ? proofBlock() : '') +
    domainsStrip() +
    faqBlock(l.faqs) +
    relatedBlocks(l.services, l.articles) +
    ctaBand(`Talk to us about ${l.name.toLowerCase()}`, 'Tell us about your organisation and what you want to improve.', wa);
  return {
    path: `/industries/${l.slug}`, title: l.title, description: l.description, ogImage: og(l.image), crumbs, main, lastmod: D,
    ld: [faqLd(l.faqs)],
  };
};

const hyderabadPageBuild = (): Page => {
  const h = hyderabadPage;
  const crumbs = [homeCrumb, { name: 'Hyderabad and across India', path: `/${h.slug}` }];
  const wa = 'Hello Eject Solutions, I would like to discuss a project.';
  const main =
    hero({ eyebrow: 'Where we work', h1: h.h1, lead: h.lead, img: h.image, alt: h.alt, waText: wa, how: '#overview' }) +
    sec('', `<div class="intro"><div class="prose" id="overview">${md(h.intro)}</div>${aside(wa)}</div>`) +
    sec('soft', `${heading('Our address')}<p><b>${esc(settings.name)}</b><br>${esc(addressLine)}</p><p class="fine">Please contact us before visiting so we can arrange a time.</p>`) +
    domainsStrip() +
    faqBlock(h.faqs) +
    relatedBlocks(h.services, h.articles) +
    ctaBand('Tell us what you need', 'We reply on WhatsApp, by phone and by email.', wa);
  return { path: `/${h.slug}`, title: h.title, description: h.description, ogImage: og(h.image), crumbs, main, lastmod: D, ld: [faqLd(h.faqs)] };
};

const articlePage = (a: Article): Page => {
  const crumbs = [homeCrumb, { name: 'Resources', path: '/blog' }, { name: a.title, path: `/blog/${a.slug}` }];
  const wa = `Hello Eject Solutions, I read your article "${a.title}" and would like to talk.`;
  const more = articles.filter((x) => x.slug !== a.slug);
  const idx = articles.findIndex((x) => x.slug === a.slug);
  const next = [more[idx % more.length], more[(idx + 1) % more.length]];
  const main =
    `<article class="wrap post-page"><header class="post-head"><p class="eyebrow">${esc(a.category)}</p><h1>${esc(a.title)}</h1><p class="byline">By ${esc(settings.name)} · <time datetime="${a.date}">${fmtDate(a.date)}</time> · ${readMins(a)} min read</p></header>${photo(a.image, a.alt, { hero: true })}<div class="prose">${md(a.body)}</div>
<aside class="card cta-box"><h2>Want to talk this through?</h2><p>We are a Hyderabad-based team. Tell us what you are working on and we will give you an honest view.</p><p class="btn-row row">${btnA('btn', waLink(wa), 'Chat on WhatsApp', 'WhatsApp')}${btnA('btn ghost', '/contact', 'Send an enquiry', 'Enquiry')}</p></aside></article>` +
    sec('', `${heading('Related services')}${serviceGrid(a.services.map(serviceBySlug))}`) +
    sec('soft', `${heading('More articles')}<div class="cards two">${next.map(articleCard).join('')}</div>`);
  return {
    path: `/blog/${a.slug}`, title: a.seoTitle, description: a.description, ogImage: og(a.image), ogType: 'article', crumbs, main, lastmod: a.date,
    ld: [{
      '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, inLanguage: 'en-IN',
      datePublished: a.date, dateModified: a.date, image: abs(og(a.image)), mainEntityOfPage: abs(`/blog/${a.slug}`),
      author: { '@type': 'Organization', name: settings.name, url: abs('/') }, publisher: { '@id': abs('/#organization') },
    }],
  };
};

const finderData = () => JSON.stringify(finderNeeds.map(([slug]) => { const s = serviceBySlug(slug); return [slug, s.name, finderFirstSteps[slug], s.summary]; }));

const finderBlock = (): string =>
  `<div class="finder" data-finder="${esc(finderData())}"><div class="fprog-wrap"><progress class="fprog" max="4" value="0" aria-label="Questions answered"></progress><span aria-hidden="true">0 of 4 answered</span></div><form><label>Business type<select name="type">${['Startup', 'Small business', 'Growing enterprise', 'Established organization', 'Individual professional', 'Student or researcher'].map((o) => `<option>${o}</option>`).join('')}</select></label>
<fieldset><legend>Challenges and priorities (pick any)</legend>${finderNeeds.map(([v, t]) => `<label class="check"><input type="checkbox" name="need" value="${v}"> ${t}</label>`).join('')}</fieldset>
${sel('budget', 'Budget range', budgetOptions)}${sel('timeline', 'Desired timeline', timelineOptions)}<button class="btn">Show recommendations</button></form>
<div class="result" aria-live="polite"><p>Your rule-based recommendations will appear here.</p></div></div>`;

const homePage = (): Page => {
  const wa = 'Hello Eject Solutions, I would like to discuss my business.';
  const latest = articles.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const main =
    `<div class="path-zone" data-path><div class="path-rail" aria-hidden="true"><i class="track"></i><i class="fill"></i><b class="cap s"></b><b class="cap e"></b></div><section class="hero hero-home cream"><div class="wrap split"><div class="hero-copy"><p class="eyebrow">Digital marketing, software and automation in Hyderabad</p><h1 class="split-lines"><span class="ln"><span>You bring the challenges.</span></span> <span class="ln"><span>We build the <mark>possibilities.</mark></span></span></h1>
<p class="lead hero-lead">Running a business is complicated enough. Technology shouldn't make it harder. We bring together intelligent automation, powerful software, creative marketing and the right people to help your business move forward with confidence.</p>
<p class="btn-row row hero-cta">${btnA('btn', '/start', "Let's Solve Your Challenge", 'Get Started')}${btnA('btn ghost arrow', '/solutions', 'Explore Our Solutions', 'Our Solutions')}</p><p class="hero-proof">350+ admissions delivered for PP Savani University</p></div>
<div class="hero-stage"><svg class="blobs" viewBox="0 0 560 480" aria-hidden="true" focusable="false"><path class="b1" d="M96 104c58-70 190-82 262-36 76 49 142 36 166 120 22 82-34 126-62 188-34 76-132 104-218 82C146 436 52 388 38 296c-10-66-30-120 58-192z"/><path class="b2" d="M312 20c62-6 118 28 130 80 10 44-26 70-70 70s-96 8-124-30c-30-42-8-114 64-120z"/><circle class="b3" cx="70" cy="410" r="38"/></svg><div class="hero-photo">${photo('hero', 'Three colleagues collaborating around a laptop', { hero: true })}<ul class="tags hero-chips"><li>${icon('pin')}<span class="c-long">Based in Hyderabad</span><span class="c-a" aria-hidden="true">Hyderabad-based</span><span class="c-b" aria-hidden="true">Hyderabad</span></li><li>${icon('link')}<span class="c-long">Working across India</span><span class="c-a" aria-hidden="true">Across India</span><span class="c-b" aria-hidden="true">Across India</span></li><li>${icon('users')}<span class="c-long">Technology, marketing and people</span><span class="c-a" aria-hidden="true">Tech and people</span><span class="c-b" aria-hidden="true">Tech + people</span></li><li>${icon('check')}<span class="c-long">Plain-language reporting</span><span class="c-a" aria-hidden="true">Plain reporting</span><span class="c-b" aria-hidden="true">Plain reports</span></li></ul></div></div></div></section>` +
    `` + sec('soft', `${heading('Sounds familiar?', 'Behind every business challenge is a person trying to make things work better.')}<div class="bubbles">${challenges.map((c, i) => `<details name="challenge" data-rv="up" style="--i:${i}"><summary><span class="hl">“${esc(c.q)}”</span></summary><p>${esc(c.a)}</p><p>${c.services.map((s) => `<a class="chip" href="/services/${s}">${esc(serviceBySlug(s).name)}</a>`).join('')}</p><a class="btn" href="/contact?service=${c.service}">Talk this through</a></details>`).join('')}</div>`, 'challenges') +
    sec('', `${heading('Everything your business needs to move forward.')}${showcase(services)}`, 'services') +
    proofBlock() + domainsStrip() +
    sec('soft', `${heading('Not sure where to start?')}${finderBlock()}`) +
    sec('', `${heading('Imagine a better way to work.', 'A typical shift in how enquiries and follow-up are handled.')}<div class="toggle" data-toggle><button type="button" aria-pressed="true">Before</button><button type="button" aria-pressed="false">With Eject Solutions</button></div>
<div class="ba-grid"><div class="ba"><svg class="ba-art" viewBox="0 0 640 280" aria-hidden="true" focusable="false">${baArt()}</svg><p class="ba-label" aria-live="polite"><span class="b-txt">Everything disconnected.</span><span class="a-txt">Everything connected: enquiries, follow-up, data and reporting in one flow.</span></p></div>
<div class="ba-lists"><ul class="compare before">${beforeAfter.before.map((x) => `<li>${x}</li>`).join('')}</ul><ul class="compare after">${beforeAfter.after.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>`, 'transformation') +
    sec('cream people', `<div class="split"><div class="people-copy"><div class="head"><h2>Real people. Real understanding. Real solutions.</h2></div><p data-rv="up" style="--i:0">Every business has a story, a set of challenges and ambitions for the future. We believe the right solutions begin with understanding those ambitions.</p><p data-rv="up" style="--i:1">We don't believe in technology for the sake of technology. We believe in making work simpler, decisions clearer and growth more achievable.</p><p class="btn-row about-row"><a class="btn ghost" href="/about">About Us</a></p><p class="script"><span data-rv="up" style="--i:2">People first.</span><br><span data-rv="up" style="--i:3">Technology with purpose.</span></p></div><div class="people-photo" data-rv="mask">${photo('brand-story', 'Consultant listening to a business owner', { caption: 'We listen first' })}</div></div>`) +
    sec('', `${heading('From your first conversation to your next breakthrough.')}<div class="roadmap"><div class="rm-visual"><div class="banner">${photo('how-we-work', 'Team arranging notes on a glass wall')}</div><div class="rm-big" aria-hidden="true">${timeline.map(([t], i) => `<span${i ? '' : ' class="on"'}><b>0${i + 1}</b>${t}</span>`).join('')}</div></div><ol class="timeline" data-roadmap>${timeline.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div>`, 'process') +
    sec('soft', `${heading('A partner, not just another service provider.')}<div class="why">${why.map((w, i) => `<div><span>0${i + 1}</span>${w}</div>`).join('')}</div>`) +
    sec('', `${heading('Ideas that help you move forward.')}<div class="cards three">${latest.map(articleCard).join('')}</div><p class="btn-row row"><a class="btn ghost" href="/blog">Read all articles</a></p>`, 'latest') +
    faqBlock(homeFaqs, 'Questions, answered.') +
    `<section class="yellow cta" id="closing"><div class="wrap reveal"><div class="split"><div><p class="tagline-big"><span data-rv="up" style="--i:0">You Reveal.</span> <span data-rv="up" style="--i:2">We Resolve.</span></p><h2 class="huge">Your next breakthrough starts with a conversation.</h2><p>Tell us what's holding your business back. Together, we'll explore what comes next.</p><p class="btn-row row" data-rv="pop" style="--i:4">${btnA('btn dark', '/start', 'You Reveal. We Resolve.', 'Start now')}${btnA('btn ghost', waLink(wa), 'Connect on WhatsApp', 'WhatsApp us')}</p></div>${shortForm('home-cta', 'What is holding your business back?', 'Start the conversation')}</div></div></section></div>`;
  return {
    path: '/', title: 'Eject Solutions: Digital Marketing & Software, Hyderabad',
    description: 'Hyderabad team for WhatsApp automation, SEO, websites, custom software, security, social media, HR and admissions marketing. You Reveal, We Resolve.',
    ogImage: '/images/social-share.jpg', main, lastmod: D,
    ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: settings.name, url: abs('/'), inLanguage: 'en-IN', publisher: { '@id': abs('/#organization') } }, faqLd(homeFaqs)],
  };
};

const simple = (path: string, title: string, description: string, crumbName: string, main: string, extra: Partial<Page> = {}): Page => ({
  path, title, description, ogImage: '/images/social-share.jpg', crumbs: [homeCrumb, { name: crumbName, path }], main, lastmod: D, ...extra,
});

const servicesIndex = (): Page =>
  simple('/services', 'Our Services | Eject Solutions', 'Nine services from a Hyderabad team: WhatsApp automation, SEO, websites, software, security, social media, HR, internships and admissions marketing.', 'All services',
    sec('', `<div class="head"><h1>Nine services for businesses in Hyderabad and across India</h1><p class="lead">Start with one and add others only if they help.</p></div>${serviceGrid(services)}`) +
    domainsStrip() + ctaBand('Not sure which service you need?', 'Use the solution finder or message us, and we will point you to the right starting place.', 'Hello Eject Solutions, I am not sure which service I need.', 'Open the solution finder', '/solutions'));

const industriesIndex = (): Page => {
  const cards = industries.map((l) => `<article class="card tile ind-tile ${l.tint}">${photo(l.image, l.alt)}<h2>${esc(l.name)}</h2><p>${esc(l.card)}</p><p class="more-row"><a class="more" href="/industries/${l.slug}"><span>Marketing for ${esc(l.name.toLowerCase())}</span>&nbsp;<span class="arr" aria-hidden="true">→</span></a></p></article>`).join('');
  const hy = `<article class="card tile cream">${photo('hero', hyderabadPage.alt)}<h2>Hyderabad and across India</h2><p>Where we are based, how we work with local businesses and how we serve teams elsewhere in India.</p><p class="more-row"><a class="more" href="/${hyderabadPage.slug}">Where we work&nbsp;<span class="arr" aria-hidden="true">→</span></a></p></article>`;
  return simple('/industries', 'Industries We Serve | Eject Solutions', 'Digital marketing and software for education, healthcare, real estate, retail, professional services and startups in Hyderabad and across India.', 'Industries',
    sec('', `<div class="head"><h1>Industries we serve</h1><p class="lead">Each sector has its own customers, rules and seasons. Pick yours to see how we would approach it.</p></div><div class="cards">${cards}${hy}</div>`) + domainsStrip());
};

const aboutPage = (): Page => {
  const main =
    sec('', `<div class="head"><h1>People first. Technology with purpose.</h1><p class="lead">Eject Solutions listens before recommending technology.</p></div><div class="two even">${photo('brand-story', 'Consultant listening to a business owner', { caption: 'We listen first' })}${photo('how-we-work', 'Team arranging notes on a glass wall', { caption: 'Then we plan' })}</div>`) +
    sec('soft', `<div class="intro"><div class="prose"><h2>Our story</h2>${md(aboutStory)}</div><aside class="aside card"><h3>Find us</h3><p><b>${esc(settings.name)}</b><br>${esc(addressLine)}</p><div class="fine">${contactList(false)}</div><p class="btn-row row"><a class="btn" href="${waLink('Hello Eject Solutions.')}">Chat on WhatsApp</a></p></aside></div>`) +
    sec('', `${heading('How we think about the work')}<div class="why">${why.map((w, i) => `<div><span>0${i + 1}</span>${w}</div>`).join('')}</div>`) +
    proofBlock() + domainsStrip() +
    sec('soft', `${heading('What we do')}${`<ul class="chips">${services.map((s) => `<li><a class="chip" href="/services/${s.slug}">${esc(s.name)}</a></li>`).join('')}</ul>`}<p>Read how we work in Hyderabad and beyond on our <a href="/${hyderabadPage.slug}">Hyderabad and across India</a> page.</p>`) +
    ctaBand('Start with a conversation', 'Tell us what you are working on.', 'Hello Eject Solutions, I would like to talk about my business.');
  return simple('/about', 'About Eject Solutions | Hyderabad Digital Team', 'About Eject Solutions, a Hyderabad-based team for marketing, software and automation, and its admissions work with PP Savani University.', 'About Eject Solutions', main, { ogImage: og('brand-story') });
};

const workPage = (): Page =>
  simple('/work', 'Our Work | Eject Solutions', 'Proof of work from Eject Solutions: admissions marketing for PP Savani University and the experience we bring across business domains.', 'Our Work',
    sec('', `<div class="head"><h1>Real challenges. Thoughtful solutions.</h1><p class="lead">We share work only where we can describe it accurately. More case summaries will be added once they are approved.</p></div>`) + proofBlock() + domainsStrip());

const blogIndex = (): Page => {
  const list = articles.slice().sort((a, b) => b.date.localeCompare(a.date));
  return simple('/blog', 'Resources & Guides for Businesses | Eject Solutions', 'Practical guides on SEO, WhatsApp automation, websites, data protection, admissions marketing, hiring and internships for Hyderabad businesses.', 'Resources',
    sec('', `<div class="head"><h1>Ideas that help you move forward.</h1><p class="lead">Practical guides from our team. No hype, and no promises that nobody could keep.</p></div>
<div class="search"><label for="blog-search">Search articles</label><input id="blog-search" type="search" placeholder="Try “WhatsApp”, “SEO” or “admissions”" autocomplete="off"></div>
<div class="cards three" id="posts">${list.map(articleCard).join('')}</div>
<div class="card empty" id="blog-empty" hidden><h2>No articles found.</h2><p>Try another word, or look at what we can do for you.</p><ul class="chips">${services.map((s) => `<li><a class="chip" href="/services/${s.slug}">${esc(s.name)}</a></li>`).join('')}</ul><p class="btn-row row">${btnA('btn', '/services', 'Browse all services', 'All services')}${btnA('btn ghost', '/contact', 'Ask us a question', 'Ask a question')}</p></div>`),
    { ld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Resources', url: abs('/blog'), inLanguage: 'en-IN', hasPart: list.map((a) => ({ '@type': 'Article', headline: a.title, url: abs(`/blog/${a.slug}`), datePublished: a.date })) }] });
};

const contactPage = (): Page =>
  simple('/contact', 'Contact Eject Solutions | Hyderabad', 'Contact Eject Solutions in Kukatpally, Hyderabad by WhatsApp, phone, email or enquiry form. Tell us what you are working on.', 'Contact Us',
    sec('', `<div class="split top"><div><div class="head"><h1>Tell us what you are working on.</h1></div><p class="btn-row row"><a class="btn" href="${waLink('Hello Eject Solutions.')}">Connect on WhatsApp</a></p><address class="contact">${contactList(true)}</address></div>${fullForm('contact')}</div>`),
    { ld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Eject Solutions', url: abs('/contact'), mainEntity: localBusinessNode() }] });

const careersPage = (): Page =>
  simple('/careers', 'Careers | Eject Solutions', 'Work with Eject Solutions in Hyderabad. No openings are listed right now, but you can still send a general application.', 'Careers',
    sec('', `<div class="head"><h1>Work with us.</h1></div><div class="banner">${photo('how-we-work', 'Team arranging notes on a glass wall', { caption: 'Work through ideas together' })}</div><p>No openings are listed right now. You can still send a general application.</p><h2>Apply</h2>${applyForm('Job')}<p><a href="/internships">Looking for an internship?</a></p>`));
const internshipsPage = (): Page =>
  simple('/internships', 'Internship Applications | Eject Solutions', 'Apply for an internship with Eject Solutions in Hyderabad. Learn by working on a real project with guidance. Placement is never promised.', 'Internship Applications',
    sec('', `<div class="head"><h1>Learn by doing.</h1><p class="lead">Internships are guided project work. We never promise a job or placement. Read about the <a href="/services/research-internships">programmes</a> first.</p></div><div class="banner">${photo('research-internships', 'Group discussing a project around a laptop', { caption: 'Learn by building' })}</div><p>No openings are listed right now. You can still send a general application.</p><h2>Apply</h2>${applyForm('Internship')}`));
const researchPage = (): Page =>
  simple('/research', 'Research Enquiries | Eject Solutions', 'Ask Eject Solutions about research writing support and project mentoring. Guidance only: publication is never guaranteed.', 'Research Enquiries',
    sec('', `<div class="head"><h1>Research enquiries</h1><p class="lead">Publication is never guaranteed. We guide structure, method and writing; the work stays yours.</p></div><form class="form" data-form method="post" action="/api/research">${contactFields}${field('business', 'Institution', 'text', false)}${area('message', 'Research topic and the help you need')}${consent}<button class="btn" type="submit">Send research enquiry</button>${status}</form>`));

const startPage = (): Page =>
  simple('/start', 'Project Brief | Eject Solutions', 'Describe your project step by step and review it before sending. Eject Solutions will reply on WhatsApp or phone.', 'Project Brief',
    sec('', `<div class="head"><h1>Let's shape your project.</h1></div><form class="form" data-form method="post" action="/api/lead"><input type="hidden" name="source" value="project-brief">
<div class="step"><h2>1. Services</h2>${servicesFieldset()}</div>
<div class="step"><h2>2. Requirements</h2>${area('features', 'Required features')}${area('message', 'Business objectives')}</div>
<div class="step"><h2>3. Budget and timeline</h2>${sel('budget', 'Budget', budgetOptions)}${sel('timeline', 'Expected timeline', timelineOptions)}</div>
<div class="step"><h2>4. Contact</h2>${contactFields}${field('business', 'Business name', 'text', false)}</div>
<div class="step"><h2>5. Review your brief</h2><dl id="review"></dl></div>
<div class="btn-row row"><button type="button" class="btn ghost" data-prev>Back</button><button type="button" class="btn" data-next>Next</button></div>${consent}<button class="btn" type="submit">Submit brief</button>${status}</form>`));

const solutionsPage = (): Page =>
  simple('/solutions', 'Business Solution Finder | Eject Solutions', 'Find the Eject Solutions services that fit your business challenge. Recommendations follow fixed rules and are not AI-generated.', 'Business Solution Finder',
    sec('', `<div class="head"><h1>Not sure where to start?</h1><p class="lead">Recommendations follow fixed rules. They are not AI-generated.</p></div>${finderBlock()}<div id="send" hidden><h2>Send these recommendations</h2>${fullForm('solution-finder')}</div>`));

const assessmentPage = (): Page => {
  const qs: [string, string, string][] = [
    ['website-development', 'Website effectiveness', 'q0'], ['ai-whatsapp-automation', 'Lead management', 'q1'], ['social-media', 'Marketing consistency', 'q2'],
    ['ai-whatsapp-automation', 'Workflow automation', 'q3'], ['data-protection', 'Data protection practices', 'q4'], ['custom-software', 'Business software', 'q5'], ['hr-solutions', 'Team readiness', 'q6'],
  ];
  const map = JSON.stringify(qs.map(([slug]) => [slug, serviceBySlug(slug).name]));
  const opts = ['0 – Not in place', '1 – Basic', '2 – Working', '3 – Strong'];
  return simple('/assessment', 'Digital Readiness Assessment | Eject Solutions', 'An indicative self-assessment of your digital readiness, with areas to look at first. Not a formal audit.', 'Digital Readiness Assessment',
    sec('', `<div class="head"><h1>How ready is your business?</h1><p class="lead">Indicative only, not a formal audit. Each answer scores 0–3; the total is shown out of 100.</p></div><form class="form" data-assess="${esc(map)}">${qs.map(([, l, n]) => sel(n, l, opts)).join('')}<button class="btn">See my score</button><div class="result" aria-live="polite"></div></form>`));
};

const legal = (path: string, title: string, desc: string, h1: string, body: string): Page =>
  simple(path, title, desc, h1, `<section class="prose"><div class="wrap reveal"><div class="head"><h1>${h1}</h1></div><p class="notice">Template: needs business and legal review before launch.</p>${body}</div></section>`);

const privacyPage = (): Page =>
  legal('/privacy', 'Privacy Policy | Eject Solutions', 'Privacy Policy for the Eject Solutions website: what is collected, why, and how WhatsApp enquiries work.', 'Privacy Policy',
    `<h2>What we collect</h2><p>This website does not store form details. They are placed in a WhatsApp message that you choose to send, along with any resume you attach there.</p><h2>Why</h2><p>To respond to your enquiry or application.</p><h2>Storage and retention</h2><p>[Add hosting location, retention period and access controls.]</p><h2>WhatsApp</h2><p>WhatsApp opens with your details pre-filled. They reach WhatsApp when it opens, and reach us when you press send.</p><h2>Analytics</h2><p>Analytics load only if you allow them.</p><h2>Your choices</h2><p>To access, correct or delete your data, contact <a href="mailto:${settings.email}">${esc(settings.email)}</a>.</p>`);
const termsPage = (): Page =>
  legal('/terms', 'Terms and Conditions | Eject Solutions', 'Terms and Conditions for the Eject Solutions website.', 'Terms and Conditions',
    `<h2>Website content</h2><p>Content is general information, not a guarantee of results.</p><h2>Services</h2><p>Services are governed by a separate written proposal or agreement.</p><h2>Images</h2><p>Photographs on this site are AI-generated scenes. They are not photographs of real staff or clients.</p><h2>Results</h2><p>Nothing on this site is a promise of rankings, leads, admissions, publication or employment.</p><h2>Governing law</h2><p>[Add jurisdiction.]</p>`);

export const notFoundPage = (): Page => ({
  path: '/404', title: 'Page not found | Eject Solutions', description: 'This page could not be found. Go back to the Eject Solutions home page or browse our services.',
  ogImage: '/images/social-share.jpg', noindex: true, lastmod: D,
  main: sec('', `<div class="head"><h1>This page took a different route.</h1><p class="lead">Try one of these instead.</p></div><p class="btn-row row"><a class="btn" href="/">Back home</a><a class="btn ghost" href="/services">Browse services</a><a class="btn ghost" href="/blog">Read our guides</a></p>`),
});

export const buildPages = (): Page[] => [
  homePage(), aboutPage(), servicesIndex(), ...services.map(servicePage), industriesIndex(), ...industries.map(landingPage), hyderabadPageBuild(),
  workPage(), blogIndex(), ...articles.map(articlePage), contactPage(), solutionsPage(), assessmentPage(), startPage(), careersPage(), internshipsPage(), researchPage(), privacyPage(), termsPage(),
];

export { breadcrumbHtml };
