// Joshua's stack, shared by the hero terminal and the stack marquee.

export type StackIconName =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "html"
  | "css"
  | "tailwind"
  | "cssModules"
  | "motion"
  | "redux"
  | "reactQuery"
  | "jest"
  | "supabase"
  | "git"
  | "github"
  | "vercel"
  | "figma";

export type StackItem = {
  name: string;
  icon: StackIconName;
};

export const stack = {
  heading: "My stack",
  label: "01 / TOOLS I USE",
  listLabel: "Tools I use",
  pauseLabel: "Pause the stack animation",
  playLabel: "Play the stack animation",
  items: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "TypeScript", icon: "typescript" },
    { name: "JavaScript", icon: "javascript" },
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "CSS Modules", icon: "cssModules" },
    { name: "Framer Motion", icon: "motion" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "Vercel", icon: "vercel" },
    { name: "Figma", icon: "figma" },
    { name: "Redux", icon: "redux" },
    { name: "React Query", icon: "reactQuery" },
    { name: "Jest", icon: "jest" },
    { name: "Supabase", icon: "supabase" },
  ] satisfies StackItem[],
  // The hero terminal types these one at a time under "cat stack.txt".
  terminalLines: [
    "React · Next.js",
    "TypeScript · JavaScript",
    "HTML · CSS · Tailwind CSS",
    "CSS Modules · Framer Motion",
    "Redux · React Query",
    "Jest · Supabase",
    "Git · GitHub · Vercel · Figma",
  ],
} as const;
