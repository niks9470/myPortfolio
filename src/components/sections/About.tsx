import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/data/portfolio";
import { AboutStatement } from "./AboutStatement";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space">
      <div className="shell">
        <h2 id="about-title" className="mb-8 text-xl font-medium text-violet">
          About me
        </h2>
        <AboutStatement text={about.statement} />

        <div className="mt-20 grid gap-14 lg:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-24">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">Three layers I work across</h3>
            <dl className="mt-6 border-t border-line">
              {about.layers.map(({ name, detail }) => (
                <div
                  key={name}
                  className="group grid gap-2 border-b border-line py-6 transition-colors duration-500 hover:border-violet/50 sm:grid-cols-[9.500rem_1fr] sm:gap-6"
                >
                  <dt className="font-display text-xl font-medium transition-colors duration-500 group-hover:text-violet">{name}</dt>
                  <dd className="leading-relaxed text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
