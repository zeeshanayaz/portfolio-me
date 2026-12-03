import { Container } from "@/components/shared/Container";
import { getStats } from "@/lib/data";

/** Four stats: a 2×2 grid on phones, one row with hairline dividers from md. */
export function Stats() {
  const stats = getStats();
  return (
    <section aria-label="At a glance">
      <Container className="pb-10 lg:pb-6 md:pb-12">
        <dl className="grid grid-cols-2 border-t border-l border-border lg:flex lg:border-x-0 lg:border-b">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-1 border-r border-b border-border px-4 py-5 lg:flex-1 lg:items-center lg:gap-1.5 lg:border-b-0 lg:px-6 lg:py-8 ${
                i === stats.length - 1 ? "lg:border-r-0" : ""
              }`}
            >
              <dt className="text-[13px] text-muted lg:text-sm">
                <span className="lg:hidden">{stat.shortLabel}</span>
                <span className="hidden lg:inline">{stat.label}</span>
              </dt>
              <dd className="text-stat font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
