import type { ReactNode } from "react";

type SkipLinkProps = {
  href: `#${string}`;
  children: ReactNode;
};

// Hidden until focused with the keyboard, then shown top-left.
function SkipLink({ href, children }: SkipLinkProps) {
  return (
    <a
      href={href}
      className="rounded-window bg-accent text-nav text-on-accent sr-only px-4 py-2 font-mono focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {children}
    </a>
  );
}

export default SkipLink;
