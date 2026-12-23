"use client";

import useTypewriter from "@/hooks/useTypewriter";
import { TERMINAL_TIMING } from "../../../typingTiming";
import TypingCursor from "../../TypingCursor";

type StackLinesProps = {
  lines: readonly string[];
  cursor: string;
};

// Types one stack entry at a time, holds it, backspaces it and types the next.
// The cursor follows the text: solid while typing, blinking while idle.
// Reduced motion lists the whole stack instead.
function StackLines({ lines, cursor }: StackLinesProps) {
  const { phrase, count, isIdle, isReducedMotion } = useTypewriter({
    phrases: lines,
    staticIndex: 0,
    startsEmpty: false,
    timing: TERMINAL_TIMING,
  });

  if (isReducedMotion) {
    return (
      <div className="text-text flex flex-col gap-[inherit]">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    );
  }

  return (
    <p className="text-text">
      {phrase.slice(0, count)}
      <TypingCursor cursor={cursor} isBlinking={isIdle} />
    </p>
  );
}

export default StackLines;
