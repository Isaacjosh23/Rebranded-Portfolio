"use client";

import type { NavLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { useActiveSectionId } from "../../../ActiveSectionContext";

type MenuLinkProps = {
  link: NavLink;
  onNavigate: () => void;
};

function MenuLink({ link, onNavigate }: MenuLinkProps) {
  const isActive = useActiveSectionId() === link.href.slice(1);

  return (
    <a
      href={link.href}
      onClick={onNavigate}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "hover:text-accent flex items-baseline gap-4 py-5 transition-colors",
        isActive ? "text-accent" : "text-text",
      )}
    >
      <span className="text-label text-muted font-mono">{link.number}</span>
      <span className="text-section">
        {link.label}
        {link.hasArrow && <span aria-hidden="true"> ↗</span>}
      </span>
    </a>
  );
}

export default MenuLink;
