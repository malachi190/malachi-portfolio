const groups = [
  { name: "Backend", items: ["Java", "Spring Boot", "PostgreSQL", "RabbitMQ", "Redis"], primary: true },
  { name: "Payments", items: ["Paystack", "Stripe", "Double-entry ledgers", "Outbox and inbox", "Idempotency", "KYC"] },
  { name: "Also server-side", items: ["TypeScript", "NestJS", "Node.js", "Laravel"] },
  { name: "Product", items: ["React", "Next.js", "React Native"] },
  { name: "Tools", items: ["Docker", "Linux", "AWS S3", "Testcontainers", "Git"] },
];

export default function Stack() {
  return (
    <section className="section stack" id="stack" aria-labelledby="stack-title">
      <div className="shell">
        <h2 className="section-title" id="stack-title">Stack</h2>
        <div className="stack-groups">
          {groups.map((group) => (
            <div className="stack-group" data-primary={group.primary || undefined} key={group.name}>
              <h3 className="stack-name">{group.name}</h3>
              <ul className="stack-items">
                {group.items.map((item) => <li className="stack-item" key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
