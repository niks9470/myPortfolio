import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navigation, profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-10 py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/#home" aria-label={`${profile.name}, home`} className="self-start rounded-lg p-1">
            <Logo className="h-8 w-auto" />
          </Link>
          <nav aria-label="Footer">
            <ul className="-mx-3 flex flex-wrap">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link href={`/#${id}`} className="block px-3 py-3 text-sm text-muted transition-colors hover:text-fg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks />
        </div>
        <div className="flex items-center justify-between gap-6 text-sm text-muted">
          <p>
            © <CurrentYear /> {profile.name}
          </p>
          <a href="#home" className="group flex min-h-11 items-center gap-2 transition-colors hover:text-fg">
            Back to top
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-1" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
