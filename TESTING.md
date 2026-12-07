# Testing

Only what was actually run is listed here.

## Automated (`npm test`, 24 checks, all passing; `tsc` clean)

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

## Phone pass (third round; Chromium via Playwright, local static server, touch + `isMobile` contexts)

Measured, not eyeballed:

- **Services showcase, one implementation.** Scrolled at 390x844 (touch) and 1440x900 and read the state at the same eight scroll fractions. Sticky panel pins under the header (338px = 40svh at 390; 560px at 1440), active card index and `--k` advance 0 to 8 in step on both, the panel image cross-fades, the number column rolls, and each illustration plays when its card passes the reading line. No horizontal overflow at either width. All nine cards remain real links in the HTML.
- **Hero eyebrow on one line**, `scrollWidth <= clientWidth` on the home, a service, an industry and a blog page at 320, 360, 375, 390, 412, 430, 768, 1024, 1440 and 1920: all pass. Rendered size: 9.0px at 320, 10.2px at 360, 11.2px at 390, 12.4px at 430, 13px at 768 and up. **At 320px it is 9px**, under the 10px target; the 55-character line does not fit any larger without wrapping or dropping words. Sentence case below 480px, uppercase above.
- **Hero loops.** Chip tops sampled 2.5s apart move by 3 to 4px and the photo width changes by about 1px (push-in); four chips overlap neither the headline, the paragraph, the buttons nor each other at 390. `animation-play-state` is `paused` when the hero is scrolled away and `running` when it returns. Hidden-tab pause relies on the same class toggle and was not separately simulated.
- **WhatsApp pill** at 390: 162x48, 12px from the right and bottom edge, hidden while the menu is open and while a form field is focused. Walking the home, contact and a service page in 300px steps, it never sat on top of a visible button (the only overlaps were buttons inside closed `<details>`, which are not visible). The cookie banner is hidden in this build (no analytics ID is configured), so its position above the pill (CSS: 72px up) was not measured.
- **Drawer** at 390: every row 52px, left edges aligned, no yellow strip, Close button works, Escape and tap-outside close it, page does not scroll while it is open (`scrollY` stayed 0 on wheel), Services opens inline with a height transition (52px to 595px over about 400ms), the CTA is full width with 24px above it.
- **Audit** of all 42 pages at 320, 360, 375, 390, 412, 430, 768 and 1024: no horizontal overflow, no stretched images, no console errors. After fixes, no interactive element under 44px except inline links inside running text (exempt) and `.more` links, which keep their visible size and get an invisible 44px hit area. Fixed in this round: chips (32 to 44px), footer contact links and Cookie preferences, FAQ and challenge summaries, before/after toggle, 0px gap between the careers form and the link under it.
- **JavaScript disabled** (home, a service page, contact at 390): no hidden text, no overflow, showcase cards all present. **Reduced motion** (390 and 1440): no running animations, no hidden text, showcase and roadmap static, proof figure reads `350+`.
- **SEO unchanged:** titles, descriptions, canonicals, Open Graph titles and JSON-LD compared with the previous build for all 42 pages: identical; sitemap identical.
- **Contact form** still produces a `wa.me/919550194749` hand-off link (the real WhatsApp page was not opened).

Known limits: hero parallax and the industry-tile hover zoom stay pointer or desktop only (hover cannot happen on touch); magnetic buttons are pointer-fine only. 320px eyebrow is 9px (see above).

## Footer contact block (Chromium via Playwright, local server)

- Phone, email and address are now separate `<li>` items in `ul.contact-list` (footer, Contact page, "Talk to us" aside on service pages, "Find us" on About). Same markup from one helper in `layout.ts`.
- Measured at 320, 360, 390, 412, 768, 1024 and 1440 on `/`, `/contact`, `/about` and a service page: phone, email and address have different top offsets on every list; gap between items is 12px; each link's box is as wide as its text (underline hugs the words); no list overflows; no horizontal scroll on any of those pages at any of those widths; no console errors.
- Footer: 52px between the contact block and the "All services" heading when stacked (20px padding plus the 32px grid gap). At 390 the last footer link ends at y=638 against the pill top at y=740, so the pill does not cover it (footer bottom padding 84px plus the safe-area inset). The pill is not shown at 1440.
- Not tested: real devices, Safari, a device with a non-zero safe-area inset (the inset was 0 in Chromium).

## Compact home hero (Chromium via Playwright, touch mobile emulation, local server)

Hero section height at 390px wide: **1075px before, 811px after** (my measurement of the section; I could not reproduce the ~1,500px figure in the brief). Other widths after: 320 = 834, 360 = 791, 412 = 815, 430 = 837. At 768x1024 it is 628px and at 1024x768 it is 593px (before: 1024 wide was 656).

Asserted at 320x740, 360x800, 390x844, 412x915 and 430x900:
- eyebrow on one line, no horizontal overflow, no console errors;
- headline fully, and from 360 up both buttons (48px tall, one row 60/40 from 360 up, stacked at 320) and the top of the photo, inside the first screen;
- gaps: 12px eyebrow to headline, 11 to 12px headline to paragraph, 20px above the buttons, 28px below to the proof line;
- three floating pills (Hyderabad bottom-left, India top-right, reporting lifted onto the table at bottom-right); none overlaps the headline, paragraph, proof line, buttons, another pill, or an estimated faces region (middle 10 to 98% wide, 20 to 62% high of the photo); the fourth chip stays in the HTML, visually hidden;
- the three loop animations still run; Eject Path dots are 8px and sit 4px from the screen edge;
- the WhatsApp pill is hidden whenever it would sit over the hero photo, a pill or a button (checked at four scroll positions per width).
- Tablets: two columns at 768x1024 and 1024x768, pills on the photo, no overlaps, hero shorter than the screen.
- JavaScript disabled and reduced motion at 390: all hero content visible; no running animations under reduced motion.

