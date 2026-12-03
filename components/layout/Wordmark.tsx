import Link from "next/link";
import { cn } from "@/lib/utils";

/** "zeeshan." wordmark: brand text plus a muted full stop. */
export function Wordmark({ brand, className, dotClassName }: { brand: string; className?: string; dotClassName?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 items-center font-bold tracking-[-0.04em]", className)}
      aria-label={`${brand}: home`}
    >
      {brand}
      <span className={cn("text-neutral-400", dotClassName)}>.</span>
    </Link>
  );
}
