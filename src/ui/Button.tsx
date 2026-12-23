import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href: string;
  variant?: keyof typeof VARIANTS;
  // Opens in a new tab (live demos, source code).
  isExternal?: boolean;
  className?: string;
  children: ReactNode;
};

const VARIANTS = {
  filled: "bg-accent text-on-accent hover:bg-accent/85",
  outline: "border border-accent text-accent hover:bg-accent/10",
  text: "text-accent hover:bg-accent/10",
} as const;

// Pill-shaped link styled as a button. 44px tall, so it is a safe tap target.
function Button({
  href,
  variant = "filled",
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
        "text-button inline-flex h-11 items-center gap-1 rounded-full px-3.5 whitespace-nowrap transition-colors",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}

export default Button;
