# Field Notes — Next.js sample editorial publication

A sample magazine issue with a lead essay, filterable contents, an archive and a
subscribe form. It is a **portfolio template** — the magazine is fictional and
the form sends nothing. This is the Next.js reference setup for new sample sites.

- Sector: Editorial publication / long-form journal
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 + shadcn/ui, Motion + Magic UI for small animations. No webfonts, no CDN, no runtime external requests.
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
| `components/ui/` | shadcn/ui Button and Input, plus the Motion-wrapped button. |
| `components/magicui/number-ticker.jsx` | Animated archive count. |
| `lib/utils.js` | shadcn/ui `cn` helper. |
| `app/src/App.jsx` | Client page state: menu, filter, subscribe jump, parallax lead plate. |
| `app/src/components/Masthead.jsx` | Topline, brand, mobile menu button and section nav. |
| `app/src/components/LeadStory.jsx` | Lead article and pull quote. |
| `app/src/components/IssueSection.jsx` | Filter chips and issue list. |
| `app/src/components/PieceRow.jsx` | One issue row, its reveal and filter animation. |
| `app/src/components/ArchiveSection.jsx` | Archive cards. |
| `app/src/components/SubscribeSection.jsx` | Validated sample signup form. |
| `app/src/components/Reveal.jsx` | IntersectionObserver reveal wrapper. |
| `app/src/components/ScrollChrome.jsx` | Reading progress bar and reading rail. |
| `app/src/content.js` | Issue and archive data. |
| `app/src/motion.jsx` | Motion context and reduced-motion handling. |
| `app/src/styles.css` | All page styles and motion states. |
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

The React motion layer is mostly dependency-free. `prefers-reduced-motion` removes it.
When motion is allowed, the page adds a scroll-linked reading rail and progress
bar, a parallax lead plate, staggered reveals for lead copy, issue rows and
archive cards, a mobile-menu entry animation, and a staggered entry animation
when a filter changes. Filter and menu animations use the browser's Web
Animations API. Motion adds springy hover and tap feedback to the filter chips and
subscribe button, and a Magic UI-style number ticker counts up the archive total.
These also respect reduced motion.

## What to show it for

Pitch this at publishers, writers and small magazines: it demonstrates editorial
hierarchy, a readable measure, real serif typography without webfont weight, a
scroll-linked reading progress bar, editorial photography, and a form with
inline validation.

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
