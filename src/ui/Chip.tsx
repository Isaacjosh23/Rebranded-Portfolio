import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ChipProps = {
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

// Mono label in a hairline pill, with an optional small icon.
function Chip({ icon, className, children }: ChipProps) {
  return (
    <span
      className={cn(
        "border-line bg-surface text-nav text-text inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-mono whitespace-nowrap",
        className,
      )}
    >
      {icon && (
        <span aria-hidden="true" className="text-muted">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}

export default Chip;
