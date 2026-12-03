import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DetailSkeleton } from "@/components/shared/DetailSkeleton";
import { JsonLd } from "@/components/shared/JsonLd";
import { MobileProjectDetail, WebProjectDetail } from "@/components/projects/ProjectDetail";
import { getNextProject, getProjectBySlug, getProjects, getRelatedProjects, getSite } from "@/lib/data";
import { absoluteUrl } from "@/lib/format";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const title = `${project.title}: ${project.subtitle}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description: project.description,
      url: `/projects/${project.slug}`,
      ...(project.thumbnail && { images: [{ url: project.thumbnail.src, width: project.thumbnail.width, height: project.thumbnail.height, alt: project.thumbnail.alt }] }),
    },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // params are read inside Suspense so the route keeps one shared App Shell.
  return (
    <Suspense fallback={<DetailSkeleton backLabel="Back to projects" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const site = getSite();
  const props = { project, related: getRelatedProjects(slug), next: getNextProject(slug) };
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": project.type === "mobile" ? "SoftwareApplication" : "CreativeWork",
          name: project.title,
          headline: project.subtitle,
          description: project.description,
          url: absoluteUrl(site.url, `/projects/${project.slug}`),
          dateCreated: project.year,
          keywords: project.tech.join(", "),
          creator: { "@type": "Person", name: site.name, url: site.url },
          ...(project.type === "mobile" && {
            applicationCategory: "MobileApplication",
            operatingSystem: project.platforms.join(", "),
          }),
        }}
      />
      {project.type === "mobile" ? <MobileProjectDetail {...props} /> : <WebProjectDetail {...props} />}
    </>
  );
}
