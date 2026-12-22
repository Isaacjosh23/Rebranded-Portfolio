import type { ReactNode } from "react";

type BreakdownSectionProps = {
  title: string;
  children: ReactNode;
};

// One part of the case study: a mono label, then its content.
function BreakdownSection({ title, children }: BreakdownSectionProps) {
  return (
    <section className="border-line flex flex-col gap-3 border-t pt-6">
      <h3 className="text-label text-accent font-mono uppercase">{title}</h3>
      <div className="text-card-body text-muted flex flex-col gap-3">
        {children}
      </div>
    </section>
  );
}

export default BreakdownSection;
