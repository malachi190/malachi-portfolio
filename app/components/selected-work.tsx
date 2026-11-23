import { projects } from "../projects";
import ProjectCard from "./project-card";

export default function SelectedWork() {
  return (
    <section className="selected-work" id="work" aria-labelledby="selected-work-title">
      <h2 className="section-label section-heading selected-work-heading" id="selected-work-title">
        Selected Work
      </h2>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
