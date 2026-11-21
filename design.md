# Portfolio — design.md

> Editorial, flat, monochrome. One iridescent sphere on warm parchment.
> Based on the OFF+BRAND style (Refero), adapted for a backend engineer's portfolio.

---

## 0. Working rules for Codex (read first)

This project is built in **phases**. Do not build everything at once.

1. Work on **one phase at a time**, starting with Phase 0. Only move on when I say "go to phase N".
2. Do only what the current phase lists. No scaffolding, placeholders or files for later phases.
3. Keep replies short: what you changed, which files, anything I need to decide. No long explanations.
4. Don't re-read or rewrite the whole repo each time. Open only the files the phase touches.
5. Reuse tokens and components from earlier phases. Never hardcode colors, sizes or fonts. Always use the CSS variables below.
6. If something in this file is unclear or conflicts, ask one short question before building.
7. At the end of each phase, stop and list what's done, so I can review before continuing.

---

## 1. Site structure

Single-page portfolio plus a Notes section.

| Route | Content |
|-------|---------|
| `/` | Hero → Selected Work → Experience → Stack → Latest Notes → Contact |
| `/notes` | List of all posts, filter by tag |
| `/notes/[slug]` | Single post |
| `/write` | Local-only note editor. Exists in development only and returns 404 in production. Not linked anywhere |
| `/work/[slug]` (optional, later) | Case study page per project |

Navigation: minimal top bar with ghost links: **Work, Notes, Contact**. No sticky header, no hamburger complexity on mobile (simple inline links or a minimal toggle).

Projects shown (in order): **01 Kova**, **02 Crawler**, **03 Easybud**. A third slot may change later, so build the project list from a data file (`projects.ts`), not hardcoded markup.

---

## 2. Design principles

- Flat. No shadows, no gradients except the hero sphere, no colored fills.
- Restraint is the whole language: parchment, ink, white, ash.
- Cards are sharp (0px radius). Only interactive elements get a 10px radius.
- Left-aligned body copy, always.
- One gradient moment per page: the hero sphere. Never reuse it.

---

## 3. Tokens

### Colors

| Token | Value | Use |
|-------|-------|-----|
| `--color-parchment` | `#e5e4e0` | Page canvas |
| `--color-ink` | `#1d1d1d` | Text, strokes, borders |
| `--color-paper` | `#ffffff` | Cards, grid cells, diagram canvases |
| `--color-ash` | `#bfbebe` | Hairlines and dividers only. **Never text** |
| `--color-stone` | `#cdcdc9` | Quiet secondary panel background |
| `--gradient-sphere` | `linear-gradient(255deg, rgb(250,203,14), rgb(240,107,168) 30%, rgb(120,186,230) 65%, rgb(255,255,255))` | Hero sphere only |

### Typography

**Primary font: Montserrat** (Google Fonts, weights 400, 500, 700). It is the only text typeface.
**Code only: JetBrains Mono** (weight 400), used inside Notes code blocks and inline code. Nowhere else.

Load with `next/font` (or the equivalent) and expose as variables:

```css
--font-sans: 'Montserrat', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
```

Montserrat is wider than the original reference font, so display sizes are slightly smaller and tracking is tighter.

| Role | Desktop | Mobile (≤640px) | Weight | Line height | Tracking | Notes |
|------|---------|-----------------|--------|-------------|----------|-------|
| display | 88px | 44px | 400 | 0.85 | -0.01em | ALL CAPS, stacked lines, hero only |
| heading-lg | 64px | 36px | 400 | 0.9 | -0.005em | ALL CAPS |
| heading | 56px | 32px | 400 | 0.9 | 0 | ALL CAPS |
| heading-sm | 40px | 28px | 400 | 1 | 0 | Project titles, post titles |
| subheading | 28px | 22px | 400 | 1.1 | 0 | |
| body | 18px | 17px | 400 | 1.5 | 0.005em | Left-aligned |
| body-sm | 15px | 15px | 400 | 1.5 | 0.01em | |
| label | 11px | 11px | 700 | 1.4 | 0.05em | ALL CAPS, section labels, tags |

