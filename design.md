# Portfolio design.md (v2: "Cobalt Systems")

> A backend engineer's portfolio that looks like the thing he builds: a system you can watch run.
> Saturated cobalt and cool chalk. Big, wide-set, friendly type. One live architecture diagram in the hero that doubles as navigation.
> This REPLACES the old parchment / OFF+BRAND design completely. Keep the content, routes and Notes system. Discard the old visual language (parchment, ink, ash, iridescent sphere, concentric circles, all-caps headings, numbered labels).

---

## 0. Working rules for Codex (read first)

This is a **rebuild** of the visual layer, done in **phases**. Do not build everything at once.

1. Work on **one phase at a time**, starting with Phase 0. Only move on when I say "go to phase N".
2. Do only what the current phase lists. No scaffolding, placeholders or files for later phases.
3. Keep replies short: what you changed, which files, anything I need to decide.
4. Don't re-read or rewrite the whole repo each time. Open only the files the phase touches.
5. Never hardcode colors, sizes, radii or fonts. Always use the CSS variables below.
6. Existing content and logic stays: `projects.ts`, Notes (MDX in `/content/notes/`), the `/write` dev-only editor, `/public/resume.pdf`, RSS. Restyle them, don't rewrite them unless the phase says so.
7. Delete old design tokens and unused old components as you replace them. No dead code from the parchment design.
8. If something here is unclear or conflicts, ask one short question before building.
9. At the end of each phase, stop and list what's done so I can review.

---

## 1. Site structure

Single-page portfolio plus Notes. Same routes as before.

| Route | Content |
|-------|---------|
| `/` | Hero → Work → Experience → Stack → Latest Notes → Contact |
| `/notes` | All posts, filter by tag |
| `/notes/[slug]` | Single post |
| `/write` | Local-only note editor. Development only, 404 in production. Not linked anywhere, `noindex` |
| `/work/[slug]` (optional, later) | Case study per project |

Projects in order: **Kova, Crawler, Easybud**. Build from `projects.ts`, never hardcode markup. The third slot may change.

Navigation: a simple top bar, not sticky. Left: "Malachi" wordmark. Right: Work, Notes, Contact, and a pill button **Resume**. On mobile, inline links that wrap, no hamburger.

---

## 2. Design concept and principles

**Concept:** the site is a drawing of a system. White line-work on a cobalt field, like an architecture diagram that came alive. Backend work is invisible to most people, so the design makes it visible.

**The one memorable thing:** the hero diagram (section 5). Everything else stays quiet so it can shine.

Principles:
- Bold color blocks, not boxes. Sections are full-width bands alternating cobalt and chalk.
- Type is the personality: large, wide-set, sentence case, tightly spaced.
- Lines are white on cobalt, navy on chalk. Strokes are 1.5px, rounded line caps.
- Flat. No drop shadows, no gradients, no glass blur, no texture.
- Left-aligned, always.
- Orange is a signal, used like a status light: small dots, moving packets, the active state. It is never a text color and never a section background.
- Motion shows how a system behaves (a request flowing through it), and answers the visitor's actions. No fade-and-slide entrances on every section, no hover animation on every card.

---

## 3. Tokens

### Colors

| Token | Value | Use |
|-------|-------|-----|
| `--color-cobalt` | `#2b3bff` | Hero, stack and contact bands, diagram panels |
| `--color-chalk` | `#eef0ff` | Light bands (work, experience, notes) |
| `--color-white` | `#ffffff` | Text on cobalt, cards on chalk, code blocks |
| `--color-navy` | `#0b1236` | Text on chalk, footer band |
| `--color-flare` | `#ff6a3d` | Signal only: dots, packets, active filter fill, focus accent. Text on flare is navy |
| `--color-haze` | `#9aa6ff` | Secondary line-work and hairlines on cobalt. Never text |
| `--color-mist` | `#c9cef5` | Hairlines on chalk. Never text |

