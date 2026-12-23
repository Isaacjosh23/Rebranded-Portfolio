"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import useTypewriter from "@/hooks/useTypewriter";
import { HEADLINE_TIMING } from "../typingTiming";
import useCursorPosition from "../useCursorPosition";

type HeroHeadingProps = {
  label: string;
  phrases: readonly string[];
  staticPhrase: string;
};

const CURSOR_CLASSES = "ml-[0.03em] h-[0.74em] w-[0.09em] bg-accent";

const TEXT_CLASSES = "text-hero mx-auto block max-w-[8em] text-balance";

// Screen readers get one stable sentence; the typed headline is decorative.
// Every phrase is laid out invisibly in the same grid cell, so the box always
// has the height of the tallest one and the page never jumps. The untyped rest
// of the phrase stays in place but invisible, so the line breaks are final
// from the first letter.
function HeroHeading({ label, phrases, staticPhrase }: HeroHeadingProps) {
  const { phrase, count, isIdle, isReducedMotion } = useTypewriter({
    phrases,
    // Joshua wants "Hiii, I am Joshua" typed first, so the headline starts
    // empty. Reduced motion shows the static phrase instead.
    staticIndex: Math.max(0, phrases.indexOf(staticPhrase)),
    startsEmpty: true,
    timing: HEADLINE_TIMING,
  });
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const typed = phrase.slice(0, count);
  const rest = phrase.slice(count);
  const cursor = useCursorPosition(
    textRef,
    containerRef,
    typed.trimEnd().length,
    phrase,
  );

  return (
    <h1 className="w-full">
      <span className="sr-only">{label}</span>
      <span
        ref={containerRef}
        aria-hidden="true"
        className="text-text relative grid"
      >
        {phrases.map((item) => (
          <span
            key={item}
            className={cn(TEXT_CLASSES, "invisible col-start-1 row-start-1")}
          >
            {item}
          </span>
        ))}
        {/* Without JavaScript nothing types, so show the static phrase. */}
        <noscript className="col-start-1 row-start-1">
          <span className={TEXT_CLASSES}>{staticPhrase}</span>
        </noscript>
        <span
          ref={textRef}
          className={cn(TEXT_CLASSES, "col-start-1 row-start-1 self-center")}
        >
          {/* Until the script has measured the text, a blinking cursor sits in
              the line so the headline is never blank while the page loads. */}
          {!cursor && (
            <span aria-hidden="true" className="relative inline-block w-0">
              <span
                className={cn(
                  CURSOR_CLASSES,
                  "animate-blink absolute bottom-[0.2em] left-0",
                )}
              />
            </span>
          )}
          {typed}
          {/* An empty span here changes how some lines balance, so skip it. */}
          {rest && <span className="invisible">{rest}</span>}
        </span>
        {/* A thin lime bar (a full block glyph is too heavy at this size),
            placed by measuring the text so it never affects line breaks. */}
        {!isReducedMotion && cursor && (
          <span
            className={cn(
              "text-hero absolute",
              CURSOR_CLASSES,
              isIdle && "animate-blink motion-reduce:animate-none",
            )}
            style={{ left: cursor.left, top: cursor.top }}
          />
        )}
      </span>
    </h1>
  );
}

export default HeroHeading;
