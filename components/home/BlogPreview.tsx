import { BlogCard } from "@/components/blog/BlogCard";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getBlogPost } from "@/lib/blog";
import { getBlogPosts, getPages } from "@/lib/data";

export async function BlogPreview() {
  const copy = getPages().home.blog;
  const posts = getBlogPosts().slice(0, 3);
  if (posts.length === 0) return null;
  const minutes = await Promise.all(posts.map(async (p) => (await getBlogPost(p.slug))?.readingMinutes));
  return (
    <section aria-labelledby="blog-preview-title" className="reveal">
      <Container className="flex flex-col gap-8 py-14 md:gap-10 md:pt-24 md:pb-12">
        <SectionHeader
          id="blog-preview-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={
            <ButtonLink href="/blog" variant="text" icon="arrow-right">
              {copy.linkLabel}
            </ButtonLink>
          }
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <BlogCard post={post} readingMinutes={minutes[i]} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
