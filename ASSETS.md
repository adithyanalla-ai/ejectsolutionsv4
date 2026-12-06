# Assets

## Photographs

All photographs in `public/images/` (including the 720px variants and the 1200x630 Open Graph crops in `public/images/og/`) are **AI-generated** scenes. They are not photographs of real staff, clients, students, patients or premises, and the site never describes them as such:

- `alt` text describes the scene only (for example "Counsellor showing a course brochure to a student and a parent").
- No caption calls them real, and the old "Illustrative image" captions were removed on purpose. A caption is shown only where it says something useful (for example "We listen first").
- `/terms` states that the photographs are AI-generated scenes and not real staff or clients.

If real photographs of the team or premises are added later, replace the files, keep the file names or update the `image` fields in `src/content/`, and update the alt text and this note.

| File | Used for |
| --- | --- |
| `hero.webp` | Home hero, Hyderabad and across India page |
| `brand-story.webp`, `how-we-work.webp` | About, home, careers, startups page |
| `ai-whatsapp-automation`, `seo-lead-generation`, `website-development`, `custom-software`, `data-protection`, `social-media`, `hr-solutions`, `research-internships` | One per service page and its articles |
| `education`, `healthcare`, `real-estate`, `retail`, `professional-services` | Industry pages (`education` also the admissions service) |
| `social-share.jpg` | Default Open Graph image (1200x630) |
| `og/*.jpg` | Per-page Open Graph images, centre-cropped from the photographs above (1200x630) |

Each photo exists as `name.webp` (1440 wide) and `name-720.webp`.

## Brand

`public/brand/logo.webp` is the Eject Solutions logo supplied with the original site. The PP Savani University logo is **not** used anywhere.

## Fonts

Poppins only, weights 600 and 700, loaded from the existing Google Fonts link. No other fonts, libraries or CDNs.

## Graphics

The old CSS mock-ups (kanban "Candidate A/B", bar chart, chat bubbles) were removed. Pages now use a row of simple line icons (inline SVG, no names, numbers or results) in `src/lib/layout.ts`.

## Motion graphics
The nine service animations, the before/after diagram and the hero shapes are original inline SVG written for this site (`src/lib/art.ts`, `src/lib/pages.ts`). They contain no text or numbers. No new images, fonts or libraries were added.
