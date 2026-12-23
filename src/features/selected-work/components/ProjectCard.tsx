import type { Project } from "@/content/projects";
import CardDetails from "./CardDetails";
import CardPreview from "./CardPreview";

type ProjectCardProps = {
  project: Project;
  previewTag: string;
  breakdownLabel: string;
};

// Border brightens to accent and the card lifts 4px on hover or when its link
// has keyboard focus (PRD F5). No lift for reduced motion.
const CARD_CLASSES =
  "rounded-card bg-surface flex w-full flex-col overflow-hidden outline-1 -outline-offset-1 outline-transparent transition-[outline-color,translate] duration-300 ease-out-soft hover:outline-accent focus-within:outline-accent motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1";

function ProjectCard({
  project,
  previewTag,
  breakdownLabel,
}: ProjectCardProps) {
  return (
    <article className={CARD_CLASSES}>
      <CardPreview
        slug={project.slug}
        tag={previewTag}
        preview={project.preview}
      />
      <CardDetails project={project} breakdownLabel={breakdownLabel} />
    </article>
  );
}

export default ProjectCard;
