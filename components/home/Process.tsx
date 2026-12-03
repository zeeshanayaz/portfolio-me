import { Container } from "@/components/shared/Container";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getPages } from "@/lib/data";

export function Process() {
  const copy = getPages().home.process;
  return (
    <section aria-labelledby="process-title" className="reveal bg-surface">
      <Container className="flex flex-col gap-8 py-14 md:gap-9 md:py-22">
        <SectionHeader id="process-title" eyebrow={copy.eyebrow} title={copy.title} size="md" />
        <ProcessSteps onSurface />
      </Container>
    </section>
  );
}
