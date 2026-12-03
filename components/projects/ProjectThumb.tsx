import { Sparkles } from "lucide-react";
import type { ProjectVisual } from "@/lib/types";

/**
 * Drawn monochrome thumbnails from ProjectCard.dc.html. Used when a project has
 * no thumbnail image. Purely decorative: the card's text carries the meaning.
 */
export function ProjectThumb({ visual }: { visual: ProjectVisual }) {
  switch (visual) {
    case "phone":
      return <PhonePair />;
    case "voice":
      return <VoicePhone />;
    case "laptop":
      return <Laptop />;
    case "browser":
      return <BrowserPage />;
    case "ai":
      return <AiChat />;
  }
}

const device = "bg-neutral-950 shadow-device dark:ring-1 dark:ring-neutral-700";

function PhonePair() {
  return (
    <div className="flex translate-y-7 items-end">
      <div className={`h-[230px] w-28 translate-x-[18px] -rotate-[8deg] rounded-3xl p-[5px] ${device}`}>
        <div className="flex h-full w-full flex-col gap-2 rounded-[19px] bg-neutral-900 px-2.5 py-4">
          <div className="h-[5px] w-1/2 rounded-sm bg-neutral-600" />
          <div className="mt-2.5 flex h-[70px] items-end gap-1">
            {["h-[40%] bg-neutral-700", "h-[65%] bg-neutral-600", "h-1/2 bg-neutral-700", "h-[90%] bg-neutral-200", "h-[70%] bg-neutral-600"].map((c) => (
              <div key={c} className={`flex-1 rounded-[2px] ${c}`} />
            ))}
          </div>
          <div className="mt-2 h-[26px] rounded-md bg-neutral-800" />
          <div className="h-[26px] rounded-md bg-neutral-800" />
        </div>
      </div>
      <div className={`relative z-[1] h-[250px] w-[122px] rounded-[26px] p-[5px] ${device}`}>
        <div className="flex h-full w-full flex-col items-center gap-2.5 rounded-[21px] bg-white px-3 py-[18px]">
          <div className="h-1.5 w-3/5 self-start rounded-sm bg-neutral-950" />
          <svg width="70" height="70" viewBox="0 0 70 70" className="mt-1.5" aria-hidden="true">
            <circle cx="35" cy="35" r="27" fill="none" stroke="#ededed" strokeWidth="7" />
            <circle cx="35" cy="35" r="27" fill="none" stroke="#0a0a0a" strokeWidth="7" strokeLinecap="round" strokeDasharray="132 170" transform="rotate(-90 35 35)" />
          </svg>
          <div className="h-[30px] w-full rounded-[7px] bg-neutral-100" />
          <div className="h-[30px] w-full rounded-[7px] bg-neutral-100" />
        </div>
      </div>
    </div>
  );
}

const WAVE = [
  ["h-3.5", "bg-neutral-950"],
  ["h-[30px]", "bg-neutral-950"],
  ["h-11", "bg-neutral-950"],
  ["h-[22px]", "bg-neutral-950"],
  ["h-9", "bg-neutral-950"],
  ["h-12", "bg-neutral-950"],
  ["h-[26px]", "bg-neutral-400"],
  ["h-4", "bg-neutral-400"],
  ["h-8", "bg-neutral-400"],
  ["h-3", "bg-neutral-400"],
];

function VoicePhone() {
  return (
    <div className={`h-[262px] w-[132px] translate-y-[34px] rounded-[28px] p-[5px] ${device}`}>
      <div className="flex h-full w-full flex-col items-center gap-3 rounded-[23px] bg-white px-3 py-5">
        <div className="h-1.5 w-[55%] self-start rounded-sm bg-neutral-950" />
        <div className="mt-2 flex h-[50px] items-center gap-[3px]">
          {WAVE.map(([h, c], i) => (
            <div key={i} className={`w-[3px] rounded-sm ${h} ${c}`} />
          ))}
        </div>
        <div className="flex w-full flex-col gap-[5px] rounded-lg bg-neutral-100 p-2">
          <div className="h-1 w-[30%] rounded-sm bg-neutral-950" />
          <div className="h-1 w-full rounded-sm bg-neutral-300" />
          <div className="h-1 w-4/5 rounded-sm bg-neutral-300" />
        </div>
        <div className="mt-1 size-10 rounded-full bg-neutral-950" />
      </div>
    </div>
  );
}

