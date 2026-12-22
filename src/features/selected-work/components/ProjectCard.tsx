import type { Project } from "@/content/projects";
import CardDetails from "./CardDetails";
import CardPreview from "./CardPreview";

type ProjectCardProps = {
  project: Project;
  previewTag: string;
  breakdownLabel: string;
};

function ProjectCard({
  project,
  previewTag,
  breakdownLabel,
}: ProjectCardProps) {
  return (
    <article className="rounded-card bg-surface flex w-full flex-col overflow-hidden">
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
