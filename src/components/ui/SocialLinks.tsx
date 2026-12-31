import { profile, type SocialName } from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {(Object.entries(profile.socials) as [SocialName, string][]).map(([name, url]) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            className="grid size-12 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-violet/60 hover:text-fg"
          >
            <SocialIcon name={name} />
          </a>
        </li>
      ))}
    </ul>
  );
}
