const roles = [
  {
    years: "2024 to 2026",
    company: "Easybud",
    role: "Backend engineer",
    line: "Worked on the move to microservices. Owned Auth and KYC; built bill payments, automatic refunds and seat booking.",
  },
  {
    years: "2023 to 2024",
    company: "Precise Platforms",
    role: "Full stack developer",
    line: "React and TypeScript features for TrendTeon, and CRM news tracking with CSV reports.",
  },
  {
    years: "2022 to 2023",
    company: "Codar",
    role: "Frontend developer and tutor",
    line: "Built in-house frontends and taught HTML, CSS and JavaScript to classes of ten or more.",
  },
];

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <h2 className="section-title" id="experience-title">Experience</h2>
        <ol className="roles">
          {roles.map((item) => (
            <li className="role" key={item.company}>
              <p className="role-years">{item.years}</p>
              <h3 className="role-title">
                {item.company}
                <span>{item.role}</span>
              </h3>
              <p className="role-line">{item.line}</p>
            </li>
          ))}
        </ol>
        <p className="education">B.Sc. Computer Science, National Open University of Nigeria. Expected 2027.</p>
      </div>
    </section>
  );
}
