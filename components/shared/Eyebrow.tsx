import { cn } from "@/lib/utils";

/** Small uppercase mono label above headings. */
export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("font-mono text-[11px] tracking-[0.14em] text-muted uppercase sm:text-xs", className)}>
      {children}
    </span>
  );
}
