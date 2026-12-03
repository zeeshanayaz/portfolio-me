import type { MetadataRoute } from "next";
import { getBlogPosts, getProjects, getSite } from "@/lib/data";
import { absoluteUrl } from "@/lib/format";

/** Generated once at build time (static export to GitHub Pages). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getSite();
  const pages = ["/", "/projects", "/about", "/stack", "/blog", "/contact"].map((path) => ({
    url: absoluteUrl(url, path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
  const projects = getProjects().map((p) => ({ url: absoluteUrl(url, `/projects/${p.slug}`), priority: 0.7 }));
  const posts = getBlogPosts().map((p) => ({ url: absoluteUrl(url, `/blog/${p.slug}`), lastModified: p.date, priority: 0.6 }));
  return [...pages, ...projects, ...posts];
}
