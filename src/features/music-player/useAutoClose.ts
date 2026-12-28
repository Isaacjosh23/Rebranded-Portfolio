import { type RefObject, useEffect } from "react";

const CLOSE_AFTER_MS = 5000;

// Closes the open player after a few seconds without use. The countdown
// waits while the pointer is over the player or keyboard focus is inside it,
// and
// restarts after every press, so it never closes mid-use.
function useAutoClose(
  ref: RefObject<HTMLElement | null>,
  isOpen: boolean,
  close: () => void,
) {
  useEffect(() => {
    const element = ref.current;
    if (!isOpen || !element) return;

    let timer = 0;
    const isBusy = () =>
      // Keyboard focus only: a mouse click also focuses the button it hits.
      element.matches(":hover") || !!element.querySelector(":focus-visible");
    const restart = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (isBusy()) restart();
        else close();
      }, CLOSE_AFTER_MS);
    };

    const events = ["pointerdown", "pointerleave", "focusout", "keydown"];
    events.forEach((name) => element.addEventListener(name, restart));
    restart();
    return () => {
      window.clearTimeout(timer);
      events.forEach((name) => element.removeEventListener(name, restart));
    };
  }, [ref, isOpen, close]);
}

export default useAutoClose;
