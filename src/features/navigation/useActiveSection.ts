import { useEffect, useState } from "react";

// A thin band just above the middle of the viewport. The section crossing it
// is the one being read.
const READING_BAND = "-40% 0px -55% 0px";

// The last section (Contact) is too short to reach the reading band, so it
// becomes active once the footer at the very end of the page is in view.
const PAGE_END_THRESHOLD = 0.9;

// Returns the id of the section currently on screen, or null (e.g. the hero).
function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const footer = document.querySelector("footer");
    const visible = new Set<string>();
    let isAtPageEnd = false;

    function update() {
      const lastId = sectionIds[sectionIds.length - 1];
      setActiveId(
        isAtPageEnd && lastId
          ? lastId
          : (sectionIds.find((id) => visible.has(id)) ?? null),
      );
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        update();
      },
      { rootMargin: READING_BAND },
    );
    const endObserver = new IntersectionObserver(
      ([entry]) => {
        isAtPageEnd = entry.intersectionRatio >= PAGE_END_THRESHOLD;
        update();
      },
      { threshold: PAGE_END_THRESHOLD },
    );

    sections.forEach((section) => sectionObserver.observe(section));
    if (footer) endObserver.observe(footer);
    return () => {
      sectionObserver.disconnect();
      endObserver.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}

export default useActiveSection;
