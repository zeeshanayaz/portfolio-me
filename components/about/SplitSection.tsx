import { Container } from "@/components/shared/Container";
import { Eyebrow } from "@/components/shared/Eyebrow";

/** Heading column on the left, content on the right (About and project pages). */
export function SplitSection({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="reveal">
      <Container className="flex flex-col gap-6 pb-16 md:flex-row md:gap-14 md:pb-24">
        <div className="flex flex-col gap-3 md:flex-[1_1_280px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id} className="text-h2-sm font-bold">
            {title}
          </h2>
        </div>
        <div className="min-w-0 md:flex-[2_1_560px]">{children}</div>
      </Container>
    </section>
  );
}
