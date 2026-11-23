import Icon from "./ui-icon";

const experience = [
  {
    dates: "09/2024 — 03/2026",
    company: "Easybud",
    role: "Backend Engineer",
    outcome:
      "Data plans endpoint cut from nearly a minute to 3 to 5 seconds with Redis caching.",
  },
  {
    dates: "03/2023 — 03/2024",
    company: "Precise Platforms",
    role: "Full Stack Developer",
    outcome:
      "Built a news tracking feature for managed clients and their portfolios, with reports downloadable as CSV.",
  },
  {
    dates: "2022 — 2023",
    company: "Codar",
    role: "Frontend Developer and Tutor",
    outcome:
      "Taught frontend development (HTML, CSS, JavaScript) to classes of 10 or more students.",
  },
];

export default function Experience() {
  return (
    <section className="experience-section" aria-labelledby="experience-title">
      <h2 className="section-label section-heading" id="experience-title">
        Experience
      </h2>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-row" key={item.company}>
            <p className="section-label experience-dates"><Icon name="briefcase" />{item.dates}</p>
            <h3 className="experience-title">
              {item.company} — {item.role}
            </h3>
            <p className="experience-outcome">{item.outcome}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
