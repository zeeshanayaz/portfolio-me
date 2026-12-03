import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { Tag } from "@/components/shared/Tag";
import { BlogCover } from "@/components/blog/BlogCover";
import { getBlogCategory } from "@/lib/data";
import { formatDate } from "@/lib/format";
import type { BlogPostMeta } from "@/lib/types";

/** Blog card (Blog.dc.html). Reading time is passed in because it comes from the body. */
export function BlogCard({ post, readingMinutes, headingLevel = "h3" }: { post: BlogPostMeta; readingMinutes?: number; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-background transition duration-250 hover:border-input hover:shadow-card motion-safe:hover:-translate-y-1"
    >
      <div className="relative flex h-50 items-center justify-center overflow-hidden bg-neutral-900">
        <BlogCover compact post={post} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Tag>{getBlogCategory(post.category).short}</Tag>
          <span className="text-[13px] text-subtle">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {readingMinutes ? ` · ${readingMinutes} min read` : null}
          </span>
        </div>
        <Heading className="flex-1 text-[19px] leading-tight font-semibold tracking-[-0.02em]">{post.title}</Heading>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold">
          Read more
          <span className="sr-only">: {post.title}</span>
          <Icon name="arrow-right" size={14} className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
