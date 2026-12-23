import { cn } from "@/lib/cn";

type LinkArrowProps = {
  direction?: "up-right" | "down";
  // How far it nudges on hover/focus of the parent `group`: buttons 3px,
  // text links 2px (PRD F5).
  distance?: "sm" | "md";
};

const GLYPHS = { "up-right": "↗", down: "↓" } as const;

const NUDGE = {
  "up-right": {
    sm: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5",
    md: "group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-focus-visible:translate-x-[3px] group-focus-visible:-translate-y-[3px]",
  },
  down: {
    sm: "group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5",
    md: "group-hover:translate-y-[3px] group-focus-visible:translate-y-[3px]",
  },
} as const;

// Decorative arrow that nudges in its direction when its link is hovered.
function LinkArrow({
  direction = "up-right",
  distance = "md",
}: LinkArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "ease-out-soft inline-block transition-transform duration-200 motion-reduce:transform-none",
        NUDGE[direction][distance],
      )}
    >
      {GLYPHS[direction]}
    </span>
  );
}

export default LinkArrow;
