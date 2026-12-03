"use client";

import Image from "@/components/shared/Image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { BrowserThumb, PhoneMockup } from "@/components/projects/Mockups";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

type Screen = NonNullable<Project["screens"]>[number];

/**
 * Screens strip (mobile) or grid (web/AI). Entries with an image open in a
 * lightbox; entries without one render as a drawn placeholder frame.
 */
export function ProjectGallery({ screens, layout, title }: { screens: Screen[]; layout: "phone" | "browser"; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const images = screens.filter((s) => s.image);
  const [index, setIndex] = useState(0);

  const open = (screen: Screen) => {
    setIndex(images.indexOf(screen));
    dialogRef.current?.showModal();
  };
  const step = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length);
  const current = images[index];

  return (
    <>
      <ul
        className={cn(
          layout === "phone"
            ? "-mx-5 flex snap-x gap-3.5 overflow-x-auto px-5 pb-3 sm:mx-0 sm:gap-6 sm:px-0"
            : "grid gap-4 sm:grid-cols-2",
        )}
      >
        {screens.map((screen, i) => (
          <li key={`${screen.caption}-${i}`} className={cn(layout === "phone" && "shrink-0 snap-start")}>
            <figure className="flex flex-col gap-2.5 sm:gap-3.5">
              {screen.image ? (
                <button
                  type="button"
                  onClick={() => open(screen)}
                  aria-label={`Enlarge screenshot: ${screen.caption}`}
                  className={cn(
                    "group relative cursor-zoom-in overflow-hidden",
                    layout === "phone" ? "h-78 w-37.5 rounded-[28px] sm:h-109 sm:w-52.5 sm:rounded-[36px]" : "aspect-[16/10] rounded-[14px] border border-border",
                  )}
                >
                  <Image
                    src={screen.image.src}
                    alt={screen.image.alt}
                    fill
                    sizes={layout === "phone" ? "210px" : "(min-width: 640px) 360px, 100vw"}
                    className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex size-8 items-center justify-center rounded-full bg-neutral-950/80 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 size={14} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </button>
              ) : layout === "phone" ? (
                <PhoneMockup compact className="h-78 w-37.5 sm:h-109 sm:w-52.5" />
              ) : (
                <BrowserThumb variant={i} />
              )}
              <figcaption className="text-[13px] text-secondary sm:text-sm">{screen.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {images.length > 0 && (
        <dialog
          ref={dialogRef}
          aria-label={`${title} screenshots`}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
          className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-neutral-50 backdrop:bg-neutral-950/95 open:flex open:items-center open:justify-center"
        >
          {current?.image && (
            <figure className="flex max-h-full flex-col items-center gap-4 p-16 motion-safe:animate-enter" key={current.image.src}>
              <Image
                src={current.image.src}
                alt={current.image.alt}
                width={current.image.width}
                height={current.image.height}
                sizes="90vw"
                className="h-auto max-h-[78dvh] w-auto rounded-2xl object-contain"
              />
              <figcaption className="text-sm text-neutral-300">
                {current.caption}
                <span className="ml-3 font-mono text-xs text-neutral-500">
                  {index + 1} / {images.length}
                </span>
              </figcaption>
            </figure>
          )}
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="absolute top-4 right-4 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-neutral-700 bg-neutral-950 focus-visible:outline-neutral-50"
          >
            <X size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className="absolute top-1/2 left-3 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-700 bg-neutral-950 focus-visible:outline-neutral-50 sm:left-6"
              >
                <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className="absolute top-1/2 right-3 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-700 bg-neutral-950 focus-visible:outline-neutral-50 sm:right-6"
              >
                <ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </>
          )}
        </dialog>
      )}
    </>
  );
}
