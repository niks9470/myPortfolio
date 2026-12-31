"use client";

import type { PointerEvent, ReactNode } from "react";

export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  function handleMove(event: PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  }

  return (
    <article onPointerMove={handleMove} className={`spotlight relative ${className}`}>
      {children}
    </article>
  );
}
