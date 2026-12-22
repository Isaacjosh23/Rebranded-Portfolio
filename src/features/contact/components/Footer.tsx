import { site } from "@/content/site";
import Hairline from "@/ui/Hairline";

const LINK_CLASSES =
  "inline-flex min-h-11 items-center text-muted transition-colors hover:text-accent lg:min-h-0";

// Continues the contact band: name and role, then GitHub and LinkedIn.
function Footer() {
  const { footer } = site;

  return (
    <footer className="bg-band px-gutter lg:px-gutter-lg pb-2.5 md:px-10 lg:pb-6">
      <div className="max-w-content mx-auto">
        <Hairline isStrong />
        <div className="text-footer flex flex-col gap-1 pt-4 font-mono lg:flex-row lg:items-center lg:justify-between lg:pt-6.25">
          <p className="text-muted">{footer.signature}</p>
          <ul aria-label={footer.linksLabel} className="flex gap-6 lg:gap-8">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={LINK_CLASSES}
                >
                  {link.label}
                  <span aria-hidden="true">&nbsp;↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
