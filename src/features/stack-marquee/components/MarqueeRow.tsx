import type { StackItem } from "@/content/stack";
import { cn } from "@/lib/cn";
import Chip from "@/ui/Chip";
import StackIcon from "./StackIcon";

type MarqueeRowProps = {
  items: readonly StackItem[];
  isReversed?: boolean;
  isPaused: boolean;
};

// The list is repeated so one copy is wider than any screen, then the copy is
// doubled. Sliding by -50% lands exactly where it started: a seamless loop.
// Each copy ends with the same gap that sits between chips.
const MIN_CHIPS_PER_COPY = 24;

function MarqueeRow({ items, isReversed = false, isPaused }: MarqueeRowProps) {
  const repeat = Math.max(1, Math.ceil(MIN_CHIPS_PER_COPY / items.length));
  const copy = Array.from({ length: repeat }, () => items).flat();

  return (
    <div className="overflow-hidden">
      <div
        className={cn(
          "animate-marquee flex w-max hover:[animation-play-state:paused]",
          isReversed && "[animation-direction:reverse]",
          isPaused && "[animation-play-state:paused]",
        )}
      >
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex gap-3 pr-3">
            {copy.map((item, index) => (
              <Chip key={index} icon={<StackIcon name={item.icon} />}>
                {item.name}
              </Chip>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarqueeRow;
