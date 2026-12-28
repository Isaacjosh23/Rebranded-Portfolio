import { Disc3 } from "lucide-react";
import { cn } from "@/lib/cn";

type SpinningDiscProps = {
  isSpinning: boolean;
};

// The record icon: turns while music plays and stops where it is on pause.
// Still for reduced motion.
function SpinningDisc({ isSpinning }: SpinningDiscProps) {
  return (
    <Disc3
      aria-hidden="true"
      strokeWidth={1.75}
      className={cn(
        "animate-disc size-6 motion-reduce:animate-none",
        !isSpinning && "[animation-play-state:paused]",
      )}
    />
  );
}

export default SpinningDisc;
