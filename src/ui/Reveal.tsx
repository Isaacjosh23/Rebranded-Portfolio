"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  // Position in its group: each step waits 80ms longer (PRD F4 stagger).
  step?: number;
  // "card" also grows from 0.98 to 1.
  variant?: "rise" | "card";
  className?: string;
  children: ReactNode;
};

const STAGGER_MS = 80;
// Reveal once the element's top is 15% of the viewport up from the bottom.
// The huge top margin also counts anything above the screen, so content that
// was jumped past (a nav link, a fast scroll) never stays hidden.
const TRIGGER_MARGIN = "100000px 0px -15% 0px";

const VARIANTS = {
  rise: "data-[reveal=hidden]:translate-y-6 data-[reveal=hidden]:opacity-0",
  card: "data-[reveal=hidden]:translate-y-6 data-[reveal=hidden]:scale-98 data-[reveal=hidden]:opacity-0",
} as const;

// Fades and rises its content in the first time it scrolls into view. The
// hidden state is only set by JavaScript, and only for content still below the
// screen, so nothing is hidden without JavaScript, on load, or for visitors
// who asked for reduced motion.
function Reveal({
  step = 0,
  variant = "rise",
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    // Hide instantly (no fade-out), then let the reveal animate.
    element.style.transition = "none";
    element.dataset.reveal = "hidden";
    void element.offsetHeight;
    element.style.transition = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: TRIGGER_MARGIN },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${step * STAGGER_MS}ms` }}
      className={cn(
        "ease-out-soft transition-[opacity,translate,scale] duration-600",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </div>
  );
}

export default Reveal;
