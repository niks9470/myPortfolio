import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Tags } from "@/components/ui/Tags";
import { certifications, education, experience } from "@/data/portfolio";
import { TimelineRail } from "./TimelineRail";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-space border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="experience-title" className="section-title max-w-[17ch]">
            From internships to production.
          </h2>
        </Reveal>

        <div className="relative mt-16 lg:mt-24">
          <TimelineRail />
          <ol className="space-y-16 lg:space-y-24">
            {experience.map((job) => (
              <li key={job.company} className="relative pl-9 lg:grid lg:grid-cols-[15rem_1fr] lg:pl-0">
                <span
                  aria-hidden
                  className={`absolute left-0 top-2 size-[11px] rounded-full ring-4 ring-ink lg:left-60 ${job.current ? "bg-violet" : "bg-[#55516a]"}`}
                />
                <p className="mb-2 text-[0.95rem] text-muted lg:mb-0 lg:pt-0.5">{job.period}</p>
                <Reveal className="lg:pl-14">
                  <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em] sm:text-[1.75rem]">{job.company}</h3>
                  <p className="mt-1.5 text-violet">{job.role}</p>
                  <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">{job.summary}</p>
                  <ul className="mb-7 mt-5 max-w-[42rem] space-y-3 leading-relaxed text-muted">
                    {job.highlights.map((item) => (
                      <li key={item} className="relative pl-6 before:absolute before:left-0 before:top-[0.800em] before:h-px before:w-3 before:bg-violet">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Tags items={job.stack} label={`Technologies used at ${job.company}`} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-20 grid gap-10 rounded-3xl border border-line bg-panel p-7 sm:p-10 md:grid-cols-2 lg:mt-28">
          <div>
            <h3 className="text-xl font-semibold">Education</h3>
            <p className="mt-4 text-lg">{education.degree}</p>
            <p className="mt-1 text-muted">{education.school}</p>
            <p className="mt-1 text-muted">{education.period}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Certifications</h3>
            <ul className="mt-2">
              {certifications.map(({ name, url }) => (
                <li key={name} className="border-b border-line last:border-0">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-12 items-center justify-between gap-4 transition-colors hover:text-violet"
                  >
                    {name}
                    <span className="sr-only">certificate (opens in a new tab)</span>
                    <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
