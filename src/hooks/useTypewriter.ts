import { useEffect, useState } from "react";
import useReducedMotion from "./useReducedMotion";

export type TypewriterTiming = {
  typeMs: number; // per character
  jitterMs: number; // ± random spread per character, so typing feels human
  holdMs: number; // full phrase on screen
  deleteMs: number; // per character, like holding backspace
  gapMs: number; // empty, before the next phrase
};

type Phase = "typing" | "holding" | "deleting" | "waiting";

type TypewriterState = {
  index: number;
  count: number;
  phase: Phase;
};

type UseTypewriterOptions = {
  phrases: readonly string[];
  // The phrase shown whole, without typing, for reduced motion.
  staticIndex: number;
  // Start empty and type the first phrase, or start by holding phrases[0].
  startsEmpty: boolean;
  timing: TypewriterTiming;
};

function nextStep(
  state: TypewriterState,
  phrases: readonly string[],
  timing: TypewriterTiming,
): { delay: number; next: TypewriterState } {
  const { index, count, phase } = state;
  const length = phrases[index].length;

  switch (phase) {
    case "typing": {
      const jitter = (Math.random() * 2 - 1) * timing.jitterMs;
      const next =
        count + 1 >= length
          ? { index, count: length, phase: "holding" as const }
          : { index, count: count + 1, phase };
      return { delay: Math.max(0, timing.typeMs + jitter), next };
    }
    case "holding":
      return {
        delay: timing.holdMs,
        next: { index, count, phase: "deleting" },
      };
    case "deleting": {
      const isCleared = count <= 1;
      return {
        delay: timing.deleteMs,
        next: isCleared
          ? { index, count: 0, phase: "waiting" }
          : { index, count: count - 1, phase },
      };
    }
    case "waiting":
      return {
        delay: timing.gapMs,
        next: {
          index: (index + 1) % phrases.length,
          count: 0,
          phase: "typing",
        },
      };
  }
}

// One typing engine for the hero headline and the terminal: types a phrase,
// holds it, deletes it and moves to the next, forever.
// Runs all the time (Joshua's call: no pausing off-screen or in hidden tabs).
// Stays on the static phrase for reduced motion.
function useTypewriter({
  phrases,
  staticIndex,
  startsEmpty,
  timing,
}: UseTypewriterOptions) {
  const isReducedMotion = useReducedMotion();
  const [state, setState] = useState<TypewriterState>(() =>
    startsEmpty
      ? { index: 0, count: 0, phase: "typing" }
      : { index: 0, count: phrases[0].length, phase: "holding" },
  );

  useEffect(() => {
    if (isReducedMotion) return;
    const { delay, next } = nextStep(state, phrases, timing);
    const timer = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(timer);
  }, [state, isReducedMotion, phrases, timing]);

  if (isReducedMotion) {
    const phrase = phrases[staticIndex];
    return { phrase, count: phrase.length, isIdle: true, isReducedMotion };
  }

  return {
    phrase: phrases[state.index],
    count: state.count,
    // The cursor blinks only while idle; it stays solid while typing.
    isIdle: state.phase === "holding" || state.phase === "waiting",
    isReducedMotion,
  };
}

export default useTypewriter;