Limits: the paragraph is shown in full and takes 5 to 7 lines (7 at 320, 6 at 390, 5 at 412), not 4; I did not add a Read more toggle. The "faces region" is an estimate from the image, not face detection. Real devices and Safari were not tested.

## Hero buttons and entrance (Chromium via Playwright, touch mobile emulation, local server)

- Home hero at 320, 340, 360, 375, 390, 412, 430, 600 and 767px wide: both buttons are the same width and 48px tall; the first button's left edge equals the paragraph's left edge and the second's right edge equals the photo's right edge (within 0.1px); 12px between them (10px stacked at 320, as asked below 340); 24px above the row; 14px text, same radius, centred, no underline; 14px arrow in both; labels on one line and nothing overflows its button; no horizontal overflow; no console errors.
- Short labels are used below 560px: "Get Started" and "Our Solutions". **This differs from the brief in two ways:** the brief's example "Solve Your Challenge" does not fit one line at 390 to 412px next to the arrow (needs about 145px, only 133 to 144px is available), and the full labels do not fit two columns until about 540px, so the switch is at 560px, not 480px. Every link keeps the full label in `aria-label`.
- Entrance, read from computed styles on fresh loads at 390px: at 600ms button 1 is at 65% opacity and 5px below its place while button 2 is still invisible and 14px down; at 900ms both are essentially landed; at 1200 and 1800ms both are at rest. Timeline: eyebrow 0, headline lines 100/200ms, paragraph 420, buttons 540/660, arrow nudge (3px, 200ms) after each lands, proof line 780, photo 900 (700ms), pills 950 to 1190. The photo and pills therefore enter later than before on every width including desktop. Only opacity and transform animate on the buttons.
- Hover (desktop pointer, 1280px): primary background goes from #FFC914 to #F2B800 and its arrow moves 4px; secondary fills yellow; no underline. Active scale .98 is in the CSS but was not exercised.
- JavaScript disabled and reduced motion at 390: hero buttons, headline, paragraph and proof line are fully opaque at 150ms; no running animations under reduced motion.
- All 42 pages at 320, 340, 360, 390, 430 and 767px: 420 two-button rows (hero, service and industry heroes, Talk to us, call-to-action bands, closing call-to-action, services page) have equal widths and heights, aligned edges when stacked, single-line labels and no overflow. The hidden Back button in the brief form is excluded (zero width).
- Not tested: real devices, Safari. The "Get Started" and "WhatsApp" style short labels are my wording; the owner has not reviewed them.

## Hero chip grid (Chromium via Playwright, touch mobile emulation, local server)

The four chips now sit in one `ul.hero-chips` inside the photo container, as a 2 x 2 grid pinned 12px from the left, right and bottom of the photo. Applied up to 1100px wide (stacked and two-column hero), not only 1023px, so that 1024px is covered too; above 1100px the existing list below the photo is unchanged.

Measured at 320, 360, 375, 390, 412, 430, 768 and 1024px:
- all four chips inside the photo's box; equal widths (within 0.2px) and all 32px tall; columns and rows share edges; 12px side offsets; bottom offset 12px plus up to 4px of float;
- every chip top is at 65% of the photo height or lower at 320 and 69 to 78% from 360 up, so none touches the top 60%;
- every label on one line and not clipped; icons 14px and vertically centred with the text;
- no horizontal overflow, no console errors;
- the photo's layout size is identical at 100ms and when settled (the entrance only scales it), so the chips cause no shift;
- entrance delays 950, 1030, 1110, 1190ms (80ms apart); the 6s float runs on the wrapper only (moved about 1px in a 2.5s sample at a random phase), is `paused` when the hero is scrolled away and `running` again on return;
- JavaScript disabled and reduced motion at 390: all four chips visible, no float, no running animations under reduced motion.
- Earlier hero layout and button checks still pass after the change.

Departures from the brief:
- Labels are shorter than the brief's examples because the chip text has to fit one line at 12px: from 375px up "Hyderabad-based", "Across India", "Tech and people", "Plain reporting"; below 375px "Hyderabad", "Across India", "Tech + people", "Plain reports". The full text stays in the HTML as a visually hidden span. The brief's "Tech, marketing, people" and "Plain-language reports" do not fit a half-width chip on a 390px phone.
- At 320px all four chips still fit in the lower 35% of the photo, so I kept four in two columns instead of reducing to two.
- Tablets use the same 2 x 2 grid, not one row of four: at 768px the photo is only about 343px wide, so four chips in a row cannot hold text.
- The photo is 4:3.4 (was 4:3.2) so the chips stay below the faces.
- I did not detect faces; "faces stay clear" is judged from the screenshots at 320, 390, 768 and 1024px.

## Not tested

- The live Vercel deployment (this was only served locally).
- Real devices, Safari, Firefox, screen readers, and automated contrast tooling. Colours were chosen to meet WCAG AA by calculation but were not machine-audited.
- Page speed scores (Lighthouse), Google rich-result validation, social card previews.
- Sending a real WhatsApp message; the static site only builds the link.
- Reduced motion and JavaScript-off were checked in Chromium emulation only.
- iOS Safari rubber-banding, dynamic toolbar resize (`dvh`/`svh` behaviour) and real touch scrolling were not tested; Chromium emulation does not reproduce them.

- Safari, Firefox, real phones; View Transitions and `details` easing degrade to instant in browsers without support.
- Keyboard walk-through was checked for focus outlines only, not with a screen reader.
