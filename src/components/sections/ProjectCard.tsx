import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Spotlight } from "@/components/ui/Spotlight";
import { Tags } from "@/components/ui/Tags";
import type { ArtworkName, Project } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

const backdrops: Record<ArtworkName, string> = {
  voice: "bg-[linear-gradient(150deg,#2f2358,#15131f_70%)]",
  route: "bg-[linear-gradient(150deg,#1b2d4c,#13141d_70%)]",
  catalogue: "bg-[linear-gradient(150deg,#2b2540,#14131b_70%)]",
};

function ProjectMedia({ project, featured }: { project: Project; featured: boolean }) {
  const shape = featured ? "h-[24rem] sm:h-[30rem] lg:h-full lg:min-h-[38rem]" : "h-[21rem]";
  return (
    <div className={`relative overflow-hidden rounded-[1.250rem] ${shape} ${backdrops[project.artwork]}`}>
      <div className="absolute inset-0 transition-transform duration-1000 ease-out-soft group-hover/card:-translate-y-2 group-hover/card:scale-[1.035]">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={featured ? "(min-width: 64rem) 36rem, 100vw" : "(min-width: 48rem) 36rem, 100vw"}
            className="object-cover object-top"
          />
        ) : (
          <div aria-hidden>
            <ProjectArtwork name={project.artwork} />
          </div>
        )}
      </div>
      {!project.image && (
        <p className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3 py-1.5 text-xs text-muted">Placeholder art, screenshot to come</p>
      )}
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Spotlight
      className={`group/card h-full rounded-[1.750rem] border border-line bg-panel p-2 transition-colors duration-500 hover:border-line-strong ${featured ? "grid lg:grid-cols-[1.050fr_1fr]" : "flex flex-col"}`}
    >
      <ProjectMedia project={project} featured={featured} />
      <div className={`relative flex flex-1 flex-col p-5 sm:p-8 ${featured ? "lg:justify-center lg:p-12" : ""}`}>
        <p className="text-[0.95rem] text-violet">{project.kind}</p>
        <h3
          className={`mt-1.5 font-semibold leading-tight tracking-[-0.035em] ${featured ? "text-[2.250rem] sm:text-5xl" : "text-[1.750rem]"}`}
        >
          {project.name}
        </h3>
        <p className={`mt-4 leading-relaxed text-muted ${featured ? "text-lg" : ""}`}>{project.description}</p>
        <ul className="mb-7 mt-6 space-y-3 text-[0.95rem] leading-relaxed">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <Check className="mt-1 size-4 shrink-0 text-sky" aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
        <Tags items={project.stack} label={`Technologies used in ${project.name}`} />
        {(project.live || project.githubUrl) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            {project.live && (
              <ButtonLink href={project.live.url} external>
                {project.live.label}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
            )}
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} external variant="secondary">
                <SocialIcon name="GitHub" className="size-[18px]" />
                View code
                <span className="sr-only">for {project.name}</span>
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </Spotlight>
  );
}
