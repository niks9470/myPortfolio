"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

/** The timeline's vertical line, drawn as the reader scrolls. */
export function TimelineRail() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.65"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} aria-hidden className="absolute bottom-0 left-[5px] top-3 w-px bg-line lg:left-[calc(15rem+5px)]">
      <m.div className="h-full w-full origin-top bg-gradient-to-b from-violet to-sky" style={{ scaleY }} />
    </div>
  );
}
