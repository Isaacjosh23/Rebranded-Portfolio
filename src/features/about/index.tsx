import { aboutTags, aboutTagsSmall } from "@/content/floatingTags";
import { site } from "@/content/site";
import FloatingTags from "@/ui/FloatingTags";
import Hairline from "@/ui/Hairline";
import Reveal from "@/ui/Reveal";

// Label on the left and the statement on the right on desktop; stacked on
// mobile.
function About() {
  const { about } = site;

  return (
    <section
      id="about"
      aria-labelledby="about-label"
      className="px-gutter lg:px-gutter-lg pb-9 md:px-10 lg:pb-15"
    >
      <div className="max-w-content relative isolate mx-auto">
        {/* In the empty space under the label, on wide screens. */}
        <FloatingTags
          tags={aboutTags}
          className="hidden overflow-hidden xl:block"
        />
        <Hairline />
        <div className="flex flex-col gap-3 pt-5.25 lg:flex-row lg:justify-between lg:gap-8 lg:pt-8.5">
          <Reveal className="relative isolate">
            {/* Smaller screens: in the empty row beside the label. */}
            <FloatingTags tags={aboutTagsSmall} className="lg:hidden" />
            <h2
              id="about-label"
              className="text-mono-sm text-accent font-mono whitespace-nowrap"
            >
              {about.label}
            </h2>
          </Reveal>
          <Reveal step={1} className="flex flex-col gap-3.75 lg:max-w-190">
            <p className="text-statement text-text">{about.statement}</p>
            <p className="text-mono-sm text-muted font-mono">
              {about.stackLine}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
