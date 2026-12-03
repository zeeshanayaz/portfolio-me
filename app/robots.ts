import type { MetadataRoute } from "next";
import { getSite } from "@/lib/data";
import { absoluteUrl } from "@/lib/format";

/** Generated once at build time (static export to GitHub Pages). */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const { url } = getSite();
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl(url, "/sitemap.xml") };
}
