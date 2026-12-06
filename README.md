# Eject Solutions website

"You Reveal, We Resolve." A zero-dependency static site generator: Node 22, TypeScript run natively (no build step, no packages).

## Layout

| Path | What it is |
| --- | --- |
| `src/lib/db.ts` | Settings: contact details, WhatsApp number, address, `sameAs`, `GOOGLE_SITE_VERIFICATION`. The only place contact details live. |
| `src/content/services.ts` | The nine service pages (intro, included, steps, who it is for, FAQs, related links). |
| `src/content/landing.ts` | Six industry pages and the "Hyderabad and across India" page. |
| `src/content/articles.ts` | The ten blog articles (markdown subset: `##`, `###`, `-`, `1.`, `[text](/path)`, `**bold**`). |
| `src/content/site.ts` | Shared copy: proof of work, domains strip, home page blocks, About story, form options. |
| `src/lib/layout.ts` | `<head>`, meta and JSON-LD, header, footer, icons. |
| `src/lib/pages.ts` | Every page and component. |
| `scripts/export.ts` | Writes the static site to `dist/` (pages, `sitemap.xml` with `lastmod`, `robots.txt`). |
| `public/` | `styles.css`, `app.js`, `images/`, `brand/`. Copied into `dist/` as is. |
| `tests/` | `node:test` checks run against the generated HTML. |

## Commands

```bash
npm run build       # node scripts/export.ts  -> dist/
npm test            # node --test tests/*.test.ts
npm run typecheck   # tsc (uses a small ambient shim, src/node-shim.d.ts, so @types/node is not needed)
```

Node 22.18 or newer is needed so TypeScript runs without a flag.

## Motion layer
Files: `public/boot.js` (sync, adds `js`, and `motion` unless reduced motion is requested), `public/motion.css` (tokens, reveals, effects), `public/motion.js` (deferred; IntersectionObserver, one rAF scroll loop, counters), `src/lib/art.ts` (nine service SVGs). No library: GSAP was not needed, so there is nothing to vendor and the CSP is unchanged.
- Content is never hidden without JS: hidden start states exist only under `.motion-ready` (added by motion.js after on-screen content is marked visible) or `.motion`.
- Reduced motion, or no JS, shows the final state of everything. The `350+` figure is in the HTML and animates only when motion is allowed.
- Desktop-only (900px and up): pinned services stage, Eject Path rail, process roadmap line, hero parallax.
- Tokens are CSS variables at the top of `motion.css` (`--ease`, `--t-micro`, `--t-reveal`, `--t-section`, `--t-image`, `--stagger`).

## Deploying to Vercel

`vercel.json` sets `buildCommand` to `node scripts/export.ts` and `outputDirectory` to `dist`, with clean URLs and the existing security headers. Vercel's project must use Node 22.x (Project Settings, General, Node.js Version). `dist/` is not committed.

## Settings

- Contact details, address and the WhatsApp number come from `src/lib/db.ts`. Nothing else in the repo contains them.
- `sameAs` is empty on purpose. Add a profile URL only when the profile really exists.
- `GOOGLE_SITE_VERIFICATION` (environment variable, empty by default): when set, a `google-site-verification` meta tag is added to every page.
- `GA_ID` and `META_PIXEL_ID` (optional): analytics that load only after a visitor allows cookies.
- Do not commit `.env` or `data/` (both are in `.gitignore`). Nothing secret is rendered into the pages.

## Adding content

- New article: add an object to `src/content/articles.ts` (title, `seoTitle` of 60 characters or fewer, description under 155 characters, date, 700 to 1,200 words). `npm test` checks lengths, links and JSON-LD.
- New service or industry: add it to the matching file; pages, nav, footer, sitemap and tests pick it up.

## Rules the content follows

- No invented clients, reviews, ratings, prices, statistics, awards, addresses, phone numbers or social profiles.
- The only numbers about results are the one owner-provided fact: 350+ admissions.
- No promises of rankings, leads, admissions, publication or jobs.
- Poppins only, weights 600 and 700.

## Proof of work: owner action needed

Confirm written permission to name PP Savani University and keep supporting records (admission data, campaign reports) before publishing.

The wording of the case (`proof` in `src/content/site.ts`) is exactly what the owner supplied. The university logo, quotes, ratings, time period and budget are deliberately not used. The proof block appears on Home, About, Our Work, the education-marketing service, the SEO and social media service pages and the education industry page, and the Organization and service JSON-LD descriptions mention the admissions work. An HTML comment with the permission reminder sits in every proof block.

## Placeholders still in the legal pages

`/privacy` and `/terms` still contain the original template notices and `[Add ...]` placeholders (hosting location, retention period, jurisdiction). They need business and legal review.
