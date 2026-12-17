import type { SystemSpec } from "../types";

const A = 24;
const B = 210;
const W = 158;

export const easybudArchitecture: SystemSpec = {
  id: "easybud-architecture",
  title: "Easybud architecture",
  description:
    "The Easybud app calls an API gateway that forwards to the Auth, Payments and Events services. Auth verifies NIN and BVN with KYC providers. Payments uses RabbitMQ for async transactions, Redis to cache data plans, PostgreSQL, and bill providers. Events books seats in PostgreSQL with row locks.",
  wide: { w: 1080, h: 560 },
  narrow: { w: 392, h: 560 },
  nodes: [
    { id: "app", label: "Easybud app", sub: "iOS, Android", kind: "client", wide: { x: 24, y: 264, w: 150, h: 72 }, narrow: { x: A, y: 16, w: W, h: 56 } },
    { id: "gateway", label: "API gateway", sub: "service tokens", kind: "service", wide: { x: 214, y: 264, w: 170, h: 72 }, narrow: { x: A, y: 112, w: W, h: 56 } },
    { id: "auth", label: "Auth service", sub: "KYC, sessions", kind: "service", wide: { x: 444, y: 64, w: 190, h: 72 }, narrow: { x: B, y: 112, w: W, h: 56 } },
    { id: "payments", label: "Payments service", sub: "bills, data plans", kind: "service", wide: { x: 444, y: 204, w: 190, h: 192 }, narrow: { x: A, y: 224, w: W, h: 200 } },
    { id: "events", label: "Events service", sub: "seat booking", kind: "service", wide: { x: 444, y: 464, w: 190, h: 72 }, narrow: { x: A, y: 480, w: W, h: 56 } },
    { id: "kyc", label: "KYC providers", sub: "NIN, BVN", kind: "external", wide: { x: 900, y: 64, w: 156, h: 72 }, narrow: { x: B, y: 16, w: W, h: 56 } },
    { id: "providers", label: "Bill providers", sub: "power, exams, data", kind: "external", wide: { x: 900, y: 244, w: 156, h: 72 }, narrow: { x: B, y: 224, w: W, h: 56 } },
    { id: "rabbit", label: "RabbitMQ", sub: "transactions", kind: "queue", wide: { x: 700, y: 150, w: 160, h: 60 }, narrow: { x: B, y: 300, w: W, h: 56 } },
    { id: "redis", label: "Redis", sub: "plan cache", kind: "store", wide: { x: 700, y: 316, w: 160, h: 56 }, narrow: { x: B, y: 376, w: W, h: 56 } },
    { id: "pg", label: "PostgreSQL", sub: "row locks", kind: "store", wide: { x: 700, y: 420, w: 160, h: 100 }, narrow: { x: B, y: 480, w: W, h: 56 } },
  ],
  edges: [
    { a: "app", b: "gateway" },
    { a: "gateway", b: "auth", wide: { from: "top", to: "left" } },
    { a: "gateway", b: "payments" },
    {
      a: "gateway",
      b: "events",
      wide: { from: "bottom", to: "left" },
      narrow: { from: "left", to: "left", points: [[10, 140], [10, 508]] },
    },
    { a: "auth", b: "kyc" },
    { a: "payments", b: "providers", wide: { from: "right", to: "left", fromOffset: -20 }, narrow: { from: "right", to: "left", fromOffset: -72 } },
    { a: "payments", b: "rabbit", wide: { from: "right", to: "left", fromOffset: -76, via: 667 }, narrow: { from: "right", to: "left", fromOffset: 4 } },
    { a: "payments", b: "redis", wide: { from: "right", to: "left", fromOffset: 44 }, narrow: { from: "right", to: "left", fromOffset: 80 } },
    {
      a: "payments",
      b: "pg",
      wide: { from: "right", to: "left", fromOffset: 84, toOffset: -30, via: 667 },
      narrow: { from: "bottom", to: "top", fromOffset: 50 },
    },
    { a: "events", b: "pg", wide: { from: "right", to: "left", toOffset: 30 } },
  ],
  flows: [
    {
      id: "bill",
      name: "Pay a bill",
      steps: [
        { hops: ["app>gateway>payments"], text: "Customer pays a bill. The gateway forwards a service token and their user context." },
        { hops: ["payments>pg"], text: "The transaction is saved as pending." },
        { hops: ["payments>rabbit>payments"], text: "It is processed through RabbitMQ, off the request path." },
        { hops: ["payments>providers>payments"], text: "The provider confirms: a power token, an exam PIN or a data plan." },
        { hops: ["payments>pg"], text: "Transaction marked successful." },
      ],
    },
    {
      id: "refund",
      name: "Provider fails",
      steps: [
        { hops: ["payments>providers"], fault: true, text: "The provider call fails. The transaction is marked failed, not lost." },
        { hops: ["payments>providers"], focus: ["payments"], fault: true, text: "A scheduled job retries it. The retry fails too." },
        { hops: ["payments>rabbit>payments"], text: "A refund event is published and consumed." },
        { hops: ["payments>pg"], text: "The customer is refunded automatically." },
      ],
    },
    {
      id: "plans",
      name: "Load data plans",
      steps: [
        { hops: ["app>gateway>payments>redis"], text: "Plans come from Redis: 3 to 5 seconds, down from nearly a minute." },
        { hops: ["payments>providers>payments>redis"], text: "A background job refreshes the cache, so provider changes still show up." },
      ],
    },
    {
      id: "seats",
      name: "Book the last seat",
      steps: [
        { hops: ["app>gateway>events"], text: "Two buyers ask for the same seat at the same moment." },
        { hops: ["events>pg"], text: "Both bookings run in a transaction that locks the seat row." },
        { hops: ["pg>events"], text: "The first one commits and gets the seat." },
        { hops: ["events>gateway>app"], fault: true, text: "The second finds it taken and is turned away. No double booking." },
      ],
    },
    {
      id: "kyc",
      name: "Verify identity",
      steps: [
        { hops: ["app>gateway>auth"], text: "A new user submits their NIN or BVN." },
        { hops: ["auth>kyc>auth"], text: "The Auth service checks it with the KYC provider." },
      ],
    },
  ],
};