Use `clamp()` between the mobile and desktop values rather than hard breakpoints for display, heading-lg and heading.

Never set body text below 15px. The 11px size is for labels only.

### Spacing and layout

- Base unit: 4px
- Scale: 5, 6, 8, 15, 19, 30, 32, 46, 76, 119 (px)
- Page max width: 1400px, side padding 30px (desktop), 19px (mobile)
- Section gap: 119px (desktop), 76px (mobile)
- Card padding: 30px (desktop), 19px (mobile)
- Element gap: 19px

### Radius

- Cards, images, diagrams, code blocks: `0`
- Links, buttons, inputs: `10px`

### CSS variables

```css
:root {
  --color-parchment: #e5e4e0;
  --color-ink: #1d1d1d;
  --color-paper: #ffffff;
  --color-ash: #bfbebe;
  --color-stone: #cdcdc9;
  --gradient-sphere: linear-gradient(255deg, rgb(250,203,14), rgb(240,107,168) 30%, rgb(120,186,230) 65%, rgb(255,255,255));

  --font-sans: 'Montserrat', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  --text-display: clamp(44px, 7vw, 88px);
  --text-heading-lg: clamp(36px, 5vw, 64px);
  --text-heading: clamp(32px, 4.5vw, 56px);
  --text-heading-sm: clamp(28px, 3.2vw, 40px);
  --text-subheading: clamp(22px, 2.4vw, 28px);
  --text-body: 18px;
  --text-body-sm: 15px;
  --text-label: 11px;

  --space-1: 5px;  --space-2: 8px;  --space-3: 15px; --space-4: 19px;
  --space-5: 30px; --space-6: 46px; --space-7: 76px; --space-8: 119px;

  --radius-interactive: 10px;
  --radius-card: 0;
  --page-max: 1400px;
}
```

---

## 4. Components

### Hero sphere
- Circle about 50% of viewport height (min 280px on mobile), filled with `--gradient-sphere`, positioned slightly right of center and partly behind the display headline.
- No border, no shadow.
- **Motion (new):** very slow drift (a few px, 20s+ loop) and a gentle, damped cursor-follow on desktop. Disable both under `prefers-reduced-motion`.
- Appears once, in the hero only.

### Display headline
Montserrat 400, ALL CAPS, `--text-display`, stacked tightly. Ink on parchment. Suggested copy (editable): `MALACHI / BACKEND / ENGINEER`.

### Ghost link
15px, ink, no fill, trailing `→`, 5px vertical padding, 10px radius hit area. Hover: underline plus the arrow shifts 3px right.

### Filter / tag button
1px ink border, 10px radius, padding 8px 19px, 11px bold caps label, tracked 0.05em. Hover: fill ink, text parchment. Active filter uses the filled state.

### Section label
11px, bold, ALL CAPS, 0.05em tracking, ink, left-aligned, with 76px space below before content. Number project labels as `01`, `02`, `03`.

### Project card
- White surface with a faint grid-paper background (1px lines in `#e5e4e0`, about 24px grid).
- 0 radius, no border, no shadow.
- Contents: index label (`01`), project title (`--text-heading-sm`), one-line problem statement, stack tags (label style), ghost links (Repo, Live, Case study), and the **architecture diagram** below.
- Hover: a 1px ink outline appears (no movement, no shadow).

### Architecture diagram
- Built by Codex as an **inline SVG React component** (one per project), not an image file.
- Drawn on the Paper canvas: 1px ink strokes, sharp-cornered boxes, simple arrowheads, no color, no fills except white.
- Labels: Montserrat 11px bold caps. Keep each diagram to about 5-8 nodes so it stays readable.
- Must scale responsively (`viewBox`, `width: 100%`) and stay legible on mobile.
- Subjects: **Kova** (payment link → escrow hold → release or refund), **Crawler** (sources → crawl → queue → parse → store), **Easybud** (gateway → microservices → queue/db). I will provide the flow details when we reach that phase.
- Optional: one real screenshot (API docs, dashboard, terminal) as a smaller secondary image, with the same 0 radius and a 1px ash border.

