import type { CSSProperties } from "react";

const heights = [26, 48, 34, 70, 100, 58, 84, 42, 66, 30, 50, 22];

export function VoiceBars({ className = "h-12 gap-1.5" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {heights.map((height, i) => (
        <span
          key={i}
          className="voice-bar w-1 rounded-full bg-gradient-to-b from-violet to-sky"
          style={{ height: `${height}%`, "--i": i } as CSSProperties}
        />
      ))}
    </div>
  );
}
