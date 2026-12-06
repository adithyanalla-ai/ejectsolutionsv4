# Testing

Only what was actually run is listed here.

## Automated (`npm test`, 19 checks, all passing)

Run against the generated HTML in-process (`tests/site.test.ts`):

- Page count (42 including the 404 page); 9 services, 6 industries, 10 articles.
- Every page: exactly one `<h1>`, `<html lang="en-IN">`, canonical, Open Graph and Twitter tags.
- Titles are 60 characters or fewer and descriptions 155 or fewer; all unique.
- All JSON-LD blocks parse; Organization on every page, ProfessionalService on home, Service + FAQPage + BreadcrumbList on service pages, Article + BreadcrumbList on articles.
- Service pages: 300 to 500 word intro, 5 to 8 FAQs, 3 related services, 2 related articles, WhatsApp link.
- Articles: 700 to 1,200 words, byline, H2 structure, service links.
- No text matching "illustrativ", no "No. 1" / "best in India" / "rank for all keywords"; every use of "guarantee" is negated or a question.
- Proof-of-work block present only on the intended pages, with the exact owner wording and the permission comment.
- Phone, WhatsApp number and email on the pages equal the values in `src/lib/db.ts`; no `sameAs` while no profiles are confirmed.
- Images: alt, width, height; at most one `fetchpriority="high"` per page; others lazy; files exist.
- Every internal link resolves; footer has the "All services" and "Industries we serve" blocks and a back-to-top link; breadcrumbs on inner pages.
- `npm run typecheck` (`tsc`) passes.

## Browser (Playwright, Chromium, `dist/` served locally with clean URLs)

- All 41 sitemap URLs return 200 at 360, 390, 768, 1024, 1440 and 1920 px wide. An unknown URL returns the 404 page.
- At every width and page: no horizontal overflow, no console errors or page errors, no failed requests, no broken or undecodable images, exactly one visible `<h1>`, no visible text matching "illustrativ", computed font weights only 600 or 700.
- Contact form and home form: submitting opens `https://wa.me/919550194749?text=...` (the request was intercepted, WhatsApp itself was not opened).
- Blog search filters the cards; a search with no match shows the empty state with links to all nine services.
- Solution finder returns a recommendation; the mobile "WhatsApp us" button is visible at 390 px and hidden at 1280 px; keyboard focus shows a 3 px outline.
- Screenshots (home, an SEO service page, blog index; 1440 and 390 px) were taken and looked at.

## Motion upgrade (measured locally; Chromium only)
- New automated checks: boot script synchronous in head and motion.css linked on every page, no inline scripts except JSON-LD, hidden states gated behind `.motion*`, `350+` in static HTML, total JS under 60 KB gzipped, only weights 600/700, the proof section never says "verified".
- Crawl of all 42 sitemap pages at 360, 390, 768, 1024, 1440 and 1920: all 200, no console errors, no broken images, no horizontal overflow, one h1, weights 600/700 only.
- Compared with the previous build: titles, descriptions, canonicals, JSON-LD, every link, every word of visible text, sitemap and robots identical.
- JS disabled and `reducedMotion: reduce`: all visible text fully opaque on every page; counter reads `350+`.
- Contact and home forms still open WhatsApp on the settings number.
- JS added: boot 215 B + motion 3.5 KB gzipped (app.js unchanged in role, 4.1 KB). Total JS 7.8 KB gzipped. motion.css 6.9 KB gzipped.
- Home page, 3 local runs: CLS about 0.02 on desktop 1440 and 0 on mobile 390; LCP 230 to 370 ms (local server, no network throttling, so not comparable to field data). One residual 0.019 shift near the FAQ section was seen during scripted fast scrolling and not isolated.
- Lighthouse was not run.

## Visual and motion fixes (second pass; Chromium, local server)
- Hero: eyebrow, headline lines, paragraph, buttons (70 ms stagger), photo and shape, then the four chips popping one by one, about 1.4 s in total. Frames captured at 0, 400, 800 and 1600 ms at 360, 390, 768, 1024, 1440 and 1920 wide and looked at (1440 and 390 inspected closely).
- "Real people": a real bug was found and fixed. The photo wrapper was clipped to nothing until revealed, so IntersectionObserver never saw it and it stayed blank. The clip now sits on the child. Layout checked at 1440, 1024 and 390.
- Eject Path: now starts at the top of the hero and ends at the bottom of the closing section, inside `<main>`, clipped to its own box, 35% reading line, round caps with start and end dots, dots on the section headings, re-measured on resize, load, image load and wrapper resize. Measured at 1440: top 0 px, bottom 0 px from the edges of `<main>`; hidden below 1100 px; fully drawn and static with reduced motion; absent with JavaScript off.
- Links: underline is painted on inline text only. Over all 42 pages at the six widths, no link with an animated underline is wider than its text, and none is non-inline. Buttons have no underline. Footer lists are `ul` and `li` with inline links.
- Spacing: every button row that has a following element has at least 24 px before it, on all 42 pages at the six widths.
- 42 pages at the six widths: no horizontal overflow, no console errors. JavaScript disabled and reduced motion: all text visible. Forms still open WhatsApp on the settings number.
- Not measured: Lighthouse, Safari, Firefox, screen readers.

## Not tested

- The live Vercel deployment (this was only served locally).
- Real devices, Safari, Firefox, screen readers, and automated contrast tooling. Colours were chosen to meet WCAG AA by calculation but were not machine-audited.
- Page speed scores (Lighthouse), Google rich-result validation, social card previews.
- Sending a real WhatsApp message; the static site only builds the link.
- Reduced-motion behaviour was implemented in CSS and JS but not separately screen-tested.

- Safari, Firefox, real phones; View Transitions and `details` easing degrade to instant in browsers without support.
- Keyboard walk-through was checked for focus outlines only, not with a screen reader.
