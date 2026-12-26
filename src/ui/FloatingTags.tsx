import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const MOTIONS = {
  rise: "animate-drift-rise",
  sink: "animate-drift-sink",
  wander: "animate-drift-wander",
  spin: "animate-drift-spin",
  bob: "animate-drift-bob", // up and down only: for the narrow side gutters
  sway: "animate-drift-sway", // small moves: for tight spots beside text
} as const;

export type FloatingTag = {
  tag: string;
  top: string; // any CSS length, e.g. "12%" or "30px"
  // Distance from the left or right edge of the layer, as any CSS length.
  left?: string;
  right?: string;
  motion: keyof typeof MOTIONS;
  seconds: number; // one cycle of the motion
  delay: number; // seconds into the cycle, so tags never move in step
  isVertical?: boolean;
  isAccent?: boolean;
};

type FloatingTagsProps = {
  tags: readonly FloatingTag[];
  // Breakpoint classes that decide when the layer shows, e.g. "hidden xl:block".
  className?: string;
};

// Faint HTML tags drifting in the empty space around a section's content.
// Purely decorative: hidden from screen readers, never clickable, still for
// reduced motion. The parent needs `relative isolate`.
function FloatingTags({ tags, className }: FloatingTagsProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 select-none",
        className,
      )}
    >
      {tags.map((item) => {
        const style: CSSProperties = {
          top: item.top,
          left: item.left,
          right: item.right,
          animationDuration: `${item.seconds}s`,
          animationDelay: `-${item.delay}s`,
        };
        return (
          <span
            key={`${item.tag}-${item.top}-${item.left ?? item.right}`}
            style={style}
            className={cn(
              "text-mono-sm absolute font-mono leading-none whitespace-nowrap motion-reduce:animate-none",
              MOTIONS[item.motion],
              // Turned on its side; the rotate property stacks with the motion.
              item.isVertical && "origin-top-left rotate-90",
              item.isAccent
                ? "text-accent opacity-40"
                : "text-muted opacity-45",
            )}
          >
            {item.tag}
          </span>
        );
      })}
    </div>
  );
}

export default FloatingTags;
