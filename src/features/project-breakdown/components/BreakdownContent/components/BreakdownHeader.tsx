import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import Button from "@/ui/Button";
import Chip from "@/ui/Chip";

type BreakdownHeaderProps = {
  project: Project;
  titleId: string;
};

type MetaItemProps = {
  label: string;
  value: string;
};

function MetaItem({ label, value }: MetaItemProps) {
  return (
    <div>
      <dt className="text-label text-muted font-mono uppercase">{label}</dt>
      <dd className="text-card-body text-text mt-1">{value}</dd>
    </div>
  );
}

// Category, title, summary, stack chips, role and timeline, then the links.
function BreakdownHeader({ project, titleId }: BreakdownHeaderProps) {
  const copy = site.breakdown;
  const { role, timeline } = project.breakdown;

  return (
    <header className="flex flex-col gap-4">
      <p className="text-card-meta text-accent font-mono">
        {project.number} / {project.category}
      </p>
      <h2 id={titleId} className="text-section text-text">
        {project.title}
      </h2>
      <p className="text-lead text-muted">{project.summary}</p>
      <ul aria-label={copy.stackLabel} className="flex flex-wrap gap-2">
        {project.stack.map((tool) => (
          <li key={tool}>
            <Chip>{tool}</Chip>
          </li>
        ))}
      </ul>
      <dl className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <MetaItem label={copy.roleLabel} value={role} />
        {timeline && <MetaItem label={copy.timelineLabel} value={timeline} />}
      </dl>
      <div className="flex flex-wrap gap-2">
        <Button href={project.links.live} arrow="up-right" isExternal>
          {copy.liveLabel}
        </Button>
        <Button
          href={project.links.source}
          variant="text"
          arrow="up-right"
          isExternal
        >
          {copy.sourceLabel}
        </Button>
      </div>
    </header>
  );
}

export default BreakdownHeader;
