import type { ReactNode } from "react";

type ControlButtonProps = {
  label: string;
  onClick: () => void;
  children: ReactNode;
};

// A round icon button inside the player, with a 44 px touch target.
function ControlButton({ label, onClick, children }: ControlButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="text-muted hover:text-accent focus-visible:text-accent inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors"
    >
      {children}
    </button>
  );
}

export default ControlButton;
