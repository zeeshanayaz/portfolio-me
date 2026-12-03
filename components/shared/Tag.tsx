import { cn } from "@/lib/utils";

/** Mono technology / category tag (radius 6). */
export function Tag({ children, size = "sm", className }: { children: React.ReactNode; size?: "sm" | "md"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-tag bg-surface font-mono text-secondary",
        size === "sm" ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}
