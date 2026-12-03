import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TechGroup } from "@/components/shared/TechGroup";
import { getPages, getTechnologyCategories } from "@/lib/data";

export function TechPreview() {
  const copy = getPages().home.stack;
  const categories = copy.categories
    .map((id) => getTechnologyCategories().find((c) => c.id === id))
    .filter((c) => c !== undefined);
  return (
    <section aria-labelledby="stack-title" className="reveal">
      <Container className="flex flex-col gap-8 py-14 md:gap-10 md:pt-24 md:pb-12">
        <SectionHeader
          id="stack-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={
            <ButtonLink href="/stack" variant="text" icon="arrow-right">
              {copy.linkLabel}
            </ButtonLink>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <TechGroup key={category.id} category={category} limit={4} headingLevel="h3" />
          ))}
        </div>
      </Container>
    </section>
  );
}
