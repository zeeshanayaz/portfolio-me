import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCover } from "@/components/blog/BlogCover";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { Container } from "@/components/shared/Container";
import { DetailSkeleton } from "@/components/shared/DetailSkeleton";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { JsonLd } from "@/components/shared/JsonLd";
import { Tag } from "@/components/shared/Tag";
import { getBlogPost } from "@/lib/blog";
import { getBlogCategory, getBlogPostMeta, getBlogPosts, getRelatedPosts, getSite } from "@/lib/data";
import { absoluteUrl, formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostMeta(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, publishedTime: post.date },
  };
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton backLabel="All articles" />}>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();
  const site = getSite();
  const url = absoluteUrl(site.url, `/blog/${post.slug}`);
  const related = getRelatedPosts(slug);
  const relatedMinutes = await Promise.all(related.map(async (p) => (await getBlogPost(p.slug))?.readingMinutes));

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          url,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <Container className="flex flex-col gap-6 pt-4 pb-10 md:gap-8 md:pt-10">
        <Link href="/blog" className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-muted hover:text-foreground">
          <Icon name="arrow-left" className="transition-transform duration-200 motion-safe:group-hover:-translate-x-0.5" />
          All articles
        </Link>
        <header className="flex max-w-215 flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Tag>{getBlogCategory(post.category).label}</Tag>
            <span className="text-[13px] text-subtle">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
            </span>
          </div>
          <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.02] font-bold tracking-[-0.04em] motion-safe:animate-enter">{post.title}</h1>
          <p className="text-lg leading-relaxed text-muted">{post.excerpt}</p>
        </header>
        <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-[22px] bg-neutral-950 p-8 md:h-90">
          <BlogCover post={post} sizes="(min-width: 1200px) 1150px, 100vw" priority />
        </div>
      </Container>

      <Container className="flex flex-col gap-10 pb-16 lg:flex-row lg:gap-16 md:pb-24">
        {post.headings.length > 1 && (
          <aside className="lg:order-2 lg:w-60 lg:shrink-0">
            <nav aria-labelledby="toc-title" className="flex flex-col gap-3 rounded-card border border-border p-5 lg:sticky lg:top-24">
              <h2 id="toc-title" className="font-mono text-xs tracking-[0.1em] text-subtle uppercase">
                On this page
              </h2>
              <ol className="flex flex-col">
                {post.headings.map((h) => (
                  <li key={h.id} className={h.depth === 3 ? "pl-3" : undefined}>
                    <a href={`#${h.id}`} className="inline-flex min-h-9 items-center text-sm text-muted hover:text-foreground">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        )}
        <div className="flex min-w-0 max-w-170 flex-1 flex-col gap-12 lg:order-1">
          <div className="prose-article" dangerouslySetInnerHTML={{ __html: post.html }} />
          <div className="border-t border-border pt-8">
            <ShareLinks url={url} title={post.title} />
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-posts" className="reveal">
          <Container className="flex flex-col gap-8 pb-20 md:pb-28">
            <div className="flex flex-col gap-3">
              <Eyebrow>Keep reading</Eyebrow>
              <h2 id="related-posts" className="text-h2-sm font-bold">
                Related articles
              </h2>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <li key={p.slug}>
                  <BlogCard post={p} readingMinutes={relatedMinutes[i]} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
