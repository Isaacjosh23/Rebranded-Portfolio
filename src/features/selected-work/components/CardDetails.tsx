import type { Project } from "@/content/projects";
import { BreakdownLink } from "@/features/project-breakdown";

type CardDetailsProps = {
  project: Project;
  breakdownLabel: string;
};

// Category and stack, title with the breakdown link, then the description.
function CardDetails({ project, breakdownLabel }: CardDetailsProps) {
  return (
    <div className="flex flex-col gap-2.25 px-3.5 pt-3.75 pb-4.25 lg:gap-3 lg:px-5.5 lg:pt-5.5 lg:pb-6">
      <div className="text-card-meta flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono">
        <p className="text-accent">
          {project.number} / {project.category}
        </p>
        <p className="text-muted">{project.stackLine}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3 className="text-card-title text-text">{project.title}</h3>
        <BreakdownLink
          slug={project.slug}
          className="text-card-link text-accent hover:underline"
        >
          {breakdownLabel}
          <span aria-hidden="true"> ↗</span>
        </BreakdownLink>
      </div>
      <p className="text-card-body text-muted max-w-125">
        {project.description}
      </p>
    </div>
  );
}

export default CardDetails;
