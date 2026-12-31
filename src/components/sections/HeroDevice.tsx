"use client";

import { Mic } from "lucide-react";
import { animate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, type ReactNode } from "react";
import { VoiceBars } from "@/components/ui/VoiceBars";

const REST = { rotateX: 13, rotateY: -33 };
const SPRING = { stiffness: 70, damping: 18 };
const LAYER_GAP = 74;

interface LayerProps {
  depth: number;
  spread: MotionValue<number>;
  label: string;
  /** Places the label just above the widget it names. */
  labelClass: string;
  children: ReactNode;
}

function Layer({ depth, spread, label, labelClass, children }: LayerProps) {
  const z = useTransform(spread, (value) => value * depth * LAYER_GAP);
  return (
    <m.div className="absolute inset-0" style={{ z }}>
      {depth > 0 && (
        <m.div style={{ opacity: spread }} className="absolute inset-0 rounded-[2.6rem] border border-dashed border-white/[0.13]" />
      )}
      {children}
      <m.span style={{ opacity: spread }} className={`absolute whitespace-nowrap font-mono text-xs text-sky ${labelClass}`}>
        {label}
      </m.span>
    </m.div>
  );
}

/**
 * A phone taken apart into its widget layers. It opens on load, follows the
 * mouse, and closes as the hero scrolls away.
 */
export function HeroDevice() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const opened = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: root, offset: ["center center", "end start"] });
  const spread = useTransform([opened, scrollYProgress], ([open = 0, scrolled = 0]: number[]) =>
    Math.max(0, open * (1 - scrolled * 1.15)),
  );
  const rotateX = useSpring(REST.rotateX, SPRING);
  const rotateY = useSpring(REST.rotateY, SPRING);

  useEffect(() => {
    if (reduced) {
      opened.set(1);
      return;
    }
    const controls = animate(opened, 1, { delay: 0.55, duration: 1.7, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [opened, reduced]);

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const follow = (event: PointerEvent) => {
      rotateY.set(REST.rotateY + (event.clientX / window.innerWidth - 0.5) * 16);
      rotateX.set(REST.rotateX - (event.clientY / window.innerHeight - 0.5) * 12);
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [reduced, rotateX, rotateY]);

  return (
    <div
      ref={root}
      aria-hidden
      className="rise pointer-events-none relative mx-auto h-[25rem] w-full max-w-[22rem] select-none sm:h-[34rem] sm:max-w-[30rem]"
    >
      <div className="absolute left-1/2 top-1/2 origin-top-left scale-[0.68] sm:scale-[0.94] lg:scale-[0.8] xl:scale-[0.97]">
        <div className="-translate-x-[36%] sm:-translate-x-[45%] lg:-translate-x-[36%] xl:-translate-x-[50%] -translate-y-1/2 [perspective:1500px]">
          <m.div className="relative h-[33rem] w-[16.5rem] [transform-style:preserve-3d]" style={{ rotateX, rotateY, rotateZ: 3 }}>
            <Layer depth={0} spread={spread} label="Scaffold" labelClass="-top-7 right-6">
              <div className="h-full rounded-[2.6rem] border border-white/20 bg-gradient-to-br from-[#262433] to-[#0f0e15] p-2 shadow-[-50px_70px_90px_-20px_rgb(0_0_0/0.75)]">
                <div className="h-full rounded-[2.1rem] border border-white/[0.06] bg-ink bg-[radial-gradient(90%_45%_at_50%_100%,rgb(109_74_224/0.4),transparent)]">
                  <div className="mx-auto h-6 w-20 translate-y-2.5 rounded-full bg-black" />
                </div>
              </div>
            </Layer>

            <Layer depth={1} spread={spread} label="ChatList" labelClass="left-6 top-[2.6rem]">
              <div className="absolute inset-x-5 top-16 space-y-3 text-[13px] leading-snug">
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-violet px-3.5 py-2.5 text-ink">
                  What are you building?
                </p>
                <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md border border-white/12 bg-raised px-3.5 py-2.5 text-fg">
                  Flutter apps that listen, understand and answer.
                </p>
              </div>
            </Layer>

            <Layer depth={2} spread={spread} label="VoiceMode" labelClass="left-9 top-[11.8rem]">
              <div className="absolute inset-x-7 top-[13.250rem] rounded-3xl border border-violet/35 bg-[#1b1729]/90 px-4 pb-4 pt-6 text-center shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]">
                <VoiceBars />
                <p className="mt-4 text-[13px] text-muted">Listening</p>
              </div>
            </Layer>

            <Layer depth={3} spread={spread} label="Composer" labelClass="bottom-[5.9rem] left-9">
              <div className="absolute inset-x-5 bottom-7 flex h-14 items-center justify-between rounded-full border border-white/20 bg-[#24212f] pl-5 pr-2 text-[13px] text-muted shadow-[0_30px_50px_-15px_rgb(0_0_0/0.85)]">
                Ask anything
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-violet to-sky text-ink">
                  <Mic className="size-[18px]" />
                </span>
              </div>
            </Layer>
          </m.div>
        </div>
      </div>
    </div>
  );
}
