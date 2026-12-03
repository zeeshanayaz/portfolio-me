import type { ProjectLinkKey } from "@/lib/types";

/**
 * One place that maps each project link key to how it renders.
 * To add a link type (e.g. huaweiAppGallery, figma): add the key to
 * ProjectLinkKey in lib/types.ts and an entry here. Nothing else changes.
 *
 * - badge: an official store badge image (never restyled)
 * - primary / secondary: a text button
 */
export type LinkStyle =
  | { kind: "badge"; src: string; width: number; height: number }
  | { kind: "primary" | "secondary" };

export interface LinkDefinition {
  label: string;
  /** Accessible name that says the destination. */
  aria: (projectTitle: string) => string;
  style: LinkStyle;
}

export const PROJECT_LINKS: Record<ProjectLinkKey, LinkDefinition> = {
  appStore: {
    label: "Download on the App Store",
    aria: (t) => `Download ${t} on the App Store`,
    style: { kind: "badge", src: "/badges/app-store.svg", width: 120, height: 40 },
  },
  playStore: {
    label: "Get it on Google Play",
    aria: (t) => `Get ${t} on Google Play`,
    style: { kind: "badge", src: "/badges/google-play.png", width: 646, height: 250 },
  },
  live: {
    label: "Visit live app",
    aria: (t) => `Open the live ${t} app`,
    style: { kind: "primary" },
  },
  demo: {
    label: "Live demo",
    aria: (t) => `Open the ${t} live demo`,
    style: { kind: "primary" },
  },
  website: {
    label: "Visit website",
    aria: (t) => `Visit the ${t} website`,
    style: { kind: "primary" },
  },
  caseStudy: {
    label: "Case study",
    aria: (t) => `Read the ${t} case study`,
    style: { kind: "secondary" },
  },
  github: {
    label: "View code",
    aria: (t) => `View ${t} source code on GitHub`,
    style: { kind: "secondary" },
  },
};

/** Render order: store badges first, then primary, then secondary. */
export const LINK_ORDER: ProjectLinkKey[] = ["appStore", "playStore", "live", "demo", "website", "caseStudy", "github"];
