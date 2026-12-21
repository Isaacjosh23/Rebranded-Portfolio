import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import Hairline from "./Hairline";

type TerminalWindowProps = {
  title: string;
  tag: string;
  className?: string;
  children: ReactNode;
};

// Shell-style window from the design: a title bar with a path and a tag,
// a hairline, then the body.
function TerminalWindow({
  title,
  tag,
  className,
  children,
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "rounded-window border-line bg-surface overflow-hidden border text-left font-mono",
        className,
      )}
    >
      <div className="flex items-center justify-between px-3 py-2.5 lg:px-4.25 lg:py-3">
        <p className="text-terminal-title text-text whitespace-pre">{title}</p>
        <p className="text-terminal-tag text-accent">{tag}</p>
      </div>
      <Hairline />
      {children}
    </div>
  );
}

export default TerminalWindow;
