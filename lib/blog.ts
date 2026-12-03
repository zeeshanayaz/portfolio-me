import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { Marked, type Tokens } from "marked";
import { getBlogPostMeta } from "@/lib/data";
import type { BlogPost } from "@/lib/types";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 220;

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Loads a post's markdown body from content/blog/<slug>.md and renders it to HTML.
 * The files are local and trusted. Cached so the build reads each file once.
 */
export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  "use cache";
  cacheLife("max");

  const meta = getBlogPostMeta(slug);
  if (!meta) return undefined;

  const markdown = await readFile(path.join(CONTENT_DIR, `${slug}.md`), "utf8");
  const headings: BlogPost["headings"] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 2 || depth === 3) {
          const id = slugify(text);
          headings.push({ id, text: inner.replace(/<[^>]+>/g, ""), depth });
          return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
        }
        return `<h${depth}>${inner}</h${depth}>\n`;
      },
    },
  });

  const html = await marked.parse(markdown);
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return { ...meta, html, headings, readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)) };
}
