import { monogram } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { TechnologyCategory } from "@/lib/types";

/** A technology category card with monogram tiles (Stack.dc.html). */
export function TechGroup({
  category,
  limit,
  headingLevel = "h2",
  showDetails = false,
}: {
  category: TechnologyCategory;
  limit?: number;
  headingLevel?: "h2" | "h3";
  showDetails?: boolean;
}) {
  const Heading = headingLevel;
  const items = limit ? category.technologies.slice(0, limit) : category.technologies;
  const headingId = `tech-${category.id}`;
  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-4.5 rounded-card border border-border p-6 transition-colors duration-200 hover:border-input"
    >
      <div className="flex items-center justify-between">
        <Heading id={headingId} className="text-lg font-semibold tracking-[-0.01em]">
          {category.title}
        </Heading>
        <span className="font-mono text-xs text-subtle" aria-label={`${category.technologies.length} technologies`}>
          {String(category.technologies.length).padStart(2, "0")}
        </span>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
        {items.map((tech) => (
          <li
            key={tech.name}
            className={cn(
              "flex items-center gap-2.5 text-sm text-primary-hover",
              // A note squeezed into a half-width cell wraps to five lines; give it the full row.
              showDetails && (tech.level || tech.description) && "col-span-2",
            )}
          >
            <span
              aria-hidden="true"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface font-mono text-[10px] font-medium text-secondary"
            >
              {tech.monogram ?? monogram(tech.name)}
            </span>
            <span className="flex min-w-0 flex-col">
              <span>{tech.name}</span>
              {showDetails && (tech.level || tech.description) && (
                <span className="text-xs leading-snug text-subtle">{tech.level ?? tech.description}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
