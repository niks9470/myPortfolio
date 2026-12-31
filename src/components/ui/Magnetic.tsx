"use client";

import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import type { PointerEvent, ReactNode } from "react";

const PULL = 0.22;
const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };

/** Leans its child toward the mouse. Does nothing for touch or reduced motion. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * PULL);
    y.set((event.clientY - box.top - box.height / 2) * PULL);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="inline-block max-sm:w-full" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <m.div style={{ x, y }}>{children}</m.div>
    </div>
  );
}
