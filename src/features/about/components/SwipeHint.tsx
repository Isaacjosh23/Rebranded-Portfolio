type SwipeHintProps = {
  label: string;
};

// A hand-drawn arrow that draws itself, then a handwritten "swipe" in front
// of it; both hold, fade and start again. Always visible; with reduced motion
// everything simply stays drawn.
function SwipeHint({ label }: SwipeHintProps) {
  return (
    <div aria-hidden="true" className="text-accent flex items-center gap-1.5">
      <svg
        viewBox="0 0 48 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-12"
      >
        {/* A loose pen stroke that ends level, so the head lines up with it. */}
        <path
          d="M2 12 C 9 4, 16 17, 24 10 C 30 5, 38 10, 46 10"
          pathLength={1}
          strokeDasharray={1}
          className="animate-arrow-draw motion-reduce:animate-none"
        />
        <path
          d="M41 6 L46 10 L41 14"
          pathLength={1}
          strokeDasharray={1}
          className="animate-arrow-head motion-reduce:animate-none"
        />
      </svg>
      <span className="font-hand text-hand animate-hand-write pr-1 motion-reduce:animate-none">
        {label}
      </span>
    </div>
  );
}

export default SwipeHint;
