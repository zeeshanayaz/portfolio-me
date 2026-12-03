import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Icon } from "@/components/shared/Icon";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { countProjectsIn, getPages, getServices } from "@/lib/data";
import { cn } from "@/lib/utils";

/** "Four domains, one craft." The first card is inverted (ink) as in the design. */
export function Domains() {
  const copy = getPages().home.domains;
  const services = getServices();
  return (
    <section aria-labelledby="domains-title" className="reveal">
      <Container className="flex flex-col gap-5 py-6 sm:gap-10 md:pt-24 md:pb-12">
        <SectionHeader
          id="domains-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={copy.description && <p className="hidden max-w-105 text-base leading-relaxed text-muted md:block">{copy.description}</p>}
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((service, i) => {
            const inverted = i === 0;
            const count = countProjectsIn(service.id);
            return (
              <li key={service.id}>
                <Link
                  href={`/projects?category=${service.id}`}
                  className={cn(
                    "group flex h-full gap-4 rounded-2xl border p-5 transition duration-250 hover:shadow-card motion-safe:hover:-translate-y-1 sm:min-h-75 sm:flex-col sm:gap-4.5 sm:rounded-card sm:p-7",
                    inverted ? "border-foreground bg-foreground text-background" : "border-border bg-background hover:border-input",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-xl sm:size-12",
                      inverted ? "bg-neutral-800 text-neutral-50 dark:bg-neutral-200 dark:text-neutral-950" : "bg-surface",
                    )}
                  >
                    <Icon name={service.icon} size={22} strokeWidth={1.6} />
                  </span>
                  <span className="flex flex-1 flex-col gap-1.5 sm:gap-4.5">
                    <span className="text-lg font-semibold tracking-[-0.02em] sm:text-[22px]">{service.title}</span>
                    <span className={cn("flex-1 text-sm leading-relaxed", inverted ? "text-neutral-400 dark:text-neutral-600" : "text-muted")}>
                      <span className="sm:hidden">{service.shortDescription}</span>
                      <span className="hidden sm:inline">{service.description}</span>
                    </span>
                    <span className={cn("hidden font-mono text-xs sm:block", inverted ? "text-neutral-400 dark:text-neutral-600" : "text-subtle")}>
                      {service.technologies.join(" · ")}
                    </span>
                    <span className="hidden items-center gap-2 text-sm font-medium sm:inline-flex">
                      {count} {count === 1 ? "project" : "projects"}
                      <Icon name="arrow-right" size={14} className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
