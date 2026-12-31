import { Reveal } from "@/components/ui/Reveal";
import { BuildMethod } from "./BuildMethod";

export function Exploring() {
  return (
    <section aria-labelledby="exploring-title" className="section-space border-t border-line">
      <div className="shell grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="lg:sticky lg:top-32">
          <h2 id="exploring-title" className="section-title">
            Always Learning. Always Building.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            What I&apos;m exploring now. Open a line to read more.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <BuildMethod />
        </Reveal>
      </div>
    </section>
  );
}
