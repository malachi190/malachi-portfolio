"use client";

import { useState } from "react";

const stack = [
  {
    name: "TypeScript",
    icon: "typescript",
    uses: [
      {
        project: "Kova",
        description: "Used with NestJS for strict type checking, typed request and response handling, and request validation.",
      },
      {
        project: "Crawler",
        description: "Used with NestJS for strict type checking, typed request and response handling, and request validation.",
      },
    ],
  },
  {
    name: "Node.js",
    icon: "nodedotjs",
    uses: [
      {
        project: "Easybud",
        description: "Applied in the microservices rebuild, including Auth, Events, and bill payment work.",
      },
    ],
  },
  {
    name: "PHP (Laravel)",
    icon: "php",
    uses: [
      {
        project: "Easybud",
        description: "Used in the platform rebuild, including Auth, Events, and bill payment work.",
      },
    ],
  },
  {
    name: "Laravel",
    icon: "laravel",
    uses: [
      {
        project: "Easybud",
        description: "Used in the platform rebuild, including Auth, Events, and bill payment work.",
      },
    ],
  },
  {
    name: "Go",
    icon: "go",
    uses: [
      {
        project: "Beyond featured projects",
        description: "Applied Go in other work. Check GitHub for examples.",
      },
    ],
  },
  {
    name: "Python",
    icon: "python",
    uses: [
      {
        project: "Currently learning",
        description: "To be applied on future AI focused projects.",
      },
    ],
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    uses: [
      {
        project: "Kova",
        description: "Used for the payment ledger and escrow transaction records.",
      },
      {
        project: "Crawler",
        description: "Used to store collected job listings.",
      },
      {
        project: "Easybud",
        description: "Used with transactions and row locks to prevent duplicate seat bookings.",
      },
    ],
  },
  {
    name: "Redis",
    icon: "redis",
    uses: [
      {
        project: "Easybud",
        description: "Cached data plans, reducing endpoint response time from nearly a minute to 3–5 seconds.",
      },
    ],
  },
  {
    name: "RabbitMQ / BullMQ",
    icon: "rabbitmq",
    uses: [
      {
        project: "Kova",
        description: "Handled asynchronous payments with outbox/inbox patterns and idempotent processing.",
      },
      {
        project: "Crawler",
        description: "BullMQ handled scheduled crawls, retries, and deduplication workflows.",
      },
      {
        project: "Easybud",
        description: "Handled asynchronous transactions, retries, and automatic refund events.",
      },
    ],
  },
  {
    name: "Docker",
    icon: "docker",
    uses: [
      {
        project: "Kova",
        description: "Used during development.",
      },
      {
        project: "Crawler",
        description: "Used during development.",
      },
    ],
  },
];

export default function Stack() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  return (
    <section className="stack-section" aria-labelledby="stack-title">
      <h2 className="section-label section-heading" id="stack-title">
        Stack
      </h2>
      <ul className="stack-grid">
        {stack.map((item) => {
          const id = `stack-details-${item.icon}`;
          const isOpen = hovered === item.name || focused === item.name || pinned === item.name;

          return (
            <li
              className={`stack-cell${isOpen ? " is-open" : ""}`}
              key={item.name}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setHovered(item.name);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== "touch") setHovered(null);
              }}
            >
              <button
                aria-controls={id}
                aria-expanded={isOpen}
                className="stack-trigger"
                onBlur={(event) => {
                  if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) {
                    setFocused(null);
                  }
                }}
                onClick={() => {
                  setPinned((current) => current === item.name ? null : item.name);
                  setFocused(null);
                }}
                onFocus={() => setFocused(item.name)}
                type="button"
              >
                <span
                  className="stack-icon"
                  aria-hidden="true"
                  style={{
                    maskImage: `url("/stack-icons/${item.icon}.svg")`,
                    WebkitMaskImage: `url("/stack-icons/${item.icon}.svg")`,
                  }}
                />
                <span>{item.name}</span>
              </button>
              <div className="stack-details" id={id}>
                {item.uses.map((use) => (
                  <div className="stack-use" key={use.project}>
                    <p className="section-label">{use.project}</p>
                    <p>{use.description}</p>
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
