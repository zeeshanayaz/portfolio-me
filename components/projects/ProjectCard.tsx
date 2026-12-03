import Image from "@/components/shared/Image";
import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { Tag } from "@/components/shared/Tag";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import type { Project } from "@/lib/types";

/** The one card style used for every project tile (ProjectCard.dc.html). */
export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`View project: ${project.title}`}
      className="group flex h-full min-h-[440px] flex-col overflow-hidden rounded-card border border-border bg-background transition duration-250 hover:border-input hover:shadow-card motion-safe:hover:-translate-y-1"
    >
      <div className="relative flex h-60 shrink-0 items-center justify-center overflow-hidden bg-surface">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="transition-transform duration-300 motion-safe:group-hover:scale-[1.03]">
            {/* Drawn mockups are fixed-size; shrink them on very narrow cards. */}
            <div className="max-[400px]:scale-[0.85]">
              <ProjectThumb visual={project.visual} />
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5.5 pt-5 pb-6">
        <div className="flex items-center justify-between gap-3">
          <Heading className="text-xl font-semibold tracking-[-0.02em]">{project.title}</Heading>
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors duration-200 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
            <Icon name="arrow-up-right" size={14} className="transition-transform duration-200 motion-safe:group-hover:translate-x-px motion-safe:group-hover:-translate-y-px" />
          </span>
        </div>
        <span className="text-[13px] text-subtle">{project.kind}</span>
        <p className="mt-1 flex-1 text-sm leading-[1.55] text-secondary">{project.summary}</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.slice(0, 3).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
