// All site copy lives here. Placeholders marked TODO are replaced before launch.

export type NavLink = {
  number: string;
  label: string;
  href: `#${string}`;
  isHighlighted?: boolean;
};

export const site = {
  handle: "~/your-name", // TODO: Joshua's handle
  skipLinkLabel: "Skip to content",
  nav: {
    label: "Main",
    links: [
      { number: "01", label: "Work", href: "#work" },
      { number: "02", label: "About", href: "#about" },
      { number: "03", label: "Contact", href: "#contact", isHighlighted: true },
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
} as const;
