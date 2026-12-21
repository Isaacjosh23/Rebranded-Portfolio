import { useCallback, useEffect, useState } from "react";

const DESKTOP_QUERY = "(min-width: 64rem)"; // Tailwind lg

function lockScroll(isLocked: boolean) {
  document.documentElement.style.overflow = isLocked ? "hidden" : "";
}

// Open/close state for the mobile menu. Scroll is locked while open and
// released before an in-page link scrolls. Esc and growing to desktop close it.
function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => {
    lockScroll(false);
    setIsOpen(false);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((wasOpen) => {
      lockScroll(!wasOpen);
      return !wasOpen;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const handleResize = () => {
      if (desktop.matches) close();
    };

    window.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleResize);
    };
  }, [isOpen, close]);

  useEffect(() => () => lockScroll(false), []);

  return { isOpen, toggle, close };
}

export default useMobileMenu;
