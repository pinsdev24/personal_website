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
| `/about` | The longer story: the thread with illustrated journey spreads, the published paper in detail, field notes and the interactive robot arm |
| `/work` | "The back room": a darker, themed archive of every project, with filter pills and an exit link at both ends |
| `/mobyia` | Case study of Mobyia: brief, screens, an architecture figure, six engineering decisions, the model evaluation, errata, a dated timeline and what comes next |

The selected-work section shows three curated projects as cards; it stacks on
mobile. Set `profile.cv` in the data file to a PDF in `public/cv/` and the
"Download CV" buttons appear in the hero, header and contact. Which projects appear, and in which order, is `selected.slugs` in the
data file. The work page follows a three-tier structure: those curated projects, a flat filterable archive one level deeper, and a pointer to the
full GitHub for everything else. Copy, art and palette are original.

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
`public/images/mobyia/` (WebP, 780px wide, from the raw App Store captures). A project link whose
`href` starts with `/` opens in the same tab (see `ProjectLink`).

### Images

Each journey stop has `image: { src, alt, caption, position? } | null`
(`position` is a CSS `object-position` for photos that get cropped). A stop with
`image: null` shows no photo; on desktop its year fills the empty side of the
spread instead. Projects use `image: { src, alt, position? } | null`.
Photos live in `public/images/journey/` and `public/images/research/`,
project screenshots in `public/images/projects/` (WebP, about 1800px wide).

### Research and certifications

`research` holds the published paper (title, authors, venue, DOI links), the
French title of the master's thesis, a short details list and the steps that
caption the method illustration. Add or remove certifications in
`certifications.items`.

## The thread (design note)

The metaphor is a **saddle stitch**: the single thread that binds a zine. Each
journey stop punches a "hole"; as you scroll, a vermilion twisted thread is
sewn through them by a small needle.

- `src/components/JourneyThread.tsx` measures the hole anchors, builds a cubic
  Bezier path through them and reveals it with an SVG mask (stroke-dashoffset)
  driven by a smoothed `requestAnimationFrame` loop that **only runs while the
  thread is catching up with the scroll**.
- Details: soft shadow and ply texture on the thread, a needle that follows the
  path tangent, a cross-stitch knot and ripple when a hole is reached, and
  parallax doodles driven by one CSS variable. Photos remain visible before
  the needle reaches them; motion adds a subtle settling effect.
- A sticky chapter index links to each stop and highlights the chapter nearest
  the needle. On phones, the index scrolls horizontally to keep it in view.
  The final stitch leads to a contact invitation.
- On desktop each stop is a two-page spread across the thread: a large taped
  photo on one side, a vermilion year and the text on the other, alternating.
- On narrow screens the thread runs down the left margin and the cards stack.
- Without JavaScript, or with `prefers-reduced-motion: reduce`, the thread is
  fully drawn, every card is visible, and no scroll listener is attached.

### Illustrations

`src/components/art/ThreadMachine.tsx` is the field notes' interactive study: a
two-link arm solved with inverse kinematics guides the end of a sewing thread.
Move the cursor over it, tap it, or focus it and use the arrow keys; Home resets
it. Touch scrolling is left free. The illustration has no autonomous animation.

`src/components/art/Illustrations.tsx` contains original SVG drawings of a
robot arm, a control feedback loop with a step response, a LiDAR rover, an RL
grid world with a reward curve, and a speech-embedding diagram. They animate
with CSS only (transform, offset-path, stroke-dash) and are static under
`prefers-reduced-motion`.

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
