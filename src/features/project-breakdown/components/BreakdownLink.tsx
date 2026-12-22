"use client";

import type { MouseEvent, ReactNode } from "react";
import { breakdownPath, openBreakdown } from "../breakdownHistory";

type BreakdownLinkProps = {
  slug: string;
  className?: string;
  children: ReactNode;
};

// A real link to /work/<slug>, so it works without JavaScript and can be
// opened in a new tab. A plain click opens the modal on this page instead.
function BreakdownLink({ slug, className, children }: BreakdownLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const isModified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (isModified || event.button !== 0) return;

    event.preventDefault();
    openBreakdown(slug);
  }

  return (
    <a
      href={breakdownPath(slug)}
      onClick={handleClick}
      aria-haspopup="dialog"
      className={className}
    >
      {children}
    </a>
  );
}

export default BreakdownLink;
