"use client";

import type { NavLink as NavLinkData } from "@/content/site";
import { cn } from "@/lib/cn";
import { useActiveSectionId } from "../ActiveSectionContext";

type NavLinkProps = {
  link: NavLinkData;
};

// The active section's link turns accent and an underline draws in under it.
function NavLink({ link }: NavLinkProps) {
  const isActive = useActiveSectionId() === link.href.slice(1);

  return (
    <a
      href={link.href}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "text-nav hover:text-accent relative block font-mono transition-colors",
        "after:bg-accent after:ease-out-soft after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:transition-transform after:duration-300 motion-reduce:after:transition-none",
        isActive
          ? "text-accent after:scale-x-100"
          : "text-muted after:scale-x-0",
      )}
    >
      {link.number} {link.label}
      {link.hasArrow && <span aria-hidden="true"> ↗</span>}
    </a>
  );
}

export default NavLink;
