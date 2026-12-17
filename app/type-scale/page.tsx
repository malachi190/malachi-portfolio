import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Type scale test",
  robots: { index: false, follow: false },
};

const typeRoles = [
  { label: "Display: Archivo 800, wdth 125", className: "type-display", sample: "I build the backend your product runs on." },
  { label: "Heading: Archivo 750, wdth 115", className: "type-heading-lg", sample: "Work" },
  { label: "Subheading: Archivo 750, wdth 112", className: "type-heading-sm", sample: "Marketplace with escrow built in" },
  { label: "Body: Archivo 400, wdth 100", className: "type-body", sample: "Buyers pay into escrow, sellers ship, and money moves only when the buyer confirms or a timer runs out." },
  { label: "Small: Archivo 600", className: "type-label", sample: "Open to backend roles" },
];

export default function TypeScalePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main-content" className="shell">
      <div className="type-samples">
        {typeRoles.map((role) => (
          <div key={role.label}>
            <p className="type-sample-name">{role.label}</p>
            <p className={role.className}>{role.sample}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
