import { cn } from "@/lib/utils";

/** Centered 1200px content column with the design's side padding (20px mobile, 24px up). */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-page px-5 sm:px-6", className)}>{children}</div>;
}
