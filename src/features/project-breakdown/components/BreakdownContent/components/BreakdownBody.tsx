import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import BreakdownSection from "./BreakdownSection";
import CodeSnippet from "./CodeSnippet";
import DecisionList from "./DecisionList";
import PointList from "./PointList";

type BreakdownBodyProps = {
  project: Project;
};

// The case study sections, in the PRD's order.
function BreakdownBody({ project }: BreakdownBodyProps) {
  const { sections, snippetTitle, tag } = site.breakdown;
  const breakdown = project.breakdown;

  return (
    <>
      <BreakdownSection title={sections.problem}>
        <p>{breakdown.problem}</p>
      </BreakdownSection>
      <BreakdownSection title={sections.approach}>
        <PointList points={breakdown.approach} />
      </BreakdownSection>
      <BreakdownSection title={sections.decisions}>
        <DecisionList decisions={breakdown.decisions} />
      </BreakdownSection>
      <BreakdownSection title={sections.hardestProblem}>
        <p>{breakdown.hardestProblem.summary}</p>
        {breakdown.hardestProblem.code && (
          <CodeSnippet
            title={`>_  ${snippetTitle}`}
            tag={tag}
            code={breakdown.hardestProblem.code}
          />
        )}
      </BreakdownSection>
      <BreakdownSection title={sections.accessibilityAndPerformance}>
        <PointList points={breakdown.accessibilityAndPerformance} />
      </BreakdownSection>
      <BreakdownSection title={sections.results}>
        <PointList points={breakdown.results} />
      </BreakdownSection>
      <BreakdownSection title={sections.nextSteps}>
        <PointList points={breakdown.nextSteps} />
      </BreakdownSection>
    </>
  );
}

export default BreakdownBody;
