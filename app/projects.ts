import { crawlerArchitecture } from "./components/diagrams/specs/crawler";
import { easybudArchitecture } from "./components/diagrams/specs/easybud";
import { kovaArchitecture, kovaOrderStates } from "./components/diagrams/specs/kova";
import type { SystemSpec } from "./components/diagrams/types";

export type ProjectLink = { label: string; href: string; icon: "github" | "arrow-up-right" };

export type ProjectFact = { title: string; detail: string };

/** A product screenshot. Leave `src` empty until the image exists: a placeholder shows in development only. */
export type ProductShot = {
  src?: string;
  alt: string;
  /** What to capture, shown on the development placeholder. */
  brief: string;
  /** "desktop" is 16:10, "phone" is 9:19.5. */
  frame: "desktop" | "phone";
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  status: string;
  summary: string;
  facts: ProjectFact[];
  stack: string[];
  links: ProjectLink[];
  systems: { heading: string; spec: SystemSpec }[];
  shots: ProductShot[];
};

export const projects: Project[] = [
  {
    slug: "kova",
    name: "Kova",
    kind: "Marketplace with escrow built in",
    status: "In development",
    summary:
      "Buyers pay into escrow, sellers ship, and money moves only when the buyer confirms or a timer runs out. Every transaction stays inside the app.",
    facts: [
      { title: "Double-entry ledger", detail: "Append-only, in kobo, balanced by a Postgres trigger." },
      { title: "Transactional outbox", detail: "Events commit with the write that caused them." },
      { title: "Idempotent by design", detail: "Webhooks, consumers, transfers and refunds." },
    ],
    stack: ["Java 25", "Spring Boot 4", "Spring Modulith", "PostgreSQL", "RabbitMQ", "Redis", "Paystack", "Next.js"],
    links: [{ label: "Source", href: "https://github.com/malachi190/Kova_V2", icon: "github" }],
    systems: [
      { heading: "Architecture", spec: kovaArchitecture },
      { heading: "Order lifecycle", spec: kovaOrderStates },
    ],
    shots: [
      { alt: "A Kova listing from a verified seller, with the amount held in escrow.", brief: "Kova listing page with the “held in escrow” badge (desktop, 1600×1000)", frame: "desktop" },
      { alt: "A Kova seller wallet showing pending, available and processing balances.", brief: "Seller wallet: Pending, Available, Processing (desktop, 1600×1000)", frame: "desktop" },
    ],
  },
  {
    slug: "easybud",
    name: "Easybud",
    kind: "Fintech app for bills and events",
    status: "Live on the App Store",
    summary:
      "I worked on the rebuild from a modular architecture to microservices. I owned Auth and built bill payments and event booking.",
    facts: [
      { title: "About a minute to 3–5 s", detail: "Data plans served from Redis, refreshed in the background." },
      { title: "Retry, then refund", detail: "Failed payments retry on a schedule, then refund themselves." },
      { title: "No double bookings", detail: "Seat rows locked inside a transaction." },
    ],
    stack: ["Node.js", "Laravel", "PostgreSQL", "RabbitMQ", "Redis", "WebSockets", "AWS S3"],
    links: [{ label: "App Store", href: "https://apps.apple.com/ng/app/myeasybud/id6747009820", icon: "arrow-up-right" }],
    systems: [{ heading: "Architecture", spec: easybudArchitecture }],
    shots: [
      { alt: "Easybud bill payment screen.", brief: "Easybud bill payment screen (App Store screenshot, 1290×2796)", frame: "phone" },
      { alt: "Easybud event seat selection.", brief: "Easybud event booking or seat picker (App Store screenshot)", frame: "phone" },
    ],
  },
  {
    slug: "crawler",
    name: "Crawler",
    kind: "Job search with AI-tailored CVs",
    status: "Built",
    summary:
      "Pulls jobs from APIs and job boards into one feed, matches them to your profile, and tailors your CV to the role you pick.",
    facts: [
      { title: "Scheduled crawls", detail: "Retries with backoff, deduped before saving." },
      { title: "Profile matching", detail: "Jobs ranked against what you have done." },
      { title: "Full stack", detail: "NestJS API and the React app on top." },
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "React", "Gemini API"],
    links: [{ label: "Source", href: "https://github.com/malachi190/job-aggregator-backend", icon: "github" }],
    systems: [{ heading: "Architecture", spec: crawlerArchitecture }],
    shots: [
      { alt: "Crawler job matches for a signed-in user.", brief: "Crawler matched jobs list (desktop, 1600×1000)", frame: "desktop" },
    ],
  },
];
