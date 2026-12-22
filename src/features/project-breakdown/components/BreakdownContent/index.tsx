import { projects } from "@/content/projects";
import { site } from "@/content/site";
import TerminalWindow from "@/ui/TerminalWindow";
import { switchBreakdown } from "../../breakdownHistory";
import BreakdownBody from "./components/BreakdownBody";
import BreakdownFooter from "./components/BreakdownFooter";
import BreakdownHeader from "./components/BreakdownHeader";
import CloseButton from "./components/CloseButton";

type BreakdownContentProps = {
  slug: string;
  titleId: string;
  onClose: () => void;
};

// Loaded on demand by BreakdownDialog, so this copy isn't in the first load.
function BreakdownContent({ slug, titleId, onClose }: BreakdownContentProps) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const copy = site.breakdown;

  return (
    <TerminalWindow
      title={`>_  ~/${project.slug}/${copy.fileName}`}
      tag={copy.tag}
      action={<CloseButton label={copy.closeLabel} onClick={onClose} />}
      className="flex h-full flex-col max-lg:rounded-none max-lg:border-0 lg:max-h-[88dvh]"
    >
      <div
        key={project.slug}
        className="px-gutter flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain py-6 font-sans lg:px-10 lg:py-8"
      >
        <BreakdownHeader project={project} titleId={titleId} />
        <BreakdownBody project={project} />
        <BreakdownFooter
          previous={previous}
          next={next}
          onNavigate={switchBreakdown}
        />
      </div>
    </TerminalWindow>
  );
}

export default BreakdownContent;
