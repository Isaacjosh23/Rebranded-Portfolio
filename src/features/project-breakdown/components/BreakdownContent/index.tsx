import { projects } from "@/content/projects";
import { site } from "@/content/site";
import TerminalWindow from "@/ui/TerminalWindow";
import BreakdownBody from "./components/BreakdownBody";
import BreakdownHeader from "./components/BreakdownHeader";
import CloseButton from "./components/CloseButton";

type BreakdownContentProps = {
  slug: string;
  titleId: string;
  onClose: () => void;
};

// Loaded on demand by BreakdownDialog, so this copy isn't in the first load.
function BreakdownContent({ slug, titleId, onClose }: BreakdownContentProps) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return null;

  const copy = site.breakdown;

  return (
    <TerminalWindow
      title={`>_  ~/${project.slug}/${copy.fileName}`}
      tag={copy.tag}
      action={<CloseButton label={copy.closeLabel} onClick={onClose} />}
      className="flex h-full flex-col max-lg:rounded-none max-lg:border-0 lg:max-h-[88dvh]"
    >
      <div className="px-gutter flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain py-6 font-sans lg:px-10 lg:py-8">
        <BreakdownHeader project={project} titleId={titleId} />
        <BreakdownBody project={project} />
      </div>
    </TerminalWindow>
  );
}

export default BreakdownContent;
