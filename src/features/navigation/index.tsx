import { site } from "@/content/site";
import { ThemeToggle } from "@/features/theme";
import Hairline from "@/ui/Hairline";
import SkipLink from "@/ui/SkipLink";
import ActiveSectionProvider from "./ActiveSectionContext";
import Logo from "./components/Logo";
import MobileMenu from "./components/MobileMenu";
import NavLinks from "./components/NavLinks";

const SECTION_IDS = site.nav.links.map((link) => link.href.slice(1));

// Mobile: logo, theme toggle and menu button in one row; links in the menu.
// Desktop (lg): logo on the left, links and toggle together on the right.
function Navigation() {
  return (
    <header
      id="top"
      className="bg-bg/85 px-gutter lg:px-gutter-lg sticky top-0 z-40 backdrop-blur-md md:px-10"
    >
      <SkipLink href="#main">{site.skipLinkLabel}</SkipLink>
      <ActiveSectionProvider sectionIds={SECTION_IDS}>
        <div className="max-w-content mx-auto">
          <div className="flex items-center justify-between py-2.5 lg:py-6">
            <Logo handle={site.handle} />
            <div className="flex items-center gap-2 lg:gap-6">
              <NavLinks
                label={site.nav.label}
                links={site.nav.links}
                className="hidden lg:block"
              />
              <ThemeToggle
                groupLabel={site.theme.groupLabel}
                labels={site.theme.options}
              />
              <MobileMenu
                label={site.nav.menu.label}
                openLabel={site.nav.menu.openLabel}
                closeLabel={site.nav.menu.closeLabel}
                links={site.nav.links}
              />
            </div>
          </div>
          <Hairline />
        </div>
      </ActiveSectionProvider>
    </header>
  );
}

export default Navigation;
