import { useCallback } from "react";
import { useTheme } from "next-themes";
import type { ThemeName } from "./types";

function applyThemeNow(theme: ThemeName) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
}

// Switches theme with a circular reveal from the centre of the viewport
// (View Transitions API, styled in globals.css). Falls back to an instant
// switch when the browser lacks support or the visitor prefers reduced motion.
function useThemeTransition() {
  const { setTheme } = useTheme();

  return useCallback(
    (theme: ThemeName) => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion || !document.startViewTransition) {
        setTheme(theme);
        return;
      }

      document.startViewTransition(() => {
        // next-themes applies the attribute in an effect, too late for the
        // transition's "new" snapshot, so apply it here first.
        applyThemeNow(theme);
        setTheme(theme);
      });
    },
    [setTheme],
  );
}

export default useThemeTransition;
