import { Container } from "@/components/shared/Container";

/**
 * Shown for a moment during client navigation to a detail page, before its
 * prerendered content streams in. Shaped like the real header to avoid layout shift.
 */
export function DetailSkeleton({ backLabel }: { backLabel: string }) {
  return (
    <Container className="flex flex-col gap-6 pt-4 pb-24 md:gap-10 md:pt-10" aria-busy="true">
      <span className="inline-flex min-h-11 items-center text-sm font-medium text-muted">← {backLabel}</span>
      <span className="sr-only">Loading…</span>
      <div className="flex flex-col gap-5 motion-safe:animate-pulse" aria-hidden="true">
        <div className="h-3 w-40 rounded-sm bg-surface" />
        <div className="h-16 w-2/3 max-w-140 rounded-xl bg-surface md:h-24" />
        <div className="h-5 w-1/2 max-w-90 rounded-sm bg-surface" />
        <div className="h-4 w-full max-w-130 rounded-sm bg-surface" />
        <div className="mt-6 h-80 w-full rounded-[28px] bg-surface md:h-130" />
      </div>
    </Container>
  );
}
