import { Pause, Play } from "lucide-react";

type PauseButtonProps = {
  isPaused: boolean;
  pauseLabel: string;
  playLabel: string;
  onClick: () => void;
};

// Lets keyboard and touch users stop the moving rows (WCAG 2.2.2).
function PauseButton({
  isPaused,
  pauseLabel,
  playLabel,
  onClick,
}: PauseButtonProps) {
  const Icon = isPaused ? Play : Pause;

  return (
    <button
      type="button"
      aria-pressed={isPaused}
      aria-label={isPaused ? playLabel : pauseLabel}
      onClick={onClick}
      className="border-line text-muted hover:text-text inline-flex size-11 items-center justify-center rounded-full border transition-colors motion-reduce:hidden lg:size-8"
    >
      <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
    </button>
  );
}

export default PauseButton;
