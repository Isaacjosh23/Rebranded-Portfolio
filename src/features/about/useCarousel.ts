import { useCallback, useEffect, useRef, useState } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";

// Tracks which slide of a scroll-snap track is showing, and scrolls to a
// slide when a dot is pressed. Swiping, trackpads and arrow keys come free
// from native scrolling.
function useCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function handleScroll() {
      if (!track) return;
      const slides = [...track.children] as HTMLElement[];
      let closest = 0;
      slides.forEach((slide, slideIndex) => {
        const distance = Math.abs(slide.offsetLeft - track.scrollLeft);
        const best = Math.abs(slides[closest].offsetLeft - track.scrollLeft);
        if (distance < best) closest = slideIndex;
      });
      setIndex(closest);
    }

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  const goTo = useCallback(
    (slideIndex: number) => {
      const track = trackRef.current;
      const slide = track?.children[slideIndex] as HTMLElement | undefined;
      if (!track || !slide) return;
      track.scrollTo({
        left: slide.offsetLeft,
        behavior: isReducedMotion ? "auto" : "smooth",
      });
    },
    [isReducedMotion],
  );

  return { trackRef, index, goTo };
}

export default useCarousel;