### Experience row
Hairline-divided rows (1px ash). Each row: dates (label style), company and role (`--text-subheading`), one line on the biggest outcome. Rows are Easybud, Precise Platforms, Codar.

### Stack grid
2 rows × 5 columns of white cells with 1px ash hairlines between them. Each cell is one name, centered, 15px ink. Cells: TypeScript, Node.js, PHP, Laravel, Go, Python, PostgreSQL, Redis, RabbitMQ / BullMQ, Docker. On mobile: 2 columns × 5 rows.

### Contact section
- Large heading in `--text-heading-lg`, ALL CAPS (copy editable, e.g. `LET'S WORK TOGETHER`).
- Main CTA: the email address as a large `mailto:` link in `--text-subheading`, with a ghost `COPY EMAIL` button beside it. The button copies to the clipboard and briefly changes its label to `COPIED`.
- One line under it: "Open to backend roles", in body style.
- Ghost links row: `RESUME →`, `GITHUB →`, `LINKEDIN →`.
- **No contact form.** Keep it a plain email link.
- Concentric circles sit behind this section.

### Resume
- The PDF lives in the project at `/public/resume.pdf` (do not link to Google Drive).
- Link to `/resume.pdf`, opened in a new tab with `rel="noopener"`.
- Also set a `download` filename of `Malachi-Backend-Engineer.pdf`, offered as a secondary "Download" action.
- The resume link also appears in the top nav area or hero ghost links, not only in Contact.
- The PDF must not contain a home address or other private details.

### Concentric circles
2-3 thin ash (or ink at 20%) circle outlines, 1px stroke, as background geometry behind the hero and the contact section. Never filled, never animated.

### Scroll indicator
`SCROLL ↓` in label style, fixed bottom-right with 30px inset on the hero, hidden after scrolling.

---

## 5. Notes (blog section)

Name in the UI: **Notes**. Posts are about what I'm learning and building, and are also shared on LinkedIn.

- **Storage and editing: local-only.** Notes are plain `.mdx` files in `/content/notes/`. I write them locally with a `/write` page that runs only in development, then commit and push. Vercel deploys and the site reads the files at build time, so Notes pages are static. **No database, no SQLite, no Keystatic, no CMS.** Vercel cannot save files from a deployed site, which is why writing happens locally.
  - `/write` form: title, tags (multi-select: `learning`, `building`), summary, and a large textarea for the MDX body.
  - On save, a server route writes `content/notes/<slug>.mdx` with the frontmatter filled in. The slug comes from the title (lowercase, hyphens). Refuse to overwrite an existing file and show a clear error.
  - `date` in the frontmatter is a full ISO datetime with timezone (for example `2026-11-21T14:30:00+01:00`), stamped automatically by the editor at save time. Do not read dates from git history, because Vercel builds use shallow git history.
  - Editing an existing note is done by opening its `.mdx` file in my editor. No edit UI is needed.
  - **Dev-only:** the `/write` page and its save route return 404 when `NODE_ENV` is `production`. Do not link to it anywhere, and mark it `noindex`.
  - **Password gate:** `WRITE_PASSWORD` is read from `.env.local`, which is gitignored and never committed, and is not set in Vercel. Provide a committed `.env.example` with an empty `WRITE_PASSWORD=`. The login form compares the password with `crypto.timingSafeEqual`, then sets an httpOnly, SameSite=Strict cookie that expires after 12 hours. Check the cookie on the save route too, not only on the page. Because the page only runs locally, this is a light guard.
