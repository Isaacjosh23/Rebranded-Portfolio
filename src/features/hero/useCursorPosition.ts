import { useLayoutEffect, useState, type RefObject } from "react";

export type CursorPosition = {
  left: number;
  top: number;
};

// The bar sits on the baseline, about as tall as a capital letter (in em).
const CURSOR_HEIGHT_EM = 0.74;
const CURSOR_LIFT_EM = 0.2;

function measure(
  text: HTMLElement,
  container: HTMLElement,
  typedLength: number,
): CursorPosition | null {
  // The typed letters are the first text node; the untyped rest sits in an
  // invisible span after it. Measure the last visible letter (trailing spaces
  // can collapse at a line break), or the first untyped one when empty.
  const typedNode = text.firstChild;
  const restNode = text.lastElementChild?.firstChild;
  const range = document.createRange();
  let isAfter = true;

  if (typedLength > 0 && typedNode?.nodeType === Node.TEXT_NODE) {
    range.setStart(typedNode, typedLength - 1);
    range.setEnd(typedNode, typedLength);
  } else if (restNode?.nodeType === Node.TEXT_NODE && restNode.textContent) {
    range.setStart(restNode, 0);
    range.setEnd(restNode, 1);
    isAfter = false;
  } else {
    return null;
  }

  const letter = range.getBoundingClientRect();
  const box = container.getBoundingClientRect();
  const fontSize = parseFloat(getComputedStyle(text).fontSize);

  return {
    left: (isAfter ? letter.right : letter.left) - box.left,
    top:
      letter.bottom - box.top - (CURSOR_LIFT_EM + CURSOR_HEIGHT_EM) * fontSize,
  };
}

// Places the cursor by measuring the text instead of putting an element in the
// line: anything inside the line can change where the browser breaks it.
function useCursorPosition(
  textRef: RefObject<HTMLElement | null>,
  containerRef: RefObject<HTMLElement | null>,
  typedLength: number,
  phrase: string,
) {
  const [position, setPosition] = useState<CursorPosition | null>(null);

  useLayoutEffect(() => {
    const text = textRef.current;
    const container = containerRef.current;
    if (!text || !container) return;

    function update() {
      setPosition(measure(text!, container!, typedLength));
    }
    update();

    // Re-measure when the layout changes (resize, font load).
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect();
  }, [textRef, containerRef, typedLength, phrase]);

  return position;
}

export default useCursorPosition;