Contrast rules: white on cobalt and navy on chalk for all text. Links on chalk may use cobalt. Never put haze, mist or flare text on any background.

### Typography

Two families, clearly different:

- **Display: Bricolage Grotesque** (Google Fonts, variable, weights 500 to 800, with the `wdth` axis). Headlines, project titles, post titles, the big email link.
- **Text: Hanken Grotesk** (Google Fonts, weights 400, 500, 700). Body, labels, buttons, nav.
- **Code only: JetBrains Mono** (400). Inside Notes code blocks and inline code. Nowhere else.

Load with `next/font`, expose as variables:

```css
--font-display: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
--font-sans: 'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
```

Headlines are **sentence case**, never all caps. Use `font-variation-settings: 'wdth' 85` on display and heading-lg for a slightly condensed, poster feel; heading and below use normal width.

| Role | Desktop | Mobile (≤640px) | Family / weight | Line height | Tracking |
|------|---------|-----------------|-----------------|-------------|----------|
| display | 128px | 48px | Display 700 | 0.95 | -0.03em |
| heading-lg | 80px | 38px | Display 700 | 0.98 | -0.025em |
| heading | 56px | 32px | Display 600 | 1.02 | -0.02em |
| heading-sm | 36px | 26px | Display 600 | 1.1 | -0.015em |
| subheading | 24px | 20px | Hanken 500 | 1.3 | -0.005em |
| body | 18px | 17px | Hanken 400 | 1.55 | 0 |
| body-sm | 15px | 15px | Hanken 400 | 1.5 | 0.005em |
| label | 13px | 13px | Hanken 500 | 1.4 | 0.01em, sentence case |

Use `clamp()` between mobile and desktop values for display, heading-lg and heading. Never set text below 13px, and never set body text below 15px. Body line length stays under 70 characters.

### Spacing and layout

- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144 (px)
- Page max width: 1320px. Side padding: 32px desktop, 20px mobile
- Section vertical padding: 144px desktop, 80px mobile
- Element gap: 24px. Card padding: 32px desktop, 20px mobile
- Bands are full-bleed; content inside is constrained to the page max width.

### Radius (different on purpose)

- Large panels (diagram panels, note cards, post images): `28px`
- Buttons, tags, links with a hit area: `999px` (pill)
- Inputs, code blocks, inline code: `12px`

### CSS variables

```css
:root {
  --color-cobalt: #2b3bff;
  --color-chalk: #eef0ff;
  --color-white: #ffffff;
  --color-navy: #0b1236;
  --color-flare: #ff6a3d;
  --color-haze: #9aa6ff;
  --color-mist: #c9cef5;

  --font-display: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
  --font-sans: 'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  --text-display: clamp(48px, 9vw, 128px);
  --text-heading-lg: clamp(38px, 6vw, 80px);
  --text-heading: clamp(32px, 4.5vw, 56px);
  --text-heading-sm: clamp(26px, 3vw, 36px);
  --text-subheading: clamp(20px, 2vw, 24px);
  --text-body: 18px;
  --text-body-sm: 15px;
  --text-label: 13px;

  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
  --space-9: 96px; --space-10: 144px;

  --radius-panel: 28px;
  --radius-pill: 999px;
  --radius-input: 12px;
  --page-max: 1320px;
  --stroke: 1.5px;
}
```

---

## 4. Components

### Buttons and links
- **Primary pill:** white fill on cobalt bands, navy fill on chalk bands. 16px text, weight 500, padding 12px 24px, min height 44px. Hover: fill swaps to flare with navy text.
- **Outline pill:** 1.5px border in current text color, same size. Hover: fills with the text color, text takes the band color.
- **Text link:** underlined, current text color. Hover: underline thickens. External links get a small inline-SVG diagonal arrow icon after the text. Do not type arrow characters into labels.
- Link text says what happens: "View repo", "Open live site", "Read case study", "Download resume".

