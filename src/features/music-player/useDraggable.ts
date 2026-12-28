import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "music-player-position";
const DRAG_THRESHOLD = 5; // px before a press counts as a drag, not a click
const EDGE = 8; // px kept between the player and the screen edge

type Offset = { x: number; y: number };

// Lets the player be dragged anywhere with mouse, touch or pen. The offset is
// measured from its resting corner, kept on screen, and remembered between
// visits. `wasDragged()` tells a click handler to ignore the click that ends
// a drag.
function useDraggable() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const drag = useRef<{ startX: number; startY: number; from: Offset } | null>(
    null,
  );
  const moved = useRef(false);

  const clamp = useCallback((next: Offset): Offset => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return next;
    // The resting position (offset 0) is the bottom-right corner.
    const restLeft = box.left - offsetRef.current.x;
    const restTop = box.top - offsetRef.current.y;
    return {
      x: Math.min(
        Math.max(next.x, EDGE - restLeft),
        window.innerWidth - EDGE - box.width - restLeft,
      ),
      y: Math.min(
        Math.max(next.y, EDGE - restTop),
        window.innerHeight - EDGE - box.height - restTop,
      ),
    };
  }, []);

  const offsetRef = useRef(offset);
  useEffect(() => {
    offsetRef.current = offset;
  }, [offset]);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring a saved, browser-only position
      if (typeof saved?.x === "number") setOffset(clamp(saved));
    } catch {
      // No saved position yet.
    }
    const handleResize = () => setOffset((current) => clamp(current));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [clamp]);

  const onPointerDown = useCallback((event: React.PointerEvent) => {
    if (event.button !== 0) return;
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      from: offsetRef.current,
    };
    moved.current = false;
  }, []);

  const onPointerMove = useCallback(
    (event: React.PointerEvent) => {
      const start = drag.current;
      if (!start) return;
      const dx = event.clientX - start.startX;
      const dy = event.clientY - start.startY;
      if (!moved.current && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      if (!moved.current) {
        moved.current = true;
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      }
      const next = clamp({ x: start.from.x + dx, y: start.from.y + dy });
      offsetRef.current = next; // read on pointer up, before React re-renders
      setOffset(next);
    },
    [clamp],
  );

  const onPointerUp = useCallback(() => {
    if (drag.current && moved.current) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(offsetRef.current),
      );
    }
    drag.current = null;
  }, []);

  const wasDragged = useCallback(() => moved.current, []);

  return {
    ref,
    style: { translate: `${offset.x}px ${offset.y}px` },
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
    wasDragged,
  };
}

export default useDraggable;
