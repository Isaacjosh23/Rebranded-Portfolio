// The open breakdown lives in the URL (/work/<slug>), so it can be shared and
// the browser's back button closes it. Next.js syncs these native history
// calls with usePathname.

const BREAKDOWN_PATH = /^\/work\/([^/]+)\/?$/;

// True when this page opened the modal itself, so closing can step back in
// history. False after landing on a /work/<slug> link directly.
let hasPushedEntry = false;

export function slugFromPath(pathname: string): string | null {
  return BREAKDOWN_PATH.exec(pathname)?.[1] ?? null;
}

export function breakdownPath(slug: string) {
  return `/work/${slug}`;
}

export function openBreakdown(slug: string) {
  window.history.pushState(null, "", breakdownPath(slug));
  hasPushedEntry = true;
}

export function switchBreakdown(slug: string) {
  window.history.replaceState(null, "", breakdownPath(slug));
}

export function closeBreakdown() {
  if (hasPushedEntry) {
    hasPushedEntry = false;
    window.history.back();
    return;
  }
  window.history.replaceState(null, "", "/");
}

// The back button closed the modal: forget the entry we pushed.
export function forgetPushedEntry() {
  hasPushedEntry = false;
}
