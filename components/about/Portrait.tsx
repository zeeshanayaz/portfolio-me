import Image from "@/components/shared/Image";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Portrait with the offset grey block from About.dc.html. Without a photo in
 * about.json it shows a neutral silhouette placeholder (never a stock face).
 */
export function Portrait({ photo, priority, className }: { photo?: ImageAsset; priority?: boolean; className?: string }) {
  return (
    <div className={cn("relative w-full max-w-110 pb-10 pl-10", className)}>
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-[44%] w-[46%] rounded-card bg-border" />
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          priority={priority}
          sizes="(min-width: 1024px) 400px, 90vw"
          className="relative aspect-[4/5] w-full rounded-[20px] object-cover grayscale"
        />
      ) : (
        <div
          role="img"
          aria-label="Portrait placeholder"
          className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-[20px] bg-neutral-300 dark:bg-neutral-800"
        >
          <svg viewBox="0 0 200 220" className="block w-[70%]" aria-hidden="true">
            <circle cx="100" cy="78" r="44" className="fill-neutral-400 dark:fill-neutral-700" />
            <path d="M20 220c0-50 36-86 80-86s80 36 80 86z" className="fill-neutral-400 dark:fill-neutral-700" />
          </svg>
          <span className="absolute top-4 left-4 rounded-tag bg-background px-2 py-1 font-mono text-[11px] text-secondary">
            [Your photo · B&amp;W]
          </span>
        </div>
      )}
    </div>
  );
}
