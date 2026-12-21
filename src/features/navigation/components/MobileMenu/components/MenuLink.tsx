import type { NavLink } from "@/content/site";
import { cn } from "@/lib/cn";

type MenuLinkProps = {
  link: NavLink;
  onNavigate: () => void;
};

function MenuLink({ link, onNavigate }: MenuLinkProps) {
  return (
    <a
      href={link.href}
      onClick={onNavigate}
      className={cn(
        "hover:text-accent flex items-baseline gap-4 py-5 transition-colors",
        link.isHighlighted ? "text-accent" : "text-text",
      )}
    >
      <span className="text-label text-muted font-mono">{link.number}</span>
      <span className="text-section">
        {link.label}
        {link.isHighlighted && <span aria-hidden="true"> ↗</span>}
      </span>
    </a>
  );
}

export default MenuLink;
