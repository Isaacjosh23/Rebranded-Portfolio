import {
  SiCss,
  SiCssmodules,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiNextdotjs,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "@icons-pack/react-simple-icons";
import type { ComponentType } from "react";
import type { StackIconName } from "@/content/stack";

type IconProps = { size?: number; className?: string };

const ICONS: Record<StackIconName, ComponentType<IconProps>> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  tailwind: SiTailwindcss,
  cssModules: SiCssmodules,
  motion: SiFramer,
  redux: SiRedux,
  reactQuery: SiReactquery,
  jest: SiJest,
  supabase: SiSupabase,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
  figma: SiFigma,
};

type StackIconProps = {
  name: StackIconName;
};

// Monochrome logo in the current text colour, so it follows the theme.
function StackIcon({ name }: StackIconProps) {
  const Icon = ICONS[name];
  return <Icon size={14} className="block" />;
}

export default StackIcon;
