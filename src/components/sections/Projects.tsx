import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const [featured, ...others] = projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-space border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="projects-title" className="section-title">
            Selected projects
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {featured && (
            <Reveal className="md:col-span-2">
              <ProjectCard project={featured} featured />
            </Reveal>
          )}
          {others.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
