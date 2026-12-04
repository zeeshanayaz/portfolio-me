import { Code, Clock, Smartphone, Sparkles, User, CircleDot } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Icon } from "@/components/shared/Icon";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { BrowserMockup, PhonePairMockup } from "@/components/projects/Mockups";
import {
  Architecture,
  BackLink,
  HowItWorks,
  NextProject,
  Overview,
  RelatedProjects,
  Results,
  projectEyebrow,
  projectFacts,
} from "@/components/projects/ProjectSections";
import type { Project } from "@/lib/types";

const FACT_ICONS = { user: User, platform: Smartphone, code: Code, clock: Clock, status: CircleDot, features: Sparkles };

interface DetailProps {
  project: Project;
  related: Project[];
  next?: Project;
}

/** 03a: mobile app case study (ProjectMobile.dc.html, MobileProject.dc.html). */
export function MobileProjectDetail({ project, related, next }: DetailProps) {
  const facts = [
    ...projectFacts(project).filter((f) => f.label !== "Year"),
    ...(project.features.length
      ? [{ label: "Features", value: project.features.slice(0, 3).map((f) => f.title).join(", "), icon: "features" as const }]
      : []),
  ];
  return (
    <article>
      <section aria-labelledby="p-title">
        <Container className="flex flex-col gap-5 pt-4 pb-8 md:gap-10 md:pt-10 md:pb-18">
          <BackLink />
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-14">
            <div className="flex min-w-0 flex-col gap-5 lg:order-1 lg:flex-[1_1_460px] lg:gap-6">
              <Eyebrow>{projectEyebrow(project)}</Eyebrow>
              <div className="flex flex-col gap-2 md:gap-2.5">
                <h1 id="p-title" className="text-project font-bold motion-safe:animate-enter">
                  {project.title}
                </h1>
                <p className="text-[19px] font-semibold tracking-[-0.02em] md:text-[22px]">{project.subtitle}</p>
              </div>
              <p className="max-w-130 text-base leading-[1.65] text-muted md:text-[17px]">{project.description}</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-border text-sm sm:grid-cols-[140px_1fr] sm:gap-y-3.5 sm:pt-5.5">
                {facts.map(({ label, value, icon }) => {
                  const FactIcon = FACT_ICONS[icon];
                  return (
                    <div key={label} className="col-span-2 grid grid-cols-subgrid border-b border-border py-3.5 sm:border-0 sm:py-0">
                      <dt className="flex items-center gap-2.5 font-semibold">
                        <FactIcon size={16} strokeWidth={1.8} aria-hidden="true" className="hidden sm:block" />
                        {label}
                      </dt>
                      <dd className="text-right text-muted sm:text-left">{value}</dd>
                    </div>
                  );
                })}
              </dl>
              <ProjectLinks project={project} className="lg:order-none" />
            </div>
            <div className="-order-1 flex h-95 min-w-0 items-end justify-center overflow-hidden rounded-[22px] bg-surface sm:h-150 sm:items-center sm:rounded-[28px] lg:order-2 lg:flex-[1_1_420px]">
              <div className="translate-y-10 scale-[0.75] sm:translate-y-0 sm:scale-100">
                <PhonePairMockup image={project.heroImage} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {project.results?.length ? (
        <section aria-labelledby="results-title" className="reveal">
          <Container className="pb-8 md:pb-20">
            <Results results={project.results} title="Project highlights" layout="grid" />
          </Container>
        </section>
      ) : null}

      {project.screens?.length ? (
        <section aria-labelledby="ss-title" className="bg-surface py-8 md:py-20">
          <Container className="flex flex-col gap-4.5 md:gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <Eyebrow className="hidden md:block">Screens</Eyebrow>
                <h2 id="ss-title" className="text-[26px] leading-none font-bold tracking-[-0.035em] md:text-h2-sm">
                  Inside the app
                </h2>
              </div>
              {/* Five 210px phones fit the 1200px page at xl, so the hint only shows when the strip overflows. */}
              {project.screens.length > 4 && (
                <span className={cn("hidden items-center gap-1.5 text-sm text-muted md:inline-flex", project.screens.length <= 5 && "xl:hidden")}>
                  Scroll to see more
                  <Icon name="arrow-right" size={14} />
                </span>
              )}
            </div>
            <ProjectGallery screens={project.screens} layout="phone" title={project.title} />
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="ov-title" className="reveal">
        <Container className="flex flex-col gap-6 py-9 md:flex-row md:gap-14 md:py-24">
          <div className="flex flex-col gap-3 md:flex-[1_1_280px]">
            <Eyebrow className="hidden md:block">Overview</Eyebrow>
            <h2 id="ov-title" className="text-[30px] leading-none font-bold tracking-[-0.035em] md:text-h2-sm">
              About the project
            </h2>
          </div>
          <div className="md:flex-[2_1_520px]">
            <Overview project={project} />
          </div>
        </Container>
      </section>

      <Architecture project={project} />
      <RelatedProjects projects={related} />
      <NextProject project={next} />
    </article>
  );
}

/** 03b: web, website and AI case study (ProjectWeb.dc.html). */
export function WebProjectDetail({ project, related, next }: DetailProps) {
  const facts = projectFacts(project).filter((f) => f.label !== "Type");
  return (
    <article>
      <section aria-labelledby="p-title">
        <Container className="flex flex-col gap-6 pt-4 pb-10 md:gap-9 md:pt-10 md:pb-12">
          <BackLink />
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-160 flex-col gap-4 md:gap-4.5">
              <Eyebrow>{projectEyebrow(project)}</Eyebrow>
              <h1 id="p-title" className="text-project font-bold motion-safe:animate-enter">
                {project.title}
              </h1>
              <p className="text-[19px] font-semibold tracking-[-0.02em] md:text-[22px]">{project.subtitle}</p>
              <p className="text-base leading-[1.65] text-muted md:text-[17px]">{project.description}</p>
            </div>
            <ProjectLinks project={project} />
          </div>
          <dl className="grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
            {facts.map((f) => (
              <div key={f.label} className={f.label === "Tech stack" ? "col-span-2 flex flex-col gap-1.5 md:col-span-1" : "flex flex-col gap-1.5"}>
                <dt className="font-mono text-xs tracking-[0.1em] text-subtle uppercase">{f.label === "Tech stack" ? "Stack" : f.label}</dt>
                <dd className="text-[15px] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-label="Product preview">
        <Container className="pb-16 md:pb-22">
          <div className="rounded-[22px] bg-surface p-3 sm:rounded-[28px] sm:p-[clamp(20px,4vw,56px)]">
            <BrowserMockup project={project} />
          </div>
        </Container>
      </section>

      <HowItWorks steps={project.steps} />

      <section aria-labelledby={project.results?.length ? "results-title" : "ov-title"} className="reveal">
        <Container className="flex flex-col gap-10 pb-16 md:flex-row md:gap-14 md:pb-24">
          {project.results?.length ? (
            <div className="md:flex-[1_1_320px]">
              <Results results={project.results} title="Results" layout="stack" />
            </div>
          ) : (
            <h2 id="ov-title" className="text-h2-sm font-bold md:flex-[1_1_320px]">
              About the project
            </h2>
          )}
          <div className="flex flex-col gap-7 md:flex-[2_1_520px]">
            <Overview project={project} />
            {project.screens?.length ? <ProjectGallery screens={project.screens} layout="browser" title={project.title} /> : null}
          </div>
        </Container>
      </section>

      <Architecture project={project} />
      <RelatedProjects projects={related} />
      <NextProject project={next} />
    </article>
  );
}
