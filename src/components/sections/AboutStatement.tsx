"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.42, 1]);
  return (
    <m.span data-reveal style={{ opacity }} className="motion-reduce:!opacity-100">
      {children}{" "}
    </m.span>
  );
}

/** The statement brightens word by word as it is scrolled through. */
export function AboutStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.52"] });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="max-w-[58rem] font-display text-[clamp(1.75rem,1.1rem+2.700vw,3.375rem)] font-medium leading-[1.12] tracking-[-0.03em]"
    >
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}
