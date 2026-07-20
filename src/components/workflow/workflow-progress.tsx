import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const steps = [
  { id: "connect", label: "Connect music" },
  { id: "brief", label: "Prepare event" },
  { id: "plan", label: "Performance strategy" },
  { id: "export", label: "Export" },
] as const;

export type WorkflowStep = (typeof steps)[number]["id"];

export function WorkflowProgress({ current }: { current: WorkflowStep }) {
  const currentIndex = steps.findIndex((step) => step.id === current);
  return (
    <nav aria-label="Preparation progress" className="grid grid-cols-2 gap-x-3 gap-y-2 border-b border-border/70 pb-6 md:grid-cols-4">
      {steps.map((step, index) => {
        const complete = index < currentIndex;
        const active = index === currentIndex;
        return (
          <div key={step.id} className={cn("flex items-center gap-2 text-xs", active ? "text-foreground" : "text-muted-foreground")} aria-current={active ? "step" : undefined}>
            <span className={cn("flex size-6 items-center justify-center rounded-full border text-[11px] font-medium", complete && "border-brand bg-brand text-white", active && "border-brand text-brand")}>
              {complete ? <Check className="size-3.5" /> : index + 1}
            </span>
            <span className={cn(active && "font-medium")}>{step.label}</span>
          </div>
        );
      })}
    </nav>
  );
}
