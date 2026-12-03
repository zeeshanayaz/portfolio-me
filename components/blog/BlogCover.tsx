import Image from "@/components/shared/Image";
import type { BlogPostMeta } from "@/lib/types";

/** Drawn monochrome covers from Blog.dc.html, or the post's cover image when it has one. */
export function BlogCover({ post, sizes, priority, compact }: { post: BlogPostMeta; sizes: string; priority?: boolean; compact?: boolean }) {
  if (post.coverImage) {
    return <Image src={post.coverImage.src} alt="" fill sizes={sizes} priority={priority} className="object-cover" />;
  }
  switch (post.cover) {
    case "terminal":
      return (
        <div className={`flex w-full max-w-105 flex-col font-mono leading-relaxed text-neutral-400 ${compact ? "gap-1 px-5 text-[10.5px]" : "gap-2.5 text-[13px]"}`} aria-hidden="true">
          <span>
            <span className="text-neutral-50">const</span> answer = <span className="text-neutral-50">await</span> client.messages.create({"{"}
          </span>
          <span className="pl-5">model, max_tokens: 1024,</span>
          <span className="pl-5">
            messages: [{"{"} role: <span className="text-neutral-300">&apos;user&apos;</span>, content {"}"}]
          </span>
          <span>{"});"}</span>
          <span className="h-4.5 w-2.5 bg-neutral-50 motion-safe:animate-pulse" />
        </div>
      );
    case "phone":
      return (
        <div aria-hidden="true" className="flex h-[170px] w-[90px] translate-y-6 -rotate-6 items-center justify-center rounded-[20px] border-4 border-neutral-700 bg-neutral-950">
          <span className="size-9 rounded-full border-[3px] border-neutral-50" />
        </div>
      );
    case "code":
      return (
        <div aria-hidden="true" className="flex w-3/5 flex-col gap-2">
          <div className="h-1.5 w-[70%] rounded-sm bg-neutral-600" />
          <div className="ml-4 h-1.5 w-[90%] rounded-sm bg-neutral-700" />
          <div className="ml-4 h-1.5 w-[55%] rounded-sm bg-neutral-50" />
          <div className="h-1.5 w-[40%] rounded-sm bg-neutral-700" />
        </div>
      );
    case "chart":
      return (
        <svg viewBox="0 0 200 100" className="w-3/5" aria-hidden="true">
          <path d="M0 80 L40 64 L80 70 L120 36 L160 44 L200 12" fill="none" stroke="#fafafa" strokeWidth="2.5" />
          <path d="M0 90 L40 84 L80 86 L120 70 L160 74 L200 56" fill="none" stroke="#525252" strokeWidth="2" />
        </svg>
      );
  }
}
