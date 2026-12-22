import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { forgetPushedEntry, slugFromPath } from "./breakdownHistory";

function lockScroll(isLocked: boolean) {
  document.documentElement.style.overflow = isLocked ? "hidden" : "";
}

// Opens the native dialog while the URL points at a breakdown and closes it
// when the URL leaves (close button, Esc, backdrop or the back button).
function useBreakdownDialog() {
  const slug = slugFromPath(usePathname());
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (slug && !dialog.open) {
      dialog.showModal();
      lockScroll(true);
    }
    if (!slug && dialog.open) {
      forgetPushedEntry();
      dialog.close();
      lockScroll(false);
    }
  }, [slug]);

  useEffect(() => () => lockScroll(false), []);

  return { slug, dialogRef };
}

export default useBreakdownDialog;
