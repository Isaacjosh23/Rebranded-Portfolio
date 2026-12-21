import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href: string;
  variant?: "filled" | "text";
  className?: string;
  children: ReactNode;
};

const VARIANTS = {
  filled: "bg-accent text-on-accent hover:bg-accent/85",
  text: "text-accent hover:bg-accent/10",
} as const;

// Pill-shaped link styled as a button. 44px tall, so it is a safe tap target.
function Button({
  href,
  variant = "filled",
  className,
  children,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "text-button inline-flex h-11 items-center rounded-full px-3.5 whitespace-nowrap transition-colors",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}

export default Button;