### Tag
Pill, 1.5px border in current text color, 13px weight 500, padding 4px 12px. Not clickable except in the Notes filter.

### Filter button (Notes)
Same as tag, but clickable, min height 44px on mobile. Hover: fills with text color. Active: flare fill, navy text.

### Section heading
Each section opens with a **heading-lg or heading** in sentence case. No small label or eyebrow above it. Section copy is one short sentence at most.

### Status chip
Small pill with a flare dot and the text "Open to backend roles". Appears in the hero and in Contact. The dot pulses once on page load only, then stays still.

---

## 5. Hero (the memorable moment)

Full-width **cobalt** band, about 100vh (min 640px). Nav sits on top in white.

Layout (desktop): headline left, live diagram right, overlapping slightly so they feel like one composition.

```
[Malachi]                   Work  Notes  Contact  (Resume)

I build the backend
your product
runs on.                  [ gateway ]--[ queue ]--[ worker ]
                                 \                   |
(Open to backend roles)           [ cache ]------[ database ]
[View work]  [Download resume]
```

- **Headline** (display, white, sentence case, 3 stacked lines): `I build the backend your product runs on.` Copy is editable.
- Under it: one line of body text, e.g. "Backend engineer working in TypeScript, PHP and Go." Then the status chip, then a primary pill **View work** and an outline pill **Download resume**.
- **The diagram:** an inline SVG React component, white 1.5px line-work on cobalt, rounded corners on node boxes (8px), 5 nodes with short labels in Hanken 13px weight 500: Gateway, Queue, Worker, Cache, Database. Haze for connecting lines, white for node outlines.
- **Diagram is navigation:** each node is a focusable link. The nodes map to the projects (for example Queue → Crawler, Worker → Kova, Gateway → Easybud; mapping lives in `projects.ts`). Hover or focus a node: it fills white with cobalt text and a small tooltip names the project. Click: smooth-scrolls to that project card.
- **Motion, one orchestrated moment on load:** the lines draw in (stroke-dashoffset, about 1.2s, staggered), then a single flare-colored packet travels Gateway → Queue → Worker → Database. After that the diagram is still. A visitor clicking or hovering a node sends a packet to it. Nothing else on the page moves on its own.
- **Reduced motion:** the diagram renders fully drawn and static; node hover still works with no animation.
- **Mobile:** headline first, diagram below it at full width (viewBox scaling), nodes remain 44px minimum tap targets.

No scroll indicator, no sphere, no concentric circles.

---

## 6. Work

Full-width **chalk** band. Heading-lg: `Selected work`. Navy text.

Each project is one full-width row (not a grid of small cards), stacked with 96px between rows:

```
| Kova                              |  [ cobalt panel with     ]
| Escrow for social commerce sellers|  [ white line diagram    ]
| (TypeScript) (Postgres) (Redis)   |  [                       ]
| View repo   Open live site        |  [                       ]
```

- Left column (about 40%): project title (heading), one-line problem statement (subheading), tags, text links.
- Right column (about 60%): a **cobalt panel**, 28px radius, containing that project's architecture diagram in white line-work. Padding 32px.
- On mobile: text first, then the panel, full width.
- **No project numbering.** The projects are not a sequence.
- **Diagrams:** one inline SVG React component per project, 5 to 8 nodes, labels Hanken 13px weight 500, `viewBox` + `width: 100%`, `<title>` describing the flow in one sentence. Same drawing language as the hero diagram.
  - Kova: payment link → escrow hold → release or refund
  - Crawler: sources → crawl → queue → parse → store
  - Easybud: gateway → microservices → queue and database
  - I will provide the flow details when we reach this phase.
- **Diagram motion (answers the visitor):** on hover or focus of the panel, a flare packet runs through the flow once. Static otherwise.
- Optional: one real screenshot (API docs, terminal, dashboard) as a smaller secondary image below the diagram, 28px radius, no border.

