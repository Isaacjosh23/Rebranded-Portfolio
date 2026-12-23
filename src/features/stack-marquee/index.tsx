"use client";

import { useState } from "react";
import { stack } from "@/content/stack";
import Chip from "@/ui/Chip";
import Reveal from "@/ui/Reveal";
import SectionHeading from "@/ui/SectionHeading";
import MarqueeRow from "./components/MarqueeRow";
import PauseButton from "./components/PauseButton";
import StackIcon from "./components/StackIcon";

const HEADING_ID = "stack-heading";

// Second row starts halfway through the list so the rows don't line up.
const OFFSET_ITEMS = [
  ...stack.items.slice(Math.floor(stack.items.length / 2)),
  ...stack.items.slice(0, Math.floor(stack.items.length / 2)),
];

// Two rows of stack chips drifting in opposite directions. Screen readers get
// a plain list; with reduced motion that list is shown as a static grid and
// the moving rows are hidden.
function StackMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="stack" aria-labelledby={HEADING_ID} className="pb-10 lg:pb-16">
      <div className="px-gutter lg:px-gutter-lg md:px-10">
        <div className="max-w-content mx-auto">
          <Reveal>
            <SectionHeading
              id={HEADING_ID}
              title={stack.heading}
              label={stack.label}
            >
              <PauseButton
                isPaused={isPaused}
                pauseLabel={stack.pauseLabel}
                playLabel={stack.playLabel}
                onClick={() => setIsPaused((wasPaused) => !wasPaused)}
              />
            </SectionHeading>
          </Reveal>

          <ul
            aria-label={stack.listLabel}
            className="sr-only motion-reduce:not-sr-only motion-reduce:flex motion-reduce:flex-wrap motion-reduce:gap-3 motion-reduce:pt-2"
          >
            {stack.items.map((item) => (
              <li key={item.name}>
                <Chip icon={<StackIcon name={item.icon} />}>{item.name}</Chip>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Reveal step={1}>
        <div
          aria-hidden="true"
          className="flex flex-col gap-3 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] pt-2 motion-reduce:hidden"
        >
          <MarqueeRow items={stack.items} isPaused={isPaused} />
          <MarqueeRow items={OFFSET_ITEMS} isPaused={isPaused} isReversed />
        </div>
      </Reveal>
    </section>
  );
}

export default StackMarquee;
