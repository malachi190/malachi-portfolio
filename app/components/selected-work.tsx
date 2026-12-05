import { projects } from "../projects";
import ProjectCard from "./project-card";

export default function SelectedWork() {
  return (
    <section className="selected-work band band-chalk" id="work" aria-labelledby="selected-work-title">
      <div className="band-inner">
        <h2 className="selected-work-heading type-heading-lg" id="selected-work-title">
          Selected work
        </h2>
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
