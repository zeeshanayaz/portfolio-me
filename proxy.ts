import { NextResponse, type NextRequest } from "next/server";
import { getBlogPosts, getProjects } from "@/lib/data";

/**
 * Detail pages stream, so a notFound() inside them can only send a 200 with a
 * noindex tag. Checking the slug here, before rendering starts, returns a real
 * 404 status for unknown projects and posts. The lists come from local JSON.
 */
const projectSlugs = new Set(getProjects().map((p) => p.slug));
const postSlugs = new Set(getBlogPosts().map((p) => p.slug));

export const config = {
  matcher: ["/projects/:slug", "/blog/:slug"],
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "projects" ? projectSlugs.has(slug) : postSlugs.has(slug);
  if (known) return NextResponse.next();
  // No route matches this path, so Next.js renders app/not-found.tsx with a 404 status.
  return NextResponse.rewrite(new URL("/__not-found", request.url));
}
