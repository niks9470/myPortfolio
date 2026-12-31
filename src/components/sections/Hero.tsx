import { ArrowDown, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { profile } from "@/data/portfolio";
import { HeroDevice } from "./HeroDevice";

const step = (n: number) => ({ "--step": n }) as CSSProperties;

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-clip pb-16 pt-32 lg:flex lg:min-h-svh lg:items-center lg:pb-20 lg:pt-28">
      <div
        aria-hidden
        className="absolute -right-[20%] -top-[10%] -z-10 h-[120%] w-[90%] animate-[drift_18s_ease-in-out_infinite_alternate] bg-[radial-gradient(closest-side,rgb(109_74_224/0.34),transparent),radial-gradient(40%_40%_at_75%_75%,rgb(74_130_230/0.16),transparent)] lg:-right-[12%] lg:w-[72%]"
      />
      <div className="shell grid items-center gap-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-6">
        <div>
          {profile.availability.open && (
            <p className="rise flex items-center gap-2.5 text-sm text-muted">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
                <span className="relative size-2 rounded-full bg-success" />
              </span>
              {profile.availability.label}
            </p>
          )}
          <p className="rise mt-6 font-display text-xl font-medium text-violet sm:text-2xl" style={step(1)}>
            {profile.greeting}
          </p>
          <h1
            className="rise mt-3 text-[clamp(2.5rem,1.35rem+4.300vw,4.75rem)] font-semibold leading-[0.99] tracking-[-0.045em]"
            style={step(2)}
          >
            {profile.headline}
          </h1>
          <p className="rise mt-7 max-w-[33rem] text-lg leading-relaxed text-muted" style={step(3)}>
            {profile.intro}
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={step(4)}>
            <Magnetic>
              <ButtonLink href="#projects" className="max-sm:w-full">
                View My Work
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href={profile.resumeUrl} download variant="secondary" className="max-sm:w-full">
                Download Resume
                <Download className="size-4" aria-hidden />
              </ButtonLink>
            </Magnetic>
            <SocialLinks />
          </div>
        </div>
        <HeroDevice />
      </div>
    </section>
  );
}
