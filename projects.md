# projects.md

Content source for the **Selected Work** section (Phase 2). Use it to fill `projects.ts`.

Notes for Codex:
- Use the text as written. Do not add features, metrics or claims that are not here.
- Each project card shows: index, title, tagline, description, highlights, stack tags, links, and the architecture diagram.
- The diagram for each project is drawn from its "Diagram flow" below. Keep it to the listed nodes, in this order.
- Do Kova first (it sets the diagram style), then Crawler and Easybud after I approve.

---

## 01 Kova

- **Slug:** `kova`
- **Status:** In development
- **Tagline:** Escrow for Instagram and WhatsApp sellers.
- **Description:** Kova protects buyers and vendors in social commerce. A vendor creates a deal and shares a payment link in the DM, the buyer pays through Paystack, and the money is held until the buyer confirms delivery or a timer ends.
- **Highlights:**
  - Funds held in a ledger, released on buyer confirmation or auto-release
  - Disputes freeze funds and resolve as a full release or full refund
  - Async payments on RabbitMQ with outbox/inbox patterns and idempotent handling
- **Stack:** NestJS, TypeScript, PostgreSQL, RabbitMQ, Redis, Paystack
- **Links:** Repo: https://github.com/malachi190/kova
- **Diagram flow:** Vendor creates deal → Payment link → Buyer pays (Paystack) → Webhook → RabbitMQ (outbox/inbox) → Ledger (funds held) → Delivery confirmed, auto-release, or dispute → Release to vendor or refund to buyer

---

## 02 Crawler

- **Slug:** `crawler`
- **Status:** Built
- **Tagline:** Job aggregation with AI-tailored CVs.
- **Description:** Crawler collects job listings from APIs and scrapers into one searchable place. Scheduled crawls, retries and deduplication keep the data clean, and the Gemini API tailors a CV to each job based on the user's profile.
- **Highlights:**
  - Scheduled crawls with retries and deduplication
  - Profile-based job matching
  - AI CV tailoring with the Gemini API, with JWT authentication
- **Stack:** NestJS, TypeScript, PostgreSQL, Redis, BullMQ, React
- **Links:** Repo: https://github.com/malachi190/job-aggregator-backend
- **Diagram flow:** Sources (APIs and scrapers) → Scheduler (BullMQ) → Crawl workers (retries) → Deduplication → PostgreSQL → Job matching and CV tailoring (Gemini API) → React app

---

## 03 Easybud

- **Slug:** `easybud`
- **Status:** Pre-launch (worked on 09/2024 to 03/2026)
- **Tagline:** Fintech platform rebuilt as microservices.
- **Description:** Easybud is a pre-launch fintech platform for bill payments and event booking. I worked on its rebuild from a modular architecture to microservices, owning the Auth service and building the Events service and the bill payment logic in the Payments service.
- **Highlights:**
  - KYC verification with NIN and BVN providers in the Auth service
  - Seat booking with database transactions and row locks, so two users cannot buy the same seat
  - Async transactions on RabbitMQ with retries and automatic refund events
  - Data plans endpoint cut from nearly a minute to 3 to 5 seconds with Redis caching
- **Stack:** PHP (Laravel), Node.js, TypeScript, PostgreSQL, Redis, RabbitMQ, AWS S3
- **Links:** None (private work project). Do not render a repo link.
- **Diagram flow:** Client → Auth service (KYC: NIN and BVN) / Events service (seat booking, row locks) / Payments service (bill providers) → RabbitMQ (retry job, refund event) → Redis cache and PostgreSQL. Services talk to each other with service tokens.