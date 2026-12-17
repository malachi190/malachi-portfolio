import type { SystemSpec } from "../types";

const A = 24;
const B = 210;
const W = 158;

export const kovaArchitecture: SystemSpec = {
  id: "kova-architecture",
  title: "Kova architecture",
  description:
    "A Next.js app calls the Kova API, a Spring Boot service backed by PostgreSQL and Redis. A worker process, the same Spring Boot jar, relays the transactional outbox to RabbitMQ, consumes events, talks to Paystack and sends email. KYC checks go to a BVN provider.",
  wide: { w: 1080, h: 556 },
  narrow: { w: 392, h: 580 },
  nodes: [
    { id: "kyc", label: "KYC provider", sub: "BVN checks", kind: "external", wide: { x: 24, y: 40, w: 150, h: 72 }, narrow: { x: B, y: 16, w: W, h: 60 } },
    { id: "web", label: "Next.js app", sub: "SSR + BFF", kind: "client", wide: { x: 24, y: 244, w: 150, h: 72 }, narrow: { x: A, y: 16, w: W, h: 60 } },
    { id: "api", label: "Kova API", sub: "Spring Boot", kind: "service", wide: { x: 234, y: 244, w: 180, h: 72 }, narrow: { x: A, y: 140, w: W, h: 60 } },
    { id: "redis", label: "Redis", sub: "OTPs, rate limits", kind: "store", wide: { x: 234, y: 452, w: 180, h: 72 }, narrow: { x: B, y: 140, w: W, h: 60 } },
    { id: "paystack", label: "Paystack", sub: "pay, transfer", kind: "external", wide: { x: 594, y: 40, w: 180, h: 72 }, narrow: { x: B, y: 320, w: W, h: 60 } },
    { id: "pg", label: "PostgreSQL", sub: "ledger, outbox", kind: "store", wide: { x: 474, y: 244, w: 180, h: 72 }, narrow: { x: A, y: 260, w: W, h: 60 } },
    { id: "worker", label: "Kova worker", sub: "same jar", kind: "service", wide: { x: 714, y: 244, w: 180, h: 72 }, narrow: { x: A, y: 380, w: W, h: 60 } },
    { id: "rabbit", label: "RabbitMQ", sub: "kova.events", kind: "queue", wide: { x: 714, y: 452, w: 180, h: 72 }, narrow: { x: A, y: 500, w: W, h: 60 } },
    { id: "email", label: "Email", sub: "receipts, alerts", kind: "external", wide: { x: 924, y: 40, w: 132, h: 72 }, narrow: { x: B, y: 440, w: W, h: 60 } },
  ],
  edges: [
    { a: "web", b: "api" },
    { a: "api", b: "pg" },
    { a: "pg", b: "worker" },
    {
      a: "api",
      b: "kyc",
      wide: { from: "top", to: "right", fromOffset: -50 },
      narrow: { from: "right", to: "left", fromOffset: -20, points: [[196, 150], [196, 46]] },
    },
    { a: "api", b: "redis" },
    {
      a: "api",
      b: "paystack",
      wide: { from: "top", to: "left", fromOffset: 50 },
      narrow: { from: "right", to: "left", fromOffset: 20, points: [[196, 190], [196, 350]] },
    },
    {
      a: "worker",
      b: "paystack",
      wide: { from: "top", to: "bottom", fromOffset: -50, toOffset: 70 },
      narrow: { from: "right", to: "bottom", fromOffset: -15 },
    },
    { a: "worker", b: "rabbit" },
    {
      a: "worker",
      b: "email",
      wide: { from: "right", to: "bottom" },
      narrow: { from: "right", to: "left", fromOffset: 15, points: [[196, 425], [196, 470]] },
    },
  ],
  flows: [
    {
      id: "pay",
      name: "Buyer pays",
      steps: [
        { hops: ["web>api"], text: "Buyer places an order. Stock is reserved in one atomic update." },
        { hops: ["api>pg"], text: "The order and its outbox row commit in the same transaction." },
        { hops: ["api>paystack>api"], text: "Paystack checkout. The webhook is signature-checked and stored once." },
        { hops: ["pg>worker>rabbit>worker"], text: "The worker relays the outbox through RabbitMQ. Consumers dedupe by message ID." },
        { hops: ["worker>paystack>worker"], text: "The charge is verified with Paystack. The redirect is never trusted." },
        { hops: ["worker>pg"], text: "Order is PAID. A balanced ledger entry holds the money in escrow." },
        { hops: ["worker>email"], text: "Buyer gets a receipt. Seller is told to ship." },
      ],
    },
    {
      id: "release",
      name: "Release to seller",
      steps: [
        { hops: ["worker>pg"], text: "Every minute a sweeper claims shipped orders past release time, with SKIP LOCKED." },
        { hops: [], focus: ["pg"], text: "In one transaction: re-check the state, move funds from Pending to Available." },
        { hops: ["pg>worker>rabbit>worker"], text: "order.completed leaves through the outbox." },
        { hops: ["worker>email"], text: "Seller sees the money in their wallet." },
      ],
    },
    {
      id: "withdraw",
      name: "Seller withdraws",
      steps: [
        { hops: ["web>api"], text: "Seller asks to withdraw and enters a one-time code." },
        { hops: ["api>redis"], text: "Code and rate limit checked." },
        { hops: ["api>pg"], text: "Available moves to Withdrawal pending. One withdrawal in flight per seller." },
        { hops: ["pg>worker>rabbit>worker"], text: "The outbox hands it to the payouts consumer." },
        { hops: ["worker>paystack"], text: "Transfer sent. Its reference is the withdrawal ID, so a retry can't pay twice." },
        { hops: ["paystack>api>pg"], text: "transfer.success arrives and the ledger settles." },
      ],
    },
    {
      id: "retry",
      name: "Retries and DLQ",
      steps: [
        { hops: ["pg>worker>rabbit"], text: "An event is published." },
        { hops: ["rabbit>worker>email"], fault: true, text: "The consumer runs, but the email provider times out." },
        { hops: ["worker>rabbit"], text: "The message moves to a retry queue: 10 s, then 1 min, then 5 min." },
        { hops: ["rabbit>worker>email"], text: "The retry succeeds. Dedupe means the work happens once." },
        { hops: [], focus: ["rabbit"], text: "After three failures a message parks in the DLQ for an admin to replay." },
      ],
    },
  ],
};

