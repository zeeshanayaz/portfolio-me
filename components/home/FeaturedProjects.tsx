import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { FilterGrid } from "@/components/shared/FilterGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getFeaturedProjects, getPages, getProjectCategories } from "@/lib/data";

export function FeaturedProjects() {
  const copy = getPages().home.featured;
  const projects = getFeaturedProjects();
  // Only offer chips for categories that have a featured project.
  const filters = [
    { id: "all", label: "All" },
    ...getProjectCategories()
      .filter((c) => projects.some((p) => p.categories.includes(c.id)))
      .map((c) => ({ id: c.id, label: c.short })),
  ];

  return (
    <section aria-labelledby="featured-title" className="reveal">
      <Container className="flex flex-col gap-6 py-6 sm:gap-8 md:pt-18 md:pb-12">
        <SectionHeader
          id="featured-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={
            <ButtonLink href="/projects" variant="text" icon="arrow-right" className="hidden sm:inline-flex">
              {copy.linkLabel}
            </ButtonLink>
          }
        />
        <FilterGrid
          ariaLabel="Filter featured projects"
          filters={filters}
          gridClassName="sm:grid-cols-2 lg:grid-cols-3"
          items={projects.map((p) => ({
            id: p.slug,
            categories: p.categories,
            text: "",
            date: p.year,
            node: <ProjectCard project={p} />,
          }))}
        />
        <ButtonLink href="/projects" variant="secondary" icon="arrow-right" className="sm:hidden">
          {copy.linkLabel}
        </ButtonLink>
      </Container>
    </section>
  );
}
