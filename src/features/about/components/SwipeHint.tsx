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
        viewBox="0 0 64 28"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-16"
      >
        {/* A wavy pen stroke that curls into a loop halfway, waves again, then
            ends level so the head lines up with it. */}
        <path
          d="M2 17 C 6 11, 11 23, 16 17 C 20 12, 25 19, 30 16 C 38 12, 39 4, 33 4 C 26 4, 27 16, 37 17 C 43 18, 46 13, 51 15 C 55 17, 57 17, 61 17"
          pathLength={1}
          strokeDasharray={1}
          className="animate-arrow-draw motion-reduce:animate-none"
        />
        <path
          d="M56 13 L61 17 L56 21"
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
