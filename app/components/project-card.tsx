import type { Project } from "../projects";
import CrawlerDiagram from "./diagrams/crawler-diagram";
import EasybudDiagram from "./diagrams/easybud-diagram";
import KovaDiagram from "./diagrams/kova-diagram";

const diagrams = {
  kova: KovaDiagram,
  crawler: CrawlerDiagram,
  easybud: EasybudDiagram,
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const Diagram = diagrams[project.diagramId];

  return (
    <article className="project-card" id={project.slug}>
      <p className="project-index section-label">{project.index}</p>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-status section-label">{project.status}</p>
      <p className="project-tagline">{project.tagline}</p>
      <p className="project-description">{project.description}</p>
      <ul className="project-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <ul className="project-stack" aria-label={`${project.title} stack`}>
        {project.stack.map((item) => (
          <li className="section-label" key={item}>
            {item}
          </li>
        ))}
      </ul>
      {project.links && project.links.length > 0 && (
        <nav className="project-links" aria-label={`${project.title} links`}>
          {project.links.map((link) => (
            <a className="ghost-link" href={link.href} key={link.label}>
              {link.label}
              <span aria-hidden="true" className="link-arrow">→</span>
            </a>
          ))}
        </nav>
      )}
      <div className="project-diagram">
        <Diagram />
      </div>
    </article>
  );
}
