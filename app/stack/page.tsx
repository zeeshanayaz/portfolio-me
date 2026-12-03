import type { Metadata } from "next";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { PageIntro } from "@/components/shared/PageIntro";
import { StackIllustration } from "@/components/shared/StackIllustration";
import { TechGroup } from "@/components/shared/TechGroup";
import { getPages, getTechnologyCategories } from "@/lib/data";

const copy = getPages().stack;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: "/stack" },
  openGraph: { title: copy.title, description: copy.description, url: "/stack" },
};

export default function StackPage() {
  return (
    <Container className="flex flex-col gap-10 pt-12 pb-20 md:gap-12 md:pt-18 md:pb-28">
      <div className="flex flex-wrap items-center justify-between gap-10">
        <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} className="flex-[1_1_460px] max-w-150" />
        <div className="hidden flex-[0_1_340px] justify-center md:flex">
          <StackIllustration className="w-full max-w-85" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {getTechnologyCategories().map((category) => (
          <TechGroup key={category.id} category={category} showDetails />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
        <p className="text-base text-muted">{copy.footer}</p>
        <ButtonLink href={copy.footerCta.href} icon="arrow-right" block>
          {copy.footerCta.label}
        </ButtonLink>
      </div>
    </Container>
  );
}
