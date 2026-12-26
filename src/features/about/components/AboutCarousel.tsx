"use client";

import { site } from "@/content/site";
import useCarousel from "../useCarousel";
import AboutSlide from "./AboutSlide";
import SlideDots from "./SlideDots";
import SwipeHint from "./SwipeHint";

// The About copy as swipeable slides: a native scroll-snap track (swipe,
// trackpad and arrow keys all work), dots below, and a swipe hint at the
// bottom-right.
function AboutCarousel() {
  const { about } = site;
  const { trackRef, index, goTo } = useCarousel();
  const total = about.slides.length;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={about.carouselLabel}
      className="flex min-w-0 flex-col gap-4"
    >
      <div
        ref={trackRef}
        tabIndex={0}
        className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-8 overflow-x-auto overscroll-x-contain rounded-sm [&::-webkit-scrollbar]:hidden"
      >
        {about.slides.map((slide, slideIndex) => (
          <AboutSlide
            key={slide.title}
            title={slide.title}
            statement={slide.statement}
            meta={slide.meta}
            label={about.slideLabel(slideIndex + 1, total)}
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-4">
        <SlideDots
          titles={about.slides.map((slide) => slide.title)}
          activeIndex={index}
          dotLabel={about.dotLabel}
          onSelect={goTo}
        />
        <SwipeHint label={about.swipeHint} />
      </div>
    </div>
  );
}

export default AboutCarousel;
