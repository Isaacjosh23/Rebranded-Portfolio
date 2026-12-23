import type { HeroAction } from "@/content/site";
import Button from "@/ui/Button";

type HeroActionsProps = {
  actions: readonly HeroAction[];
};

function HeroActions({ actions }: HeroActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {actions.map((action) => (
        <Button
          key={action.href}
          href={action.href}
          variant={action.variant}
          arrow={action.arrow}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}

export default HeroActions;
