const fullDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });

/** "2026-11-18" -> "Nov 18, 2026" */
export function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return fullDate.format(new Date(Date.UTC(year, month - 1, day)));
}

/** Two-letter tile label for a technology, as in the Stack design. */
export function monogram(name: string) {
  return name.replace(/[^A-Za-z]/g, "").slice(0, 2) || name.slice(0, 2);
}

/**
 * Joins the site URL (which may include a base path, e.g. /portfolio-me) with a route path.
 * Page paths get a trailing slash to match `trailingSlash: true`; file paths (sitemap.xml) don't.
 */
export function absoluteUrl(base: string, pathname = "/") {
  const path = pathname.replace(/^\/+/, "");
  const isFile = /\.[a-z0-9]+$/i.test(path);
  return `${base.replace(/\/+$/, "")}/${path}${path && !isFile && !path.endsWith("/") ? "/" : ""}`;
}

/**
 * Prefixes a file in public/ with the deploy base path. Needed for next/image
 * src values and plain <a> links; <Link> and metadata URLs add it themselves.
 */
export function assetPath(src: string) {
  return src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;
}
