"use client";

import dynamic from "next/dynamic";
import type { MouseEvent, SyntheticEvent } from "react";
import { closeBreakdown } from "../breakdownHistory";
import useBreakdownDialog from "../useBreakdownDialog";

// Breakdown copy loads only when a modal first opens.
const BreakdownContent = dynamic(() => import("./BreakdownContent"));

const BREAKDOWN_TITLE_ID = "breakdown-title";

// Centred window on desktop (fade and scale from 0.96); a full-screen sheet
// that slides up on mobile. Reduced motion gets a plain fade.
const DIALOG_CLASSES = [
  "m-0 size-full max-h-none max-w-none bg-transparent p-0 text-text",
  "lg:m-auto lg:h-fit lg:max-h-[88dvh] lg:w-[min(880px,calc(100vw-4rem))]",
  "backdrop:bg-bg/70 backdrop:backdrop-blur-sm",
  "opacity-0 open:opacity-100 starting:open:opacity-0",
  "translate-y-full open:translate-y-0 starting:open:translate-y-full",
  "lg:translate-y-0 lg:starting:open:translate-y-0 lg:scale-96 lg:open:scale-100 lg:starting:open:scale-96",
  "transition-[opacity,translate,scale,overlay,display] transition-discrete duration-300 ease-out-soft",
  "motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:open:translate-y-0 motion-reduce:starting:open:translate-y-0 motion-reduce:lg:scale-100",
].join(" ");

function BreakdownDialog() {
  const { slug, dialogRef } = useBreakdownDialog();

  // Esc: let the URL drive closing, so history stays in step.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    closeBreakdown();
  }

  // A click on the dialog element itself is a click on the backdrop.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeBreakdown();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={BREAKDOWN_TITLE_ID}
      onCancel={handleCancel}
      onClick={handleClick}
      className={DIALOG_CLASSES}
    >
      {slug && (
        <BreakdownContent
          slug={slug}
          titleId={BREAKDOWN_TITLE_ID}
          onClose={closeBreakdown}
        />
      )}
    </dialog>
  );
}

export default BreakdownDialog;
