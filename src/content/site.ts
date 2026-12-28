// All site copy lives here. Placeholders marked TODO are replaced before launch.

export type NavLink = {
  number: string;
  label: string;
  href: `#${string}`;
  hasArrow?: boolean;
};

export type HeroAction = {
  label: string;
  arrow: "up-right" | "down";
  href: `#${string}`;
  variant: "filled" | "outline" | "text";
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
      {
        label: "Explore projects",
        arrow: "down",
        href: "#work",
        variant: "outline",
      },
      {
        label: "Get in touch",
        arrow: "up-right",
        href: "#contact",
        variant: "filled",
      },
    ] satisfies HeroAction[],
    terminal: {
      title: ">_  ~/portfolio",
      tag: "SHELL",
      prompt: "~ $",
      whoami: { command: "whoami", output: "frontend-engineer" },
      // Lines typed under this command come from content/stack.ts.
      stackCommand: "cat stack.txt",
      cursor: "▌",
    },
  },
  work: {
    heading: "Selected work",
    label: "01 / PROJECTS",
    previewTag: "SHELL",
    breakdownLabel: "Technical breakdown",
  },
  about: {
    label: "02 / ABOUT",
    carouselLabel: "About me",
    swipeHint: "swipe",
    // TODO(Joshua): slides 2 to 4 are placeholders; replace with real details.
    slides: [
      {
        title: "What I care about",
        statement:
          "I care about what happens after the page renders: keyboard navigation, loading and empty states, and component APIs that are easy to maintain.",
        meta: "React · TypeScript · CSS · Accessibility",
      },
      {
        title: "How I work",
        statement:
          "I start with the markup, make it work with a keyboard, then layer on style and motion. Small pull requests, clear commit messages and a README someone else can follow.",
        meta: "Semantic HTML · Small PRs · Docs",
      },
      {
        title: "Off the clock",
        statement:
          "Away from the screen I'm usually listening to late-night jazz, sketching interface ideas in a notebook, or playing football with friends at the weekend.",
        meta: "Jazz · Sketching · Football",
      },
      {
        title: "Right now",
        statement:
          "I'm digging into animation performance and accessible motion, and looking for a frontend role where I can ship work people use every day.",
        meta: "Open to frontend roles",
      },
    ],
    slideLabel: (index: number, total: number) => `${index} of ${total}`,
    dotLabel: (title: string) => `Show: ${title}`,
  },
  contact: {
    label: "03 / CONTACT",
    heading: "Let’s work together.",
    lead: "Have a role, project, or collaboration in mind?",
    emailLabel: "Email me",
    email: "workwithjoshuaaa@gmail.com",
  },
  footer: {
    signature: "Joshua Ebhamen / Frontend engineer",
    linksLabel: "Elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/isaacjosh23" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/joshua-ebhamen-4904aa344",
      },
    ],
  },
  music: {
    regionLabel: "Music player",
    openLabel: "Open music player",
    closeLabel: "Close music player",
    playLabel: "Play",
    pauseLabel: "Pause",
    previousLabel: "Previous song",
    nextLabel: "Next song",
    nowPlaying: (title: string, artist: string) => `${title} by ${artist}`,
  },
  breakdown: {
    tag: "SHELL",
    fileName: "breakdown.md",
    closeLabel: "Close technical breakdown",
    roleLabel: "Role",
    timelineLabel: "Timeline",
    stackLabel: "Stack",
    liveLabel: "Live demo",
    sourceLabel: "Source",
    snippetTitle: "snippet.ts",
    sections: {
      problem: "The problem",
      approach: "Approach and architecture",
      decisions: "Key decisions",
      hardestProblem: "Hardest problem",
      accessibilityAndPerformance: "Accessibility and performance",
      results: "Results",
      nextSteps: "Next steps",
    },
  },
} as const;
