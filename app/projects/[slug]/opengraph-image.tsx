import { getProjectBySlug, getProjects, getSite } from "@/lib/data";
import { OG_SIZE, ogImage } from "@/lib/og";

/** Generated once at build time (static export to GitHub Pages). */
export const dynamic = "force-static";

export const alt = "Project case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const site = getSite();
  return ogImage({
    brand: site.brand,
    eyebrow: project ? `${project.kind} · ${project.year}` : "Project",
    title: project?.title ?? site.name,
    subtitle: project?.subtitle ?? site.role,
  });
}
