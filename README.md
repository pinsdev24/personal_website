# Editorial portfolio

A personal portfolio set as a small magazine: paper-toned palette, strong
typography, numbered entries, margin notes, and a single **thread** that is
sewn down the page as you scroll.

Built on the stack that was already in the repo: **Next.js 16 (App Router) ·
React 19 · TypeScript · Tailwind CSS v4**. All motion is plain CSS, SVG and
`requestAnimationFrame`; the new pages do not use any animation library.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run lint     # ESLint
npm run build    # production build (type-checks too)
npm run start    # serve the production build
```

Node 20+ is recommended. Fonts (Fraunces, Instrument Sans, Caveat) are fetched
by `next/font` at build time, so the first build needs network access.

## Languages

The site is in English and French. English is served at the plain URLs (`/about`),
French under `/fr` (`/fr/about`). On a first visit `src/proxy.ts` follows the
browser language; the FR/EN button in the header switches by hand and remembers
the choice in a `lang` cookie. English copy is in `src/data/site.ts`, French in
`src/data/site.fr.ts` (same shape; TypeScript flags a missing field). The Mobyia
case study is English only for now and says so on the French site.

## Pages

| Route   | What it is                                                                                          |
| ------- | --------------------------------------------------------------------------------------------------- |
| `/`     | Recruiter-first home: role, availability and proof on the first screen, three selected projects, experience, skills, research & certifications, contact |
| `/about` | A short personal intro, the thread (one compact row per chapter with what it taught), the published paper in detail and field notes |
| `/work` | Every project in one grid with filter pills by type, curated projects first, then a pointer to GitHub |
| `/mobyia` | Case study of Mobyia: brief, the product in three screens, an architecture figure, six key decisions, what was measured, a dated timeline and what comes next |

The selected-work section shows three curated projects as cards; it stacks on
mobile. Set `profile.cv` in the data file to a PDF in `public/cv/` and the
"Download CV" buttons appear in the hero, header and contact. Which projects appear, and in which order, is `selected.slugs` in the
data file. The work page lists every project with the same cards, curated ones first. Copy, art and palette are original.

## Editing the content

**Everything you are meant to edit lives in one file: [`src/data/site.ts`](src/data/site.ts).**
It covers contact details, nav, hero copy, the journey stops, field notes, the
master's research, certifications, the project list and the footer.

Facts (names, links, dates, screenshots, certificates) come from the previous
version of this portfolio (still in `src/legacy/`) or from the owner.

### The Mobyia case study

All copy for `/mobyia` lives in [`src/data/mobyia.ts`](src/data/mobyia.ts); every figure comes from the
plans, audits and benchmarks in the (private) mobyia and transit-be-mcp repositories. The architecture
figure is an inline SVG in `src/components/case/MobyiaArchitecture.tsx`. Screens are in
`public/images/mobyia/` (WebP, 780px wide, from `design/appstore/captures/en` in the mobyia repository, which are
cleaned of any position or name). The page keeps three screens on purpose: the product page shows the
rest. A project link whose `href` starts with `/` opens in the same tab (see `ProjectLink`).

### Images

Each journey stop has `year`, `title`, `tag`, `body`, `lesson` (what the
chapter taught, shown under "What I took from it") and
`image: { src, alt, caption, position?, fit? } | null` (`position` is a CSS
`object-position` for photos that get cropped). A stop with `image: null` shows
no photo. Projects use `image: { src, alt, position? } | null`.
Photos live in `public/images/journey/` and `public/images/research/`,
project screenshots in `public/images/projects/` (WebP, about 1800px wide).

### Research and certifications

`research` holds the published paper (title, authors, venue, DOI links), the
French title of the master's thesis, a short details list and the steps that
caption the method illustration. Add or remove certifications in
`certifications.items`.

## The thread (design note)

`src/components/Journey.tsx` renders the chapters as an ordered list hanging off
a dashed vermilion stitch, one row per chapter: the year, what happened, a
"what I took from it" line and a small taped photo. On phones the photo drops
under the text. No scroll listener; rows fade in with the shared `Reveal`.

### Illustrations

`src/components/art/Illustrations.tsx` contains original SVG drawings of a
robot arm, a control feedback loop with a step response, a LiDAR rover, an RL
grid world with a reward curve, and a speech-embedding diagram. They animate
with CSS only (transform, offset-path, stroke-dash). The field-note figures play
once when they scroll into view and stay on their end state; everything is
static under `prefers-reduced-motion`.

## Accessibility

- Semantic landmarks, a skip link, one `h1` per page, and a keyboard-operable
  mobile menu (`aria-expanded`, closes with Escape).
- Filter pills are toggle buttons (`aria-pressed`) with a polite live count.
- The decorative SVG is `aria-hidden`; external links announce that they open
  in a new tab; visible focus rings throughout.
- Motion respects `prefers-reduced-motion` (reveals, thread, needle, illustrations).
- Illustrations are `role="img"` with labels; decorative parts are `aria-hidden`.

## Project layout

```
src/
  app/            routes (/, /work), layout, global styles, sitemap
  components/     SiteHeader, Hero, JourneyThread, FieldNotes, Research,
                  Certifications, SelectedWork, WorkArchive, ImageSlot, art/Illustrations
  data/site.ts    <- all editable content
  legacy/         previous portfolio components (voice agent, chat widget, ...)
  db/, app/api/   previous chat backend, untouched (db client is now lazy)
```

The previous site's components were moved to `src/legacy/` and are no longer
rendered. `/api/chat` and the database client are unchanged except that the
database connection is now created on first use, so `npm run build` works
without `DATABASE_URL`. Delete `src/legacy/` once you are sure you do not need
it.

## Deploying

Any Next.js host works; the project is set up for Vercel (analytics and speed
insights are kept from the previous site).
