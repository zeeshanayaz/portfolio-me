/**
 * Typed loaders for data/*.json. Components never import JSON directly:
 * they call these functions, which cast the JSON to the types in lib/types.ts.
 * Everything here runs at build time in Server Components.
 */
import siteJson from "@/data/site.json";
import navigationJson from "@/data/navigation.json";
import socialJson from "@/data/social-links.json";
import statsJson from "@/data/stats.json";
import servicesJson from "@/data/services.json";
import processJson from "@/data/process.json";
import experienceJson from "@/data/experience.json";
import educationJson from "@/data/education.json";
import testimonialsJson from "@/data/testimonials.json";
import aboutJson from "@/data/about.json";
import technologiesJson from "@/data/technologies.json";
import projectsJson from "@/data/projects.json";
import blogJson from "@/data/blog.json";
import pagesJson from "@/data/pages.json";
import type {
  About,
  BlogCategory,
  BlogFile,
  BlogPostMeta,
  Education,
  Experience,
  Navigation,
  Pages,
  ProcessStep,
  Project,
  ProjectCategory,
  ProjectCategoryId,
  ProjectsFile,
  Service,
  Site,
  SocialLink,
  Stat,
  TechnologyCategory,
  Testimonial,
} from "@/lib/types";

const projectsFile = projectsJson as ProjectsFile;
const blogFile = blogJson as BlogFile;

export const getSite = () => siteJson as Site;
export const getNavigation = () => navigationJson as Navigation;
export const getSocialLinks = () => socialJson as SocialLink[];
export const getStats = () => statsJson as Stat[];
export const getServices = () => servicesJson as Service[];
export const getProcess = () => processJson as ProcessStep[];
export const getExperience = () => experienceJson as Experience[];
export const getEducation = () => educationJson as Education[];
export const getTestimonials = () => testimonialsJson as Testimonial[];
export const getAbout = () => aboutJson as About;
export const getPages = () => pagesJson as Pages;
export const getTechnologyCategories = () =>
  (technologiesJson as { categories: TechnologyCategory[] }).categories;

/* Projects */

/** All projects in display order (the order of projects.json). */
export const getProjects = (): Project[] => projectsFile.projects;
export const getProjectCategories = (): ProjectCategory[] => projectsFile.categories;
export const getFeaturedProjects = () => getProjects().filter((p) => p.featured);
export const getProjectBySlug = (slug: string) => getProjects().find((p) => p.slug === slug);

export function getProjectCategory(id: ProjectCategoryId): ProjectCategory {
  const category = getProjectCategories().find((c) => c.id === id);
  if (!category) throw new Error(`Unknown project category "${id}" in projects.json`);
  return category;
}

export const countProjectsIn = (id: ProjectCategoryId) =>
  getProjects().filter((p) => p.categories.includes(id)).length;

/** The project after this one in display order, wrapping around. */
export function getNextProject(slug: string): Project | undefined {
  const projects = getProjects();
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** Projects ranked by shared categories (weighted) and shared technologies. */
export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const project = getProjectBySlug(slug);
  if (!project) return [];
  return getProjects()
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      p,
      score:
        p.categories.filter((c) => project.categories.includes(c)).length * 3 +
        p.tech.filter((t) => project.tech.includes(t)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

/* Blog metadata (bodies are loaded in lib/blog.ts) */

/** Posts newest first. */
export const getBlogPosts = (): BlogPostMeta[] =>
  [...blogFile.posts].sort((a, b) => b.date.localeCompare(a.date));
export const getBlogCategories = (): BlogCategory[] => blogFile.categories;
export const getBlogPostMeta = (slug: string) => getBlogPosts().find((p) => p.slug === slug);

export function getBlogCategory(id: string): BlogCategory {
  const category = getBlogCategories().find((c) => c.id === id);
  if (!category) throw new Error(`Unknown blog category "${id}" in blog.json`);
  return category;
}

export function getRelatedPosts(slug: string, limit = 3): BlogPostMeta[] {
  const post = getBlogPostMeta(slug);
  if (!post) return [];
  const others = getBlogPosts().filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === post.category);
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, limit);
}

/* Build-time integrity checks: fail the build on broken content instead of shipping it. */
function assertUnique(kind: string, values: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) throw new Error(`Duplicate ${kind} "${value}"`);
    seen.add(value);
  }
}
assertUnique("project slug", getProjects().map((p) => p.slug));
assertUnique("blog slug", getBlogPosts().map((p) => p.slug));
for (const project of getProjects()) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.slug)) {
    throw new Error(`Project slug "${project.slug}" must be kebab-case`);
  }
  for (const id of [project.type, ...project.categories]) getProjectCategory(id);
}
for (const post of getBlogPosts()) getBlogCategory(post.category);