const SW = 158;

export const kovaOrderStates: SystemSpec = {
  id: "kova-states",
  title: "Kova order lifecycle",
  description:
    "Orders move from PENDING_PAYMENT to PAID, SHIPPED and COMPLETED. Unpaid orders expire, late shipping goes to SHIP_OVERDUE and then REFUNDING, and disputes end in a full release or a full refund.",
  wide: { w: 1080, h: 392 },
  narrow: { w: 392, h: 480 },
  nodes: [
    { id: "pending", label: "PENDING_PAYMENT", kind: "state", wide: { x: 24, y: 180, w: 210, h: 48 }, narrow: { x: A, y: 16, w: SW, h: 48 } },
    { id: "expired", label: "EXPIRED", kind: "state", wide: { x: 24, y: 40, w: 210, h: 48 }, narrow: { x: B, y: 16, w: SW, h: 48 } },
    { id: "paid", label: "PAID", kind: "state", wide: { x: 300, y: 180, w: 130, h: 48 }, narrow: { x: A, y: 116, w: SW, h: 48 } },
    { id: "overdue", label: "SHIP_OVERDUE", kind: "state", wide: { x: 440, y: 40, w: 180, h: 48 }, narrow: { x: B, y: 116, w: SW, h: 48 } },
    { id: "shipped", label: "SHIPPED", kind: "state", wide: { x: 580, y: 180, w: 150, h: 48 }, narrow: { x: A, y: 216, w: SW, h: 48 } },
    { id: "disputed", label: "DISPUTED", kind: "state", wide: { x: 600, y: 320, w: 170, h: 48 }, narrow: { x: B, y: 216, w: SW, h: 48 } },
    { id: "completed", label: "COMPLETED", kind: "state", wide: { x: 846, y: 180, w: 210, h: 48 }, narrow: { x: A, y: 316, w: SW, h: 48 } },
    { id: "refunding", label: "REFUNDING", kind: "state", wide: { x: 380, y: 320, w: 160, h: 48 }, narrow: { x: B, y: 316, w: SW, h: 48 } },
    { id: "refunded", label: "REFUNDED", kind: "state", wide: { x: 24, y: 320, w: 210, h: 48 }, narrow: { x: B, y: 416, w: SW, h: 48 } },
  ],
  edges: [
    { a: "pending", b: "paid" },
    { a: "pending", b: "expired" },
    {
      a: "expired",
      b: "paid",
      wide: { from: "right", to: "top", toOffset: -25 },
      narrow: { from: "left", to: "right", fromOffset: 8, toOffset: -12, points: [[196, 48], [196, 128]] },
    },
    { a: "paid", b: "shipped" },
    {
      a: "paid",
      b: "overdue",
      wide: { from: "top", to: "left", fromOffset: 25 },
      narrow: { from: "right", to: "left" },
    },
    {
      a: "overdue",
      b: "shipped",
      wide: { from: "right", to: "top" },
      narrow: { from: "left", to: "right", fromOffset: 12, toOffset: -12, points: [[196, 152], [196, 228]] },
    },
    {
      a: "overdue",
      b: "refunding",
      wide: { from: "bottom", to: "top", toOffset: 70 },
      narrow: { from: "right", to: "right", points: [[380, 140], [380, 340]] },
    },
    { a: "shipped", b: "completed" },
    {
      a: "shipped",
      b: "disputed",
      wide: { from: "bottom", to: "top", toOffset: -30 },
      narrow: { from: "right", to: "left", fromOffset: 12, toOffset: 12 },
    },
    {
      a: "disputed",
      b: "completed",
      wide: { from: "right", to: "bottom" },
      narrow: { from: "bottom", to: "right", fromOffset: -50, toOffset: -10, points: [[239, 290], [196, 290], [196, 330]] },
    },
    { a: "disputed", b: "refunding" },
    { a: "refunding", b: "refunded" },
  ],
  flows: [
    {
      id: "happy",
      name: "Delivered",
      steps: [
        { hops: ["pending>paid"], text: "Paystack confirms the payment. Funds are held." },
        { hops: ["paid>shipped"], text: "Seller ships before the deadline." },
        { hops: ["shipped>completed"], text: "Buyer confirms, or 48 hours pass without a dispute. Money is released." },
      ],
    },
    {
      id: "late",
      name: "Seller misses the deadline",
      steps: [
        { hops: ["pending>paid"], text: "Paid. The clock to ship starts." },
        { hops: ["paid>overdue"], text: "Ship-by passes. Seller is warned and gets 24 hours of grace." },
        { hops: ["overdue>refunding"], fault: true, text: "Grace runs out. A refund is requested automatically." },
        { hops: ["refunding>refunded"], text: "Paystack confirms the refund. Only then is the ledger entry posted." },
      ],
    },
    {
      id: "dispute",
      name: "Buyer disputes",
      steps: [
        { hops: ["pending>paid>shipped"], text: "Paid and shipped." },
        { hops: ["shipped>disputed"], text: "Buyer opens a dispute. Auto-release pauses; the seller has 48 hours to respond." },
        { hops: ["disputed>refunding"], fault: true, text: "Admin decides: a full refund. Never a partial split." },
        { hops: ["refunding>refunded"], text: "Refund confirmed by webhook." },
      ],
    },
    {
      id: "expiry",
      name: "Late payment",
      steps: [
        { hops: ["pending>expired"], text: "No payment in 30 minutes. Stock goes back on sale." },
        { hops: ["expired>paid"], text: "Payment lands late. Stock is still there, so the order revives." },
      ],
    },
  ],
};