---

## 7. Experience

**Chalk** band continuing from Work, separated by a 1.5px mist hairline. Heading-lg: `Where I've worked`.

This content is a real timeline, so it is shown as one: a vertical 1.5px navy line on the left with a small navy dot per role (flare dot on the most recent). Each entry:
- Dates (label style)
- Company and role (heading-sm)
- One line on the biggest outcome (body)

Roles: Easybud, Precise Platforms, Codar. Dates and one-liners come from the resume.

---

## 8. Stack

Full-width **cobalt** band. Heading-lg in white: `What I build with`.

Instead of a flat grid of equal boxes, group the stack by the layer it plays in a system. Four columns on desktop (2 on tablet, 1 on mobile), each with a heading-sm group name and a plain list in body text, separated by 1.5px haze vertical hairlines:

| Group | Items |
|-------|-------|
| Languages | TypeScript, PHP, Go, Python |
| Frameworks | Node.js, Laravel |
| Data and messaging | PostgreSQL, Redis, RabbitMQ, BullMQ |
| Delivery | Docker |

No icons, no logos, no skill bars. Items are plain text in white.

---

## 9. Notes (blog section)

UI name: **Notes**. Posts are about what I'm learning and building, also shared on LinkedIn.

### Storage and editor (unchanged logic)

- **Local-only.** Notes are plain `.mdx` files in `/content/notes/`. I write them locally with a `/write` page that runs only in development, then commit and push. Vercel builds from the files, so Notes pages are static. **No database, no SQLite, no Keystatic, no CMS.**
  - `/write` form: title, tags (multi-select: `learning`, `building`), summary, large textarea for the MDX body.
  - On save, a server route writes `content/notes/<slug>.mdx` with frontmatter filled in. Slug from title (lowercase, hyphens). Refuse to overwrite an existing file and show a clear error.
  - `date` is a full ISO datetime with timezone (for example `2026-11-21T14:30:00+01:00`), stamped automatically at save time. Do not read dates from git history.
  - Editing an existing note is done in my editor. No edit UI.
  - **Dev-only:** `/write` and its save route return 404 when `NODE_ENV` is `production`. Not linked anywhere, `noindex`.
  - **Password gate:** `WRITE_PASSWORD` read from `.env.local` (gitignored, not set in Vercel). Commit an `.env.example` with an empty `WRITE_PASSWORD=`. Compare with `crypto.timingSafeEqual`, then set an httpOnly, SameSite=Strict cookie that expires after 12 hours. Check the cookie on the save route too.
- Frontmatter: `title`, `date` (ISO datetime), `tags`, `summary`.
- **Ordering:** newest first by datetime. Home page shows the 3 newest.
- Date display: `21 Nov 2026` (label style). Time is for sorting only and may also show on the post page.

### Notes styling

- **Home section:** **chalk** band. Heading-lg: `Latest notes`. Three notes as white cards, 28px radius, 32px padding, no border or shadow. Each card: date and tags (label), title (heading-sm), one-line summary (body-sm). Hover: card fill changes to navy with white text. Below: text link `All notes`.
- **List page:** chalk page. Heading-lg `Notes`. Filter buttons: All, Learning, Building. Then the same white cards in a single column, newest first.
- **Post page:**
  - Chalk background, reading column max 680px, left-aligned on the page grid.
  - Title in heading, date and tags above it in label style.
  - Body 18px, line-height 1.6. Headings in Display font, sentence case, heading-sm and below.
  - Code blocks: `--font-mono` 14px, white background, 12px radius, 19px padding, horizontal scroll, no border. Inline code: mist background, 6px radius, 2px 6px padding.
  - Blockquotes: 3px cobalt left border, no fill, 24px left padding.
  - Footer: tags, `Share on LinkedIn` text link, previous and next links.
- **Extras:** RSS at `/rss.xml`, per-post `<title>`, description and Open Graph tags, generated OG image per post: cobalt background, title in Bricolage Grotesque white, small wordmark bottom-left.

