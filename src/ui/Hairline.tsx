import { cn } from "@/lib/cn";

type HairlineProps = {
  isStrong?: boolean;
  className?: string;
};

// 1px divider from the design. Decorative, so hidden from screen readers.
function Hairline({ isStrong = false, className }: HairlineProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px w-full",
        isStrong ? "bg-line-strong" : "bg-line",
        className,
      )}
    />
  );
}

export default Hairline;
