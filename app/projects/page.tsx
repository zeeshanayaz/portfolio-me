import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { FilterGrid } from "@/components/shared/FilterGrid";
import { PageIntro } from "@/components/shared/PageIntro";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getPages, getProjectCategories, getProjects } from "@/lib/data";

const copy = getPages().work;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/projects" },
  openGraph: { title: copy.title, description: copy.description, url: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <Container className="flex flex-col gap-8 pt-12 pb-20 sm:gap-10 md:pt-18 md:pb-28">
      <FilterGrid
        param="category"
        ariaLabel="Filter projects by domain"
        showCounts
        sortable
        search={{ label: "Search projects", placeholder: "Search projects" }}
        emptyTitle="No matching projects."
        header={<PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} titleClassName="text-[clamp(44px,6vw,80px)] leading-[0.98] tracking-[-0.045em]" />}
        filters={[{ id: "all", label: "All" }, ...getProjectCategories().map((c) => ({ id: c.id, label: c.label }))]}
        gridClassName="sm:grid-cols-2 lg:grid-cols-3"
        items={projects.map((p) => ({
          id: p.slug,
          categories: p.categories,
          text: [p.title, p.subtitle, p.summary, p.kind, ...p.tech].join(" ").toLowerCase(),
          date: p.year,
          node: <ProjectCard project={p} headingLevel="h2" />,
        }))}
      />
    </Container>
  );
}
