import type { Project } from "@/content/projects";
import { site } from "@/content/site";

type BreakdownFooterProps = {
  previous: Project;
  next: Project;
  onNavigate: (slug: string) => void;
};

const LINK_CLASSES =
  "flex flex-col gap-1 rounded-window px-3 py-2 transition-colors hover:bg-surface-inset";

// Step to the neighbouring breakdowns without closing the modal.
function BreakdownFooter({ previous, next, onNavigate }: BreakdownFooterProps) {
  const copy = site.breakdown;

  return (
    <nav
      aria-label={`${copy.previousLabel} and ${copy.nextLabel.toLowerCase()}`}
      className="border-line -mx-3 flex justify-between gap-4 border-t pt-4"
    >
      <button
        type="button"
        onClick={() => onNavigate(previous.slug)}
        className={`${LINK_CLASSES} items-start text-left`}
      >
        <span className="text-label text-muted font-mono uppercase">
          <span aria-hidden="true">← </span>
          {copy.previousLabel}
        </span>
        <span className="text-card-link text-text">{previous.title}</span>
      </button>
      <button
        type="button"
        onClick={() => onNavigate(next.slug)}
        className={`${LINK_CLASSES} items-end text-right`}
      >
        <span className="text-label text-muted font-mono uppercase">
          {copy.nextLabel}
          <span aria-hidden="true"> →</span>
        </span>
        <span className="text-card-link text-text">{next.title}</span>
      </button>
    </nav>
  );
}

export default BreakdownFooter;
