// All site copy lives here. Placeholders marked TODO are replaced before launch.

export type NavLink = {
  number: string;
  label: string;
  href: `#${string}`;
  hasArrow?: boolean;
};

export type HeroAction = {
  label: string;
  href: `#${string}`;
  variant: "filled" | "text";
};

export const site = {
  handle: "~/your-name", // TODO: Joshua's handle
  skipLinkLabel: "Skip to content",
  nav: {
    label: "Main",
    links: [
      { number: "01", label: "Work", href: "#work" },
      { number: "02", label: "About", href: "#about" },
      { number: "03", label: "Contact", href: "#contact", hasArrow: true },
    ] satisfies NavLink[],
    menu: {
      label: "Mobile",
      openLabel: "Open menu",
      closeLabel: "Close menu",
    },
  },
  theme: {
    groupLabel: "Colour theme",
    options: { dark: "Dark theme", light: "Light theme" },
  },
  hero: {
    eyebrow: ">_  FRONTEND ENGINEER",
    // Read by screen readers in place of the typing headline.
    headingLabel: "Joshua, frontend engineer. I build for the browser.",
    // The headline types these in order, then loops. The static headline
    // (no JavaScript yet, or reduced motion) shows staticPhrase.
    phrases: [
      "Hiii, I am Joshua",
      "I build for the browser.",
      "I sweat the details.",
      "I ship fast, accessible UIs.",
      "I make the web feel alive.",
    ],
    staticPhrase: "I build for the browser.",
    intro:
      "React, TypeScript and CSS. I turn browser behaviour into fast, accessible interfaces that feel good to use.",
    actions: [
      { label: "Explore projects ↓", href: "#work", variant: "filled" },
      { label: "Get in touch ↗", href: "#contact", variant: "text" },
    ] satisfies HeroAction[],
    terminal: {
      title: ">_  ~/portfolio",
      tag: "SHELL",
      prompt: "~ $",
      whoami: { command: "whoami", output: "frontend-engineer" },
      // Typed one at a time under "cat stack.txt", then loops.
      stack: {
        command: "cat stack.txt",
        lines: [
          "React · Next.js",
          "TypeScript · JavaScript",
          "Tailwind CSS · CSS Modules",
          "Motion · GSAP · Lenis",
          "Accessibility · Performance",
          "Node.js · Git · Vercel",
        ],
      },
      cursor: "▌",
    },
  },
} as const;
