import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import LinkArrow from "./LinkArrow";

type ButtonProps = {
  href: string;
  variant?: keyof typeof VARIANTS;
  arrow?: "up-right" | "down";
  // Opens in a new tab (live demos, source code).
  isExternal?: boolean;
  className?: string;
  children: ReactNode;
};

const VARIANTS = {
  filled:
    "bg-accent text-on-accent hover:bg-accent/85 hover:shadow-[0_6px_24px_-8px] hover:shadow-accent focus-visible:shadow-[0_6px_24px_-8px] focus-visible:shadow-accent",
  outline: "border border-accent text-accent hover:bg-accent/10",
  text: "text-accent hover:bg-accent/10",
} as const;

// Lifts 2px on hover and focus, presses to 0.97 (PRD F5). Still for reduced
// motion.
const MOTION =
  "transition-[color,background-color,box-shadow,translate,scale] duration-200 ease-out-soft motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:scale-97";

// Pill-shaped link styled as a button. 44px tall, so it is a safe tap target.
function Button({
  href,
  variant = "filled",
  arrow,
  isExternal = false,
  className,
  children,
}: ButtonProps) {
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={cn(
        "group text-button inline-flex h-11 items-center gap-1 rounded-full px-3.5 whitespace-nowrap",
        MOTION,
        VARIANTS[variant],
        className,
      )}
    >
      {children}
      {arrow && <LinkArrow direction={arrow} />}
    </a>
  );
}

export default Button;
