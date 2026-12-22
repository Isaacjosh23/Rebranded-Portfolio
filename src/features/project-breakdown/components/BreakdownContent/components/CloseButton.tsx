import { X } from "lucide-react";

type CloseButtonProps = {
  label: string;
  onClick: () => void;
};

function CloseButton({ label, onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="text-muted hover:text-text -my-2.5 -mr-2 inline-flex size-11 items-center justify-center rounded-full transition-colors lg:size-9"
    >
      <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
    </button>
  );
}

export default CloseButton;
