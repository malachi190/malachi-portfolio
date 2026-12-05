import type { Project } from "../projects";
import KovaDiagram from "./diagrams/kova-diagram";
import CrawlerDiagram from "./diagrams/crawler-diagram";
import OrvelEngineDiagram from "./diagrams/orvel-engine-diagram";
import EasybudDiagram from "./diagrams/easybud-diagram";
import Icon from "./ui-icon";

const diagrams = {
  kova: KovaDiagram,
  crawler: CrawlerDiagram,
  "orvel-engine": OrvelEngineDiagram,
  easybud: EasybudDiagram,
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const Diagram = diagrams[project.diagramId];

  return (
    <article className="project-row" data-project={project.slug} id={project.slug}>
      <div className="project-content">
        {project.status && (
          <p className="project-status type-label">
            <span className="project-status-dot" aria-hidden="true" />
            {project.status}
          </p>
        )}
        <h3 className="project-title type-heading">{project.title}</h3>
        <p className="project-tagline type-subheading">{project.tagline}</p>
        {project.description && <p className="project-description type-body-sm">{project.description}</p>}
        {project.highlights && project.highlights.length > 0 && (
          <ul className="project-highlights">
            {project.highlights.map((highlight) => (
              <li className="project-highlight type-body-sm" key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        <ul className="project-stack" aria-label={`${project.title} technology stack`}>
          {project.stack.map((item) => (
            <li className="project-tag type-label" key={item}>{item}</li>
          ))}
        </ul>
        {project.links && project.links.length > 0 && (
          <nav className="project-links" aria-label={`${project.title} links`}>
            {project.links.map((link) => link.href === "#" ? (
              <span className="project-link" aria-disabled="true" key={link.label}>{link.label}</span>
            ) : (
              <a className="project-link" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
                {link.label}<Icon name="arrow-up-right" />
              </a>
            ))}
          </nav>
        )}
      </div>
      <Diagram />
    </article>
  );
}
