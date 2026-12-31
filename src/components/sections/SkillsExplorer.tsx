"use client";

import { PanelsTopLeft, Server, Smartphone, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { skillGroups } from "@/data/portfolio";

const icons: Record<string, LucideIcon> = {
  "Mobile Development": Smartphone,
  Frontend: PanelsTopLeft,
  Backend: Server,
  "AI Development": Sparkles,
  Tools: Wrench,
};

/** Pick a skill to see where it has been used, instead of a made-up percentage. */
export function SkillsExplorer() {
  const [selected, setSelected] = useState("Flutter");
  const group = skillGroups.find((g) => g.skills.some((s) => s.name === selected));
  const skill = group?.skills.find((s) => s.name === selected);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-20">
      <div className="border-t border-line">
        {skillGroups.map(({ name, skills }) => {
          const Icon = icons[name] ?? Wrench;
          return (
            <div key={name} className="grid gap-4 border-b border-line py-7 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="flex items-center gap-3 text-lg font-medium md:h-11">
                <Icon className="size-5 shrink-0 text-violet" strokeWidth={1.75} aria-hidden />
                {name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      aria-pressed={selected === item.name}
                      onClick={() => setSelected(item.name)}
                      onPointerEnter={(event) => event.pointerType === "mouse" && setSelected(item.name)}
                      className="min-h-11 rounded-full border border-line-strong px-4 text-[0.95rem] text-fg transition-colors duration-200 hover:border-violet aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-ink"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {skill && group && (
        <div className="max-lg:sticky max-lg:top-[5.250rem] max-lg:z-10 max-lg:order-first">
          <div className="rounded-3xl border border-line bg-panel p-5 max-lg:shadow-[0_24px_40px_-12px_var(--color-ink)] lg:sticky lg:p-7 lg:top-32 lg:min-h-[19rem]" aria-live="polite">
            <p className="font-display text-3xl font-semibold tracking-[-0.03em]">{skill.name}</p>
            <p className="mt-2 text-muted">{group.note}</p>
            {skill.usedIn && (
              <div className="mt-3 lg:mt-6">
                <p className="text-sm text-violet">Used in</p>
                <p className="mt-1 leading-relaxed lg:hidden">{skill.usedIn.join(", ")}</p>
                <ul className="mt-2 space-y-1.5 max-lg:hidden">
                  {skill.usedIn.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
