import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import Hairline from "./Hairline";

type TerminalWindowProps = {
  title: string;
  tag: string;
  // window: the hero's rounded window. inset: the preview inside a project card.
  variant?: "window" | "inset";
  // Extra control after the tag, e.g. a close button.
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

const VARIANTS = {
  window: {
    root: "rounded-window bg-surface",
    bar: "px-3 py-2.5 lg:px-4.25 lg:py-3",
    title: "text-terminal-title",
    tag: "text-terminal-tag",
  },
  inset: {
    root: "bg-surface-inset",
    bar: "px-3.5 py-2.5",
    title: "text-window-title-sm",
    tag: "text-window-tag-sm",
  },
} as const;

// Shell-style window from the design: a title bar with a path and a tag,
// a hairline, then the body.
function TerminalWindow({
  title,
  tag,
  variant = "window",
  action,
  className,
  children,
}: TerminalWindowProps) {
  const styles = VARIANTS[variant];

  return (
    <div
      className={cn(
        "border-line overflow-hidden border text-left font-mono",
        styles.root,
        className,
      )}
    >
      <div className={cn("flex items-center justify-between", styles.bar)}>
        <p className={cn("text-text whitespace-pre", styles.title)}>{title}</p>
        <div className="flex items-center gap-3">
          <p className={cn("text-accent", styles.tag)}>{tag}</p>
          {action}
        </div>
      </div>
      <Hairline />
      {children}
    </div>
  );
}

export default TerminalWindow;
