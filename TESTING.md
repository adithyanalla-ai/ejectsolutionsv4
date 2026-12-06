# Testing

Only what was actually run is listed here.

## Automated (`npm test`, 15 checks, all passing)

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

## Not tested

- The live Vercel deployment (this was only served locally).
- Real devices, Safari, Firefox, screen readers, and automated contrast tooling. Colours were chosen to meet WCAG AA by calculation but were not machine-audited.
- Page speed scores (Lighthouse), Google rich-result validation, social card previews.
- Sending a real WhatsApp message; the static site only builds the link.
- Reduced-motion behaviour was implemented in CSS and JS but not separately screen-tested.
