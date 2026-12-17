import Image from "@/components/shared/Image";
import { Sparkles, ArrowUp } from "lucide-react";
import { BrowserDots } from "@/components/projects/ProjectThumb";
import type { ImageAsset, Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const frame = "bg-neutral-950 shadow-device dark:ring-1 dark:ring-neutral-700";

/** Two overlapping phones (ProjectMobile.dc.html hero). Generic drawn screens. */
export function PhonePairMockup({ image }: { image?: ImageAsset }) {
  return (
    <div className="flex items-center" aria-hidden={image ? undefined : true}>
      {/* <div className={cn("hidden h-122 w-59 translate-x-7.5 translate-y-5 -rotate-6 rounded-[44px] p-2.25 sm:block", frame)}>
        <div className="flex h-full w-full flex-col gap-3.5 rounded-[36px] bg-neutral-900 px-4.5 pt-10 pb-4.5 text-neutral-50">
          <div className="h-2.5 w-1/2 rounded-sm bg-neutral-500" />
          <div className="flex h-30 items-end gap-1.75">
            {["h-[35%] bg-neutral-700", "h-[55%] bg-neutral-600", "h-[45%] bg-neutral-700", "h-[80%] bg-neutral-500", "h-[65%] bg-neutral-600", "h-full bg-neutral-50", "h-[70%] bg-neutral-500"].map((c, i) => (
              <div key={i} className={`flex-1 rounded ${c}`} />
            ))}
          </div>
          <div className="flex flex-col gap-1.5 rounded-[14px] bg-neutral-800 p-3">
            <div className="h-1.5 w-1/3 rounded-sm bg-neutral-500" />
            <div className="h-3.5 w-2/3 rounded-sm bg-neutral-200" />
          </div>
          <div className="flex flex-col gap-1.5 rounded-[14px] bg-neutral-800 p-3">
            <div className="h-1.5 w-1/4 rounded-sm bg-neutral-500" />
            <div className="h-3.5 w-1/2 rounded-sm bg-neutral-200" />
          </div>
        </div>
      </div> */}
      <PhoneMockup image={image} className="relative z-[1] h-130 w-63" />
    </div>
  );
}

/** One phone. With an image, shows the real screenshot inside the frame. */
export function PhoneMockup({ image, className, compact }: { image?: ImageAsset; className?: string; compact?: boolean }) {
  return (
    <div className={cn("rounded-[46px] p-2.25", frame, compact && "rounded-[36px] p-1.75", className)}>
      <div className={cn("relative flex h-full w-full flex-col overflow-hidden rounded-[38px] bg-white", compact && "rounded-[30px]")}>
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="260px" className="object-cover" />
        ) : (
          <div className={cn("flex h-full flex-col items-center gap-4 px-4.5 pt-10.5 pb-4.5", compact && "gap-3 px-3.5 pt-8.5 pb-3.5")}>
            <div className="flex w-full items-center justify-between">
              <div className="h-2.5 w-1/2 rounded-sm bg-neutral-950" />
              <div className="size-6.5 rounded-full bg-neutral-100" />
            </div>
            <svg viewBox="0 0 140 140" className={compact ? "w-27.5" : "w-35"}>
              <circle cx="70" cy="70" r="56" fill="none" stroke="#efefef" strokeWidth="12" />
              <circle cx="70" cy="70" r="56" fill="none" stroke="#0a0a0a" strokeWidth="12" strokeLinecap="round" strokeDasharray="274 352" transform="rotate(-90 70 70)" />
            </svg>
            <div className="flex w-full flex-col gap-2 rounded-[14px] bg-neutral-100 p-3">
              <div className="h-1.5 w-1/4 rounded-sm bg-neutral-950" />
              <svg viewBox="0 0 200 50" className="h-12.5 w-full">
                <path d="M0 40 L30 32 L60 36 L90 18 L120 24 L150 10 L180 16 L200 6" fill="none" stroke="#0a0a0a" strokeWidth="2" />
              </svg>
            </div>
            <div className="mt-auto flex w-full gap-2">
              <div className="h-11.5 flex-1 rounded-xl bg-neutral-950" />
              <div className="h-11.5 flex-1 rounded-xl bg-neutral-100" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Browser window frame (ProjectWeb.dc.html). Shows a real screenshot or a drawn screen. */
export function BrowserMockup({ project }: { project: Project }) {
  const host = `${project.slug.replace(/-and-/g, "")}.app`;
  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-950 shadow-[0_40px_80px_-48px_rgb(0_0_0/0.4)] dark:border-neutral-700">
      <div className="flex h-10 items-center gap-1.75 border-b border-neutral-100 px-4">
        <BrowserDots size="lg" />
        <span className="mx-auto hidden h-5.5 w-80 max-w-[60%] items-center justify-center rounded-md bg-neutral-100 font-mono text-[11px] text-neutral-500 sm:flex">
          {host}
        </span>
      </div>
      {project.heroImage ? (
        <Image
          src={project.heroImage.src}
          alt={project.heroImage.alt}
          width={project.heroImage.width}
          height={project.heroImage.height}
          sizes="(min-width: 1200px) 1040px, 100vw"
          priority
          className="h-auto w-full"
        />
      ) : project.type === "ai" ? (
        <ChatScreen title={project.title} />
      ) : project.type === "website" ? (
        <LandingScreen />
      ) : (
        <DashboardScreen title={project.title} />
      )}
    </div>
  );
}

function Sidebar({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="hidden w-60 shrink-0 flex-col gap-2.5 bg-neutral-950 px-4 py-5 text-neutral-50 md:flex">
      <span className="text-base font-bold tracking-[-0.02em]">{title}</span>
      {items.map((item, i) => (
        <span key={i} className={cn("h-7 rounded-md", i === 0 ? "mt-2 border border-neutral-700" : i === 1 ? "bg-neutral-800" : "bg-neutral-900")}>
          <span className="sr-only">{item}</span>
        </span>
      ))}
    </div>
  );
}

function ChatScreen({ title }: { title: string }) {
  return (
    <div className="flex min-h-90 md:min-h-115" aria-hidden="true">
      <Sidebar title={title} items={["new", "a", "b", "c"]} />
      <div className="flex min-w-0 flex-1 flex-col gap-5 px-4 py-7 sm:px-10">
        <div className="flex max-w-[70%] flex-col gap-1.5 self-end rounded-[14px_14px_4px_14px] bg-neutral-100 px-4 py-3">
          <div className="h-2 w-48 max-w-full rounded-sm bg-neutral-400" />
          <div className="h-2 w-28 rounded-sm bg-neutral-400" />
        </div>
        <div className="flex max-w-[86%] gap-3">
          <span className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-lg bg-neutral-950 text-white">
            <Sparkles size={15} strokeWidth={1.8} />
          </span>
          <div className="flex flex-1 flex-col gap-2.5 pt-1">
            <div className="h-2 w-full rounded-sm bg-neutral-300" />
            <div className="h-2 w-[92%] rounded-sm bg-neutral-300" />
            <div className="h-2 w-[75%] rounded-sm bg-neutral-300" />
            <div className="mt-1.5 flex flex-wrap gap-2">
              <span className="h-7 w-36 rounded-lg border border-neutral-200" />
              <span className="h-7 w-40 rounded-lg border border-neutral-200" />
            </div>
          </div>
        </div>
        <div className="mt-auto flex h-12.5 items-center justify-between rounded-xl border border-neutral-200 pr-2 pl-4">
          <span className="h-2 w-40 rounded-sm bg-neutral-200" />
          <span className="inline-flex size-8.5 items-center justify-center rounded-lg bg-neutral-950 text-white">
            <ArrowUp size={15} strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

function DashboardScreen({ title }: { title: string }) {
  return (
    <div className="flex min-h-90 md:min-h-115" aria-hidden="true">
      <Sidebar title={title} items={["a", "b", "c", "d"]} />
      <div className="flex min-w-0 flex-1 flex-col gap-5 p-4 sm:p-8">
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className={cn("flex h-20 flex-col justify-end gap-2 rounded-xl p-3", i === 2 ? "bg-neutral-950" : "bg-neutral-100")}>
              <div className={cn("h-1.5 w-1/2 rounded-sm", i === 2 ? "bg-neutral-600" : "bg-neutral-300")} />
              <div className={cn("h-3.5 w-3/4 rounded-sm", i === 2 ? "bg-neutral-50" : "bg-neutral-950")} />
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-xl border border-neutral-100 p-4">
          <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="h-full min-h-40 w-full">
            <path d="M0 60 L25 48 L50 52 L75 30 L100 38 L125 18 L150 26 L175 10 L200 16" fill="none" stroke="#0a0a0a" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d="M0 64 L25 58 L50 60 L75 50 L100 54 L125 44 L150 48 L175 38 L200 42" fill="none" stroke="#bdbdbd" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LandingScreen() {
  return (
    <div className="flex min-h-90 flex-col gap-10 p-6 sm:p-12 md:min-h-115" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 rounded-sm bg-neutral-950" />
        <div className="hidden gap-5 sm:flex">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-2 w-12 rounded-sm bg-neutral-300" />
          ))}
        </div>
      </div>
      <div className="flex flex-1 items-center gap-10">
        <div className="flex flex-1 flex-col gap-3.5">
          <div className="h-6 w-[90%] rounded bg-neutral-950" />
          <div className="h-6 w-[70%] rounded bg-neutral-950" />
          <div className="mt-2 h-2 w-[80%] rounded-sm bg-neutral-300" />
          <div className="h-2 w-[60%] rounded-sm bg-neutral-300" />
          <div className="mt-4 h-10 w-36 rounded-lg bg-neutral-950" />
        </div>
        <div className="hidden aspect-[4/3] flex-1 rounded-2xl bg-neutral-200 sm:block" />
      </div>
    </div>
  );
}

/** Small browser thumbnail for web/AI gallery entries without an image. */
export function BrowserThumb({ variant }: { variant: number }) {
  return (
    <div className="flex h-45 flex-col overflow-hidden rounded-[14px] border border-neutral-200 bg-white dark:border-neutral-700" aria-hidden="true">
      <div className="flex h-5.5 items-center gap-1 border-b border-neutral-100 px-2.5">
        <BrowserDots />
      </div>
      {variant % 2 === 0 ? (
        <div className="grid flex-1 grid-cols-3 gap-2 p-3.5">
          <div className="rounded-md bg-neutral-100" />
          <div className="rounded-md bg-neutral-100" />
          <div className="rounded-md bg-neutral-950" />
          <div className="col-span-3 rounded-md bg-neutral-100" />
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-2 p-3.5">
          <svg viewBox="0 0 200 60" className="h-17.5 w-full">
            <path d="M0 50 L30 44 L60 46 L90 30 L120 34 L150 16 L200 10" fill="none" stroke="#0a0a0a" strokeWidth="2" />
          </svg>
          <div className="h-2.5 w-3/5 rounded-[3px] bg-neutral-100" />
          <div className="h-2.5 w-2/5 rounded-[3px] bg-neutral-100" />
        </div>
      )}
    </div>
  );
}