---

## 10. Contact and footer

Full-width **cobalt** band. Heading-lg in white: `Let's work together`.

- The email address as a very large `mailto:` link in Display font at heading size, white, underlined, with an outline pill button **Copy email** beside it. Clicking copies to the clipboard and the label changes to `Copied` for 2 seconds.
- Under it: the status chip "Open to backend roles".
- Text links row: Resume (opens `/resume.pdf` in a new tab with `rel="noopener"`), GitHub, LinkedIn. Also a secondary "Download" for the resume with `download="Malachi-Backend-Engineer.pdf"`.
- **No contact form.**
- The resume PDF lives at `/public/resume.pdf`, not Google Drive. It must not contain a home address or private details. The resume link also appears in the top nav (pill) and hero.
- **Footer:** navy band, white text at body-sm: wordmark, year, and links to GitHub, LinkedIn, RSS.

---

## 11. Accessibility and states

- Visible focus: 3px **white** outline with 3px offset on cobalt and navy bands; 3px **navy** outline on chalk bands. Applies to every interactive element, including diagram nodes.
- Text contrast follows section 3: white on cobalt, navy on chalk, white on navy.
- Minimum hit area 44×44px for links, buttons and diagram nodes.
- All motion respects `prefers-reduced-motion`.
- Diagrams get an `aria-label` and `<title>` describing the flow in one sentence. Hero diagram nodes are real links with accessible names.
- Semantic HTML: one `h1` per page, landmarks for nav, main, footer.
- Empty states: Notes list with no posts says "No notes yet. Check back soon."

---

## 12. Do and don't

**Do**
- Alternate full-bleed cobalt and chalk bands.
- Keep headlines large, sentence case and tightly spaced.
- Draw every diagram in the same line-work style.
- Let the hero diagram be the only thing that moves without being touched.

**Don't**
- Use all-caps headings, numbered project labels, eyebrow labels above headings, or arrows typed into link text.
- Add shadows, gradients, glass effects, or extra accent colors.
- Use flare as text or as a large fill.
- Use monospace anywhere except Notes code.
- Center-align body copy.
- Add stock photos, skill bars, testimonials, or a contact form.
- Fade-and-slide every section in, or add hover animations to every card.

---

## 13. Build phases

Complete one phase, then stop and wait for "go to phase N".

**Phase 0: Reset and foundation**
Remove the old parchment tokens, sphere, concentric circles and all-caps styles. Set up fonts (Bricolage Grotesque, Hanken Grotesk, JetBrains Mono), the new CSS variables, global styles, the band layout (full-bleed band + 1320px container), and a type-scale test page showing every role on both cobalt and chalk.

**Phase 1: Nav + Hero**
Top bar, headline, status chip, buttons, the hero SVG diagram with its load animation and node navigation. Fully responsive.

**Phase 2: Work**
`projects.ts` (add the node mapping for the hero), project row component, cobalt diagram panel, tag and link styles. Build the **Kova** diagram first to confirm the style, then Crawler and Easybud once approved.

**Phase 3: Experience + Stack**
Timeline and the grouped stack columns.

**Phase 4a: Notes (reading side)**
MDX setup reading from `content/notes/`, one sample note (full ISO datetime), list page with filter, post page, code styling, home-page latest 3, newest first by datetime. No editor yet.

**Phase 4b: Local note editor**
`/write`, save route, password gate, dev-only guard per section 9. Test end to end locally and confirm `/write` returns 404 in a production build.

**Phase 4c: Notes extras**
RSS, per-post SEO and Open Graph, generated OG image, LinkedIn share link, previous and next links.

**Phase 5: Contact + Footer**
Per section 10.

**Phase 6: Polish**
Responsive pass on every band, accessibility pass, reduced-motion check, performance (fonts, images, Lighthouse), metadata, favicon, deploy.