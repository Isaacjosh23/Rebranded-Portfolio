import type { NavLink as NavLinkData } from "@/content/site";
import { cn } from "@/lib/cn";

type NavLinkProps = {
  link: NavLinkData;
};

function NavLink({ link }: NavLinkProps) {
  return (
    <a
      href={link.href}
      className={cn(
        "text-nav hover:text-accent block font-mono transition-colors",
        link.isHighlighted ? "text-accent" : "text-muted",
      )}
    >
      {link.number} {link.label}
      {link.isHighlighted && <span aria-hidden="true"> ↗</span>}
    </a>
  );
}

export default NavLink;
