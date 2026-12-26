import { cn } from "@/lib/cn";

type SlideDotsProps = {
  titles: readonly string[];
  activeIndex: number;
  dotLabel: (title: string) => string;
  onSelect: (index: number) => void;
};

// Circle indicators under the carousel; the active one stretches into a pill.
// Each dot has a 44 px touch area around the small visible circle.
function SlideDots({
  titles,
  activeIndex,
  dotLabel,
  onSelect,
}: SlideDotsProps) {
  return (
    <div className="-ml-4 flex items-center">
      {titles.map((title, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={title}
            type="button"
            aria-label={dotLabel(title)}
            aria-current={isActive}
            onClick={() => onSelect(index)}
            className="group inline-flex size-11 items-center justify-center"
          >
            <span
              className={cn(
                "ease-out-soft block h-2 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                isActive ? "bg-accent w-5" : "bg-line group-hover:bg-muted w-2",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

export default SlideDots;
