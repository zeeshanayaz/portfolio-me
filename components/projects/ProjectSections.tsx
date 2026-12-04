import Link from "next/link";
import Image from "@/components/shared/Image";
import { CheckList } from "@/components/shared/CheckList";
import { Container } from "@/components/shared/Container";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { Tag } from "@/components/shared/Tag";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { ArchitectureKey, Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function BackLink() {
  return (
    <Link
      href="/projects"
      className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground"
    >
      <Icon name="arrow-left" className="transition-transform duration-200 motion-safe:group-hover:-translate-x-0.5" />
      Back to projects
    </Link>
  );
}

/** "Mobile App · 2025": the first part of the card label plus the year. */
export const projectEyebrow = (p: Project) => `${p.kind.split(" · ")[0]} · ${p.year}`;

/** Facts shown in the hero. Missing optional facts are simply left out. */
export function projectFacts(p: Project) {
  return [
    { label: "Role", value: p.role, icon: "user" as const },
    { label: "Platform", value: p.platforms.join(" · "), icon: "platform" as const },
    { label: "Tech stack", value: p.tech.join(", "), icon: "code" as const },
    { label: "Duration", value: p.duration, icon: "clock" as const },
    { label: "Status", value: p.status, icon: "status" as const },
    { label: "Type", value: p.projectType, icon: "status" as const },
    { label: "Year", value: p.year, icon: "clock" as const },
  ].filter((f): f is { label: string; value: string; icon: typeof f.icon } => Boolean(f.value));
}

export function Results({ results, title, layout }: { results?: Project["results"]; title: string; layout: "grid" | "stack" }) {
  if (!results?.length) return null;
  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <h2 id="results-title" className="text-xl font-semibold tracking-[-0.02em] sm:text-[22px]">
        {title}
      </h2>
      <ul className={cn("grid gap-2.5 sm:gap-4", layout === "grid" ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 md:grid-cols-1")}>
        {results.map((r) => (
          <li key={r.label} className="flex flex-col gap-1 rounded-2xl border border-border p-4 sm:gap-2.5 sm:rounded-card sm:p-6">
            <span className="text-[26px] font-bold tracking-[-0.04em] sm:text-4xl">{r.value}</span>
            <span className="text-[13px] text-muted sm:text-sm">{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Challenge, solution, features and technologies. */
export function Overview({ project, withFeatures = true }: { project: Project; withFeatures?: boolean }) {
  const blocks = [
    { title: "Overview", text: project.overview },
    { title: "The challenge", text: project.challenge },
    { title: "What I built", text: project.solution },
  ].filter((b) => b.text);
  const detailed = project.features.some((f) => f.description);
  return (
    <div className="flex max-w-180 flex-col gap-7 sm:gap-8">
      {blocks.map((b) => (
        <div key={b.title} className="flex flex-col gap-2 sm:gap-2.5">
          <h3 className="text-[17px] font-semibold sm:text-lg">{b.title}</h3>
          <p className="text-[15px] leading-[1.7] text-muted sm:text-base">{b.text}</p>
        </div>
      ))}
      {withFeatures && project.features.length > 0 && (
        <div className="flex flex-col gap-3.5">
          <h3 className="text-[17px] font-semibold sm:text-lg">Key features</h3>
          {detailed ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f.title} className="flex gap-2.5">
                  <Icon name="check" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-medium">{f.title}</span>
                    {f.description && <span className="text-sm leading-relaxed text-muted">{f.description}</span>}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <CheckList items={project.features.map((f) => f.title)} className="sm:grid sm:grid-cols-2" />
          )}
        </div>
      )}
      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
        {project.tech.map((t) => (
          <li key={t}>
            <Tag size="md">{t}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HowItWorks({ steps }: { steps?: Project["steps"] }) {
  if (!steps?.length) return null;
  return (
    <section aria-labelledby="how-title" className="reveal">
      <Container className="flex flex-col gap-8 pb-16 md:pb-22">
        <div className="flex flex-col gap-3">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="how-title" className="text-h2-sm font-bold">
            From start to finish
          </h2>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              <li
                key={step.title}
                className={cn("flex flex-col gap-2.5 rounded-2xl border p-5", last ? "border-foreground bg-foreground text-background" : "border-border")}
              >
                <span className={cn("font-mono text-xs", last ? "text-neutral-400 dark:text-neutral-600" : "text-subtle")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-semibold">{step.title}</span>
                <span className={cn("text-[13px] leading-relaxed", last ? "text-neutral-300 dark:text-neutral-700" : "text-muted")}>
                  {step.description}
                </span>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

const ARCHITECTURE_LABELS: Record<ArchitectureKey, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  apis: "APIs & integrations",
  ai: "AI",
};

export function Architecture({ project }: { project: Project }) {
  const entries = (Object.keys(ARCHITECTURE_LABELS) as ArchitectureKey[]).filter((k) => project.architecture?.[k]);
  if (entries.length === 0 && !project.architectureImage) return null;
  return (
    <section aria-labelledby="arch-title" className="reveal">
      <Container className="flex flex-col gap-8 pb-16 md:flex-row md:gap-14 md:pb-24">
        <div className="flex flex-col gap-3 md:flex-[1_1_280px]">
          <Eyebrow>Architecture</Eyebrow>
          <h2 id="arch-title" className="text-h2-sm font-bold">
            How it&apos;s built
          </h2>
        </div>
        <div className="flex flex-col gap-6 md:flex-[2_1_520px]">
          {entries.length > 0 && (
            <dl className="grid border-t border-border">
              {entries.map((key) => (
                <div key={key} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="font-mono text-xs tracking-[0.1em] text-subtle uppercase sm:pt-0.5">{ARCHITECTURE_LABELS[key]}</dt>
                  <dd className="text-[15px] text-primary-hover">{project.architecture![key]}</dd>
                </div>
              ))}
            </dl>
          )}
          {project.architectureImage && (
            <Image
              src={project.architectureImage.src}
              alt={project.architectureImage.alt}
              width={project.architectureImage.width}
              height={project.architectureImage.height}
              sizes="(min-width: 1024px) 720px, 100vw"
              className="h-auto w-full rounded-card border border-border"
            />
          )}
        </div>
      </Container>
    </section>
  );
}

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section aria-labelledby="related-title" className="reveal">
      <Container className="flex flex-col gap-8 pb-16 md:pb-20">
        <div className="flex flex-col gap-3">
          <Eyebrow>Keep exploring</Eyebrow>
          <h2 id="related-title" className="text-h2-sm font-bold">
            Related projects
          </h2>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function NextProject({ project }: { project?: Project }) {
  if (!project) return null;
  return (
    <nav aria-label="Next project">
      <Container className="pb-16 md:pb-28">
        <Link
          href={`/projects/${project.slug}`}
          className="group flex items-center justify-between gap-6 border-y border-border py-6 md:py-10"
        >
          <span className="flex flex-col gap-1.5 md:gap-2">
            <Eyebrow>Next project</Eyebrow>
            <span className="text-next font-bold">
              {project.title}
              <span className="hidden sm:inline"> · {project.kind.split(" · ")[0]}</span>
            </span>
          </span>
          <span className="inline-flex size-13 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-250 motion-safe:group-hover:translate-x-1.5 md:size-16">
            <Icon name="arrow-right" size={22} />
          </span>
        </Link>
      </Container>
    </nav>
  );
}
