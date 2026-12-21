"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";
import type { ThemeName } from "../types";
import useIsMounted from "../useIsMounted";
import useThemeTransition from "../useThemeTransition";

type ThemeToggleProps = {
  groupLabel: string;
  labels: Record<ThemeName, string>;
};

const THEMES = [
  { name: "dark", Icon: Moon },
  { name: "light", Icon: Sun },
] as const;

// Indicator position and active icon colour come from data-theme in CSS, so
// they are right on first paint. Dark wins when no theme is set yet.
const ACTIVE_ICON: Record<ThemeName, string> = {
  dark: "not-light:text-on-accent",
  light: "light:text-on-accent",
};

function ThemeToggle({ groupLabel, labels }: ThemeToggleProps) {
  const { resolvedTheme } = useTheme();
  const isMounted = useIsMounted();
  const switchTheme = useThemeTransition();

  function handleSelect(theme: ThemeName, button: HTMLButtonElement) {
    if (theme === resolvedTheme) return;
    const { left, top, width, height } = button.getBoundingClientRect();
    switchTheme(theme, { x: left + width / 2, y: top + height / 2 });
  }

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className="rounded-window border-line relative inline-flex border"
    >
      <span
        aria-hidden="true"
        className="rounded-toggle bg-accent ease-out-soft light:translate-x-full absolute inset-y-0 left-0 w-1/2 transition-transform duration-200 motion-reduce:transition-none"
      />
      {THEMES.map(({ name, Icon }) => (
        <button
          key={name}
          type="button"
          aria-label={labels[name]}
          aria-pressed={isMounted ? resolvedTheme === name : undefined}
          onClick={(event) => handleSelect(name, event.currentTarget)}
          className={cn(
            "rounded-toggle text-muted relative inline-flex h-11 w-14 items-center justify-center transition-colors duration-200 motion-reduce:transition-none lg:h-8 lg:w-12.25",
            ACTIVE_ICON[name],
          )}
        >
          <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}

export default ThemeToggle;
