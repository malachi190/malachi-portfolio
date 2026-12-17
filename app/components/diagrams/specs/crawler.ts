import type { SystemSpec } from "../types";

const A = 24;
const B = 210;
const W = 158;

export const crawlerArchitecture: SystemSpec = {
  id: "crawler-architecture",
  title: "Crawler architecture",
  description:
    "A scheduler queues crawl jobs on BullMQ. Crawl workers pull listings from job APIs and scraped job boards, dedupe them and save them to PostgreSQL. A React app talks to a NestJS API with JWT auth, which matches jobs to profiles and asks the Gemini API to tailor CVs.",
  wide: { w: 1080, h: 404 },
  narrow: { w: 392, h: 520 },
  nodes: [
    { id: "web", label: "React app", sub: "search, CVs", kind: "client", wide: { x: 24, y: 224, w: 150, h: 72 }, narrow: { x: A, y: 16, w: W, h: 56 } },
    { id: "api", label: "NestJS API", sub: "JWT auth", kind: "service", wide: { x: 224, y: 224, w: 170, h: 72 }, narrow: { x: A, y: 112, w: W, h: 56 } },
    { id: "gemini", label: "Gemini API", sub: "CV tailoring", kind: "external", wide: { x: 224, y: 40, w: 170, h: 72 }, narrow: { x: B, y: 112, w: W, h: 56 } },
    { id: "pg", label: "PostgreSQL", sub: "jobs, profiles", kind: "store", wide: { x: 464, y: 224, w: 170, h: 72 }, narrow: { x: A, y: 224, w: W, h: 56 } },
    { id: "scheduler", label: "Scheduler", sub: "cron", kind: "service", wide: { x: 464, y: 40, w: 170, h: 72 }, narrow: { x: B, y: 224, w: W, h: 56 } },
    { id: "queue", label: "BullMQ", sub: "on Redis", kind: "queue", wide: { x: 704, y: 40, w: 170, h: 72 }, narrow: { x: B, y: 336, w: W, h: 56 } },
    { id: "workers", label: "Crawl workers", sub: "retry, dedupe", kind: "service", wide: { x: 704, y: 224, w: 170, h: 72 }, narrow: { x: A, y: 336, w: W, h: 56 } },
    { id: "apis", label: "Job APIs", kind: "external", wide: { x: 924, y: 140, w: 132, h: 72 }, narrow: { x: B, y: 448, w: W, h: 56 } },
    { id: "boards", label: "Job boards", sub: "scraped", kind: "external", wide: { x: 924, y: 308, w: 132, h: 72 }, narrow: { x: A, y: 448, w: W, h: 56 } },
  ],
  edges: [
    { a: "web", b: "api" },
    { a: "api", b: "gemini" },
    { a: "api", b: "pg" },
    { a: "scheduler", b: "queue" },
    { a: "queue", b: "workers" },
    { a: "workers", b: "pg" },
    {
      a: "workers",
      b: "apis",
      wide: { from: "right", to: "left", fromOffset: -18, via: 899 },
      narrow: { from: "right", to: "left", fromOffset: 18, points: [[196, 382], [196, 476]] },
    },
    { a: "workers", b: "boards", wide: { from: "right", to: "left", fromOffset: 18, via: 899 } },
  ],
  flows: [
    {
      id: "crawl",
      name: "Scheduled crawl",
      steps: [
        { hops: ["scheduler>queue"], text: "On a schedule, one crawl job per source goes on the queue." },
        { hops: ["queue>workers"], text: "Workers take jobs off the queue." },
        { hops: ["workers>apis>workers", "workers>boards>workers"], text: "Listings come in from job APIs and scraped boards in parallel." },
        { hops: ["workers>pg"], text: "Duplicates are dropped. New jobs are saved." },
      ],
    },
    {
      id: "retry",
      name: "A source fails",
      steps: [
        { hops: ["queue>workers>boards"], fault: true, text: "A job board times out." },
        { hops: ["workers>queue"], text: "The job goes back on the queue with backoff." },
        { hops: ["queue>workers>boards>workers"], text: "The retry gets through." },
        { hops: ["workers>pg"], text: "Saved, still without duplicates." },
      ],
    },
    {
      id: "cv",
      name: "Tailor a CV",
      steps: [
        { hops: ["web>api"], text: "A signed-in user picks a job." },
        { hops: ["api>pg>api"], text: "Their profile and the job are loaded and matched." },
        { hops: ["api>gemini>api"], text: "Gemini rewrites the CV for that role." },
        { hops: ["api>web"], text: "The tailored CV comes back, ready to send." },
      ],
    },
  ],
};
