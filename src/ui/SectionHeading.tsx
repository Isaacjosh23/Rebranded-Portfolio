import type { ReactNode } from "react";
import Hairline from "./Hairline";

type SectionHeadingProps = {
  id: string;
  title: string;
  label: string;
  children?: ReactNode;
};

// Hairline, then the section title on the left and its mono label
// ("01 / SAMPLE PROJECTS") on the right. `children` sit after the label.
function SectionHeading({ id, title, label, children }: SectionHeadingProps) {
  return (
    <div>
      <Hairline />
      <div className="flex items-center justify-between gap-2.5 py-4.25 lg:gap-4 lg:py-6">
        <h2 id={id} className="text-section text-text">
          {title}
        </h2>
        <div className="flex items-center gap-3">
          <p className="text-label text-muted font-mono whitespace-nowrap uppercase">
            {label}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
}

export default SectionHeading;
