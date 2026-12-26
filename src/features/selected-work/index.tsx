import { workTags, workTagsSmall } from "@/content/floatingTags";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import SectionHeading from "@/ui/SectionHeading";
import FloatingTags from "@/ui/FloatingTags";
import Reveal from "@/ui/Reveal";
import ProjectCard from "./components/ProjectCard";

const HEADING_ID = "work-heading";

// Heading, then the project cards: two columns on desktop, stacked on mobile.
function SelectedWork() {
  const { work } = site;

  return (
    <section
      id="work"
      aria-labelledby={HEADING_ID}
      className="px-gutter lg:px-gutter-lg relative isolate pb-9.25 md:px-10 lg:pb-15"
    >
      {/* Only once the outer margins are wide enough to hold a tag. */}
      <FloatingTags
        tags={workTags}
        className="hidden overflow-hidden min-[1320px]:block"
      />
      {/* Smaller screens: beside the heading and in the side gutters. */}
      <FloatingTags
        tags={workTagsSmall}
        className="overflow-hidden lg:hidden"
      />
      <div className="max-w-content mx-auto">
        <Reveal>
          <SectionHeading
            id={HEADING_ID}
            title={work.heading}
            label={work.label}
          />
        </Reveal>
        <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <li key={project.slug} className="flex">
              {/* Cards in a row stagger left to right. */}
              <Reveal
                step={(index % 2) + 1}
                variant="card"
                className="flex w-full"
              >
                <ProjectCard
                  project={project}
                  previewTag={work.previewTag}
                  breakdownLabel={work.breakdownLabel}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default SelectedWork;
