import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { OrbitIllustration } from "@/components/shared/OrbitIllustration";
import { PageIntro } from "@/components/shared/PageIntro";
import { getPages } from "@/lib/data";

export default function NotFound() {
  const copy = getPages().notFound;
  return (
    <Container className="flex flex-col items-center gap-12 pt-16 pb-24 md:flex-row md:pt-24 md:pb-32">
      <div className="flex flex-1 flex-col gap-8">
        <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" icon="arrow-right" block>
            Go home
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary" icon="arrow-right" block>
            Browse projects
          </ButtonLink>
        </div>
      </div>
      <OrbitIllustration variant="compact" className="max-w-70 md:max-w-90" />
    </Container>
  );
}
