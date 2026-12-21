import { useCallback } from "react";
import { useTheme } from "next-themes";
import type { ThemeName } from "./types";

const REVEAL_DURATION_MS = 700;
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)"; // --ease-out-soft

type Point = { x: number; y: number };

function applyThemeNow(theme: ThemeName) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
}

// Distance from the origin to the farthest viewport corner, so the circle
// always ends up covering the whole screen.
function radiusToFarthestCorner({ x, y }: Point) {
  return Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
}

// Switches theme with a circle that grows from `origin` (the clicked toggle
// button) using the View Transitions API. Falls back to an instant switch
// when the browser lacks support or the visitor prefers reduced motion.
function useThemeTransition() {
  const { setTheme } = useTheme();

  return useCallback(
    (theme: ThemeName, origin: Point) => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion || !document.startViewTransition) {
        setTheme(theme);
        return;
      }

      const transition = document.startViewTransition(() => {
        // next-themes applies the attribute in an effect, too late for the
        // transition's "new" snapshot, so apply it here first.
        applyThemeNow(theme);
        setTheme(theme);
      });

      // ready rejects if another switch starts first; that one animates instead.
      const at = `at ${origin.x}px ${origin.y}px`;
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px ${at})`,
                `circle(${radiusToFarthestCorner(origin)}px ${at})`,
              ],
            },
            {
              duration: REVEAL_DURATION_MS,
              easing: REVEAL_EASING,
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [setTheme],
  );
}

export default useThemeTransition;