function Laptop() {
  return (
    <div className="flex flex-col items-center">
      <div className="h-[170px] w-[280px] rounded-t-xl bg-neutral-950 p-2 dark:ring-1 dark:ring-neutral-700">
        <div className="flex h-full w-full overflow-hidden rounded bg-white">
          <div className="flex w-[46px] flex-col gap-1.5 bg-neutral-950 px-2 py-2.5">
            <div className="h-[5px] rounded-sm bg-neutral-600" />
            <div className="h-[5px] rounded-sm bg-neutral-700" />
            <div className="h-[5px] rounded-sm bg-neutral-700" />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-2.5">
            <div className="flex gap-1.5">
              <div className="h-7 flex-1 rounded bg-neutral-100" />
              <div className="h-7 flex-1 rounded bg-neutral-100" />
              <div className="h-7 flex-1 rounded bg-neutral-950" />
            </div>
            <svg viewBox="0 0 200 70" className="h-[70px] w-full" aria-hidden="true">
              <path d="M0 60 L25 48 L50 52 L75 30 L100 38 L125 18 L150 26 L175 10 L200 16" fill="none" stroke="#0a0a0a" strokeWidth="2" />
              <path d="M0 64 L25 58 L50 60 L75 50 L100 54 L125 44 L150 48 L175 38 L200 42" fill="none" stroke="#bdbdbd" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="h-3 w-[330px] rounded-b-[10px] bg-neutral-300" />
    </div>
  );
}

export function BrowserDots({ size = "sm" }: { size?: "sm" | "lg" }) {
  const dot = size === "lg" ? "size-2.5" : "size-[7px]";
  return (
    <>
      <span className={`${dot} rounded-full bg-neutral-300`} />
      <span className={`${dot} rounded-full bg-neutral-300`} />
      <span className={`${dot} rounded-full bg-neutral-300`} />
    </>
  );
}

function BrowserPage() {
  return (
    <div className="flex h-[186px] w-[290px] flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-device">
      <div className="flex h-[26px] items-center gap-[5px] border-b border-neutral-100 px-2.5">
        <BrowserDots />
        <span className="ml-2.5 h-3 flex-1 rounded-md bg-neutral-100" />
      </div>
      <div className="flex flex-1 gap-3 p-4">
        <div className="flex flex-1 flex-col justify-center gap-[7px]">
          <div className="h-2.5 w-[90%] rounded-[2px] bg-neutral-950" />
          <div className="h-2.5 w-[70%] rounded-[2px] bg-neutral-950" />
          <div className="mt-1 h-1 w-4/5 rounded-[2px] bg-neutral-300" />
          <div className="mt-1.5 h-4 w-[40%] rounded bg-neutral-950" />
        </div>
        <div className="w-24 rounded-lg bg-neutral-200" />
      </div>
    </div>
  );
}

function AiChat() {
  return (
    <div className="flex h-[186px] w-[290px] flex-col gap-2.5 rounded-[14px] bg-neutral-950 p-3.5 shadow-device dark:ring-1 dark:ring-neutral-700">
      <div className="flex w-3/5 flex-col gap-1 self-end rounded-[10px] bg-neutral-800 p-2">
        <div className="h-1 rounded-sm bg-neutral-500" />
        <div className="h-1 w-3/5 rounded-sm bg-neutral-500" />
      </div>
      <div className="flex gap-2">
        <span className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-md bg-neutral-50 text-neutral-950">
          <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="flex flex-1 flex-col gap-[5px] pt-[3px]">
          <div className="h-1 rounded-sm bg-neutral-300" />
          <div className="h-1 w-[90%] rounded-sm bg-neutral-300" />
          <div className="h-1 w-[70%] rounded-sm bg-neutral-300" />
          <div className="mt-1 flex gap-[5px]">
            <span className="h-3 w-10 rounded border border-neutral-700" />
            <span className="h-3 w-10 rounded border border-neutral-700" />
          </div>
        </div>
      </div>
      <div className="mt-auto flex h-7 items-center justify-end rounded-lg border border-neutral-800 px-1">
        <span className="size-5 rounded-[5px] bg-neutral-50" />
      </div>
    </div>
  );
}
