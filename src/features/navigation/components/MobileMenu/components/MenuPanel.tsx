import type { NavLink } from "@/content/site";
import { cn } from "@/lib/cn";
import MenuLink from "./MenuLink";

type MenuPanelProps = {
  id: string;
  isOpen: boolean;
  label: string;
  links: readonly NavLink[];
  onNavigate: () => void;
};

// Fills the screen below the header. Positioned against the sticky header
// (its blur stops `fixed` from reaching the viewport), so its height is the
// viewport minus the header. `inert` hides it from keyboard and screen
// readers while closed.
function MenuPanel({ id, isOpen, label, links, onNavigate }: MenuPanelProps) {
  return (
    <div
      id={id}
      inert={!isOpen}
      className={cn(
        "bg-bg px-gutter ease-out-soft absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto transition duration-300 motion-reduce:transition-none md:px-10",
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <nav aria-label={label}>
        <ul className="divide-line border-line divide-y border-b">
          {links.map((link) => (
            <li key={link.href}>
              <MenuLink link={link} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default MenuPanel;
