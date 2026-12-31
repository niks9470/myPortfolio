import { Reveal } from "@/components/ui/Reveal";
import { SkillsExplorer } from "./SkillsExplorer";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-space border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="skills-title" className="section-title">
            Skills in practice
          </h2>
          <p className="mb-12 mt-5 max-w-lg text-lg leading-relaxed text-muted lg:mb-16">
            Choose a skill to see where I&apos;ve used it.
          </p>
        </Reveal>
        <SkillsExplorer />
      </div>
    </section>
  );
}
