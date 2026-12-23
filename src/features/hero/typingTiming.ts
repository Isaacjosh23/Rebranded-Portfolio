import type { TypewriterTiming } from "@/hooks/useTypewriter";

// PRD F1: ~70 ms per character ±20 ms, hold 2.5 s, delete at ~35 ms, 400 ms gap.
export const HEADLINE_TIMING: TypewriterTiming = {
  typeMs: 70,
  jitterMs: 20,
  holdMs: 2500,
  deleteMs: 35,
  gapMs: 400,
};

// PRD F2: each stack entry types and holds for ~3 s in total, then backspaces.
export const TERMINAL_TIMING: TypewriterTiming = {
  typeMs: 45,
  jitterMs: 10,
  holdMs: 2000,
  deleteMs: 25,
  gapMs: 300,
};
