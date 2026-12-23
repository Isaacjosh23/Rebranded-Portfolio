import { cn } from "@/lib/cn";

type TypingCursorProps = {
  cursor: string;
  isBlinking: boolean;
  className?: string;
};

// The lime block cursor. Blinks at 1 Hz while idle, solid while typing, and
// never blinks for reduced motion.
function TypingCursor({ cursor, isBlinking, className }: TypingCursorProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "text-accent",
        isBlinking && "animate-blink motion-reduce:animate-none",
        className,
      )}
    >
      {cursor}
    </span>
  );
}

export default TypingCursor;
