# Portfolio design.md (v3: "Settled")

> Malachi Okpleya, backend engineer (Java, Spring Boot), with frontend and product range.
> The page is set like an engineering drawing on aluminium: black type, one signal colour.
> The work is shown as systems you can run, not screenshots in a carousel.

Replaces v2 "Cobalt Systems" completely. Routes, Notes and `/write` stay.

---

## 1. Brief

| | |
|---|---|
| Subject | A backend engineer who builds systems that move money: ledgers, queues, payments |
| Audience | Hiring managers and engineers screening for backend roles |
| Primary job | In under a minute: "Java backend, payments, can also ship product UI", then let them run the systems |
| Projects | Kova (flagship, Java), Easybud (production, microservices), Crawler (product, full stack) |

## 2. Tokens

### Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#ECEDEE` | Page ground. Cool aluminium, never cream |
| `--ink` | `#000000` | Type and line-work. True black, not a tinted near-black |
| `--signal` | `#FF4F00` | International orange. Packets, active state, focus, the status light. Contact band ground. Never small body text on paper |
| `--graphite` | `#575B61` | Secondary text (6.2:1 on paper) |
| `--rule` | `#C4C7CB` | Idle diagram lines, hairlines |
| `--white` | `#FFFFFF` | Diagram node fill, so systems read as raised from the page |
| `--fault` | `#C0141C` | Failure paths in diagrams only (retry, DLQ, refund) |

Why orange: international orange is the colour engineering uses for things that must not fail (aerospace, bridges, safety gear). Kova's own brand is forest + sunflower, so the portfolio stays away from green and yellow.

### Type

One family, **Archivo** (variable: `wght` 100–900, `wdth` 62–125). Width is the typographic device:
expanded and heavy for display, normal for reading. **JetBrains Mono** appears only inside diagrams, for real code identifiers (`order.paid`, `SKIP LOCKED`).

| Role | Size | Settings |
|---|---|---|
| Display | clamp(44px, 8.4vw, 148px) | wdth 125, wght 800, lh 0.9, tracking -0.035em |
| Project title | clamp(56px, 12vw, 200px) | wdth 62→125 driven by scroll, wght 800 |
| Heading | clamp(32px, 4.4vw, 64px) | wdth 115, wght 750, lh 1 |
| Lead | clamp(19px, 1.6vw, 23px) | wdth 100, wght 450, lh 1.4 |
| Body | 17px | wdth 100, wght 400, lh 1.55 |
| Small | 14.5px | wdth 100, wght 500 |

Sentence case everywhere. No all-caps labels, no eyebrow above every heading, no middle-dot meta strings, no arrow glyphs appended to link text (icons are separate SVGs).

### Layout

12-column grid, 1440px max, 24/40/56px gutters by breakpoint. Everything left-aligned. Sections are separated by space and one 1px ink rule, not by boxes.

```
Malachi Okpleya                       Work  Stack  Experience  Notes  [Resume]
(o) photo, 80px, greyscale
I BUILD THE
BACKEND YOUR
PRODUCT RUNS ON.
Backend engineer in Lagos...                       (o) Open to backend roles
[See the systems]  [Resume]
=====================================*========================  (packet rides the rule once)

Kova                                     Marketplace with escrow built in.
(wide title, expands as it scrolls in)    Java 25  Spring Boot 4  ...
+-------------+---------------------------------------------------+
| Run a flow  |                                                   |
| o Buyer pays|        live architecture diagram (SVG)            |
| o Release   |                                                   |
| o Withdraw  |                                                   |
| o Retries   |                                                   |
+-------------+---------------------------------------------------+
  1 step   2 step   3 step ... (ordered: real sequences)
  fact | fact | fact            [product shot slot]
```

## 3. Principles

1. **The memorable thing is the systems.** Each project carries an architecture diagram you can run: pick a flow, watch the request travel, read one line per hop. Everything around it stays quiet.
2. **Width means load.** Type compresses and expands: once in the hero load, and on project titles as they scroll in. Nowhere else.
3. **Orange is a signal.** It marks what is moving or active right now. Idle is grey, done is black.
4. **Less text.** One line of description per project, three facts, the stack. The diagrams carry the detail.
5. **Flat.** No shadows, gradients, glass or cards-with-shadows. Raised = white fill + 1.5px ink line.

## 4. Motion

| Moment | Trigger | What happens |
|---|---|---|
| Hero | Page load, once | Portrait fades in, headline lines widen from wdth 62 to 125, then an orange packet rides the rule and lights the status dot |
| Project title | Scroll (CSS `animation-timeline: view()`) | Width 62 → 125 as the title enters. Static where unsupported |
| Diagrams | First time in view, then on demand | Lines draw in, then the first flow plays once. Visitors pick flows, pause, step |
| Stack items | Hover / focus | Item widens to wdth 125 |

`prefers-reduced-motion`: no width animation, no moving packets. Diagrams jump between steps.

## 5. Diagram engine

`app/components/diagrams/system-diagram.tsx` renders any `SystemSpec` (`app/components/diagrams/specs/*`):
nodes (kind: client, service, store, queue, external) with a wide and a narrow layout, edges routed orthogonally between nodes, and flows made of steps. A step travels one or more edges as `"from>to"` hops, can be marked `fault`, and has one caption.

## 6. Image slots

`ProductShot` renders a screenshot when `src` is set. Without one it shows a labelled placeholder in development and nothing in production. Slots are listed in `projects.ts` under `shots`.
