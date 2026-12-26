import localFont from "next/font/local";

// Fonts from the After Hours design, self-hosted from the installed
// @fontsource packages (no request to Google at build or run time).

// Inter variable (weights 100–900). The design uses 400, 500, 600 and 700.
export const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

// IBM Plex Mono. The design only uses Regular (400); 500 is kept for emphasis.
export const plexMono = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-plex-mono",
  preload: true,
});

// Caveat, a handwritten face, used only for the About carousel's swipe hint.
// Not preloaded: it sits below the first screen.
export const caveat = localFont({
  src: "../../node_modules/@fontsource/caveat/files/caveat-latin-600-normal.woff2",
  weight: "600",
  style: "normal",
  display: "swap",
  variable: "--font-caveat",
  preload: false,
});
