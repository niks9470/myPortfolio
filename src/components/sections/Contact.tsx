import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contact, profile, type SocialName } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";

const linkClass =
  "group flex min-h-16 items-center gap-4 border-b border-line transition-colors duration-300 hover:border-violet/60";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-space relative isolate overflow-clip border-t border-line">
      <div
        aria-hidden
        className="absolute -bottom-1/3 left-1/2 -z-10 h-full w-[120%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(109_74_224/0.26),transparent)]"
      />
      <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 id="contact-title" className="section-title">
            {contact.headline}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{contact.text}</p>
          <ul className="mt-10 border-t border-line">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className={linkClass}>
                  <Mail className="size-5 shrink-0 text-violet" aria-hidden />
                  <span className="min-w-0 break-words">{profile.email}</span>
                </a>
              </li>
            )}
            {(Object.entries(profile.socials) as [SocialName, string][]).map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <SocialIcon name={name} className="size-5 shrink-0 text-violet" />
                  {name}
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="ml-auto size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl border border-line bg-panel/90 p-6 sm:p-9">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
