"use client";

import Link from "next/link";
import { Container } from "@/components/shared/Container";

/** Route-level error boundary. Keeps the header and footer usable. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="flex flex-col gap-6 pt-16 pb-24 md:pt-24 md:pb-32">
      <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Error</span>
      <h1 className="text-title font-bold">Something broke.</h1>
      <p className="max-w-130 text-lg leading-relaxed text-muted">This page hit an unexpected problem. Try again, or head back home.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 cursor-pointer items-center justify-center rounded-button bg-foreground px-5.5 text-[15px] font-medium text-background hover:bg-primary-hover"
        >
          Try again
        </button>
        <Link href="/" className="inline-flex h-12 items-center justify-center rounded-button border border-foreground px-5.5 text-[15px] font-medium hover:bg-surface">
          Go home
        </Link>
      </div>
    </Container>
  );
}
