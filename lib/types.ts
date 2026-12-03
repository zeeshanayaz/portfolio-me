/**
 * Shapes of every file in data/. This is the single source of truth:
 * when a JSON file gains a field, add it here in the same change.
 * Optional fields are left out of the JSON, never set to "" or null.
 */

export interface LinkItem {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/* site.json */
export interface Site {
  brand: string;
  name: string;
  role: string;
  title: string;
  description: string;
  /** Absolute production URL, used for canonical URLs, sitemap and Open Graph. */
  url: string;
  locale: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  location: string;
  remote?: string;
  availability: {
    available: boolean;
    label: string;
    short: string;
    detail: string;
  };
  responseTime: string;
  resumeUrl?: string;
  footer: { tagline: string; builtWith: string };
  keywords: string[];
}

/* navigation.json */
export interface Navigation {
  primary: LinkItem[];
  cta: LinkItem;
  footer: { title: string; links: LinkItem[] }[];
  footerContact: LinkItem & { title: string };
}

/* social-links.json */
export type SocialIcon = "github" | "linkedin" | "x" | "dribbble" | "youtube" | "website";
export interface SocialLink {
  platform: string;
  username: string;
  url: string;
  icon: SocialIcon;
}

/* stats.json */
export interface Stat {
  value: string;
  label: string;
  shortLabel: string;
}

/* services.json */
export type ServiceIcon = "smartphone" | "monitor" | "globe" | "sparkles";
export interface Service {
  /** Matches a project category id, so the card links to the filtered Work page. */
  id: ProjectCategoryId;
  title: string;
  description: string;
  shortDescription: string;
  icon: ServiceIcon;
  technologies: string[];
  features: string[];
}

/* process.json */
export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

/* experience.json */
export interface Experience {
  company: string;
  position: string;
  employmentType?: string;
  location?: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM; omit for a current role. */
  end?: string;
  summary: string;
  achievements?: string[];
}

/* education.json */
export interface Education {
  institution: string;
  degree: string;
  field?: string;
  /** YYYY-MM */
  start: string;
  end?: string;
  description?: string;
}

/* testimonials.json: genuine testimonials only. */
export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: ImageAsset;
  /** Slug of the related project. */
  project?: string;
}

/* about.json */
export interface About {
  fullName: string;
  title: string;
  eyebrow: string;
  heading: string;
  shortBio: string;
  bio: string[];
  photo?: ImageAsset;
  experienceSummary?: string;
  highlights: string[];
  values: { title: string; description: string }[];
  interests?: string[];
}

/* technologies.json */
export interface Technology {
  name: string;
  /** Two-letter tile label. Defaults to the first two letters of the name. */
  monogram?: string;
  description?: string;
  /** A plain label such as "Daily driver". Avoid percentage meters. */
  level?: string;
}
export interface TechnologyCategory {
  id: string;
  title: string;
  technologies: Technology[];
}

/* projects.json */
export type ProjectCategoryId = "mobile" | "web" | "website" | "ai";
export type ProjectVisual = "phone" | "voice" | "laptop" | "browser" | "ai";
export type ProjectLinkKey = "appStore" | "playStore" | "live" | "demo" | "website" | "caseStudy" | "github";
export type ArchitectureKey = "frontend" | "backend" | "database" | "apis" | "ai";

export interface ProjectCategory {
  id: ProjectCategoryId;
  label: string;
  short: string;
}

export interface Project {
  /** Unique, kebab-case and stable: it is the URL. */
  slug: string;
  title: string;
  subtitle: string;
  /** Primary type: picks the detail layout (mobile vs web/website/AI). */
  type: ProjectCategoryId;
  /** Every category the project appears under in filters. */
  categories: ProjectCategoryId[];
  /** Card label, e.g. "Mobile App · iOS & Android". */
  kind: string;
  featured?: boolean;
  /** YYYY */
  year: string;
  /** Drawn thumbnail used when there is no thumbnail image. */
  visual: ProjectVisual;
  thumbnail?: ImageAsset;
  /** Real screenshot shown in the hero device/browser frame. */
  heroImage?: ImageAsset;
  summary: string;
  description: string;
  projectType?: string;
  role: string;
  platforms: string[];
  duration?: string;
  status?: string;
  tech: string[];
  features: { title: string; description?: string }[];
  overview?: string;
  challenge?: string;
  solution?: string;
  /** "How it works" steps (web and AI layouts). */
  steps?: { title: string; description: string }[];
  /** Measurable results. Only add real numbers. */
  results?: { value: string; label: string }[];
  architecture?: Partial<Record<ArchitectureKey, string>>;
  architectureImage?: ImageAsset;
  /** Gallery. Entries without an image render as a drawn placeholder frame. */
  screens?: { caption: string; image?: ImageAsset }[];
  links: Partial<Record<ProjectLinkKey, string>>;
}

export interface ProjectsFile {
  categories: ProjectCategory[];
  projects: Project[];
}

/* blog.json (bodies live in content/blog/<slug>.md) */
export type BlogCategoryId = "web" | "mobile" | "ai" | "programming" | "tutorials";
export type BlogCover = "terminal" | "code" | "phone" | "chart";

export interface BlogCategory {
  id: BlogCategoryId;
  label: string;
  short: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  category: BlogCategoryId;
  /** YYYY-MM-DD */
  date: string;
  excerpt: string;
  /** Drawn cover used when there is no cover image. */
  cover: BlogCover;
  coverImage?: ImageAsset;
  featured?: boolean;
}

export interface BlogFile {
  categories: BlogCategory[];
  posts: BlogPostMeta[];
}

export interface BlogPost extends BlogPostMeta {
  html: string;
  headings: { id: string; text: string; depth: 2 | 3 }[];
  readingMinutes: number;
}

/* pages.json: page and section copy. */
export interface Cta {
  label: string;
  href: string;
}
export interface SectionCopy {
  eyebrow: string;
  title: string;
  description?: string;
  linkLabel?: string;
}
export interface Pages {
  home: {
    hero: {
      eyebrow: string;
      titleLines: string[];
      description: string;
      primaryCta: Cta;
      secondaryCta: Cta;
    };
    domains: SectionCopy;
    featured: SectionCopy;
    process: SectionCopy;
    stack: SectionCopy & { categories: string[] };
    about: { eyebrow: string; linkLabel: string };
    blog: SectionCopy;
    cta: { titleLines: string[]; description: string; button: Cta };
  };
  work: SectionCopy;
  about: {
    experience: SectionCopy;
    education: SectionCopy;
    values: SectionCopy;
    process: SectionCopy;
    testimonials: SectionCopy;
  };
  stack: SectionCopy & { footer: string; footerCta: Cta };
  blog: SectionCopy;
  contact: {
    eyebrow: string;
    titleLines: string[];
    description: string;
    formLegend: string;
    successTitle: string;
    successText: string;
    projectTypes: { id: string; label: string }[];
  };
  notFound: SectionCopy;
}
