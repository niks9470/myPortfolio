"use client";

import { useState } from "react";
import { exploring } from "@/data/portfolio";

const toWidgetName = (name: string) =>
  name
    .split(/[\s-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

/** Current interests, written as the children of a Flutter build method. */
export function BuildMethod() {
  const [open, setOpen] = useState(0);

  return (
    <div className="rounded-3xl border border-line bg-panel px-2 py-6 font-mono text-[0.8125rem] leading-7 sm:p-8 sm:text-[0.95rem]">
      <p className="px-3 text-muted" aria-hidden>
        <span className="text-violet">Widget</span> <span className="text-fg">build</span>(context) {"{"}
        <br />
        <span className="pl-[1ch] sm:pl-[2ch]">
          <span className="text-violet">return</span> <span className="text-sky">Learning</span>(
        </span>
        <br />
        <span className="pl-[2ch] sm:pl-[4ch]">children: [</span>
      </p>
      <ul>
        {exploring.map(({ name, note }, i) => {
          const isOpen = open === i;
          return (
            <li key={name}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`exploring-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-11 w-full items-center rounded-xl pl-9 pr-3 text-left transition-colors duration-200 hover:bg-white/[0.05] aria-expanded:bg-violet/[0.12] sm:pl-[4.2rem]"
              >
                <span className="text-sky">{toWidgetName(name)}</span>
                <span className="text-muted">(),</span>
              </button>
              <div
                id={`exploring-${i}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out-soft ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <p className="overflow-hidden pl-9 pr-3 font-sans text-base leading-relaxed text-fg sm:pl-[4.2rem]">
                  <span className="block pb-4 pt-2">{note}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="px-3 text-muted" aria-hidden>
        <span className="pl-[2ch] sm:pl-[4ch]">],</span>
        <br />
        <span className="pl-[1ch] sm:pl-[2ch]">);</span>
        <br />
        {"}"}
      </p>
    </div>
  );
}