- Posts have frontmatter: `title`, `date` (ISO datetime), `tags`, `summary`.
- **Ordering:** newest first by the `date` datetime, so two notes on the same day sort by time. The home page shows the 3 newest. Display the date as `21 NOV 2026` in label style (the time is used for sorting only, and may also be shown on the post page).
- **List page:** each row has date and tags (label style), the title (`--text-heading-sm`), a one-line summary, separated by 1px ash hairlines. Filter buttons at the top for All / Learning / Building.
- **Home page:** show the latest 3 notes only, plus a ghost link `ALL NOTES →`.
- **Post page:**
  - Reading column max 680px, left-aligned on the page grid.
  - Body: 18px, line-height 1.6 (the one place the body line height goes above 1.5).
  - Headings in caps style at `--text-heading-sm` and below.
  - Code blocks: `--font-mono` 14px, Paper background, 1px ash border, 0 radius, 19px padding, horizontal scroll. Inline code: stone background, 0 radius, small padding.
  - Blockquotes: 1px ink left border, no fill.
  - Footer: tags, `SHARE ON LINKEDIN →` ghost link, and previous / next links.
- **Extras:** RSS feed at `/rss.xml`, per-post `<title>`, description and Open Graph tags, and a generated OG image per post (parchment background, title in Montserrat caps, no sphere) so LinkedIn previews look right.

---

## 6. Accessibility and states

- Visible focus: 2px ink outline, 3px offset, on every interactive element.
- Ash is for lines only. Text is always ink on parchment or paper.
- Minimum hit area 44×44px for links and buttons on mobile.
- All motion respects `prefers-reduced-motion`.
- Diagrams get an `aria-label` / `<title>` describing the flow in one sentence.
- Semantic HTML: one `h1` per page, landmarks for nav, main, footer.

---

## 7. Do and don't

**Do**
- Use parchment as the only page background.
- Keep display text stacked, tight and in caps.
- Use hairlines (1px ash) instead of boxes to separate content.
- Keep the page rhythm: hero → work → experience → stack → notes → contact.

**Don't**
- Add a second text typeface, shadows, colored fills, or extra accent colors.
- Reuse the gradient anywhere except the hero sphere.
- Round cards, images, diagrams or code blocks.
- Center-align body paragraphs.
- Add stock photos, skill percentage bars, or testimonials.

---

## 8. Build phases

Complete one phase, then stop and wait for "go to phase N".

**Phase 0: Foundation**
Project setup, fonts (Montserrat, JetBrains Mono), CSS variables above, global styles, base layout shell with the 1400px container and page padding. Nothing visual beyond a blank parchment page and a type-scale test.

**Phase 1: Nav + Hero**
Top bar, display headline, gradient sphere (with motion), concentric circles, scroll indicator, ghost links. Fully responsive.

**Phase 2: Selected Work**
`projects.ts` data file, project card component, grid-paper background, tag and link styles, and the SVG diagram component pattern with **one** diagram first (Kova) to confirm the style. Then add the Crawler and Easybud diagrams once the style is approved.

**Phase 3: Experience + Stack**
Experience rows and the 2×5 stack grid.

**Phase 4a: Notes (reading side)**
MDX setup reading from `content/notes/`, one sample note for testing (with a full ISO datetime in `date`), list page with tag filter, post page, code block styling, home-page latest-3 section, newest first by datetime. No editor yet.

**Phase 4b: Local note editor**
The `/write` page, save route, password gate and dev-only guard per section 5. Test end to end locally: log in, write a note, and see it appear on `/notes` and on the home page. Confirm `/write` returns 404 in a production build.

**Phase 4c: Notes extras**
RSS feed, per-post SEO and Open Graph tags, generated OG image per post, LinkedIn share link, previous / next links.

**Phase 5: Contact + Footer**
Contact section per the spec in section 4 (Contact section), resume link to the local PDF, social links, concentric circles, footer. No contact form.

**Phase 6: Polish**
Responsive pass on every section, accessibility pass, motion and reduced-motion check, performance (fonts, images, Lighthouse), metadata, favicon, deploy.

