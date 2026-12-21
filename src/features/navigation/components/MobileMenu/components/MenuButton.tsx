import { cn } from "@/lib/cn";

type MenuButtonProps = {
  isOpen: boolean;
  controls: string;
  openLabel: string;
  closeLabel: string;
  onClick: () => void;
};

const LINE =
  "absolute h-px w-4.5 bg-current transition-transform duration-300 ease-out-soft motion-reduce:transition-none";

// Two lines that cross into an X when open.
function MenuButton({
  isOpen,
  controls,
  openLabel,
  closeLabel,
  onClick,
}: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={controls}
      aria-label={isOpen ? closeLabel : openLabel}
      onClick={onClick}
      className="rounded-window border-line text-text relative inline-flex size-11.5 items-center justify-center border"
    >
      <span
        aria-hidden="true"
        className={cn(LINE, isOpen ? "rotate-45" : "-translate-y-1")}
      />
      <span
        aria-hidden="true"
        className={cn(LINE, isOpen ? "-rotate-45" : "translate-y-1")}
      />
    </button>
  );
}

export default MenuButton;
