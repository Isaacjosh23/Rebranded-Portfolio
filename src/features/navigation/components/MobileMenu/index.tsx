"use client";

import type { NavLink } from "@/content/site";
import MenuButton from "./components/MenuButton";
import MenuPanel from "./components/MenuPanel";
import useMobileMenu from "./useMobileMenu";

type MobileMenuProps = {
  label: string;
  openLabel: string;
  closeLabel: string;
  links: readonly NavLink[];
};

const PANEL_ID = "mobile-menu";

function MobileMenu({ label, openLabel, closeLabel, links }: MobileMenuProps) {
  const { isOpen, toggle, close } = useMobileMenu();

  return (
    <div className="flex lg:hidden">
      <MenuButton
        isOpen={isOpen}
        controls={PANEL_ID}
        openLabel={openLabel}
        closeLabel={closeLabel}
        onClick={toggle}
      />
      <MenuPanel
        id={PANEL_ID}
        isOpen={isOpen}
        label={label}
        links={links}
        onNavigate={close}
      />
    </div>
  );
}

export default MobileMenu;
