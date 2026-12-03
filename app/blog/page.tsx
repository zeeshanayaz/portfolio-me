import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCover } from "@/components/blog/BlogCover";
import { Container } from "@/components/shared/Container";
import { FilterGrid } from "@/components/shared/FilterGrid";
import { Icon } from "@/components/shared/Icon";
import { PageIntro } from "@/components/shared/PageIntro";
import { Tag } from "@/components/shared/Tag";
import { getBlogPost } from "@/lib/blog";
import { getBlogCategories, getBlogCategory, getBlogPosts, getPages } from "@/lib/data";
import { formatDate } from "@/lib/format";

const copy = getPages().blog;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/blog" },
  openGraph: { title: copy.title, description: copy.description, url: "/blog" },
};

export default async function BlogPage() {
  const posts = getBlogPosts();
  const minutes = new Map(
    await Promise.all(posts.map(async (p) => [p.slug, (await getBlogPost(p.slug))?.readingMinutes] as const)),
  );
  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => p !== featured);
  const usedCategories = getBlogCategories().filter((c) => rest.some((p) => p.category === c.id));

  return (
    <Container className="flex flex-col gap-10 pt-12 pb-20 md:gap-12 md:pt-18 md:pb-28">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group flex flex-col overflow-hidden rounded-[22px] border border-border transition duration-250 hover:shadow-card motion-safe:hover:-translate-y-1 md:flex-row"
        >
          <div className="relative flex min-h-60 items-center justify-center bg-neutral-950 p-8 md:min-h-80 md:flex-[1_1_460px]">
            <BlogCover post={featured} sizes="(min-width: 768px) 600px, 100vw" priority />
          </div>
          <div className="flex flex-col justify-center gap-4 p-6 md:flex-[1_1_380px] md:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <Tag>{getBlogCategory(featured.category).short}</Tag>
              <span className="text-[13px] text-subtle">
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                {minutes.get(featured.slug) ? ` · ${minutes.get(featured.slug)} min read` : null}
              </span>
            </div>
            <h2 className="text-[clamp(26px,3vw,36px)] leading-[1.1] font-bold tracking-[-0.03em]">{featured.title}</h2>
            <p className="text-[15px] leading-[1.65] text-muted">{featured.excerpt}</p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              Read article
              <Icon name="arrow-right" size={15} className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <section aria-label="All articles" className="flex flex-col gap-8">
          <FilterGrid
            ariaLabel="Filter articles by category"
            filters={[{ id: "all", label: "All" }, ...usedCategories.map((c) => ({ id: c.id, label: c.label }))]}
            gridClassName="sm:grid-cols-2 lg:grid-cols-3"
            items={rest.map((p) => ({
              id: p.slug,
              categories: [p.category],
              text: `${p.title} ${p.excerpt}`.toLowerCase(),
              date: p.date,
              node: <BlogCard post={p} readingMinutes={minutes.get(p.slug)} headingLevel="h2" />,
            }))}
          />
        </section>
      )}
    </Container>
  );
}
