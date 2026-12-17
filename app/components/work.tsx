import { projects, type Project } from "../projects";
import SystemDiagram from "./diagrams/system-diagram";
import ProductShots from "./product-shots";
import Icon from "./ui-icon";

function ProjectChapter({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;

  return (
    <article className="project" id={project.slug} aria-labelledby={titleId}>
      <h3 className="project-title" id={titleId}>{project.name}</h3>

      <div className="project-intro">
        <div className="project-lede">
          <p className="project-kind">{project.kind}</p>
          <p className="project-summary">{project.summary}</p>
        </div>
        <div className="project-meta">
          <p className="project-status">
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </p>
          <ul className="project-stack" aria-label={`${project.name} stack`}>
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-links">
            {project.links.map((link) => (
              <a className="text-link" href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <Icon name={link.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {project.systems.map((system) => (
        <section className="project-system" aria-label={`${project.name}: ${system.heading}`} key={system.spec.id}>
          <h4 className="system-heading">{system.heading}</h4>
          <SystemDiagram spec={system.spec} />
        </section>
      ))}

      <dl className="project-facts">
        {project.facts.map((fact) => (
          <div key={fact.title}>
            <dt>{fact.title}</dt>
            <dd>{fact.detail}</dd>
          </div>
        ))}
      </dl>

      <ProductShots shots={project.shots} />
    </article>
  );
}

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <h2 className="section-title" id="work-title">Work</h2>
        {projects.map((project) => <ProjectChapter key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
