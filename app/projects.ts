export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  status?: string;
  tagline: string;
  description?: string;
  highlights?: string[];
  stack: string[];
  links?: ProjectLink[];
  diagramId: "kova" | "crawler" | "orvel-engine" | "easybud";
};

export const heroNodeProjects = {
  gateway: "easybud",
  queue: "crawler",
  worker: "kova",
  cache: "kova",
  database: "easybud",
} as const;

export const projects: Project[] = [
  {
    slug: "easybud",
    title: "Easybud",
    status: "Available on the App Store",
    tagline: "Fintech platform rebuilt as microservices.",
    description:
      "Easybud is a fintech platform for bill payments and event booking. I worked on its rebuild from a modular architecture to microservices, owning the Auth service and building the Events service and the bill payment logic in the Payments service.",
    highlights: [
      "KYC verification with NIN and BVN providers in the Auth service",
      "Seat booking with database transactions and row locks, so two users cannot buy the same seat",
      "Async transactions on RabbitMQ with retries and automatic refund events",
      "Data plans endpoint cut from nearly a minute to 3 to 5 seconds with Redis caching",
    ],
    stack: ["PHP (Laravel)", "Node.js", "TypeScript", "PostgreSQL", "Redis", "RabbitMQ", "AWS S3"],
    links: [{ label: "View on App Store", href: "https://apps.apple.com/ng/app/myeasybud/id6747009820" }],
    diagramId: "easybud",
  },
  {
    slug: "kova",
    title: "Kova",
    status: "In development",
    tagline: "Escrow for Instagram and WhatsApp sellers.",
    description:
      "Kova protects buyers and vendors in social commerce. A vendor creates a deal and shares a payment link in the DM, the buyer pays through Paystack, and the money is held until the buyer confirms delivery or a timer ends.",
    highlights: [
      "Funds held in a ledger, released on buyer confirmation or auto-release",
      "Disputes freeze funds and resolve as a full release or full refund",
      "Async payments on RabbitMQ with outbox/inbox patterns and idempotent handling",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "RabbitMQ", "Redis", "Paystack"],
    links: [{ label: "View repo", href: "https://github.com/malachi190/kova" }],
    diagramId: "kova",
  },
  {
    slug: "crawler",
    title: "Crawler",
    status: "Built",
    tagline: "Job aggregation with AI-tailored CVs.",
    description:
      "Crawler collects job listings from APIs and scrapers into one searchable place. Scheduled crawls, retries and deduplication keep the data clean, and the Gemini API tailors a CV to each job based on the user's profile.",
    highlights: [
      "Scheduled crawls with retries and deduplication",
      "Profile-based job matching",
      "AI CV tailoring with the Gemini API, with JWT authentication",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "React"],
    links: [
      { label: "View repo", href: "https://github.com/malachi190/job-aggregator-backend" },
    ],
    diagramId: "crawler",
  },
  {
    slug: "orvel-engine",
    title: "Orvel Engine",
    tagline: "A local tool that finds local businesses, audits their websites, and sends human-approved outreach emails.",
    stack: ["TypeScript", "PostgreSQL", "Redis", "BullMQ", "Prisma", "Playwright"],
    links: [{ label: "View repo", href: "https://github.com/malachi190/orvel-engine" }],
    diagramId: "orvel-engine",
  },
];
