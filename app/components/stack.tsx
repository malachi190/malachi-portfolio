"use client";

import { useState } from "react";

type SkillUse = { project: string; description: string };
type Skill = { name: string; uses: SkillUse[] };

const stackGroups: { name: string; items: Skill[] }[] = [
  {
    name: "Languages",
    items: [
      {
        name: "TypeScript",
        uses: [
          { project: "Kova", description: "Used with NestJS for strict type checking, typed request and response handling, and request validation." },
          { project: "Crawler", description: "Used with NestJS for strict type checking, typed request and response handling, and request validation." },
        ],
      },
      { name: "PHP", uses: [{ project: "Easybud", description: "Used in the platform rebuild, including Auth, Events, and bill payment work." }] },
      { name: "Go", uses: [{ project: "Beyond featured projects", description: "Applied Go in other work. Check GitHub for examples." }] },
    ],
  },
  {
    name: "Frameworks",
    items: [
      { name: "Node.js", uses: [{ project: "Easybud", description: "Applied in the microservices rebuild, including Auth, Events, and bill payment work." }] },
      { name: "Laravel", uses: [{ project: "Easybud", description: "Used in the platform rebuild, including Auth, Events, and bill payment work." }] },
    ],
  },
  {
    name: "Data and messaging",
    items: [
      { name: "PostgreSQL", uses: [
        { project: "Kova", description: "Used for the payment ledger and escrow transaction records." },
        { project: "Crawler", description: "Used to store collected job listings." },
        { project: "Easybud", description: "Used with transactions and row locks to prevent duplicate seat bookings." },
      ] },
      { name: "Redis", uses: [{ project: "Easybud", description: "Cached data plans, reducing endpoint response time from nearly a minute to 3–5 seconds." }] },
      { name: "RabbitMQ", uses: [
        { project: "Kova", description: "Handled asynchronous payments with outbox/inbox patterns and idempotent processing." },
        { project: "Easybud", description: "Handled asynchronous transactions, retries, and automatic refund events." },
      ] },
      { name: "BullMQ", uses: [{ project: "Crawler", description: "Handled scheduled crawls, retries, and deduplication workflows." }] },
    ],
  },
  {
    name: "Delivery",
    items: [
      { name: "Docker", uses: [
        { project: "Kova", description: "Used during development." },
        { project: "Crawler", description: "Used during development." },
      ] },
    ],
  },
];

function skillId(name: string) {
  return `stack-details-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function Stack() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  return (
    <section className="stack-section band band-cobalt" aria-labelledby="stack-title">
      <div className="band-inner">
        <h2 className="stack-heading type-heading-lg" id="stack-title">
          What I build with
        </h2>
        <ul className="stack-grid">
          {stackGroups.map((group) => (
            <li
              className="stack-group"
              key={group.name}
              onPointerLeave={(event) => {
                if (event.pointerType !== "touch") setHovered(null);
              }}
            >
              <h3 className="stack-group-title type-heading-sm">{group.name}</h3>
              <ul className="stack-items">
                {group.items.map((item) => {
                  const id = skillId(item.name);
                  const isOpen = hovered === item.name || focused === item.name || pinned === item.name;
                  return (
                    <li className="stack-item-row" key={item.name}>
                      <button
                        aria-controls={id}
                        aria-expanded={isOpen}
                        className="stack-item type-body"
                        onBlur={(event) => {
                          if (!event.currentTarget.parentElement?.parentElement?.contains(event.relatedTarget as Node | null)) {
                            setFocused(null);
                          }
                        }}
                        onClick={() => setPinned((current) => current === item.name ? null : item.name)}
                        onFocus={() => setFocused(item.name)}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== "touch") setHovered(item.name);
                        }}
                        type="button"
                      >
                        {item.name}
                      </button>
                      <div className="stack-detail" id={id} hidden={!isOpen}>
                        {item.uses.map((use) => (
                          <div className="stack-use" key={`${item.name}-${use.project}`}>
                            <p className="stack-project type-label">{use.project}</p>
                            <p className="type-body-sm">{use.description}</p>
                          </div>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
