import type { ProjectDecision } from "@/content/projects";

type DecisionListProps = {
  decisions: readonly ProjectDecision[];
};

function DecisionList({ decisions }: DecisionListProps) {
  return (
    <ol className="flex flex-col gap-4">
      {decisions.map((decision) => (
        <li key={decision.title}>
          <p className="text-text font-medium">{decision.title}</p>
          <p className="mt-1">{decision.tradeOff}</p>
        </li>
      ))}
    </ol>
  );
}

export default DecisionList;
