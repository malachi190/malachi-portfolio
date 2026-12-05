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
    <section className="experience-section band band-chalk" aria-labelledby="experience-title">
      <div className="band-inner">
        <h2 className="experience-heading type-heading-lg" id="experience-title">
          Where I&apos;ve worked
        </h2>
        <div className="experience-timeline">
          {experience.map((item, index) => (
            <article className="experience-entry" key={item.company}>
              <p className="experience-dates type-label">{item.dates}</p>
              <h3 className="experience-title type-heading-sm">
                {item.company} — {item.role}
              </h3>
              <p className="experience-outcome type-body">{item.outcome}</p>
              <span className={`experience-dot${index === 0 ? " is-current" : ""}`} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
