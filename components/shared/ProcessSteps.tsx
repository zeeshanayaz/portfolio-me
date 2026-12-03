import { getProcess } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Numbered process cards; the last step is inverted, as in About.dc.html. */
export function ProcessSteps({ onSurface = false }: { onSurface?: boolean }) {
  const steps = getProcess();
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li
            key={step.step}
            className={cn(
              "flex flex-col gap-2.5 rounded-card p-6",
              last ? "bg-foreground text-background" : onSurface ? "bg-background" : "border border-border",
            )}
          >
            <span className={cn("font-mono text-xs", last ? "text-neutral-400 dark:text-neutral-600" : "text-subtle")}>{step.step}</span>
            <span className="text-lg font-semibold">{step.title}</span>
            <span className={cn("text-sm leading-relaxed", last ? "text-neutral-300 dark:text-neutral-700" : "text-muted")}>{step.description}</span>
          </li>
        );
      })}
    </ol>
  );
}
