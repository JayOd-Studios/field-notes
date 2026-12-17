# Field Notes — Next.js sample editorial publication

A sample magazine issue with a lead essay, filterable contents, an archive and a
subscribe form. It is a **portfolio template** — the magazine is fictional and
the form sends nothing. This is the Next.js reference setup for new sample sites.

- Sector: Editorial publication / long-form journal
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 + shadcn/ui, GSAP + ScrollTrigger, Motion, Magic UI, Aceternity UI and React Bits. No webfonts, no CDN, no runtime external requests.
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles, images)
- Local dev: `npm install` then `npm run dev` at <http://localhost:3000/field-notes/>
- Build: `npm run build` (runs `next build` with static export, writes `out/`,
  then publishes the exported files to this folder's root for GitHub Pages)

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Field Notes |
| One-liner | Essays on landscape, memory and the places between. |
| Audience | Readers of literary non-fiction; 2,400 subscribers, four issues a year. |
| Tone | First person, specific, unhurried. Never "content". |
| Paper | `#F6F0E4` warm cream, ink `#1D1A15`, rust `#9C3A22`, moss `#5D6650` |
| Type | Iowan Old Style / Palatino / Georgia display; system sans for labels |
| Grid | 1180px page, 66ch measure, hairline rules, no cards with shadows |

### Screen inventory

1. **Masthead** — issue number and season, oversized wordmark, subscription line, section nav.
2. **Lead story** — portrait plate, kicker, headline, standfirst, byline, drop cap, pull quote.
3. **In this issue** — six numbered pieces, filterable by Essays / Walks / Interviews, read times.
4. **Archive** — three cards with landscape photographs.
5. **Subscribe** — the pitch, price, validation and honest "sample" note.
6. **Footer** — repeated nav, sample disclosure.

### Sample content

- Issue 14, Autumn 2026. £18 a year. Six contributors, 2,400 readers.
- Lead: *The long walk home* by Maya Ellis, 6 min, 12 October 2026.
- Contents: *A ferry to nowhere* (9 min), *The last lighthouse keeper* (14), *Salt and signal* (7), *Three bridges, one river* (5), *The mapmaker's daughter* (11).
- Archive: *A cliff in November*, *The wood that moved*, *Notes from the Sound*.

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, favicon, motion boot script and global CSS import. |
| `app/page.jsx` | Renders the Field Notes app. |
| `app/icon.svg` | Favicon. |
| `next.config.mjs` | Static export, `/field-notes` base path and unoptimized images. |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin. |
| `components.json` | shadcn/ui configuration. |
| `components/ui/` | shadcn/ui Button and Input, Motion-wrapped button, Magic UI `ScrollProgress`, `TextAnimate`, `Marquee`, `NumberTicker`, `BlurFade`, `AnimatedList`, `TextReveal`; Aceternity `TextGenerateEffect`, `StickyScrollReveal`, `CardHoverEffect`, `3D Card`. |
| `components/` | React Bits `SplitText`, `BlurText`, `ScrollReveal`, `AnimatedContent`, `Magnet`, `CountUp`, `TiltedCard`, `GlareHover`. |
| `lib/utils.js` | shadcn/ui `cn` helper. |
| `app/src/App.jsx` | Client page state: menu, filter, subscribe jump, GSAP ScrollTrigger refresh. |
| `app/src/components/Masthead.jsx` | Topline, brand, mobile menu button and section nav. |
| `app/src/components/LeadStory.jsx` | Lead article, GSAP hero reveal and parallax, kicker, headline, standfirst, caption, pull quote. |
| `app/src/components/IssueSection.jsx` | SplitText heading, filter chips and HoverEffect contents list. |
| `app/src/components/PieceRow.jsx` | AnimatedContent row reveal, CountUp number and Motion hover states. |
| `app/src/components/ArchiveSection.jsx` | SplitText heading, NumberTicker count and AnimatedContent grid. |
| `app/src/components/ArchiveCard.jsx` | TiltedCard, GlareHover and GSAP parallax/grayscale scrub. |
| `app/src/components/SubscribeSection.jsx` | Marquee, NumberTicker, Magnet and validated sample signup form. |
| `app/src/components/ScrollChrome.jsx` | Magic UI ScrollProgress and reading rail. |
| `app/src/content.js` | Issue and archive data. |
| `app/src/gsap.js` | GSAP and ScrollTrigger registration. |
| `app/src/motion.jsx` | Motion context, mounted/motion-ready hooks and reduced-motion handling. |
| `app/src/styles.css` | All page styles, motion states and reduced-motion rules. |
| `app/src/assets/` | Source photographs. |

`next.config.mjs` sets `output: "export"` and the `/field-notes` base path so
the static export works at the GitHub Pages project URL. `scripts/publish.mjs`
copies the exported files from `out/` into the repo root. Those root files are
generated — edit `app/` instead. Keep the exported root files committed so
GitHub Pages continues to serve the site directly from `main`.

New Next.js samples can reuse this layout: `app/layout.jsx`, `app/page.jsx`,
`app/src/` for source, `next.config.mjs`, `scripts/publish.mjs`, and the same
`dev` / `build` scripts in `package.json`.

## Motion

The page uses GSAP with ScrollTrigger for scroll-linked motion, Motion for
component animation, and components from Magic UI, Aceternity UI and React Bits.
`prefers-reduced-motion` disables or shortens every animation; content stays
visible and static.

- **Global:** Magic UI `ScrollProgress` fixed at the top in rust, plus a
  scroll-linked reading rail.
- **Hero:** GSAP clip-path reveal (`inset(8% 6%)` to `inset(0)`) and image scale
  1.15 to 1 over 1.4s; GSAP image parallax; Magic UI `TextAnimate` kicker; React
  Bits `SplitText` headline; Aceternity `TextGenerateEffect` standfirst; Magic UI
  `BlurFade` caption.
- **Pull quote:** React Bits `ScrollReveal` word-by-word scrub; GSAP citation
  fade after the quote completes.
- **Contents:** React Bits `SplitText` heading; React Bits `AnimatedContent`
  rows (40px horizontal, 0.07s stagger); Aceternity `HoverEffect` sliding
  background; React Bits `CountUp` numbers; Motion title spring, read-time pill
  fill and arrow slide.
- **Archive:** React Bits `SplitText` heading; Magic UI `NumberTicker` count;
  React Bits `AnimatedContent` grid (60px vertical, 0.15s stagger); React Bits
  `TiltedCard` tilt; React Bits `GlareHover` sheen; GSAP image parallax and
  grayscale scrub.
- **Small print:** Magic UI `Marquee` with pause on hover; Magic UI
  `NumberTicker` for 2,400 readers and £18; React Bits `Magnet` on the Subscribe
  button with a CSS fill sweep.

### Installed components

| Library | Components | Used |
| --- | --- | --- |
| Magic UI | `scroll-progress`, `text-animate`, `marquee`, `number-ticker`, `blur-fade` | Global progress, hero kicker, small print marquee, archive/subscribe counts, hero caption. |
| Magic UI | `text-reveal`, `animated-list` | Installed, not used: `ScrollReveal` covers the quote; `AnimatedList` reorders and auto-cycles, so `AnimatedContent` handles rows. |
| Aceternity UI | `text-generate-effect`, `card-hover-effect` | Hero standfirst, contents hover background. |
| Aceternity UI | `sticky-scroll-reveal`, `3d-card` | Installed, not used: the page has no sticky scroll section; `TiltedCard` handles archive tilt. |
| React Bits | `SplitText`, `ScrollReveal`, `AnimatedContent`, `Magnet`, `CountUp`, `TiltedCard`, `GlareHover` | Headings, pull quote, rows/grid, Subscribe button, row numbers, archive cards, archive sheen. |
| React Bits | `BlurText` | Installed, not used: `SplitText` handles the section headings. |
| GSAP | `gsap`, `@gsap/react` with `ScrollTrigger` | Hero reveal/parallax, quote citation, archive parallax/grayscale. |
| Motion | `motion` | Hover states, filter chips, menu entry, reduced-motion config. |

Local patches: `TextGenerateEffect` accepts `delay` and `staggerDelay`;
`NumberTicker` jumps to its final value under reduced motion; `HoverEffect`
accepts `renderItem`, `wrapperRole`, `itemClassName`, `hoverClassName` and
`cardClassName`; `TextAnimate`, `BlurFade`, `TextGenerateEffect`, `HoverEffect`
and `PieceRow` check reduced motion.

## What to show it for

Pitch this at publishers, writers and small magazines: it demonstrates editorial
hierarchy, a readable measure, real serif typography without webfont weight, a
scroll-linked reading progress bar, editorial photography, a form with inline
validation, and a layered GSAP/Magic UI/Aceternity/React Bits motion system that
respects reduced motion.

## Make it yours

- Brand: swap the wordmark, the tagline in `.brand-note`, the palette tokens in `app/src/styles.css` and the title in `app/layout.jsx`.
- Pieces: edit the objects in `app/src/content.js`; `kind` must match a filter chip (`essay`, `walk`, `interview`).
- Art: replace files in `app/src/assets/` and update the imports in `LeadStory.jsx` and `content.js`. Keep each `.plate` wrapper's aspect ratio. Credits are in `ASSETS.md`.
- Form: replace `handleSubmit` in `SubscribeSection.jsx` with a POST to your provider, then test the error and success states.
- Deploy: run `npm run build`, then commit the source and the generated root export. GitHub Pages serves the root.

## Photography

The site uses four locally hosted Pexels photographs. They are free to use under
the Pexels license; source pages, photographers and the exact crops are listed
in [`ASSETS.md`](ASSETS.md).

## Limits

One page, one issue. There is no article template, pagination, search or CMS;
the reading progress bar measures this page. Good enough to show, not to publish
a magazine on.
