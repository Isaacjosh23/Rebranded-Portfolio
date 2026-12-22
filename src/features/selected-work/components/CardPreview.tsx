import type { Project } from "@/content/projects";
import TerminalWindow from "@/ui/TerminalWindow";

type CardPreviewProps = {
  slug: string;
  tag: string;
  preview: Project["preview"];
};

// The terminal strip at the top of a card: a command, a note, then output.
function CardPreview({ slug, tag, preview }: CardPreviewProps) {
  return (
    <TerminalWindow title={`>_  ${slug}/`} tag={tag} variant="inset">
      <div className="text-card-preview flex flex-col gap-1.25 overflow-hidden px-4 py-3.5 whitespace-pre">
        <p className="text-text">
          <span className="text-accent">$ </span>
          {preview.command}
        </p>
        <p className="text-muted">
          <span className="text-accent">&gt; </span>
          {preview.note}
        </p>
        {preview.output.map((line) => (
          <p key={line} className="text-code">
            {"  "}
            {line}
          </p>
        ))}
      </div>
    </TerminalWindow>
  );
}

export default CardPreview;
