import Image from "@/components/shared/Image";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { LINK_ORDER, PROJECT_LINKS } from "@/lib/links";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Renders a control only for each link the project has. Store links use the
 * official badges unmodified; the Google Play PNG includes its own clear space,
 * so it is drawn larger and pulled in with negative margins to align visually.
 */
export function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  const keys = LINK_ORDER.filter((key) => project.links[key]);
  if (keys.length === 0) return null;
  const textKeys = keys.filter((k) => PROJECT_LINKS[k].style.kind !== "badge");
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {keys.map((key) => {
        const href = project.links[key]!;
        const def = PROJECT_LINKS[key];
        const label = def.aria(project.title);
        if (def.style.kind === "badge") {
          const isPlay = key === "playStore";
          return (
            <li key={key} className={isPlay ? "-mx-2.5 -my-3" : undefined}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="block rounded-button transition-transform duration-200 motion-safe:hover:-translate-y-px"
              >
                <Image
                  src={def.style.src}
                  alt={def.label}
                  width={def.style.width}
                  height={def.style.height}
                  unoptimized={def.style.src.endsWith(".svg")}
                  className={isPlay ? "h-[72px] w-auto" : "h-12 w-auto"}
                />
              </a>
            </li>
          );
        }
        // As in the design: primary filled, others ink-outlined; GitHub gets the
        // lighter outline when it sits after other text buttons.
        const variant =
          def.style.kind === "primary" ? "primary" : key === "github" && textKeys.length > 1 ? "outline" : "secondary";
        return (
          <li key={key}>
            <ButtonLink href={href} variant={variant} icon="arrow-up-right" aria-label={label}>
              {def.label}
            </ButtonLink>
          </li>
        );
      })}
    </ul>
  );
}
