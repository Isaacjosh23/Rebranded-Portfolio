// Text links (card "Technical breakdown", footer links): the underline draws in
// from the left on hover and keyboard focus. Put TEXT_LINK on the <a> and
// TEXT_LINK_LABEL on the span around the words.
export const TEXT_LINK = "group inline-flex items-center gap-1";

export const TEXT_LINK_LABEL =
  "relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out-soft group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none";
