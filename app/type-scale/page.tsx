import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Type Scale Test — Malachi",
  robots: { index: false, follow: false },
};

const typeRoles = [
  { label: "Display · 128 / 48 · Bricolage 700", className: "type-display", sample: "I build the backend your product runs on." },
  { label: "Heading large · 80 / 38 · Bricolage 700", className: "type-heading-lg", sample: "Selected work" },
  { label: "Heading · 56 / 32 · Bricolage 600", className: "type-heading", sample: "Systems that move work forward" },
  { label: "Heading small · 36 / 26 · Bricolage 600", className: "type-heading-sm", sample: "Designed for reliable delivery" },
  { label: "Subheading · 24 / 20 · Hanken 500", className: "type-subheading", sample: "Backend engineer working in TypeScript, PHP and Go." },
  { label: "Body · 18 / 17 · Hanken 400", className: "type-body", sample: "I build services that process payments, collect data, and connect products. Clear systems keep the important work moving." },
  { label: "Body small · 15 · Hanken 400", className: "type-body-sm", sample: "Short supporting copy uses this role. The line length stays readable without fading into the background." },
  { label: "Label · 13 · Hanken 500", className: "type-label", sample: "Open to backend roles" },
];

function TypeSamples() {
  return (
    <div className="type-samples">
      {typeRoles.map((role) => (
        <div className="type-sample" key={role.label}>
          <p className="type-sample-name">{role.label}</p>
          <p className={role.className}>{role.sample}</p>
        </div>
      ))}
    </div>
  );
}

export default function TypeScalePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main-content">
      <section className="band band-cobalt">
        <div className="band-inner">
          <h1 className="type-test-title">Type scale test · Cobalt</h1>
          <TypeSamples />
        </div>
      </section>
      <section className="band band-chalk">
        <div className="band-inner">
          <h2 className="type-test-title">Type scale test · Chalk</h2>
          <TypeSamples />
        </div>
      </section>
    </main>
  );
}
