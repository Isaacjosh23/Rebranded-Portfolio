"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// Transitions stay on during a switch so the toggle indicator can slide.
// Dark by default; light only if the OS prefers it. The visitor's toggle
// choice is saved in localStorage and wins on later visits. next-themes
// injects a blocking script so the right theme is set before first paint.
function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      themes={["dark", "light"]}
      defaultTheme="system"
      enableSystem
    >
      {children}
    </NextThemesProvider>
  );
}

export default ThemeProvider;
