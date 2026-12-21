import type { NavLink as NavLinkData } from "@/content/site";
import NavLink from "./NavLink";

type NavLinksProps = {
  label: string;
  links: readonly NavLinkData[];
  className?: string;
};

function NavLinks({ label, links, className }: NavLinksProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex gap-7.5">
        {links.map((link) => (
          <li key={link.href}>
            <NavLink link={link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavLinks;
